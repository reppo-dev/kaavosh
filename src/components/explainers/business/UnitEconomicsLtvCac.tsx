"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type Scenario = "healthy" | "slow" | "underwater";

const SCENARIOS: {
  id: Scenario;
  labelFa: string;
  labelEn: string;
  cac: number;
  ltv: number;
  ratio: string;
  payback: string;
  badge: string;
  color: string;
  cacW: number;
  ltvW: number;
  paybackX: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "healthy",
    labelFa: "سالم ۴:۱ (بازگشت ۹ ماه)",
    labelEn: "Healthy 4:1 (9m payback)",
    cac: 600,
    ltv: 2400,
    ratio: "4.0 : 1",
    payback: "9 mo",
    badge: "SCALABLE",
    color: "#10b981",
    cacW: 52,
    ltvW: 208,
    paybackX: 112,
    noteFa: "نسبت ۴:۱ و بازگشت CAC در ۹ ماه یعنی هر مشتری با سود ناخالص بالا رشد را تغذیه می‌کند.",
    noteEn: "A 4:1 ratio with 9-month payback lets gross profit recycle rapidly into scalable growth.",
  },
  {
    id: "slow",
    labelFa: "بازگشت کند (۲۶ ماه)",
    labelEn: "Slow Payback (26m cash trough)",
    cac: 1800,
    ltv: 3600,
    ratio: "2.0 : 1",
    payback: "26 mo",
    badge: "CASH TRAP",
    color: "#f59e0b",
    cacW: 118,
    ltvW: 208,
    paybackX: 214,
    noteFa: "حتی با LTV مثبت، بازگشت ۲۶ماههٔ CAC هنگام رشد سریع نقدینگی شرکت را می‌بلعد.",
    noteEn: "Even with positive LTV, waiting 26 months to recover CAC drains cash as you scale.",
  },
  {
    id: "underwater",
    labelFa: "زیان‌ده ۰٫۸:۱ (تلهٔ رشد)",
    labelEn: "Underwater 0.8:1 (Loss per user)",
    cac: 1200,
    ltv: 960,
    ratio: "0.8 : 1",
    payback: "Never",
    badge: "UNPROFITABLE",
    color: "#fb7185",
    cacW: 168,
    ltvW: 134,
    paybackX: 248,
    noteFa: "وقتی LTV کمتر از CAC باشد، جذب هر مشتری جدید زیان کل را سریع‌تر بزرگ می‌کند!",
    noteEn: "When LTV < CAC, every new customer destroys cash—scaling ads accelerates failure.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Unit Economics: LTV vs CAC & Payback Period.
 */
export function UnitEconomicsLtvCacExplainer() {
  const { L } = useExplainerLocale();
  const [scenario, setScenario] = useState<Scenario>("healthy");
  const active = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScenario(s.id)}
            aria-pressed={scenario === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              scenario === s.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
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
        aria-label={L("نمودار اقتصاد واحد: مقایسه LTV، CAC و دوره بازگشت هزینه جذب", "Unit economics visual comparing LTV, CAC, and payback period")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left Bar Comparison Panel */}
        <g direction="ltr" fontFamily="monospace">
          <text x="34" y="34" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            CAC (UPFRONT ACQUISITION COST)
          </text>
          <rect x="34" y="42" width="218" height="22" rx="5" fill="#161f33" />
          <rect
            x="34"
            y="42"
            width={active.cacW}
            height="22"
            rx="5"
            fill="#f43f5e"
            fillOpacity="0.85"
            className="transition-all duration-300"
          />
          <text x={42 + active.cacW} y="56" fontSize="9" fontWeight="700" fill="#fda4af" className="transition-all duration-300">
            ${active.cac}
          </text>

          <text x="34" y="84" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            GROSS-MARGIN LTV (LIFETIME PROFIT)
          </text>
          <rect x="34" y="92" width="218" height="22" rx="5" fill="#161f33" />
          <rect
            x="34"
            y="92"
            width={active.ltvW}
            height="22"
            rx="5"
            fill={active.color}
            fillOpacity="0.88"
            className="transition-all duration-300"
          />
          <text
            x={Math.min(218, 40 + active.ltvW)}
            y="106"
            fontSize="9"
            fontWeight="700"
            fill={active.ltvW > 170 ? "#06221a" : "#e2e8f0"}
            textAnchor={active.ltvW > 170 ? "end" : "start"}
          >
            ${active.ltv}
          </text>

          {/* Payback Timeline Bar */}
          <text x="34" y="136" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            CAC PAYBACK TIMELINE (MONTHS)
          </text>
          <line x1="34" y1="154" x2="252" y2="154" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <line
            x1="34"
            y1="154"
            x2={active.paybackX}
            y2="154"
            stroke={active.color}
            strokeWidth="3.5"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          {/* Target 12m tick */}
          <line x1="126" y1="145" x2="126" y2="163" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
          <text x="126" y="173" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
            12m target
          </text>
          <text x="34" y="173" fontSize="7.5" fill="#64748b">
            0m
          </text>
          <text x="252" y="173" fontSize="7.5" fill="#64748b" textAnchor="end">
            36m
          </text>
          <circle
            cx={active.paybackX}
            cy="154"
            r="5.5"
            fill={active.color}
            stroke="#0d1320"
            strokeWidth="2"
            className="transition-all duration-300"
          />
        </g>

        {/* Right KPI Readout Card */}
        <rect x="272" y="26" width="118" height="146" rx="8" fill="#111827" stroke="#243047" strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="331" y="45" fontSize="8" fontWeight="700" fill="#94a3b8">
            LTV : CAC RATIO
          </text>
          <text x="331" y="72" fontSize="20" fontWeight="800" fill={active.color}>
            {active.ratio}
          </text>
          <rect
            x="286"
            y="82"
            width="90"
            height="17"
            rx="8.5"
            fill={active.color}
            fillOpacity="0.18"
            stroke={active.color}
            strokeWidth="1"
          />
          <text x="331" y="93.5" fontSize="7.5" fontWeight="700" fill={active.color}>
            {active.badge}
          </text>
          <line x1="286" y1="112" x2="376" y2="112" stroke="#1e293b" strokeWidth="1" />
          <text x="331" y="128" fontSize="8" fill="#94a3b8">
            PAYBACK PERIOD
          </text>
          <text x="331" y="146" fontSize="13" fontWeight="800" fill="#f8fafc">
            {active.payback}
          </text>
          <text x="331" y="162" fontSize="7" fill="#64748b">
            Benchmark ≥ 3:1
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
