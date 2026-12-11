"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type EqPreset = "vocalHpf" | "mudCut" | "kickBass" | "airPresence";

const BANDS = [
  { hz: "40", name: "Sub", x: 58 },
  { hz: "120", name: "Bass", x: 110 },
  { hz: "300", name: "Mud", x: 162 },
  { hz: "1k", name: "Mid", x: 214 },
  { hz: "3.5k", name: "Pres", x: 266 },
  { hz: "7k", name: "Sib", x: 318 },
  { hz: "14k", name: "Air", x: 370 },
];

const PRESETS: {
  id: EqPreset;
  labelFa: string;
  labelEn: string;
  path: string;
  fillPath: string;
  badge: string;
  color: string;
  dotX: number;
  dotY: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "vocalHpf",
    labelFa: "فیلتر بالاگذر وکال (HPF)",
    labelEn: "Vocal High-Pass (90Hz)",
    path: "M34 156 Q62 150 86 102 L386 102",
    fillPath: "M34 156 Q62 150 86 102 L386 102 L386 102 L34 102 Z",
    badge: "HPF @ 90 Hz (−18 dB/oct)",
    color: "#22d3ee",
    dotX: 86,
    dotY: 102,
    noteFa: "حذف رمبل و لرزش زیر ۹۰ هرتز از وکال و گیتار، هِدروم میکس را آزاد کرده و جای کیک و بیس را تمیز نگه می‌دارد.",
    noteEn: "Rolling off sub-90 Hz rumble on vocals and guitars frees headroom and keeps kick and bass tight.",
  },
  {
    id: "mudCut",
    labelFa: "حذف گل‌آلودگی (۲۸۰ Hz)",
    labelEn: "Carve Boxy Mud (280Hz)",
    path: "M34 102 L122 102 Q162 146 202 102 L386 102",
    fillPath: "M122 102 Q162 146 202 102 Z",
    badge: "BELL CUT −4.5 dB @ 280 Hz (Q 2.2)",
    color: "#f59e0b",
    dotX: 162,
    dotY: 124,
    noteFa: "برش ۳ تا ۵ دسی‌بل در محدودهٔ ۲۰۰ تا ۳۵۰ هرتز، حس جعبه‌ای (Boxiness) و گِل‌آلودگی میکس را فوری برطرف می‌کند.",
    noteEn: "A gentle 3–5 dB dip around 250–350 Hz instantly clears boxy buildup and lets vocals breathe.",
  },
  {
    id: "kickBass",
    labelFa: "تفکیک کیک و بیس",
    labelEn: "Kick vs Bass Pocket",
    path: "M34 116 Q58 66 84 102 Q112 138 142 102 L386 102",
    fillPath: "M34 116 Q58 66 84 102 Q112 138 142 102 L34 102 Z",
    badge: "KICK +3dB @ 55Hz · CUT −3dB @ 110Hz",
    color: "#34d399",
    dotX: 60,
    dotY: 84,
    noteFa: "EQ مکمّل: به کیک روی ۵۵ هرتز فضا بده و روی ۱۱۰ هرتز برش بزن تا بیس بدون تداخل (Masking) آنجا بنشیند.",
    noteEn: "Complementary EQ: boost kick weight at 55 Hz and carve 110 Hz so bass sits cleanly without masking.",
  },
  {
    id: "airPresence",
    labelFa: "حضور و هوای ابریشمی",
    labelEn: "Presence & Silk Air",
    path: "M34 102 L222 102 Q266 78 302 98 Q340 70 386 68",
    fillPath: "M222 102 Q266 78 302 98 Q340 70 386 68 L386 102 Z",
    badge: "+2dB @ 3.5kHz · HIGH SHELF +3dB @ 12kHz",
    color: "#c084fc",
    dotX: 356,
    dotY: 72,
    noteFa: "تقویت پهن و ملایم در ۳٫۵ kHz وضوح کلمات را می‌آورد و High Shelf بالای ۱۲ kHz درخشش هوایی و حرفه‌ای می‌سازد.",
    noteEn: "A broad lift near 3.5 kHz brings lyrics forward while a smooth 12 kHz high shelf adds silky studio air.",
  },
];

/**
 * INTERACTIVE EXPLAINER — 7-Band Audio EQ Frequency Spectrum (20 Hz – 20 kHz).
 */
export function EqFrequencySpectrumExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<EqPreset>("mudCut");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[1];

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
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("نقشهٔ ۷ باندهٔ طیف فرکانس EQ از ساب‌بیس تا هوا", "Interactive 7-band audio EQ frequency spectrum from 20 Hz sub-bass to 20 kHz air")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        <g direction="ltr" fontFamily="monospace">
          <text x="34" y="30" fontSize="8.5" fontWeight="800" fill={active.color}>
            PARAMETRIC EQ SPECTRUM (20 Hz – 20 kHz)
          </text>
          <text x="386" y="30" fontSize="7.2" fill="#94a3b8" textAnchor="end">
            {active.badge}
          </text>

          {/* 0 dB center line and +6/-6 guides */}
          <line x1="34" y1="66" x2="386" y2="66" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="34" y1="102" x2="386" y2="102" stroke="#475569" strokeWidth="1.2" />
          <line x1="34" y1="138" x2="386" y2="138" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />

          <text x="30" y="69" fontSize="6.5" fill="#64748b" textAnchor="end">
            +6
          </text>
          <text x="30" y="105" fontSize="6.5" fill="#94a3b8" textAnchor="end">
            0dB
          </text>
          <text x="30" y="141" fontSize="6.5" fill="#64748b" textAnchor="end">
            -6
          </text>

          {/* Vertical frequency guides */}
          {BANDS.map((b) => (
            <g key={b.hz}>
              <line x1={b.x} y1="42" x2={b.x} y2="156" stroke="#1e293b" strokeWidth="1" />
              <text x={b.x} y="167" fontSize="7" fontWeight="700" fill="#cbd5e1" textAnchor="middle">
                {b.hz}
              </text>
              <text x={b.x} y="177" fontSize="6.5" fill="#64748b" textAnchor="middle">
                {b.name}
              </text>
            </g>
          ))}

          {/* EQ Curve */}
          <path d={active.fillPath} fill={active.color} fillOpacity="0.2" />
          <path d={active.path} fill="none" stroke={active.color} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx={active.dotX} cy={active.dotY} r="5.5" fill="#0d1320" stroke={active.color} strokeWidth="2.4" />
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
