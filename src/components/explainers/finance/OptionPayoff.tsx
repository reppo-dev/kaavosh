"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type StratKey = "long-call" | "long-put" | "covered-call";

const STRATEGIES: {
  id: StratKey;
  labelFa: string;
  labelEn: string;
  payoffPath: string;
  breakevenX: number;
  breakevenLabel: string;
  maxLoss: string;
  maxGain: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "long-call",
    labelFa: "خرید اختیار خرید (Long Call)",
    labelEn: "Long Call",
    payoffPath: "M 54 128 L 210 128 L 366 36",
    breakevenX: 244,
    breakevenLabel: "BE $105",
    maxLoss: "Max Loss: −$5",
    maxGain: "Max Gain: Unlimited",
    color: "#10b981",
    noteFa: "زیان به پرمیوم ۵$ محدود است؛ اما بالای نقطه سربه‌سر ۱۰۵$، سود نامحدود می‌شود.",
    noteEn: "Loss is capped at the $5 premium, while upside above $105 breakeven is uncapped.",
  },
  {
    id: "long-put",
    labelFa: "خرید اختیار فروش (Long Put)",
    labelEn: "Long Put",
    payoffPath: "M 54 36 L 210 128 L 366 128",
    breakevenX: 176,
    breakevenLabel: "BE $95",
    maxLoss: "Max Loss: −$5",
    maxGain: "Max Gain: $95",
    color: "#38bdf8",
    noteFa: "بیمهٔ سبد سهام: با افت قیمت زیر ۹۵$، ارزش اختیار فروش رشد کرده و ضرر را جبران می‌کند.",
    noteEn: "Portfolio insurance: below $95, put payoff rises to cushion market sell-offs.",
  },
  {
    id: "covered-call",
    labelFa: "اختیار خرید پوششی (Covered Call)",
    labelEn: "Covered Call",
    payoffPath: "M 54 156 L 210 66 L 366 66",
    breakevenX: 176,
    breakevenLabel: "BE $95",
    maxLoss: "Stock Downside −$5",
    maxGain: "Capped: +$10",
    color: "#f59e0b",
    noteFa: "درآمد پرمیوم در بازار خنثی می‌گیرید، در عوض سقف سودتان در رشد شدید محدود می‌شود.",
    noteEn: "Collects premium income in flat markets in exchange for capping upside rallies.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Option Payoff Hockey-Stick Diagrams (Long Call / Long Put / Covered Call).
 */
export function OptionPayoffExplainer() {
  const { L } = useExplainerLocale();
  const [strat, setStrat] = useState<StratKey>("long-call");

  const active = STRATEGIES.find((s) => s.id === strat) ?? STRATEGIES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STRATEGIES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStrat(s.id)}
            aria-pressed={strat === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              strat === s.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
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
        aria-label={L("نمودار سود و زیان اختیار معامله در سررسید", "Option expiration payoff hockey-stick diagram")}
      >
        <rect x="20" y="12" width="380" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Zero P&L horizontal line */}
        <line x1="48" y1="106" x2="376" y2="106" stroke="#64748b" strokeWidth="1.3" />
        {/* Strike K = $100 vertical dashed line */}
        <line x1="210" y1="24" x2="210" y2="168" stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />

        <g direction="ltr" fontFamily="monospace" fontSize="8">
          <text x="38" y="109" textAnchor="end" fill="#94a3b8">$0</text>
          <text x="38" y="44" textAnchor="end" fill="#10b981">+P&amp;L</text>
          <text x="38" y="156" textAnchor="end" fill="#fb7185">−P&amp;L</text>
          <text x="210" y="179" textAnchor="middle" fill="#cbd5e1" fontWeight="700">Strike K = $100</text>
        </g>

        {/* Animated payoff curve */}
        <motion.path
          key={`opt-${active.id}`}
          d={active.payoffPath}
          fill="none"
          stroke={active.color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7 }}
        />

        {/* Breakeven marker */}
        <circle cx={active.breakevenX} cy="106" r="4.8" fill="#ffffff" stroke={active.color} strokeWidth="2" />
        <g direction="ltr">
          <text
            x={active.breakevenX}
            y="95"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            {active.breakevenLabel}
          </text>

          {/* Max loss / gain badge */}
          <rect x="252" y="140" width="136" height="36" rx="6" fill="#121826" stroke={active.color} strokeWidth="1.1" />
          <text x="260" y="154" fill="#fca5a5" fontSize="8" fontFamily="monospace">{active.maxLoss}</text>
          <text x="260" y="168" fill="#6ee7b7" fontSize="8" fontFamily="monospace">{active.maxGain}</text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
