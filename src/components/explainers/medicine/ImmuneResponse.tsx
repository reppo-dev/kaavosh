"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type PhaseKey = "innate" | "primary" | "secondary";

const PHASES: {
  id: PhaseKey;
  labelFa: string;
  labelEn: string;
  speedBadge: string;
  peakBadge: string;
  color: string;
  curveD: string;
  peakX: number;
  peakY: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "innate",
    labelFa: "ایمنی ذاتی (۰–۱۲ ساعت)",
    labelEn: "Innate (0–12h)",
    speedBadge: "0–12h · Non-specific",
    peakBadge: "Cytokines + Fever",
    color: "#f59e0b",
    curveD: "M 52 152 Q 86 112, 118 118 T 210 144 L 382 150",
    peakX: 98,
    peakY: 114,
    noteFa: "خط اول سریع (تب، ماکروفاژ، سایتوکاین) مهاجم را مهار می‌کند تا ایمنی اختصاصی آماده شود.",
    noteEn: "Fast non-specific defense buys time while adaptive lymphocytes decode the pathogen.",
  },
  {
    id: "primary",
    labelFa: "پاسخ اولیه (روز ۷–۱۴)",
    labelEn: "Primary Adaptive (Day 7–14)",
    speedBadge: "Lag: 5–10 days",
    peakBadge: "IgM → IgG + Memory",
    color: "#38bdf8",
    curveD: "M 52 152 L 132 150 Q 186 146, 224 94 Q 258 64, 296 98 T 382 132",
    peakX: 256,
    peakY: 75,
    noteFa: "در برخورد اول، سلول‌های B و T یک هفته زمان می‌برند تا آنتی‌بادی اختصاصی و خاطره بسازند.",
    noteEn: "First encounter takes ~1 week to ramp antibodies, then leaves lasting memory cells.",
  },
  {
    id: "secondary",
    labelFa: "پاسخ ثانویه / واکسن (روز ۱–۳)",
    labelEn: "Secondary / Vaccine (Day 1–3)",
    speedBadge: "Fast: 24–72 hours",
    peakBadge: "10–100× IgG Surge",
    color: "#10b981",
    curveD: "M 52 152 Q 84 144, 112 50 Q 134 30, 174 44 T 382 72",
    peakX: 136,
    peakY: 36,
    noteFa: "سلول‌های خاطره‌ای ظرف ۱ تا ۳ روز موج عظیم آنتی‌بادی IgG می‌فرستند و بیماری را خنثی می‌کنند.",
    noteEn: "Memory B & T cells unleash a massive IgG surge in 1–3 days, often blocking illness.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Innate vs Primary Adaptive vs Secondary Memory Immune Response.
 */
export function ImmuneResponseExplainer() {
  const { L } = useExplainerLocale();
  const [phase, setPhase] = useState<PhaseKey>("secondary");

  const active = PHASES.find((p) => p.id === phase) ?? PHASES[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PHASES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPhase(p.id)}
            aria-pressed={phase === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              phase === p.id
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
        aria-label={L("مقایسه سرعت و قدرت ایمنی ذاتی، پاسخ اولیه و پاسخ خاطره‌ای", "Innate vs primary adaptive vs secondary immune memory response")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Axes */}
        <line x1="52" y1="30" x2="52" y2="152" stroke="#475569" strokeWidth="1.2" />
        <line x1="52" y1="152" x2="384" y2="152" stroke="#475569" strokeWidth="1.2" />

        {/* Protection threshold dashed line */}
        <line x1="52" y1="90" x2="382" y2="90" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="4 3" />
        <text x="330" y="102" textAnchor="middle" fill="#6ee7b7" fontSize="7.8">
          {L("آستانهٔ محافظت", "Protective Threshold")}
        </text>

        {/* Ghost background curves for visual comparison */}
        {PHASES.map((p) =>
          p.id !== active.id ? (
            <path
              key={p.id}
              d={p.curveD}
              fill="none"
              stroke={p.color}
              strokeWidth="1.3"
              strokeOpacity="0.22"
              strokeDasharray="3 3"
            />
          ) : null,
        )}

        {/* Active curve */}
        <motion.path
          key={active.id}
          d={active.curveD}
          fill="none"
          stroke={active.color}
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0.1, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />

        {/* Peak dot */}
        <motion.circle
          cx={active.peakX}
          cy={active.peakY}
          r="5"
          fill={active.color}
          stroke="#0d1320"
          strokeWidth="1.6"
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
        />

        {/* X-axis timeline */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="52" y="167">Day 0</text>
          <text x="134" y="167">Day 3</text>
          <text x="216" y="167">Day 7</text>
          <text x="298" y="167">Day 14</text>
          <text x="374" y="167">Day 28</text>
        </g>

        {/* Y-axis label */}
        <text x="32" y="94" textAnchor="middle" fill="#94a3b8" fontSize="8" transform="rotate(-90 32 94)">
          {L("شدت پاسخ / آنتی‌بادی", "Antibody / Response")}
        </text>

        {/* Readout badges in single top row clear of the curve */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="164" y="17" width="118" height="19" rx="4" fill="#131c2e" stroke={active.color} strokeOpacity="0.65" />
          <text x="223" y="29.5" textAnchor="middle" fill={active.color} fontSize="7.8" fontWeight="700">
            {active.speedBadge}
          </text>
          <rect x="288" y="17" width="102" height="19" rx="4" fill="#131c2e" stroke="#334155" />
          <text x="339" y="29.5" textAnchor="middle" fill="#e2e8f0" fontSize="7.6" fontWeight="600">
            {active.peakBadge}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
