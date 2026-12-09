"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type RateKey = "4" | "8" | "12";

const RATES: {
  id: RateKey;
  rate: number;
  doublingYears: number;
  finalCompound: string;
  finalSimple: string;
  color: string;
  curvePath: string;
  simplePath: string;
  endY: number;
  simpleEndY: number;
}[] = [
  {
    id: "4",
    rate: 4,
    doublingYears: 18,
    finalCompound: "$324k",
    finalSimple: "$220k",
    color: "#38bdf8",
    curvePath: "M 52 164 Q 160 156 260 140 T 368 112",
    simplePath: "M 52 164 L 368 134",
    endY: 112,
    simpleEndY: 134,
  },
  {
    id: "8",
    rate: 8,
    doublingYears: 9,
    finalCompound: "$1.01M",
    finalSimple: "$340k",
    color: "#10b981",
    curvePath: "M 52 164 Q 165 152 255 118 T 368 48",
    simplePath: "M 52 164 L 368 118",
    endY: 48,
    simpleEndY: 118,
  },
  {
    id: "12",
    rate: 12,
    doublingYears: 6,
    finalCompound: "$3.00M",
    finalSimple: "$460k",
    color: "#f59e0b",
    curvePath: "M 52 164 Q 175 150 265 102 T 368 24",
    simplePath: "M 52 164 L 368 104",
    endY: 24,
    simpleEndY: 104,
  },
];

/**
 * INTERACTIVE EXPLAINER — Compound Interest & Rule of 72 over 30 years ($100k start).
 */
export function CompoundInterestExplainer() {
  const { L } = useExplainerLocale();
  const [rateKey, setRateKey] = useState<RateKey>("8");

  const active = RATES.find((r) => r.id === rateKey) ?? RATES[1];

  const caption =
    rateKey === "4"
      ? L(
          "با نرخ ۴٪ (قانون ۷۲ ÷ ۴ = ۱۸ سال)، رشد ملایم است اما همچنان از سود ساده جلو می‌زند.",
          "At 4% (Rule of 72: 72 ÷ 4 = 18 yrs to double), compounding stays steady yet still beats simple interest."
        )
      : rateKey === "8"
        ? L(
            "با بازده سالانهٔ ۸٪، سرمایه هر ۹ سال دو برابر می‌شود و در سال ۳۰ به بیش از ۱۰ برابر می‌رسد.",
            "At 8%/yr, capital doubles every 9 years — $100k compounds past $1.01M over 30 years."
          )
        : L(
            "نرخ ۱۲٪ هر ۶ سال سرمایه را دوبرابر می‌کند؛ شیب نمایی در دههٔ سوم معجزهٔ سود روی سود است.",
            "At 12%/yr, capital doubles every 6 years — the steep hockey stick in decade three is interest on interest."
          );

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {RATES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRateKey(r.id)}
            aria-pressed={rateKey === r.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              rateKey === r.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(`${r.rate}٪ سالانه`, `${r.rate}% / yr`)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار سود مرکب در برابر سود ساده و قانون ۷۲", "Compound vs simple interest chart and Rule of 72")}
      >
        {/* Chart canvas */}
        <rect x="22" y="12" width="376" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Horizontal grid lines */}
        {[52, 90, 128, 164].map((gy) => (
          <line key={gy} x1="52" y1={gy} x2="372" y2={gy} stroke="#1d283d" strokeWidth="1" strokeDasharray="3 4" />
        ))}

        {/* Axes */}
        <line x1="52" y1="22" x2="52" y2="164" stroke="#475569" strokeWidth="1.4" />
        <line x1="52" y1="164" x2="372" y2="164" stroke="#475569" strokeWidth="1.4" />

        {/* Year labels (LTR numbers) */}
        <g direction="ltr" fontFamily="monospace" fontSize="8.5" fill="#94a3b8" textAnchor="middle">
          <text x="52" y="177">Y0</text>
          <text x="157" y="177">Y10</text>
          <text x="263" y="177">Y20</text>
          <text x="368" y="177">Y30</text>
          <text x="38" y="166">$100k</text>
        </g>

        {/* Simple interest dashed baseline */}
        <motion.path
          key={`simple-${active.id}`}
          d={active.simplePath}
          fill="none"
          stroke="#64748b"
          strokeWidth="1.8"
          strokeDasharray="5 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Compound curve */}
        <motion.path
          key={`compound-${active.id}`}
          d={active.curvePath}
          fill="none"
          stroke={active.color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />

        {/* End nodes */}
        <motion.circle
          key={`dot-c-${active.id}`}
          cx="368"
          cy={active.endY}
          r="5"
          fill={active.color}
          stroke="#0f172a"
          strokeWidth="1.5"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.65 }}
        />
        <circle cx="368" cy={active.simpleEndY} r="3.5" fill="#94a3b8" />

        {/* Readout badges (LTR) */}
        <g direction="ltr">
          <rect x="64" y="22" width="128" height="44" rx="6" fill="#121826" stroke={active.color} strokeWidth="1.2" />
          <text x="74" y="38" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
            Rule of 72: ~{active.doublingYears} yrs
          </text>
          <text x="74" y="55" fill={active.color} fontSize="11" fontWeight="700" fontFamily="monospace">
            30Y: {active.finalCompound}
          </text>

          <rect x="202" y="22" width="112" height="24" rx="5" fill="#121826" stroke="#475569" strokeWidth="1" />
          <text x="258" y="37" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
            Simple: {active.finalSimple}
          </text>
        </g>

        {/* Bottom caption */}
        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {caption}
        </text>
      </svg>
    </div>
  );
}
