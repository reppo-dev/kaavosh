"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type OxyMode = "rest" | "bohr" | "altitude";

const OXY_MODES: {
  id: OxyMode;
  labelFa: string;
  labelEn: string;
  spo2Text: string;
  p50Text: string;
  curveD: string;
  dotX: number;
  dotY: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "rest",
    labelFa: "استراحت (pH 7.4 · دریا)",
    labelEn: "Rest (pH 7.4 · Sea Level)",
    spo2Text: "SpO2: 98% (PaO2 95)",
    p50Text: "P50 = 27 mmHg",
    curveD: "M 54 152 C 92 148, 118 82, 168 56 C 216 42, 290 38, 382 37",
    dotX: 356,
    dotY: 38,
    color: "#38bdf8",
    noteFa: "فلات بالایی منحنی باعث می‌شود هموگلوبین در ریه تقریباً با اشباع ۹۸٪ اکسیژن بار بزند.",
    noteEn: "The flat upper plateau keeps hemoglobin ~98% saturated inside healthy sea-level lungs.",
  },
  {
    id: "bohr",
    labelFa: "عضلهٔ فعال (اثر بور · اسیدی)",
    labelEn: "Active Muscle (Bohr Shift)",
    spo2Text: "More O2 Released!",
    p50Text: "Right Shift · P50 = 34",
    curveD: "M 54 152 C 110 150, 146 96, 198 66 C 248 48, 310 42, 382 40",
    dotX: 162,
    dotY: 94,
    color: "#fb7185",
    noteFa: "گرما و CO2 عضله منحنی را به راست می‌برد تا هموگلوبین اکسیژن بیشتری دقیقاً آنجا رها کند.",
    noteEn: "Heat, CO2, and lower pH shift the curve right so hemoglobin unloads extra O2 to muscle.",
  },
  {
    id: "altitude",
    labelFa: "ارتفاع ۳۵۰۰ متر (کوهستان)",
    labelEn: "High Altitude (3,500m)",
    spo2Text: "SpO2: ~88% (PaO2 55)",
    p50Text: "Hypobaric Drop",
    curveD: "M 54 152 C 92 148, 118 82, 168 56 C 216 42, 290 38, 382 37",
    dotX: 218,
    dotY: 49,
    color: "#f59e0b",
    noteFa: "در ارتفاع بالا فشار اکسیژن به لبهٔ شیب تند نزدیک می‌شود و اشباع SpO2 افت می‌کند.",
    noteEn: "Lower barometric pressure pushes lungs near the steep cliff, dropping SpO2 to ~88%.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Oxygen-Hemoglobin Sigmoidal Dissociation Curve & Bohr Shift.
 */
export function OxygenHemoglobinExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<OxyMode>("rest");

  const active = OXY_MODES.find((m) => m.id === mode) ?? OXY_MODES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {OXY_MODES.map((m) => (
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
        aria-label={L("منحنی S-شکل اکسیژن-هموگلوبین و اثر بور", "Oxygen-hemoglobin sigmoidal dissociation curve and Bohr effect")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Axes */}
        <line x1="54" y1="30" x2="54" y2="152" stroke="#475569" strokeWidth="1.2" />
        <line x1="54" y1="152" x2="384" y2="152" stroke="#475569" strokeWidth="1.2" />

        {/* 50% & 90% guide lines */}
        <line x1="54" y1="94" x2="382" y2="94" stroke="#334155" strokeDasharray="2 3" />
        <line x1="54" y1="47" x2="382" y2="47" stroke="#10b981" strokeOpacity="0.3" strokeDasharray="3 3" />

        {/* Y-axis ticks */}
        <g direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="end">
          <text x="48" y="40">100%</text>
          <text x="48" y="51">90%</text>
          <text x="48" y="97">50%</text>
          <text x="48" y="155">0%</text>
        </g>

        {/* X-axis ticks (PaO2 mmHg) */}
        <g direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
          <text x="54" y="166">0</text>
          <text x="136" y="166">25</text>
          <text x="218" y="166">50</text>
          <text x="300" y="166">75</text>
          <text x="374" y="166">100 mmHg</text>
        </g>

        {/* Baseline reference S-curve */}
        <path
          d={OXY_MODES[0].curveD}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1.4"
          strokeOpacity="0.28"
          strokeDasharray="3 3"
        />

        {/* Active curve */}
        <motion.path
          key={active.id}
          d={active.curveD}
          fill="none"
          stroke={active.color}
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0.2, opacity: 0.5 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Operating point marker */}
        <motion.circle
          cx={active.dotX}
          cy={active.dotY}
          r="5.5"
          fill={active.color}
          stroke="#0d1320"
          strokeWidth="1.6"
          animate={{ cx: active.dotX, cy: active.dotY }}
          transition={{ type: "spring", stiffness: 150, damping: 16 }}
        />

        {/* Readout badges inside bottom-right blank space */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="214" y="102" width="164" height="20" rx="4" fill="#131c2e" stroke={active.color} strokeOpacity="0.65" />
          <text x="296" y="115" textAnchor="middle" fill={active.color} fontSize="8.5" fontWeight="700">
            {active.spo2Text}
          </text>
          <rect x="214" y="126" width="164" height="19" rx="4" fill="#131c2e" stroke="#334155" />
          <text x="296" y="138.5" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="600">
            {active.p50Text}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
