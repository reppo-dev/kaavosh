"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type RegimeKey = "normal" | "flat" | "inverted";

const REGIMES: {
  id: RegimeKey;
  labelFa: string;
  labelEn: string;
  color: string;
  spread: string;
  points: { x: number; y: number; tenor: string; rate: string }[];
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "normal",
    labelFa: "عادی (رونق)",
    labelEn: "Normal (Expansion)",
    color: "#10b981",
    spread: "+1.40% (10Y − 2Y)",
    points: [
      { x: 74, y: 140, tenor: "3M", rate: "2.8%" },
      { x: 162, y: 122, tenor: "2Y", rate: "3.4%" },
      { x: 266, y: 80, tenor: "10Y", rate: "4.8%" },
      { x: 358, y: 64, tenor: "30Y", rate: "5.2%" },
    ],
    noteFa: "حالت سالم: سررسید بلندمدت بازده بالاتری می‌دهد چون سرمایه‌گذار برای قفل کردن پول، صرف زمان می‌خواهد.",
    noteEn: "Healthy expansion: longer maturities pay higher yields to compensate for time and inflation risk.",
  },
  {
    id: "flat",
    labelFa: "مسطح (گذار)",
    labelEn: "Flat (Transition)",
    color: "#f59e0b",
    spread: "+0.05% (10Y − 2Y)",
    points: [
      { x: 74, y: 98, tenor: "3M", rate: "4.4%" },
      { x: 162, y: 94, tenor: "2Y", rate: "4.5%" },
      { x: 266, y: 92, tenor: "10Y", rate: "4.55%" },
      { x: 358, y: 90, tenor: "30Y", rate: "4.6%" },
    ],
    noteFa: "بانک مرکزی نرخ کوتاه‌مدت را بالا برده و بازار منتظر کند شدن رشد اقتصادی است.",
    noteEn: "Central bank hikes lift short rates while long-term growth expectations cool — flattening the curve.",
  },
  {
    id: "inverted",
    labelFa: "معکوس (هشدار رکود)",
    labelEn: "Inverted (Recession Signal)",
    color: "#fb7185",
    spread: "−0.90% (10Y < 2Y)",
    points: [
      { x: 74, y: 56, tenor: "3M", rate: "5.4%" },
      { x: 162, y: 68, tenor: "2Y", rate: "5.0%" },
      { x: 266, y: 108, tenor: "10Y", rate: "4.1%" },
      { x: 358, y: 100, tenor: "30Y", rate: "4.3%" },
    ],
    noteFa: "بازده ۲ساله بالاتر از ۱۰ساله رفته است؛ بازار انتظار دارد رکود نزدیک شود و بانک مرکزی مجبور به کاهش نرخ شود.",
    noteEn: "2Y yields exceed 10Y yields — bond markets expect slower growth and future rate cuts, historically preceding recessions.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Sovereign Yield Curve (Normal vs Flat vs Inverted).
 */
export function YieldCurveExplainer() {
  const { L } = useExplainerLocale();
  const [regime, setRegime] = useState<RegimeKey>("normal");

  const active = REGIMES.find((r) => r.id === regime) ?? REGIMES[0];
  const pathD = active.points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {REGIMES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRegime(r.id)}
            aria-pressed={regime === r.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              regime === r.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(r.labelFa, r.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("منحنی بازده اوراق قرضه: عادی، مسطح و معکوس", "Yield curve regimes: normal, flat, and inverted")}
      >
        <rect x="20" y="12" width="380" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Horizontal grid */}
        {[58, 94, 130, 162].map((gy) => (
          <line key={gy} x1="50" y1={gy} x2="380" y2={gy} stroke="#1d283d" strokeWidth="1" strokeDasharray="3 4" />
        ))}

        {/* Axes */}
        <line x1="50" y1="26" x2="50" y2="162" stroke="#475569" strokeWidth="1.4" />
        <line x1="50" y1="162" x2="380" y2="162" stroke="#475569" strokeWidth="1.4" />

        {/* Spread badge */}
        <g direction="ltr">
          <rect x="234" y="20" width="154" height="24" rx="5" fill="#121826" stroke={active.color} strokeWidth="1.2" />
          <text x="311" y="36" textAnchor="middle" fill={active.color} fontSize="9.5" fontWeight="700" fontFamily="monospace">
            {active.spread}
          </text>
          <text x="36" y="60" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">5%</text>
          <text x="36" y="132" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">3%</text>
        </g>

        {/* Animated curve */}
        <motion.path
          key={`yc-${active.id}`}
          d={pathD}
          fill="none"
          stroke={active.color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Points + labels */}
        {active.points.map((p) => (
          <g key={p.tenor} direction="ltr">
            <motion.circle
              key={`${active.id}-${p.tenor}`}
              cx={p.x}
              cy={p.y}
              r="5"
              fill={active.color}
              stroke="#0f172a"
              strokeWidth="1.6"
              initial={{ scale: 0.4 }}
              animate={{ scale: 1 }}
            />
            <text x={p.x} y={p.y - 11} textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="700" fontFamily="monospace">
              {p.rate}
            </text>
            <text x={p.x} y="177" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              {p.tenor}
            </text>
          </g>
        ))}

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
