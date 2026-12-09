"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

interface ZoneSpec {
  id: number;
  label: string;
  hr: string;
  fatPct: number;
  carbPct: number;
  color: string;
  height: number;
  note: string;
}

/**
 * INTERACTIVE ANIMATED EXPLAINER — 5 Heart-Rate Training Zones, Fat vs Carb Fuel Mix & Lactate Threshold.
 */
export function TrainingZonesExplainer() {
  const { L } = useExplainerLocale();
  const [selected, setSelected] = useState<number>(2);

  const zones: ZoneSpec[] = [
    {
      id: 1,
      label: "Z1",
      hr: "50–60% HRmax",
      fatPct: 80,
      carbPct: 20,
      color: "#94a3b8",
      height: 36,
      note: L("ریکاوری فعال و گردش خون آرام پس از جلسات سنگین.", "Active recovery and gentle circulation after hard sessions."),
    },
    {
      id: 2,
      label: "Z2",
      hr: "60–70% HRmax",
      fatPct: 68,
      carbPct: 32,
      color: "#22d3ee",
      height: 60,
      note: L("طلایی‌ترین ناحیه هوازی (۸۰٪ حجم): رشد میتوکندری و چربی‌سوزی بالا با مکالمهٔ راحت.", "Aerobic gold standard (80% of volume): builds mitochondria & fat oxidation at conversational pace."),
    },
    {
      id: 3,
      label: "Z3",
      hr: "70–80% HRmax",
      fatPct: 45,
      carbPct: 55,
      color: "#34d399",
      height: 86,
      note: L("تمپوی متوسط (منطقهٔ خاکستری): خستگی قابل توجه بدون بیشینهٔ اثر سرعتی.", "Moderate tempo (“gray zone”): noticeable fatigue without peak threshold stimulus."),
    },
    {
      id: 4,
      label: "Z4",
      hr: "80–90% HRmax",
      fatPct: 20,
      carbPct: 80,
      color: "#fbbf24",
      height: 112,
      note: L("آستانهٔ لاکتات (LT2): سریع‌ترین سرعت قابل‌حفظ برای ~۱ ساعت؛ سوخت اصلی گلیکوژن.", "Lactate Threshold (LT2): fastest ~1-hour sustainable pace; heavily carb-fueled."),
    },
    {
      id: 5,
      label: "Z5",
      hr: "90–100% HRmax",
      fatPct: 5,
      carbPct: 95,
      color: "#fb7185",
      height: 138,
      note: L("اینتروال VO2 Max و HIIT: فشار حداکثری ۳ تا ۵ دقیقه‌ای برای بالابردن سقف اکسیژن.", "VO2 Max & HIIT intervals: peak 3–5 min efforts that lift your aerobic ceiling."),
    },
  ];

  const active = zones.find((z) => z.id === selected) ?? zones[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {zones.map((z) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setSelected(z.id)}
            aria-pressed={selected === z.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              selected === z.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {z.label}
          </button>
        ))}
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 225"
        className="w-full"
        role="img"
        aria-label={L("نواحی پنج‌گانه ضربان قلب و ترکیب سوخت", "Five heart-rate training zones and fuel mix")}
      >
        {/* Background grid */}
        <rect x="20" y="16" width="230" height="162" rx="8" fill="#10131e" stroke="#24293b" />

        {/* Lactate Threshold dashed line */}
        <line x1="26" y1="68" x2="244" y2="68" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 3" opacity="0.65" />
        <text x="32" y="62" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">
          LT2 · THRESHOLD
        </text>

        {/* 5 Zone bars */}
        {zones.map((z, idx) => {
          const x = 34 + idx * 42;
          const y = 166 - z.height;
          const isCurrent = z.id === active.id;
          return (
            <g key={z.id} onClick={() => setSelected(z.id)} className="cursor-pointer">
              <motion.rect
                x={x}
                y={y}
                width="30"
                height={z.height}
                rx="5"
                fill={z.color}
                animate={{ opacity: isCurrent ? 0.95 : 0.28 }}
                transition={{ duration: 0.25 }}
              />
              {isCurrent && (
                <motion.rect
                  x={x - 2}
                  y={y - 2}
                  width="34"
                  height={z.height + 4}
                  rx="6"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  animate={{ opacity: [0.4, 0.95, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              )}
              <text x={x + 15} y="175" textAnchor="middle" fill={isCurrent ? "#ffffff" : "#8b93ab"} fontSize="8.5" fontWeight="700" fontFamily="monospace">
                {z.label}
              </text>
            </g>
          );
        })}

        {/* Right telemetry panel: HR & Fuel Mix */}
        <rect x="262" y="16" width="138" height="162" rx="8" fill="#12141f" stroke={active.color} strokeWidth="1.2" />
        <text x="331" y="38" textAnchor="middle" fill={active.color} fontSize="13" fontWeight="800" fontFamily="monospace">
          {active.label}
        </text>
        <text x="331" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
          {active.hr}
        </text>

        {/* Fat bar */}
        <text x="274" y="84" fill="#94a3b8" fontSize="8.5">
          {L("چربی", "Fat")} · {active.fatPct}%
        </text>
        <rect x="274" y="90" width="114" height="10" rx="4" fill="#1e2436" />
        <motion.rect
          x="274"
          y="90"
          height="10"
          rx="4"
          fill="#22d3ee"
          animate={{ width: (114 * active.fatPct) / 100 }}
          transition={{ duration: 0.35 }}
        />

        {/* Carbs bar */}
        <text x="274" y="122" fill="#94a3b8" fontSize="8.5">
          {L("کربوهیدرات", "Carbs")} · {active.carbPct}%
        </text>
        <rect x="274" y="128" width="114" height="10" rx="4" fill="#1e2436" />
        <motion.rect
          x="274"
          y="128"
          height="10"
          rx="4"
          fill="#fb7185"
          animate={{ width: (114 * active.carbPct) / 100 }}
          transition={{ duration: 0.35 }}
        />

        {/* Pulsing heart dot */}
        <motion.circle
          cx="331"
          cy="158"
          r="5"
          fill={active.color}
          animate={{ scale: [1, 1.45, 1] }}
          transition={{ duration: Math.max(0.45, 1.3 - active.id * 0.17), repeat: Infinity }}
        />

        <text x="210" y="206" textAnchor="middle" fill="#9ca3bc" fontSize="8.8">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
