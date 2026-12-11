"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type RhythmMode = "fourFour" | "sixEight" | "poly32" | "sevenEight";

const MODES: {
  id: RhythmMode;
  labelFa: string;
  labelEn: string;
  sig: string;
  steps: number;
  rowALabel: string;
  rowBLabel: string;
  rowA: number[];
  rowB: number[];
  accents: number[];
  colorA: string;
  colorB: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "fourFour",
    labelFa: "۴/۴ (بک‌بیت و سنکوپ)",
    labelEn: "4/4 Backbeat & Syncopation",
    sig: "4/4 · 16th Grid",
    steps: 8,
    rowALabel: "SNARE / BACKBEAT",
    rowBLabel: "KICK + SYNCOPATION",
    rowA: [0, 0, 1, 0, 0, 0, 1, 0],
    rowB: [1, 0, 0, 1, 0, 1, 0, 0],
    accents: [0, 2, 4, 6],
    colorA: "#22d3ee",
    colorB: "#f59e0b",
    noteFa: "اسنیر روی ضرب‌های ۲ و ۴ (Backbeat) می‌کوبد و کیک با ضربهٔ سنکوپ روی «وِ ۲» گروو را زنده و رقص‌انگیز می‌کند.",
    noteEn: "Snare locks the 2 & 4 backbeat while the syncopated off-beat kick ('and of 2') creates forward groove.",
  },
  {
    id: "sixEight",
    labelFa: "۶/۸ ترکیبی (ایرانی)",
    labelEn: "6/8 Compound Pulse",
    sig: "6/8 · 2 Big Beats (3+3)",
    steps: 6,
    rowALabel: "STRONG PULSE (1 & 4)",
    rowBLabel: "ROLLING 8THS",
    rowA: [1, 0, 0, 1, 0, 0],
    rowB: [1, 1, 1, 1, 1, 1],
    accents: [0, 3],
    colorA: "#34d399",
    colorB: "#38bdf8",
    noteFa: "شش چنگ در دو دستهٔ سه‌تایی (۱-۲-۳، ۴-۵-۶) حس گهواره‌ای و روان بالادها و ریتم‌های ۶/۸ ایرانی را می‌سازد.",
    noteEn: "Six eighth notes grouped as two rolling triplets (ONE-2-3, FOUR-5-6)—the foundation of ballads and Persian 6/8.",
  },
  {
    id: "poly32",
    labelFa: "پلی‌ریتم ۳ بر ۲",
    labelEn: "3:2 Polyrhythm",
    sig: "3 against 2 (6 Sub-Units)",
    steps: 6,
    rowALabel: "3-PULSE (EVERY 2)",
    rowBLabel: "2-PULSE (EVERY 3)",
    rowA: [1, 0, 1, 0, 1, 0],
    rowB: [1, 0, 0, 1, 0, 0],
    accents: [0],
    colorA: "#c084fc",
    colorB: "#f59e0b",
    noteFa: "روی شبکهٔ ۶تایی (ک.م.م ۲ و ۳): ریتم سه‌تایی در خانه‌های ۱، ۳، ۵ و ریتم دوتایی در ۱ و ۴ می‌افتند («باهم–راست–چپ–راست»).",
    noteEn: "Mapped on 6 subdivisions (LCM of 3 & 2): 3-pulse hits 1-3-5 while 2-pulse hits 1-4 ('Nice cup of tea').",
  },
  {
    id: "sevenEight",
    labelFa: "ریتم لنگ ۷/۸ (۲+۲+۳)",
    labelEn: "7/8 Odd Meter (2+2+3)",
    sig: "7/8 · Asymmetric 2 + 2 + 3",
    steps: 7,
    rowALabel: "GROUP HEADS (1-3-5)",
    rowBLabel: "ALL 7 EIGHTH NOTES",
    rowA: [1, 0, 1, 0, 1, 0, 0],
    rowB: [1, 1, 1, 1, 1, 1, 1],
    accents: [0, 2, 4],
    colorA: "#f43f5e",
    colorB: "#22d3ee",
    noteFa: "ریتم‌های لنگ (Odd Meter) با شکستن به گروه‌های ۲ و ۳ تایی ساده می‌شوند: «یک-دو، یک-دو، یک-دو-سه».",
    noteEn: "Odd meters become effortless when felt as asymmetric clusters: '1-2, 1-2, 1-2-3' (short-short-long).",
  },
];

/**
 * INTERACTIVE EXPLAINER — Rhythm, Time Signatures, 3:2 Polyrhythm & 7/8 Odd Meter Grid.
 */
export function RhythmMeterPolyrhythmExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<RhythmMode>("fourFour");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

  const gridX = 112;
  const gridW = 276;
  const cellW = gridW / active.steps;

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
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("شبکهٔ تعاملی ریتم، میزان‌نما، پلی‌ریتم و ریتم لنگ", "Interactive rhythm step sequencer comparing 4/4, 6/8, 3:2 polyrhythm, and 7/8 odd meter")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        <g direction="ltr" fontFamily="monospace">
          <text x="32" y="33" fontSize="9.5" fontWeight="800" fill={active.colorA}>
            {active.sig}
          </text>
          <text x="388" y="33" fontSize="7.5" fill="#94a3b8" textAnchor="end">
            STEP SEQUENCER GRID
          </text>

          {/* Column numbers */}
          {Array.from({ length: active.steps }).map((_, i) => {
            const x = gridX + i * cellW;
            const isAccent = active.accents.includes(i);
            return (
              <g key={`h-${i}`}>
                <text
                  x={x + cellW / 2}
                  y="56"
                  fontSize="8.5"
                  fontWeight={isAccent ? "800" : "500"}
                  fill={isAccent ? "#f8fafc" : "#64748b"}
                  textAnchor="middle"
                >
                  {i + 1}
                </text>
                {isAccent && (
                  <line x1={x} y1="62" x2={x} y2="164" stroke="#334155" strokeWidth="1" strokeDasharray="3 2" />
                )}
              </g>
            );
          })}

          {/* Row A */}
          <text x="30" y="90" fontSize="6.8" fontWeight="700" fill={active.colorA}>
            {active.rowALabel}
          </text>
          {active.rowA.map((hit, i) => {
            const x = gridX + i * cellW + 3;
            return (
              <rect
                key={`a-${i}`}
                x={x}
                y="68"
                width={cellW - 6}
                height="36"
                rx="5"
                fill={hit ? active.colorA : "#141c2f"}
                fillOpacity={hit ? 0.82 : 0.9}
                stroke={hit ? "#f8fafc" : "#243047"}
                strokeWidth={hit ? 1.4 : 1}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Row B */}
          <text x="30" y="142" fontSize="6.8" fontWeight="700" fill={active.colorB}>
            {active.rowBLabel}
          </text>
          {active.rowB.map((hit, i) => {
            const x = gridX + i * cellW + 3;
            return (
              <rect
                key={`b-${i}`}
                x={x}
                y="120"
                width={cellW - 6}
                height="36"
                rx="5"
                fill={hit ? active.colorB : "#141c2f"}
                fillOpacity={hit ? 0.82 : 0.9}
                stroke={hit ? "#f8fafc" : "#243047"}
                strokeWidth={hit ? 1.4 : 1}
                className="transition-all duration-300"
              />
            );
          })}
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
