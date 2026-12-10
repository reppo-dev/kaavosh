"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type SafetyBand = "cold" | "danger" | "sousvide" | "instant";

const BANDS: {
  id: SafetyBand;
  labelFa: string;
  labelEn: string;
  temp: string;
  holdTime: string;
  yPos: number;
  color: string;
  badge: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "cold",
    labelFa: "یخچال (<۴°C)",
    labelEn: "Cold Hold (<4°C)",
    temp: "≤ 4°C",
    holdTime: "Days safe",
    yPos: 152,
    color: "#38bdf8",
    badge: "DORMANT",
    noteFa: "زیر ۴ درجه رشد بیشتر باکتری‌های بیماری‌زا تقریباً متوقف می‌شود؛ گوشت خام را در طبقهٔ پایین نگه دار.",
    noteEn: "Below 4°C pathogen multiplication slows dramatically—store raw meat on the bottom shelf.",
  },
  {
    id: "danger",
    labelFa: "منطقهٔ خطر (۴–۶۰°C)",
    labelEn: "Danger Zone (4–60°C)",
    temp: "4–60°C",
    holdTime: "Max 2 hours!",
    yPos: 112,
    color: "#fb7185",
    badge: "20-MIN DOUBLING",
    noteFa: "در بازهٔ ۴ تا ۶۰ درجه باکتری‌ها هر ۲۰ دقیقه دو برابر می‌شوند؛ غذا بیش از ۲ ساعت اینجا نماند!",
    noteEn: "Pathogens double every ~20 minutes here—never leave cooked food out past 2 hours (1h in heat).",
  },
  {
    id: "sousvide",
    labelFa: "پاستوریزاسیون سو-وید (۶۵°C)",
    labelEn: "Sous Vide Curve (65°C)",
    temp: "65°C",
    holdTime: "~5 min hold",
    yPos: 68,
    color: "#f59e0b",
    badge: "TIME × TEMP SAFE",
    noteFa: "پاستوریزاسیون تابعی از «دما + زمان» است: سینهٔ مرغ در ۶۵ درجه با ۵ دقیقه نگهداری هم ایمن و هم آبدار است.",
    noteEn: "Pasteurization is time × temperature: chicken held ~5 min at 65°C is 100% safe and far juicier.",
  },
  {
    id: "instant",
    labelFa: "ایمنی فوری مرغ (۷۴°C)",
    labelEn: "Instant Poultry (74°C)",
    temp: "74°C",
    holdTime: "< 1 second",
    yPos: 42,
    color: "#10b981",
    badge: "INSTANT 7-LOG KILL",
    noteFa: "در ۷۴ درجهٔ سانتی‌گراد سالمونلا در کمتر از ۱ ثانیه نابود می‌شود؛ با دماسنج فوری در مرکز بسنج.",
    noteEn: "At 74°C Salmonella dies instantaneously (<1 sec)—verify the thickest center with a digital probe.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Food Safety Danger Zone & Time-Temperature Pasteurization.
 */
export function FoodSafetyTempZonesExplainer() {
  const { L } = useExplainerLocale();
  const [band, setBand] = useState<SafetyBand>("danger");
  const active = BANDS.find((b) => b.id === band) ?? BANDS[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {BANDS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setBand(b.id)}
            aria-pressed={band === b.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              band === b.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(b.labelFa, b.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار دماسنج ایمنی غذا: یخچال، منطقه خطر و پاستوریزاسیون", "Food safety thermometer mapping cold storage, 4-60°C danger zone, sous vide pasteurization, and 74°C instant safety")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Vertical Thermometer Bands */}
        <g direction="ltr" fontFamily="monospace">
          {/* Instant safe band */}
          <rect x="44" y="28" width="196" height="28" rx="4" fill="#10b981" fillOpacity={band === "instant" ? "0.28" : "0.1"} stroke="#10b981" strokeOpacity="0.45" />
          <text x="54" y="45" fontSize="7.8" fontWeight="700" fill="#6ee7b7">
            74°C+  INSTANT SAFE
          </text>

          {/* Pasteurization holding band */}
          <rect x="44" y="58" width="196" height="28" rx="4" fill="#f59e0b" fillOpacity={band === "sousvide" ? "0.28" : "0.1"} stroke="#f59e0b" strokeOpacity="0.45" />
          <text x="54" y="75" fontSize="7.8" fontWeight="700" fill="#fcd34d">
            60–73°C  PASTEURIZATION
          </text>

          {/* Danger zone band */}
          <rect x="44" y="88" width="196" height="48" rx="4" fill="#fb7185" fillOpacity={band === "danger" ? "0.3" : "0.12"} stroke="#fb7185" strokeWidth={band === "danger" ? "1.6" : "1"} />
          <text x="54" y="109" fontSize="8.5" fontWeight="800" fill="#fda4af">
            4°C – 60°C  DANGER ZONE
          </text>
          <text x="54" y="124" fontSize="7" fill="#fecdd3">
            Rapid bacterial growth (2h limit)
          </text>

          {/* Cold hold band */}
          <rect x="44" y="138" width="196" height="28" rx="4" fill="#38bdf8" fillOpacity={band === "cold" ? "0.28" : "0.1"} stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="54" y="155" fontSize="7.8" fontWeight="700" fill="#7dd3fc">
            ≤ 4°C  COLD REFRIGERATION
          </text>

          {/* Active Pointer */}
          <circle
            cx="32"
            cy={active.yPos}
            r="5.5"
            fill={active.color}
            className="transition-all duration-300"
          />
        </g>

        {/* Right Probe Readout */}
        <rect x="258" y="28" width="130" height="138" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="323" y="48" fontSize="7.5" fill="#94a3b8">
            CORE PROBE ZONE
          </text>
          <text x="323" y="72" fontSize="19" fontWeight="800" fill={active.color}>
            {active.temp}
          </text>
          <rect x="268" y="82" width="110" height="17" rx="8.5" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="323" y="93.5" fontSize="6.8" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <line x1="274" y1="112" x2="372" y2="112" stroke="#1e293b" strokeWidth="1" />
          <text x="323" y="129" fontSize="7.2" fill="#94a3b8">
            HOLD TIME / LIMIT
          </text>
          <text x="323" y="148" fontSize="11" fontWeight="800" fill="#f8fafc">
            {active.holdTime}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
