"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type DutyPreset = "d15" | "d50" | "d85" | "d100";

const PRESETS: {
  id: DutyPreset;
  labelFa: string;
  labelEn: string;
  duty: number;
  vAvg: string;
  motorRpm: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "d15",
    labelFa: "۱۵٪ (نور ملایم)",
    labelEn: "15% (Dim / Creep)",
    duty: 15,
    vAvg: "0.75 V",
    motorRpm: "450 RPM",
    color: "#38bdf8",
    noteFa: "در Duty Cycle ۱۵٪ پالس‌ها کوتاه‌اند؛ ولتاژ میانگین ۰.۷۵V و تلفات گرمایی ماسفت ناچیز است.",
    noteEn: "At 15% duty cycle, short pulses average 0.75 V on a 5 V rail with minimal MOSFET heat.",
  },
  {
    id: "d50",
    labelFa: "۵۰٪ (نصف توان)",
    labelEn: "50% (Half Power)",
    duty: 50,
    vAvg: "2.50 V",
    motorRpm: "1500 RPM",
    color: "#84cc16",
    noteFa: "پالس ۵۰٪ دقیقاً نیمی از هر دوره روشن است؛ ولتاژ مؤثر نصف (۲.۵V) و حرکت موتور کاملاً نرم است.",
    noteEn: "50% duty stays HIGH half of every period, delivering smooth half-speed (2.5 V average).",
  },
  {
    id: "d85",
    labelFa: "۸۵٪ (سرعت بالا)",
    labelEn: "85% (High Speed)",
    duty: 85,
    vAvg: "4.25 V",
    motorRpm: "2550 RPM",
    color: "#f59e0b",
    noteFa: "در ۸۵٪ بیشتر دوره روشن است؛ میانگین ۴.۲۵ ولت و مناسب درایو سریع موتور یا نوردهی پرقدرت.",
    noteEn: "At 85% duty, average voltage reaches 4.25 V for high motor speed or bright LED output.",
  },
  {
    id: "d100",
    labelFa: "۱۰۰٪ (تمام‌قدرت DC)",
    labelEn: "100% (Full DC)",
    duty: 100,
    vAvg: "5.00 V",
    motorRpm: "3000 RPM",
    color: "#a855f7",
    noteFa: "در ۱۰۰٪ کلید پیوسته روشن می‌ماند (بدون سوئیچینگ) و کل ۵ ولت منبع مستقیم به بار می‌رسد.",
    noteEn: "At 100% duty, the switch stays locked ON (pure DC) delivering full 5.0 V supply power.",
  },
];

/**
 * INTERACTIVE EXPLAINER — PWM Duty Cycle Waveform & Average Voltage / Motor Speed.
 */
export function PwmDutyCycleSignalsExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<DutyPreset>("d50");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[1];

  // Build 3 clean PWM cycles inside x = [42..222], period = 60px, HIGH y = 62, LOW y = 132
  const buildWavePath = (duty: number) => {
    if (duty >= 100) return "M42 62 L222 62";
    const hiW = Number(((duty / 100) * 60).toFixed(2));
    let d = "M42 132";
    for (let i = 0; i < 3; i++) {
      const x0 = 42 + i * 60;
      const xDrop = Number((x0 + hiW).toFixed(2));
      const xEnd = x0 + 60;
      d += ` L${x0} 62 L${xDrop} 62 L${xDrop} 132 L${xEnd} 132`;
    }
    return d;
  };

  const avgY = Number((132 - (active.duty / 100) * 70).toFixed(2));
  const wavePath = buildWavePath(active.duty);
  const meterH = Math.round((active.duty / 100) * 84);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p.id)}
            aria-pressed={preset === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              preset === p.id
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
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
        aria-label={L("شکل موج PWM و ولتاژ میانگین خروجی بر حسب Duty Cycle", "PWM waveform and average output voltage vs Duty Cycle")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Oscilloscope PWM Waveform */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="212" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            PWM SIGNAL (25 kHz)
          </text>
          <text x="232" y="36" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="end">
            DUTY {active.duty}%
          </text>

          {/* Voltage guides */}
          <line x1="42" y1="62" x2="226" y2="62" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="42" y1="132" x2="226" y2="132" stroke="#334155" strokeWidth="1.2" />
          <text x="38" y="65" fontSize="6" fill="#64748b" textAnchor="end">
            5V
          </text>
          <text x="38" y="135" fontSize="6" fill="#64748b" textAnchor="end">
            0V
          </text>

          {/* Period bracket T */}
          <line x1="42" y1="146" x2="102" y2="146" stroke="#64748b" strokeWidth="1" />
          <line x1="42" y1="142" x2="42" y2="150" stroke="#64748b" strokeWidth="1" />
          <line x1="102" y1="142" x2="102" y2="150" stroke="#64748b" strokeWidth="1" />
          <text x="72" y="159" fontSize="6.2" fill="#94a3b8" textAnchor="middle">
            PERIOD (T)
          </text>

          {/* Waveform */}
          <path d={wavePath} fill="none" stroke={active.color} strokeWidth="2.4" strokeLinejoin="round" />

          {/* Average Voltage dashed line */}
          <line
            x1="42"
            y1={avgY}
            x2="226"
            y2={avgY}
            stroke="#f8fafc"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <text x="226" y={avgY - 4} fontSize="6.4" fontWeight="700" fill="#f8fafc" textAnchor="end">
            AVG {active.vAvg}
          </text>
        </g>

        {/* Right: Effective Output / Load Response */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="250" y="22" width="142" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="258" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            AVG OUTPUT
          </text>
          <text x="384" y="36" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="end">
            {active.vAvg}
          </text>

          {/* Vertical bar gauge */}
          <rect x="270" y="54" width="28" height="84" rx="4" fill="#1e293b" />
          <rect
            x="270"
            y={138 - meterH}
            width="28"
            height={meterH}
            rx="4"
            fill={active.color}
            className="transition-all duration-300"
          />
          <text x="284" y="154" fontSize="6.5" fill="#cbd5e1" textAnchor="middle">
            {active.duty}%
          </text>

          {/* Motor / LED specs */}
          <rect x="310" y="54" width="72" height="38" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="346" y="67" fontSize="6" fill="#94a3b8" textAnchor="middle">
            MOTOR SPEED
          </text>
          <text x="346" y="82" fontSize="7.6" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            {active.motorRpm}
          </text>

          <rect x="310" y="100" width="72" height="38" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="346" y="113" fontSize="6" fill="#94a3b8" textAnchor="middle">
            FET LOSS
          </text>
          <text x="346" y="128" fontSize="7.6" fontWeight="800" fill="#a3e635" textAnchor="middle">
            LOW HEAT
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
