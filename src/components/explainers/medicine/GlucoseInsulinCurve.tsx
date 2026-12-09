"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type MealKey = "refined" | "balanced" | "resistant";

const MEALS: {
  id: MealKey;
  labelFa: string;
  labelEn: string;
  peakText: string;
  insulinText: string;
  glucoseD: string;
  insulinD: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "refined",
    labelFa: "قند ساده (نوشابه/شیرینی)",
    labelEn: "Refined Sugar",
    peakText: "Peak: 175 mg/dL",
    insulinText: "Sharp Spike → Crash",
    glucoseD: "M 54 128 Q 92 40, 128 52 Q 178 136, 224 146 Q 290 132, 382 128",
    insulinD: "M 54 144 Q 104 72, 146 66 Q 204 122, 260 140 L 382 144",
    color: "#fb7185",
    noteFa: "جهش سریع گلوکز و ترشح تند انسولین باعث افت ناگهانی قند و گرسنگی زودهنگام می‌شود.",
    noteEn: "Rapid glucose spike triggers a steep insulin surge followed by a reactive energy dip.",
  },
  {
    id: "balanced",
    labelFa: "وعده متعادل (فیبر+پروتئین)",
    labelEn: "Balanced (Fiber+Protein)",
    peakText: "Peak: 122 mg/dL",
    insulinText: "Smooth Curve",
    glucoseD: "M 54 128 Q 130 92, 186 98 Q 260 116, 382 126",
    insulinD: "M 54 144 Q 142 114, 206 118 Q 280 134, 382 142",
    color: "#10b981",
    noteFa: "فیبر و پروتئین تخلیهٔ معده را کُند کرده و منحنی قند و انسولین را آرام و پایدار نگه می‌دارند.",
    noteEn: "Fiber and protein slow digestion, producing a gentle, steady glucose and insulin curve.",
  },
  {
    id: "resistant",
    labelFa: "مقاومت به انسولین",
    labelEn: "Insulin Resistance",
    peakText: "Peak: 195+ mg/dL",
    insulinText: "2–3× High Insulin",
    glucoseD: "M 54 114 Q 124 38, 192 48 Q 280 68, 382 88",
    insulinD: "M 54 124 Q 128 46, 210 52 Q 296 70, 382 96",
    color: "#f59e0b",
    noteFa: "در مقاومت به انسولین، پانکراس انسولین زیادی می‌سازد اما قند ساعت‌ها بالا می‌ماند.",
    noteEn: "In insulin resistance, the pancreas over-secretes insulin while glucose stays elevated.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Post-Meal Glucose & Insulin Response Curves (0–3h).
 */
export function GlucoseInsulinCurveExplainer() {
  const { L } = useExplainerLocale();
  const [meal, setMeal] = useState<MealKey>("balanced");

  const active = MEALS.find((m) => m.id === meal) ?? MEALS[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MEALS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMeal(m.id)}
            aria-pressed={meal === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              meal === m.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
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
        aria-label={L("منحنی قند خون و انسولین پس از وعده غذایی", "3-hour post-meal glucose and insulin response curves")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Healthy target band (80..140 mg/dL) */}
        <rect x="54" y="84" width="328" height="52" fill="#10b981" fillOpacity="0.08" />
        <line x1="54" y1="84" x2="382" y2="84" stroke="#10b981" strokeOpacity="0.3" strokeDasharray="3 3" />

        {/* Axes */}
        <line x1="54" y1="32" x2="54" y2="154" stroke="#475569" strokeWidth="1.2" />
        <line x1="54" y1="154" x2="384" y2="154" stroke="#475569" strokeWidth="1.2" />

        {/* Y-axis ticks */}
        <g direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="end">
          <text x="48" y="42">200</text>
          <text x="48" y="87">140</text>
          <text x="48" y="131">90</text>
          <text x="48" y="156">60</text>
        </g>

        {/* X-axis ticks */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="54" y="168">Meal (0m)</text>
          <text x="163" y="168">+60m</text>
          <text x="272" y="168">+120m</text>
          <text x="380" y="168">+180m</text>
        </g>

        {/* Insulin dashed curve */}
        <motion.path
          key={`${active.id}-ins`}
          d={active.insulinD}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.95 }}
          transition={{ duration: 0.55 }}
        />

        {/* Glucose solid curve */}
        <motion.path
          key={`${active.id}-glu`}
          d={active.glucoseD}
          fill="none"
          stroke={active.color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.55 }}
        />

        {/* Legend & readout */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="64" y="19" width="144" height="20" rx="4" fill="#131c2e" stroke={active.color} strokeOpacity="0.65" />
          <text x="136" y="32" textAnchor="middle" fill={active.color} fontSize="8.5" fontWeight="700">
            {active.peakText}
          </text>
          <rect x="216" y="19" width="160" height="20" rx="4" fill="#131c2e" stroke="#38bdf8" strokeOpacity="0.55" />
          <text x="296" y="32" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontWeight="600">
            --- Insulin: {active.insulinText}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
