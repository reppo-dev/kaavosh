"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type SleepMode = "full" | "short";

interface StageBlock {
  x: number;
  w: number;
  stage: "awake" | "rem" | "light" | "deep";
}

const FULL_BLOCKS: StageBlock[] = [
  { x: 66, w: 18, stage: "light" },
  { x: 84, w: 40, stage: "deep" },
  { x: 124, w: 18, stage: "light" },
  { x: 142, w: 14, stage: "rem" },
  { x: 156, w: 18, stage: "light" },
  { x: 174, w: 32, stage: "deep" },
  { x: 206, w: 20, stage: "light" },
  { x: 226, w: 22, stage: "rem" },
  { x: 248, w: 26, stage: "light" },
  { x: 274, w: 14, stage: "deep" },
  { x: 288, w: 20, stage: "light" },
  { x: 308, w: 30, stage: "rem" },
  { x: 338, w: 16, stage: "light" },
  { x: 354, w: 34, stage: "rem" },
];

const STAGE_META = {
  awake: { y: 42, color: "#94a3b8" },
  rem: { y: 68, color: "#a78bfa" },
  light: { y: 98, color: "#38bdf8" },
  deep: { y: 128, color: "#10b981" },
};

/**
 * INTERACTIVE EXPLAINER — 8-Hour vs 5-Hour Sleep Architecture Hypnogram (N3 Deep vs REM).
 */
export function SleepArchitectureExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<SleepMode>("full");

  const isShort = mode === "short";
  // 5-hour cutoff sits at x = 267 (out of 66..388 representing 8h)
  const cutoffX = 267;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setMode("full")}
          aria-pressed={!isShort}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            !isShort
              ? "border-violet-400/70 bg-violet-500/20 text-violet-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("خواب کامل ۸ ساعته", "Full 8h Sleep")}
        </button>
        <button
          type="button"
          onClick={() => setMode("short")}
          aria-pressed={isShort}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isShort
              ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("خواب ناقص ۵ ساعته (حذف REM)", "Cut to 5h (REM Lost)")}
        </button>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("هیپنوگرام معماری خواب ۸ ساعته در برابر ۵ ساعته", "Sleep architecture hypnogram comparing 8h vs 5h sleep")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Horizontal stage lanes */}
        <g stroke="#1e293b" strokeWidth="1">
          <line x1="66" y1="54" x2="388" y2="54" />
          <line x1="66" y1="84" x2="388" y2="84" />
          <line x1="66" y1="114" x2="388" y2="114" />
          <line x1="66" y1="146" x2="388" y2="146" />
        </g>

        {/* Left stage labels */}
        <g direction="ltr" fontFamily="monospace" fontSize="7.5" textAnchor="end" fontWeight="600">
          <text x="60" y="48" fill="#94a3b8">Awake</text>
          <text x="60" y="79" fill="#c4b5fd">REM</text>
          <text x="60" y="109" fill="#7dd3fc">Light</text>
          <text x="60" y="139" fill="#6ee7b7">Deep N3</text>
        </g>

        {/* Stage bars */}
        {FULL_BLOCKS.map((b, idx) => {
          const meta = STAGE_META[b.stage];
          const lost = isShort && b.x >= cutoffX;
          return (
            <motion.rect
              key={idx}
              x={b.x}
              y={meta.y}
              width={b.w - 1.5}
              height="16"
              rx="3"
              fill={meta.color}
              animate={{
                opacity: lost ? 0.14 : 0.88,
                scaleY: lost ? 0.75 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          );
        })}

        {/* 5h alarm cutoff curtain */}
        <motion.g animate={{ opacity: isShort ? 1 : 0 }} transition={{ duration: 0.3 }}>
          <rect x={cutoffX} y="34" width={388 - cutoffX} height="114" fill="#fb7185" fillOpacity="0.1" />
          <line x1={cutoffX} y1="30" x2={cutoffX} y2="152" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 2" />
          <g direction="ltr" fontFamily="monospace" textAnchor="middle">
            <rect x="275" y="38" width="106" height="20" rx="4" fill="#2a121b" stroke="#fb7185" strokeWidth="1" />
            <text x="328" y="51" fill="#fda4af" fontSize="8" fontWeight="700">~65% REM LOST!</text>
          </g>
        </motion.g>

        {/* Top badges */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="66" y="18" width="128" height="17" rx="4" fill="#131c2e" stroke="#10b981" strokeOpacity="0.5" />
          <text x="130" y="29.5" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontWeight="700">
            1st Half: Deep N3 Repair
          </text>
          <rect x="210" y="18" width="178" height="17" rx="4" fill="#131c2e" stroke="#a78bfa" strokeOpacity="0.5" />
          <text x="299" y="29.5" textAnchor="middle" fill="#c4b5fd" fontSize="7.5" fontWeight="700">
            {isShort ? "Alarm at 5h → Cuts REM" : "2nd Half: REM Memory & Mood"}
          </text>
        </g>

        {/* Hour ticks */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="66" y="166">0h</text>
          <text x="146" y="166">2h</text>
          <text x="227" y="166">4h</text>
          <text x="267" y="166" fill={isShort ? "#fb7185" : "#94a3b8"} fontWeight={isShort ? "700" : "400"}>5h</text>
          <text x="307" y="166">6h</text>
          <text x="386" y="166">8h</text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {isShort
            ? L("بیدارشدن پس از ۵ ساعت بخش عمدهٔ خواب REM صبحگاهی را قیچی می‌کند.", "Waking at 5h trims ~38% of total sleep yet eliminates ~65% of morning REM.")
            : L("نیمهٔ اول شب سرشار از خواب عمیق (N3) و نیمهٔ دوم سرشار از خواب REM است.", "First half prioritizes N3 physical repair; final hours deliver REM mood & memory.")}
        </text>
      </svg>
    </div>
  );
}
