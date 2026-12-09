"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Progressive Overload Wave, Deload Week & Supercompensation.
 * Toggle between Smart Periodized Wave (with Deload) vs Burnout Straight Grinding.
 */
export function ProgressiveOverloadExplainer() {
  const { L } = useExplainerLocale();
  const [withDeload, setWithDeload] = useState(true);

  const smartPath = "M 38 148 L 90 132 L 142 114 L 194 96 L 246 130 L 298 78 L 350 60 L 386 46";
  const burnoutPath = "M 38 148 L 90 132 L 142 114 L 194 96 L 246 98 L 298 118 L 350 142 L 386 154";
  const smartPoints = [
    { x: 38, y: 148, w: "W1" },
    { x: 90, y: 132, w: "W2" },
    { x: 142, y: 114, w: "W3" },
    { x: 194, y: 96, w: "W4" },
    { x: 246, y: 130, w: "DELOAD" },
    { x: 298, y: 78, w: "W6 ↑" },
    { x: 350, y: 60, w: "W7" },
    { x: 386, y: 46, w: "PR!" },
  ];
  const burnoutPoints = [
    { x: 38, y: 148, w: "W1" },
    { x: 90, y: 132, w: "W2" },
    { x: 142, y: 114, w: "W3" },
    { x: 194, y: 96, w: "W4" },
    { x: 246, y: 98, w: "STALL" },
    { x: 298, y: 118, w: "W6 ↓" },
    { x: 350, y: 142, w: "W7" },
    { x: 386, y: 154, w: "BURNOUT" },
  ];

  const pts = withDeload ? smartPoints : burnoutPoints;
  const strokeColor = withDeload ? "#34d399" : "#fb7185";

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setWithDeload(true)}
          aria-pressed={withDeload}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            withDeload
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("موج هوشمند + هفته دیلود", "Smart Wave + Deload")}
        </button>
        <button
          type="button"
          onClick={() => setWithDeload(false)}
          aria-pressed={!withDeload}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            !withDeload
              ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("فشار بی‌وقفه بدون دیلود", "Grinding Without Deload")}
        </button>
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("منحنی اضافه‌بار تدریجی و سوپرکامپنسیشن", "Progressive overload and supercompensation curve")}
      >
        {/* Plot box */}
        <rect x="24" y="20" width="376" height="156" rx="8" fill="#10131e" stroke="#24293b" />

        {/* Horizontal guidelines */}
        {[56, 94, 132].map((y) => (
          <line key={y} x1="30" y1={y} x2="394" y2={y} stroke="#1c2133" strokeWidth="1" />
        ))}

        {/* Deload shaded column at W5 */}
        {withDeload && (
          <g>
            <rect x="224" y="22" width="44" height="152" fill="#38bdf8" opacity="0.1" />
            <text x="246" y="36" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontWeight="700" fontFamily="monospace">
              DELOAD
            </text>
            <text x="246" y="47" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="monospace">
              -45% VOL
            </text>
          </g>
        )}

        {/* Curve */}
        <motion.path
          key={withDeload ? "smart" : "burnout"}
          d={withDeload ? smartPath : burnoutPath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        {/* Nodes */}
        {pts.map((p, idx) => (
          <g key={`${withDeload}-${idx}`}>
            <motion.circle
              cx={p.x}
              cy={p.y}
              r={idx === 7 || idx === 4 ? "5.2" : "3.8"}
              fill="#12141f"
              stroke={idx === 4 && withDeload ? "#38bdf8" : strokeColor}
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.12 }}
            />
            <text
              x={p.x}
              y="168"
              textAnchor="middle"
              fill={idx === 4 ? (withDeload ? "#7dd3fc" : "#fda4af") : "#8b93ab"}
              fontSize="7.5"
              fontFamily="monospace"
            >
              {p.w}
            </text>
          </g>
        ))}

        {/* Top badge */}
        <rect x="34" y="28" width="132" height="22" rx="5" fill="#12141f" stroke={strokeColor} strokeWidth="1" />
        <text x="100" y="42" textAnchor="middle" fill="#f1f5f9" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          {withDeload ? L("جهش جبرانی (PR)", "Supercompensation") : L("بیش‌تمرینی و افت", "Overreaching / Stall")}
        </text>

        <text x="210" y="202" textAnchor="middle" fill="#9ca3bc" fontSize="8.8">
          {withDeload
            ? L("کاهش ۴۵٪ حجم در هفته ۵ خستگی عصبی را تخلیه می‌کند و رکورد جدید آزاد می‌شود.", "Cutting ~45% volume in Week 5 clears fatigue so hidden strength surfaces as a PR.")
            : L("ادامهٔ فشار حداکثری بدون ریکاوری باعث تجمع خستگی و سقوط عملکرد می‌شود.", "Relentless max intensity accumulates neural debt until strength drops.")}
        </text>
      </svg>
    </div>
  );
}
