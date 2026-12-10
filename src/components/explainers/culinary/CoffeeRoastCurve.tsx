"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type RoastProfile = "light" | "medium" | "baked";

const PROFILES: {
  id: RoastProfile;
  labelFa: string;
  labelEn: string;
  dtr: string;
  drop: string;
  color: string;
  badge: string;
  beanPath: string;
  rorPath: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "light",
    labelFa: "رُست فیلتر لایت (۱۵٪ DTR)",
    labelEn: "Light Filter (15% DTR)",
    dtr: "15% DTR",
    drop: "205°C",
    color: "#38bdf8",
    badge: "FLORAL & BRIGHT",
    beanPath: "M48 148 Q74 156 104 128 T194 74 L224 58",
    rorPath: "M58 64 Q118 82 178 106 L224 124",
    noteFa: "تخلیهٔ سریع حدود ۱ دقیقه بعد از ترک اول با RoR نزولی روان: حفظ اسیدیتهٔ میوه‌ای و عطر خاستگاه.",
    noteEn: "Dropped ~65s after first crack on a smoothly declining RoR: preserves vibrant origin florals.",
  },
  {
    id: "medium",
    labelFa: "رُست اسپرسو مدیوم (۱۹٪ DTR)",
    labelEn: "Medium Espresso (19% DTR)",
    dtr: "19% DTR",
    drop: "212°C",
    color: "#f59e0b",
    badge: "CARAMEL & SWEET",
    beanPath: "M48 148 Q74 156 104 128 T194 74 L244 48",
    rorPath: "M58 64 Q118 82 178 106 L244 132",
    noteFa: "توسعهٔ بیشتر بعد از ترک اول (پیش از ترک دوم) اسیدهای تیز را نرم و حلال‌پذیری را برای اسپرسو عالی می‌کند.",
    noteEn: "Longer development before second crack softens sharp acids and boosts caramel solubility for espresso.",
  },
  {
    id: "baked",
    labelFa: "عیب رُست: سقوط RoR (پختهٔ تخت)",
    labelEn: "Defect: RoR Crash (Baked)",
    dtr: "28% STALLED",
    drop: "208°C",
    color: "#fb7185",
    badge: "FLAT / BREADY",
    beanPath: "M48 148 Q74 156 104 128 T194 74 L248 70",
    rorPath: "M58 64 Q118 82 178 106 L204 150 L248 152",
    noteFa: "وقتی نرخ صعود (RoR) بعد از ترک اول به صفر سقوط کند، شیرینی قهوه می‌میرد و طعم نانی و تخت می‌دهد.",
    noteEn: "When RoR crashes flat near zero after first crack, flavors stall into hollow, papery 'baked' notes.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Coffee Roast Curve, First Crack, RoR & DTR.
 */
export function CoffeeRoastCurveExplainer() {
  const { L } = useExplainerLocale();
  const [profile, setProfile] = useState<RoastProfile>("light");
  const active = PROFILES.find((p) => p.id === profile) ?? PROFILES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PROFILES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setProfile(p.id)}
            aria-pressed={profile === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              profile === p.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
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
        aria-label={L("نمودار منحنی رُست قهوه: فاز خشک‌کردن، مایارد، ترک اول و نرخ صعود دما", "Coffee roast curve plotting bean temperature and Rate of Rise across drying, Maillard, and first crack")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Roast Graph */}
        <g direction="ltr" fontFamily="monospace">
          {/* Phase shading */}
          <rect x="48" y="32" width="60" height="124" fill="#10b981" fillOpacity="0.06" />
          <rect x="108" y="32" width="84" height="124" fill="#f59e0b" fillOpacity="0.08" />
          <rect x="192" y="32" width="64" height="124" fill="#fb7185" fillOpacity="0.07" />

          <text x="78" y="43" fontSize="6.5" fill="#6ee7b7" textAnchor="middle">
            DRYING
          </text>
          <text x="150" y="43" fontSize="6.5" fill="#fcd34d" textAnchor="middle">
            MAILLARD
          </text>
          <text x="224" y="43" fontSize="6.5" fill="#fda4af" textAnchor="middle">
            DEVELOP
          </text>

          {/* First Crack Vertical Marker */}
          <line x1="192" y1="32" x2="192" y2="156" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="192" y="168" fontSize="7" fontWeight="700" fill="#fbbf24" textAnchor="middle">
            1st Crack (198°C)
          </text>

          {/* Axes */}
          <line x1="48" y1="32" x2="48" y2="156" stroke="#334155" strokeWidth="1.4" />
          <line x1="48" y1="156" x2="256" y2="156" stroke="#334155" strokeWidth="1.4" />

          {/* RoR Curve (dashed) */}
          <path
            d={active.rorPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeDasharray="4 2"
            className="transition-all duration-300"
          />
          {/* Bean Temp Curve (solid) */}
          <path
            d={active.beanPath}
            fill="none"
            stroke={active.color}
            strokeWidth="2.8"
            strokeLinecap="round"
            className="transition-all duration-300"
          />
          <text x="64" y="140" fontSize="6.8" fill={active.color}>
            Bean °C
          </text>
          <text x="64" y="75" fontSize="6.8" fill="#38bdf8">
            RoR (°C/m)
          </text>
        </g>

        {/* Right Roast Summary Card */}
        <rect x="270" y="28" width="118" height="142" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="329" y="47" fontSize="7.5" fill="#94a3b8">
            DROP TEMP
          </text>
          <text x="329" y="70" fontSize="19" fontWeight="800" fill={active.color}>
            {active.drop}
          </text>
          <text x="329" y="88" fontSize="8.5" fontWeight="700" fill="#f8fafc">
            {active.dtr}
          </text>
          <rect x="280" y="98" width="98" height="17" rx="8.5" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="329" y="109.5" fontSize="7" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <line x1="284" y1="126" x2="374" y2="126" stroke="#1e293b" strokeWidth="1" />
          <text x="329" y="142" fontSize="6.8" fill="#94a3b8">
            KEY ROASTER RULE
          </text>
          <text x="329" y="156" fontSize="7.2" fill="#cbd5e1">
            Smooth declining RoR
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
