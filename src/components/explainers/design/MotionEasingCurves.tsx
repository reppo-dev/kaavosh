"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type CurveKey = "linear" | "easeOut" | "spring";

const CURVES: {
  id: CurveKey;
  labelFa: string;
  labelEn: string;
  path: string;
  color: string;
  spec: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "linear",
    labelFa: "خطی و رباتیک (Linear)",
    labelEn: "Linear (Robotic)",
    path: "M 54 148 L 214 48",
    color: "#fb7185",
    spec: "cubic-bezier(0, 0, 1, 1)",
    noteFa: "سرعت ثابت بدون شتاب‌گیری و ترمز، حس خشک و ماشینی می‌دهد (فقط برای چرخش مداوم).",
    noteEn: "Constant speed with abrupt start and stop feels mechanical—only suited for looping spinners.",
  },
  {
    id: "easeOut",
    labelFa: "نرم و تیز UI (Ease-Out)",
    labelEn: "Ease-Out (Crisp UI)",
    path: "M 54 148 C 76 62, 114 48, 214 48",
    color: "#38bdf8",
    spec: "cubic-bezier(0.16, 1, 0.3, 1)",
    noteFa: "شروع سریع و توقف نرم: بهترین انتخاب برای بازشدن منوها، کارت‌ها و مودال‌ها.",
    noteEn: "Fast launch into a silky glide—ideal for entering drawers, menus, and dialogs.",
  },
  {
    id: "spring",
    labelFa: "فیزیک فنر (Spring)",
    labelEn: "Spring Physics",
    path: "M 54 148 C 82 40, 118 32, 146 54 C 166 64, 184 44, 214 48",
    color: "#34d399",
    spec: "stiffness: 260, damping: 18",
    noteFa: "فیزیک فنر سرعت ژست کاربر را حفظ می‌کند و در صورت تغییر مسیر، بی‌وقفه جهت عوض می‌کند.",
    noteEn: "Spring physics preserves gesture velocity and stays naturally interruptible mid-flight.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Motion Curves: Linear vs Ease-Out vs Interruptible Spring Physics.
 */
export function MotionEasingCurvesExplainer() {
  const { L } = useExplainerLocale();
  const [curve, setCurve] = useState<CurveKey>("easeOut");
  const [replay, setReplay] = useState(0);
  const active = CURVES.find((c) => c.id === curve) ?? CURVES[1];

  const handleSelect = (id: CurveKey) => {
    setCurve(id);
    setReplay((r) => r + 1);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CURVES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleSelect(c.id)}
            aria-pressed={curve === c.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              curve === c.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(c.labelFa, c.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار مقایسه منحنی‌های حرکت خطی، Ease-Out و فیزیک فنر", "Motion easing curve comparison: Linear, Ease-Out, and Spring Physics")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Time vs Progress Graph */}
        <g direction="ltr">
          <rect x="44" y="34" width="180" height="126" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          {/* Grid guides */}
          <line x1="54" y1="48" x2="214" y2="48" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="54" y1="98" x2="214" y2="98" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="54" y1="148" x2="214" y2="148" stroke="#334155" strokeWidth="1.2" />
          <line x1="54" y1="42" x2="54" y2="148" stroke="#334155" strokeWidth="1.2" />

          {/* Ghost linear reference */}
          <path d="M 54 148 L 214 48" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />

          {/* Active animated curve */}
          <motion.path
            key={`${curve}-${replay}`}
            d={active.path}
            fill="none"
            stroke={active.color}
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          />

          <text x="134" y="172" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
            TIME (0 → 300ms)
          </text>
        </g>

        {/* Right: Live Motion Track Simulation */}
        <g direction="ltr">
          <rect x="240" y="34" width="148" height="126" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="314" y="52" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
            LIVE MOTION TRACK
          </text>

          {/* Horizontal rail */}
          <line x1="258" y1="96" x2="370" y2="96" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <circle cx="258" cy="96" r="3" fill="#64748b" />
          <circle cx="370" cy="96" r="3" fill="#64748b" />

          {/* Moving puck */}
          <motion.circle
            key={`puck-${curve}-${replay}`}
            cx={258}
            cy={96}
            r="11"
            fill={active.color}
            initial={{ cx: 258 }}
            animate={{ cx: 370 }}
            transition={
              curve === "linear"
                ? { duration: 0.9, ease: "linear" }
                : curve === "easeOut"
                  ? { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                  : { type: "spring", stiffness: 170, damping: 12 }
            }
          />

          {/* Spec pill */}
          <rect x="248" y="128" width="132" height="20" rx="4" fill="#1e293b" stroke={active.color} strokeOpacity="0.6" strokeWidth="1" />
          <text x="314" y="141" fontFamily="monospace" fontSize="7" fontWeight="700" fill={active.color} textAnchor="middle">
            {active.spec}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
