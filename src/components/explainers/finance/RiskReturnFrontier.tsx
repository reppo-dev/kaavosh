"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type PortfolioKey = "single" | "balanced" | "efficient";

const PORTFOLIOS: {
  id: PortfolioKey;
  labelFa: string;
  labelEn: string;
  cx: number;
  cy: number;
  risk: string;
  ret: string;
  sharpe: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "single",
    labelFa: "۱۰۰٪ تک‌سهم",
    labelEn: "100% Single Stock",
    cx: 332,
    cy: 86,
    risk: "σ 28%",
    ret: "9.0%",
    sharpe: "0.21",
    color: "#fb7185",
    noteFa: "تک‌سهم ریسک غیرسیستماتیک بالایی دارد؛ نوسان زیاد است بدون اینکه بازده متناسبی دریافت کنید.",
    noteEn: "Holding one stock exposes you to high idiosyncratic risk without commensurate extra return.",
  },
  {
    id: "balanced",
    labelFa: "سبد ۶۰/۴۰ سهام و اوراق",
    labelEn: "60/40 Stocks & Bonds",
    cx: 174,
    cy: 92,
    risk: "σ 10%",
    ret: "7.4%",
    sharpe: "0.44",
    color: "#38bdf8",
    noteFa: "ترکیب دارایی‌های با همبستگی پایین، نوسان کل سبد را به شدت می‌شکند و افت سرمایه را مهار می‌کند.",
    noteEn: "Blending lowly correlated assets slashes portfolio volatility and cushions drawdowns.",
  },
  {
    id: "efficient",
    labelFa: "سبد بهینه (نسبت شارپ حداکثر)",
    labelEn: "Max-Sharpe Frontier",
    cx: 222,
    cy: 56,
    risk: "σ 13%",
    ret: "10.2%",
    sharpe: "0.55",
    color: "#10b981",
    noteFa: "روی مرز کارا (Efficient Frontier)، به‌ازای هر واحد ریسک، بیشترین بازده اضافی (نسبت شارپ) به دست می‌آید.",
    noteEn: "On the Efficient Frontier, diversification maximizes excess return per unit of risk (Sharpe Ratio).",
  },
];

/**
 * INTERACTIVE EXPLAINER — Risk-Return Efficient Frontier & Diversification.
 */
export function RiskReturnFrontierExplainer() {
  const { L } = useExplainerLocale();
  const [selected, setSelected] = useState<PortfolioKey>("efficient");

  const active = PORTFOLIOS.find((p) => p.id === selected) ?? PORTFOLIOS[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PORTFOLIOS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelected(p.id)}
            aria-pressed={selected === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              selected === p.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(p.labelFa, p.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("مرز کارا، نسبت شارپ و نمودار ریسک در برابر بازده", "Efficient frontier risk vs return diagram")}
      >
        <rect x="20" y="12" width="380" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Axes */}
        <line x1="60" y1="26" x2="60" y2="162" stroke="#475569" strokeWidth="1.4" />
        <line x1="60" y1="162" x2="378" y2="162" stroke="#475569" strokeWidth="1.4" />

        {/* Axis labels */}
        <text x="34" y="96" textAnchor="middle" fill="#94a3b8" fontSize="8.5" transform="rotate(-90 34 96)">
          {L("بازده مورد انتظار", "Expected Return")}
        </text>
        <text x="220" y="178" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
          {L("ریسک / نوسان (انحراف معیار σ)", "Risk / Volatility (σ)")}
        </text>

        {/* Sub-optimal region curve */}
        <path
          d="M 134 134 Q 108 108 134 86 Q 190 42 330 34"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.65"
          strokeWidth="2.4"
        />

        {/* Capital Allocation Line (tangent to Max-Sharpe) */}
        <line x1="60" y1="140" x2="322" y2="26" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="4 4" />

        {/* Risk-free dot */}
        <circle cx="60" cy="140" r="3.5" fill="#f59e0b" />
        <g direction="ltr">
          <text x="74" y="143" fill="#fde68a" fontSize="8" fontFamily="monospace">Rf 3%</text>
        </g>

        {/* All three portfolio markers */}
        {PORTFOLIOS.map((p) => {
          const isCurrent = p.id === active.id;
          return (
            <g key={p.id}>
              {isCurrent && (
                <motion.circle
                  key={`ring-${p.id}`}
                  cx={p.cx}
                  cy={p.cy}
                  r="11"
                  fill="none"
                  stroke={p.color}
                  strokeWidth="1.5"
                  initial={{ scale: 0.7, opacity: 0.9 }}
                  animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.85, 0.25, 0.85] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
              )}
              <circle
                cx={p.cx}
                cy={p.cy}
                r={isCurrent ? 6 : 4}
                fill={p.color}
                fillOpacity={isCurrent ? 1 : 0.45}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
            </g>
          );
        })}

        {/* Active stats readout */}
        <g direction="ltr">
          <rect x="242" y="106" width="144" height="46" rx="6" fill="#121826" stroke={active.color} strokeWidth="1.2" />
          <text x="252" y="124" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
            Return: {active.ret} | {active.risk}
          </text>
          <text x="252" y="142" fill={active.color} fontSize="10" fontWeight="700" fontFamily="monospace">
            Sharpe Ratio: {active.sharpe}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
