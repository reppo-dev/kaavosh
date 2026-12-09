"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type Mode = "flat" | "clear" | "fpattern";

const MODES: {
  id: Mode;
  labelFa: string;
  labelEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "flat",
    labelFa: "تخت (بدون سلسله‌مراتب)",
    labelEn: "Flat (No Hierarchy)",
    noteFa: "وقتی همهٔ عناصر هم‌اندازه و هم‌وزن باشند، چشم نمی‌داند اول کجا را بخواند.",
    noteEn: "When every block has equal scale and weight, the eye has no clear entry point.",
  },
  {
    id: "clear",
    labelFa: "سلسله‌مراتب شفاف (۱ → ۲ → ۳)",
    labelEn: "Clear Scale + Contrast",
    noteFa: "مقیاس درشت، کنتراست رنگ تأکید و فضای خالی، مسیر نگاه ۱ ← ۲ ← ۳ را فوری می‌کند.",
    noteEn: "Bold scale, one high-contrast accent CTA, and whitespace make 1 → 2 → 3 effortless.",
  },
  {
    id: "fpattern",
    labelFa: "الگوی اسکن F-Pattern",
    labelEn: "F-Pattern Scan",
    noteFa: "در صفحات متنی، چشم ابتدا تیتر بالا و سپس ابتدای خطوط را شبیه حرف F اسکن می‌کند.",
    noteEn: "On text-rich pages, eyes sweep the top bar and skim down the leading edge like an F.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Visual Hierarchy, Scale/Contrast & F-Pattern Eye Scanning.
 */
export function VisualHierarchyExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<Mode>("clear");
  const active = MODES.find((m) => m.id === mode) ?? MODES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === m.id
                ? "border-violet-400/70 bg-violet-500/20 text-violet-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(m.labelFa, m.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("مقایسه سلسله‌مراتب بصری تخت، شفاف و الگوی اسکن F", "Comparison of flat layout, clear visual hierarchy, and F-pattern eye scan")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Mock UI Card Frame */}
        <rect x="44" y="24" width="218" height="148" rx="8" fill="#131b2e" stroke="#334155" strokeWidth="1.2" />

        {/* Top Badge / Category */}
        <rect
          x={58}
          y={mode === "flat" ? 36 : 34}
          width={mode === "flat" ? 138 : 66}
          height={mode === "flat" ? 14 : 11}
          fill={mode === "flat" ? "#475569" : "#4f46e5"}
          rx="4"
          className="transition-all duration-300"
        />

        {/* Primary Headline */}
        <rect
          x={58}
          y={mode === "flat" ? 58 : 53}
          width={mode === "flat" ? 144 : 182}
          height={mode === "flat" ? 14 : 22}
          fill={mode === "flat" ? "#64748b" : "#f8fafc"}
          rx="4"
          className="transition-all duration-300"
        />

        {/* Body Copy Lines */}
        <rect
          x={58}
          y={mode === "flat" ? 80 : 84}
          width={mode === "flat" ? 150 : 164}
          height={mode === "flat" ? 14 : 8}
          fill="#64748b"
          rx="3"
          className="transition-all duration-300"
        />
        <rect
          x={58}
          y={mode === "flat" ? 102 : 98}
          width={mode === "flat" ? 140 : 128}
          height={mode === "flat" ? 14 : 8}
          fill={mode === "flat" ? "#64748b" : "#475569"}
          rx="3"
          className="transition-all duration-300"
        />

        {/* Primary CTA vs Secondary CTA */}
        <rect
          x={58}
          y={mode === "flat" ? 128 : 124}
          width={mode === "flat" ? 82 : 96}
          height={mode === "flat" ? 24 : 28}
          fill={mode === "flat" ? "#475569" : "#8b5cf6"}
          rx="6"
          className="transition-all duration-300"
        />
        <rect
          x={mode === "flat" ? 148 : 164}
          y={mode === "flat" ? 128 : 128}
          width={mode === "flat" ? 82 : 66}
          height={mode === "flat" ? 24 : 20}
          fill={mode === "flat" ? "#475569" : "#1e293b"}
          stroke={mode === "flat" ? "none" : "#475569"}
          strokeWidth="1"
          rx="5"
          className="transition-all duration-300"
        />

        {/* Mode-specific Eye-Scan Overlays */}
        {mode === "clear" && (
          <g direction="ltr">
            <motion.circle cx="242" cy="64" r="10" fill="#f59e0b" initial={{ opacity: 0.25 }} animate={{ opacity: 1 }} />
            <text x="242" y="67.5" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill="#0f172a" textAnchor="middle">1</text>

            <motion.circle cx="232" cy="92" r="9" fill="#38bdf8" initial={{ opacity: 0.25 }} animate={{ opacity: 1 }} transition={{ delay: 0.08 }} />
            <text x="232" y="95.5" fontFamily="monospace" fontSize="9" fontWeight="700" fill="#0f172a" textAnchor="middle">2</text>

            <motion.circle cx="106" cy="138" r="10" fill="#a78bfa" initial={{ opacity: 0.25 }} animate={{ opacity: 1 }} transition={{ delay: 0.16 }} />
            <text x="106" y="141.5" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill="#0f172a" textAnchor="middle">3</text>
          </g>
        )}

        {mode === "fpattern" && (
          <g>
            {/* F-Pattern heatmap bars */}
            <motion.path
              d="M 62 62 L 234 62"
              stroke="#fb7185"
              strokeWidth="8"
              strokeLinecap="round"
              strokeOpacity="0.55"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45 }}
            />
            <motion.path
              d="M 62 94 L 180 94"
              stroke="#fb7185"
              strokeWidth="6"
              strokeLinecap="round"
              strokeOpacity="0.45"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.15 }}
            />
            <motion.path
              d="M 62 62 L 62 146"
              stroke="#fb7185"
              strokeWidth="7"
              strokeLinecap="round"
              strokeOpacity="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.25 }}
            />
          </g>
        )}

        {mode === "flat" && (
          <g direction="ltr" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#f87171" textAnchor="middle">
            <text x="246" y="68">?</text>
            <text x="246" y="106">?</text>
            <text x="246" y="144">?</text>
          </g>
        )}

        {/* Right Side Scorecard */}
        <rect x="276" y="24" width="114" height="148" rx="7" fill="#101829" stroke="#243047" strokeWidth="1" />
        <text x="333" y="42" fontSize="9.5" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
          {L("سنجش خوانش", "Scan Clarity")}
        </text>

        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="333" y="64">SCALE RATIO</text>
          <text x="333" y="79" fontSize="11" fontWeight="700" fill={mode === "flat" ? "#f87171" : "#c4b5fd"}>
            {mode === "flat" ? "1.0 : 1" : "2.4 : 1"}
          </text>

          <text x="333" y="104">SCAN TIME</text>
          <text x="333" y="119" fontSize="11" fontWeight="700" fill={mode === "flat" ? "#fbbf24" : "#34d399"}>
            {mode === "flat" ? "4.8 sec" : mode === "clear" ? "0.9 sec" : "1.4 sec"}
          </text>

          <text x="333" y="144">FOCAL POINT</text>
          <text x="333" y="159" fontSize="9.5" fontWeight="700" fill={mode === "flat" ? "#f87171" : "#38bdf8"}>
            {mode === "flat" ? "NONE (0)" : mode === "clear" ? "1 CLEAR" : "TOP-LEFT F"}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
