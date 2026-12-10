"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type CupPoint = "under" | "sweet" | "over" | "weak-bitter";

const POINTS: {
  id: CupPoint;
  labelFa: string;
  labelEn: string;
  ey: string;
  tds: string;
  dotX: number;
  dotY: number;
  color: string;
  badge: string;
  fixEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "under",
    labelFa: "کم‌عصاره‌گیری (ترش)",
    labelEn: "Under-Extracted (Sour)",
    ey: "15.5%",
    tds: "1.12%",
    dotX: 98,
    dotY: 126,
    color: "#f59e0b",
    badge: "SOUR / SALTY",
    fixEn: "Grind Finer",
    noteFa: "عصاره‌گیری زیر ۱۸٪ یعنی فقط اسیدها حل شده‌اند و شیرینی در سابه جا مانده — آسیاب را ریزتر کن.",
    noteEn: "Under 18% EY leaves balancing sugars behind—grind finer or increase contact time.",
  },
  {
    id: "sweet",
    labelFa: "بازهٔ طلایی (۱۸–۲۲٪)",
    labelEn: "SCA Sweet Spot (20%)",
    ey: "20.2%",
    tds: "1.36%",
    dotX: 162,
    dotY: 92,
    color: "#10b981",
    badge: "SWEET & BALANCED",
    fixEn: "Lock Recipe!",
    noteFa: "توازن ایده‌آل اسیدیتهٔ میوه‌ای، شیرینی کاراملی و غلظت ۱٫۳۵٪ — دقیقاً روی قلب نمودار SCA.",
    noteEn: "Sweet spot: juicy fruit acidity, caramel sweetness, and 1.35% filter strength in harmony.",
  },
  {
    id: "over",
    labelFa: "بیش‌عصاره‌گیری (تلخ/گس)",
    labelEn: "Over-Extracted (Bitter)",
    ey: "24.8%",
    tds: "1.52%",
    dotX: 224,
    dotY: 64,
    color: "#fb7185",
    badge: "BITTER / DRY",
    fixEn: "Grind Coarser",
    noteFa: "بالای ۲۲٪ پلی‌فنول‌های گس و تلخ انتهای خط وارد فنجان می‌شوند — آسیاب را درشت‌تر کن.",
    noteEn: "Past 22% EY bitter woodiness and dry astringency take over—coarsen your grind.",
  },
  {
    id: "weak-bitter",
    labelFa: "رقیق اما تلخ (نسبت بالا)",
    labelEn: "Weak Yet Bitter (1:22)",
    ey: "23.8%",
    tds: "1.02%",
    dotX: 214,
    dotY: 138,
    color: "#38bdf8",
    badge: "WATERY + BITTER",
    fixEn: "More Dose + Coarser",
    noteFa: "اثبات جدایی غلظت (TDS) از عصاره‌گیری (EY%): آب زیاد فنجان را آبکی اما شدیداً تلخ کرده!",
    noteEn: "Proving strength ≠ extraction: a 1:22 ratio yields a watery cup that's still bitterly over-extracted.",
  },
];

/**
 * INTERACTIVE EXPLAINER — SCA Coffee Brewing Control Chart (Extraction Yield vs TDS).
 */
export function CoffeeExtractionChartExplainer() {
  const { L } = useExplainerLocale();
  const [point, setPoint] = useState<CupPoint>("sweet");
  const active = POINTS.find((p) => p.id === point) ?? POINTS[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {POINTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPoint(p.id)}
            aria-pressed={point === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              point === p.id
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
        aria-label={L("نمودار کنترل دم‌آوری قهوه: نسبت غلظت TDS به درصد عصاره‌گیری EY", "SCA Coffee Brewing Control Chart plotting TDS strength against Extraction Yield percentage")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Coordinate Chart */}
        <g direction="ltr" fontFamily="monospace">
          {/* Axes */}
          <line x1="58" y1="32" x2="58" y2="156" stroke="#334155" strokeWidth="1.4" />
          <line x1="58" y1="156" x2="254" y2="156" stroke="#334155" strokeWidth="1.4" />

          {/* Ideal SCA Sweet Spot Box (18–22% EY, 1.15–1.45% TDS) */}
          <rect x="128" y="68" width="66" height="52" rx="4" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.3" strokeDasharray="3 2" />
          <text x="161" y="81" fontSize="6.8" fontWeight="700" fill="#34d399" textAnchor="middle">
            IDEAL ZONE
          </text>

          {/* Brew Ratio Diagonal Guide (1:16) */}
          <line x1="68" y1="148" x2="232" y2="44" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
          <text x="234" y="44" fontSize="6.5" fill="#64748b">
            1:16
          </text>

          {/* Zone Watermarks */}
          <text x="90" y="54" fontSize="6.5" fill="#f59e0b" textAnchor="middle">
            UNDER
          </text>
          <text x="226" y="102" fontSize="6.5" fill="#fb7185" textAnchor="middle">
            OVER
          </text>

          {/* Axis Labels */}
          <text x="156" y="172" fontSize="7.2" fontWeight="700" fill="#94a3b8" textAnchor="middle">
            EXTRACTION YIELD (EY%: 14% → 26%)
          </text>
          <text x="48" y="42" fontSize="6.8" fill="#94a3b8" textAnchor="end">
            1.6%
          </text>
          <text x="48" y="96" fontSize="6.8" fill="#34d399" textAnchor="end">
            1.3%
          </text>
          <text x="48" y="152" fontSize="6.8" fill="#94a3b8" textAnchor="end">
            0.9%
          </text>
          <text x="30" y="96" fontSize="7.2" fontWeight="700" fill="#94a3b8" textAnchor="middle" transform="rotate(-90 30 96)">
            STRENGTH (TDS%)
          </text>

          {/* Active Cup Dot */}
          <circle
            cx={active.dotX}
            cy={active.dotY}
            r="11"
            fill={active.color}
            fillOpacity="0.22"
            className="transition-all duration-300"
          />
          <circle
            cx={active.dotX}
            cy={active.dotY}
            r="5.5"
            fill={active.color}
            stroke="#0d1320"
            strokeWidth="2"
            className="transition-all duration-300"
          />
        </g>

        {/* Right Readout Card */}
        <rect x="268" y="28" width="120" height="142" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="328" y="47" fontSize="7.5" fill="#94a3b8">
            EXTRACTION (EY)
          </text>
          <text x="328" y="68" fontSize="17" fontWeight="800" fill={active.color}>
            {active.ey}
          </text>
          <text x="328" y="86" fontSize="7.5" fill="#94a3b8">
            STRENGTH (TDS): <tspan fill="#f8fafc" fontWeight="700">{active.tds}</tspan>
          </text>
          <rect x="278" y="96" width="100" height="17" rx="8.5" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="328" y="107.5" fontSize="7" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <line x1="282" y1="124" x2="374" y2="124" stroke="#1e293b" strokeWidth="1" />
          <text x="328" y="140" fontSize="7" fill="#94a3b8">
            DIAL-IN FIX
          </text>
          <text x="328" y="156" fontSize="8.5" fontWeight="700" fill="#f8fafc">
            {active.fixEn}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
