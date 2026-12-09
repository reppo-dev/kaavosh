"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type StateKey = "systole" | "diastole" | "hypertension";

const STATES: {
  id: StateKey;
  labelFa: string;
  labelEn: string;
  bpText: string;
  efText: string;
  heartScale: number;
  waveD: string;
  color: string;
  phaseFa: string;
  phaseEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "systole",
    labelFa: "سیستول (پمپاژ · ۱۲۰)",
    labelEn: "Systole (Pump · 120)",
    bpText: "120 / 80 mmHg",
    efText: "EF ~62% (Normal)",
    heartScale: 0.88,
    waveD: "M 206 116 L 228 116 L 244 58 L 266 92 L 278 82 L 316 116 L 340 58 L 364 94 L 386 116",
    color: "#fb7185",
    phaseFa: "انقباض بطن چپ",
    phaseEn: "Left Ventricle Contracts",
    noteFa: "سیستول اوج فشار خون بر دیوارهٔ سرخرگ‌ها هنگام پمپاژ خون از بطن چپ است.",
    noteEn: "Systole is peak arterial pressure as the left ventricle ejects blood forward.",
  },
  {
    id: "diastole",
    labelFa: "دیاستول (پُرشدن · ۸۰)",
    labelEn: "Diastole (Refill · 80)",
    bpText: "120 / 80 mmHg",
    efText: "Coronary Refill",
    heartScale: 1.06,
    waveD: "M 206 116 L 236 116 L 252 84 L 276 116 L 328 116 L 346 84 L 372 116 L 386 116",
    color: "#38bdf8",
    phaseFa: "استراحت و پرشدن قلب",
    phaseEn: "Heart Relaxes & Refills",
    noteFa: "دیاستول فشار پایهٔ رگ‌ها هنگام استراحت قلب و زمان خون‌رسانی به خود عضلهٔ قلب است.",
    noteEn: "Diastole is resting vessel pressure when chambers refill and coronary arteries perfuse.",
  },
  {
    id: "hypertension",
    labelFa: "فشار خون بالا (۱۵۰/۹۵)",
    labelEn: "Hypertension (150/95)",
    bpText: "150 / 95 mmHg",
    efText: "High Wall Stress",
    heartScale: 0.94,
    waveD: "M 206 88 L 228 88 L 244 36 L 266 68 L 278 60 L 316 88 L 340 36 L 364 68 L 386 88",
    color: "#f59e0b",
    phaseFa: "مقاومت عروقی بالا",
    phaseEn: "Elevated Arterial Resistance",
    noteFa: "در فشار خون بالا، سرخرگ‌های سفت و تنگ فشار سیستول و دیاستول را دائماً بالا نگه می‌دارند.",
    noteEn: "Stiff, narrowed arteries keep both systolic and diastolic wall stress chronically elevated.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Cardiac Cycle (Systole vs Diastole & Hypertension Waveform).
 */
export function CardiacCycleExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<StateKey>("systole");

  const active = STATES.find((s) => s.id === mode) ?? STATES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STATES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setMode(s.id)}
            aria-pressed={mode === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === s.id
                ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(s.labelFa, s.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("چرخه قلبی سیستول، دیاستول و موج فشار سرخرگی", "Cardiac cycle showing systole, diastole, and arterial pressure wave")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Animated Heart Chamber */}
        <text x="104" y="32" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
          {L(active.phaseFa, active.phaseEn)}
        </text>

        <motion.g
          animate={{ scale: active.heartScale }}
          style={{ originX: "104px", originY: "96px" }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
        >
          {/* Stylized 2-chamber heart silhouette */}
          <path
            d="M 104 134 C 76 116, 62 96, 64 76 C 66 58, 86 54, 104 70 C 122 54, 142 58, 144 76 C 146 96, 132 116, 104 134 Z"
            fill={active.color}
            fillOpacity="0.24"
            stroke={active.color}
            strokeWidth="2.2"
          />
          <line x1="104" y1="72" x2="104" y2="128" stroke={active.color} strokeOpacity="0.55" strokeDasharray="2 2" />
          {/* Aorta arch hint */}
          <path d="M 104 68 C 104 46, 128 46, 130 62" fill="none" stroke={active.color} strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>

        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="104" y="156" fill={active.color} fontSize="11" fontWeight="700">{active.bpText}</text>
          <text x="104" y="171" fill="#94a3b8" fontSize="8">{active.efText}</text>
        </g>

        {/* Divider */}
        <line x1="190" y1="26" x2="190" y2="172" stroke="#1e293b" strokeWidth="1.2" />

        {/* Right: Arterial Pressure Waveform */}
        <text x="296" y="32" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
          {L("موج فشار سرخرگی (mmHg)", "Arterial Pressure Wave")}
        </text>

        {/* Reference horizontal lines 140 / 120 / 80 */}
        <line x1="206" y1="44" x2="386" y2="44" stroke="#f59e0b" strokeOpacity="0.3" strokeDasharray="3 3" />
        <line x1="206" y1="62" x2="386" y2="62" stroke="#334155" strokeDasharray="2 3" />
        <line x1="206" y1="116" x2="386" y2="116" stroke="#334155" strokeDasharray="2 3" />

        <g direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#64748b">
          <text x="196" y="47">140</text>
          <text x="196" y="65">120</text>
          <text x="196" y="119">80</text>
        </g>

        <motion.path
          key={active.id}
          d={active.waveD}
          fill="none"
          stroke={active.color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.2, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />

        <g direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
          <text x="244" y="148">Peak (Sys)</text>
          <text x="316" y="148">Trough (Dia)</text>
          <text x="296" y="168" fill="#cbd5e1">Normal &lt; 120/80 · HTN ≥ 130/80</text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
