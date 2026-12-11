"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type CircuitPreset = "led" | "divider" | "heater" | "short";

const PRESETS: {
  id: CircuitPreset;
  labelFa: string;
  labelEn: string;
  vText: string;
  rText: string;
  iText: string;
  pText: string;
  barPct: number;
  statusTag: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "led",
    labelFa: "LED امن (۵V / ۱۵۰Ω)",
    labelEn: "Safe LED (5V / 150Ω)",
    vText: "5.0 V",
    rText: "150 Ω",
    iText: "20 mA",
    pText: "0.06 W",
    barPct: 24,
    statusTag: "SAFE · 1/4W OK",
    color: "#84cc16",
    noteFa: "مقاومت ۱۵۰Ω افت ۳ ولت را می‌گیرد و جریان LED را روی ۲۰ میلی‌آمپر کاملاً امن قفل می‌کند.",
    noteEn: "A 150 Ω resistor drops 3 V and locks LED current safely at 20 mA (0.06 W).",
  },
  {
    id: "divider",
    labelFa: "تقسیم ولتاژ (۱۲V ← ۳V)",
    labelEn: "Divider (12V → 3V)",
    vText: "12.0 V",
    rText: "30k + 10k",
    iText: "0.3 mA",
    pText: "3.6 mW",
    barPct: 14,
    statusTag: "ADC SENSE ONLY",
    color: "#38bdf8",
    noteFa: "نسبت ۱۰k/(۳۰k+۱۰k) دقیقاً ۳ ولت برای ADC می‌دهد؛ ولی برای تغذیهٔ بار پرجریان افت می‌کند.",
    noteEn: "10k/(30k+10k) outputs clean 3.0 V for ADC sensing—never use a divider to power a load.",
  },
  {
    id: "heater",
    labelFa: "بار قدرت (۱۲V / ۴Ω)",
    labelEn: "Power Load (12V / 4Ω)",
    vText: "12.0 V",
    rText: "4.0 Ω",
    iText: "3.0 A",
    pText: "36.0 W",
    barPct: 68,
    statusTag: "HIGH POWER · 36W",
    color: "#f59e0b",
    noteFa: "طبق P = V²/R مقاومت پایین‌تر جریان ۳ آمپر و ۳۶ وات گرما می‌سازد—سیم ضخیم و هیت‌سینک لازم است.",
    noteEn: "Per P = V²/R, 4 Ω at 12 V draws 3 A and dissipates 36 W—requiring thick traces and cooling.",
  },
  {
    id: "short",
    labelFa: "اتصال کوتاه (۰.۱Ω!)",
    labelEn: "Short Circuit (0.1Ω!)",
    vText: "12.0 V",
    rText: "0.1 Ω",
    iText: "120 A!",
    pText: "1440 W!",
    barPct: 100,
    statusTag: "FAULT · FUSE BLOWS",
    color: "#f43f5e",
    noteFa: "وقتی مقاومت نزدیک صفر شود جریان انفجاری می‌شود؛ فیوز یا محدودکنندهٔ جریان مدار را نجات می‌دهد.",
    noteEn: "When resistance collapses near zero, current explodes—fuses or current limits save the board.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Ohm's Law (V = I × R) & Electrical Power (P = V × I) Circuit Lab.
 */
export function OhmsLawPowerCircuitExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<CircuitPreset>("led");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];

  const barW = Math.round((active.barPct / 100) * 144);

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
        aria-label={L("نمودار تعاملی قانون اهم و توان الکتریکی در مدار", "Interactive Ohm's Law (V=IR) and Electrical Power circuit diagram")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Schematic Loop */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="184" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            DC CIRCUIT LOOP
          </text>
          <text x="204" y="36" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="end">
            V = I × R
          </text>

          {/* Circuit rectangular loop */}
          <rect
            x="56"
            y="58"
            width="128"
            height="86"
            rx="4"
            fill="none"
            stroke={active.color}
            strokeWidth="2"
            strokeOpacity="0.8"
          />

          {/* Voltage Source badge (left side) */}
          <circle cx="56" cy="101" r="16" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="56" y="99" fontSize="6.5" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            +V−
          </text>
          <text x="56" y="109" fontSize="6.2" fontWeight="700" fill="#a3e635" textAnchor="middle">
            {active.vText}
          </text>

          {/* Resistor zigzag / block (top) */}
          <rect x="92" y="49" width="56" height="18" rx="3" fill="#1e293b" stroke={active.color} strokeWidth="1.4" />
          <text x="120" y="61" fontSize="6.8" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            {active.rText}
          </text>

          {/* Current arrow & readout (right) */}
          <rect x="156" y="88" width="46" height="24" rx="4" fill="#0f172a" stroke={active.color} strokeWidth="1.2" />
          <text x="179" y="98" fontSize="6" fill="#94a3b8" textAnchor="middle">
            CURRENT
          </text>
          <text x="179" y="108" fontSize="7" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.iText}
          </text>

          {/* GND symbol (bottom) */}
          <line x1="120" y1="144" x2="120" y2="154" stroke="#64748b" strokeWidth="1.5" />
          <line x1="110" y1="154" x2="130" y2="154" stroke="#64748b" strokeWidth="1.5" />
          <line x1="114" y1="158" x2="126" y2="158" stroke="#64748b" strokeWidth="1.3" />
          <line x1="118" y1="162" x2="122" y2="162" stroke="#64748b" strokeWidth="1.2" />
        </g>

        {/* Right: Power & Thermal Stress Gauge */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="222" y="22" width="170" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="230" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            POWER METER
          </text>
          <text x="384" y="36" fontSize="6.6" fontWeight="800" fill={active.color} textAnchor="end">
            P = V × I
          </text>

          {/* Readout tiles */}
          <rect x="232" y="48" width="70" height="36" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="267" y="61" fontSize="6.2" fill="#94a3b8" textAnchor="middle">
            CURRENT (I)
          </text>
          <text x="267" y="76" fontSize="8.8" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            {active.iText}
          </text>

          <rect x="312" y="48" width="70" height="36" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="347" y="61" fontSize="6.2" fill="#94a3b8" textAnchor="middle">
            HEAT (P)
          </text>
          <text x="347" y="76" fontSize="8.8" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.pText}
          </text>

          {/* Thermal Load Bar */}
          <text x="234" y="106" fontSize="6.5" fill="#94a3b8">
            THERMAL STRESS
          </text>
          <rect x="234" y="114" width="144" height="14" rx="3" fill="#1e293b" />
          <rect
            x="234"
            y="114"
            width={barW}
            height="14"
            rx="3"
            fill={active.color}
            className="transition-all duration-300"
          />

          {/* Status badge */}
          <rect x="234" y="140" width="144" height="22" rx="4" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="306" y="154" fontSize="7" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.statusTag}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
