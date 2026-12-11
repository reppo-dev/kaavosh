"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type PidPreset = "p_only" | "underdamped" | "tuned" | "overdamped";

const MODES: {
  id: PidPreset;
  labelFa: string;
  labelEn: string;
  gains: string;
  overshoot: string;
  ssError: string;
  settling: string;
  path: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "p_only",
    labelFa: "فقط P (خطای ماندگار)",
    labelEn: "P-Only (Offset)",
    gains: "Kp=2  Ki=0  Kd=0",
    overshoot: "4%",
    ssError: "−14% OFFSET",
    settling: "0.9 s",
    path: "M46 150 Q78 88 124 94 T224 94",
    color: "#f59e0b",
    noteFa: "بدون جملهٔ انتگرال (I)، در برابر گرانش یا اصطکاک خطای ماندگار (Steady-State Error) باقی می‌ماند.",
    noteEn: "Without Integral (I), gravity or friction leaves a permanent steady-state offset below target.",
  },
  {
    id: "underdamped",
    labelFa: "Kp خیلی زیاد (نوسانی)",
    labelEn: "Too High Kp (Ringing)",
    gains: "Kp=9  Ki=2  Kd=0",
    overshoot: "+42% RING!",
    ssError: "0%",
    settling: "2.8 s (SLOW)",
    path: "M46 150 Q62 36 78 52 T112 108 T146 62 T180 92 T224 78",
    color: "#f43f5e",
    noteFa: "بهرهٔ تناسبی زیاد بدون میرایی D باعث پرش شدید (Overshoot) و نوسان طولانی دور هدف می‌شود.",
    noteEn: "Excessive Kp without Derivative damping causes violent overshoot and lingering oscillation.",
  },
  {
    id: "tuned",
    labelFa: "PID تنظیم‌شده (بهینه)",
    labelEn: "Tuned PID (Crisp)",
    gains: "Kp=5  Ki=1.2 Kd=1.4",
    overshoot: "+3% CLEAN",
    ssError: "0.0%",
    settling: "0.45 s",
    path: "M46 150 Q66 72 92 75 T140 78 L224 78",
    color: "#84cc16",
    noteFa: "تعادل P سریع، D ترمزگیر و I دقیق: کمترین زمان نشست، بدون نوسان و خطای ماندگار دقیقاً صفر.",
    noteEn: "Balanced P, braking D, and clean I hit the setpoint fast with minimal overshoot and zero error.",
  },
  {
    id: "overdamped",
    labelFa: "بیش‌میرا (تنبل)",
    labelEn: "Overdamped (Sluggish)",
    gains: "Kp=1.5 Ki=0.3 Kd=3",
    overshoot: "0%",
    ssError: "0.0%",
    settling: "2.1 s",
    path: "M46 150 Q104 102 164 84 L224 79",
    color: "#38bdf8",
    noteFa: "میرایی زیاد هیچ Overshootی ندارد اما پاسخ کند است؛ مناسب کوره‌های حرارتی یا سیستم‌های حساس.",
    noteEn: "Heavy damping avoids all overshoot at the price of slow settling—great when overshoot is forbidden.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Closed-Loop PID Step Response (Overshoot, Settling & Steady-State Error).
 */
export function PidControlLoopResponseExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<PidPreset>("tuned");
  const active = MODES.find((m) => m.id === mode) ?? MODES[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === m.id
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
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
        aria-label={L("نمودار پاسخ پلهٔ کنترلر PID و مقایسهٔ Overshoot و خطای ماندگار", "PID step response curve comparing overshoot, settling time, and steady-state error")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Step Response Plot */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="210" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            STEP RESPONSE
          </text>
          <text x="230" y="36" fontSize="6.2" fontWeight="800" fill={active.color} textAnchor="end">
            {active.gains}
          </text>

          {/* Axes */}
          <line x1="46" y1="46" x2="46" y2="152" stroke="#475569" strokeWidth="1.2" />
          <line x1="46" y1="152" x2="226" y2="152" stroke="#475569" strokeWidth="1.2" />

          {/* Setpoint dashed line */}
          <line x1="46" y1="78" x2="226" y2="78" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.75" />
          <text x="224" y="73" fontSize="6.2" fontWeight="700" fill="#e2e8f0" textAnchor="end">
            SETPOINT (TARGET)
          </text>

          {/* Active curve */}
          <path d={active.path} fill="none" stroke={active.color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

          <text x="224" y="164" fontSize="6.2" fill="#94a3b8" textAnchor="end">
            TIME (t)
          </text>
        </g>

        {/* Right: Metrics */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="248" y="22" width="144" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="256" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            LOOP METRICS
          </text>

          <rect x="258" y="48" width="124" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="266" y="60" fontSize="6" fill="#94a3b8">
            OVERSHOOT
          </text>
          <text x="374" y="73" fontSize="8" fontWeight="800" fill={active.color} textAnchor="end">
            {active.overshoot}
          </text>

          <rect x="258" y="88" width="124" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="266" y="100" fontSize="6" fill="#94a3b8">
            STEADY-STATE ERROR
          </text>
          <text x="374" y="113" fontSize="8" fontWeight="800" fill="#f8fafc" textAnchor="end">
            {active.ssError}
          </text>

          <rect x="258" y="128" width="124" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="266" y="140" fontSize="6" fill="#94a3b8">
            SETTLING TIME
          </text>
          <text x="374" y="153" fontSize="8" fontWeight="800" fill="#38bdf8" textAnchor="end">
            {active.settling}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
