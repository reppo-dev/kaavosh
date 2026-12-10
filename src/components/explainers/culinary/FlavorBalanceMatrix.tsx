"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type DishProfile = "flat" | "heavy" | "balanced" | "sharp";

const PROFILES: {
  id: DishProfile;
  labelFa: string;
  labelEn: string;
  salt: number;
  fat: number;
  acid: number;
  umami: number;
  color: string;
  fixFa: string;
  fixEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "flat",
    labelFa: "تخت و بی‌مزه",
    labelEn: "Flat & Muted",
    salt: 30,
    fat: 55,
    acid: 20,
    umami: 35,
    color: "#94a3b8",
    fixFa: "+ نمک لایه‌لایه + اومامی",
    fixEn: "+ Salt & Umami",
    noteFa: "نمک کم است: عطرها آزاد نمی‌شوند و غذا بدون عمق به نظر می‌رسد؛ اول نمک و اومامی را بالا ببر.",
    noteEn: "Under-salted dishes mute aroma—add layered salt first, then a savory umami booster.",
  },
  {
    id: "heavy",
    labelFa: "سنگین و چرب",
    labelEn: "Rich & Heavy",
    salt: 75,
    fat: 92,
    acid: 18,
    umami: 78,
    color: "#f59e0b",
    fixFa: "+ یک جرقه اسید در پایان",
    fixEn: "+ Bright Acid Finish",
    noteFa: "نمک کافی است ولی چربی کام را پوشانده؛ چند قطره آبلیمو، سرکه یا سماق فوراً غذا را زنده می‌کند!",
    noteEn: "Salt is fine but fat coats the tongue—a splash of lemon or vinegar instantly lifts everything.",
  },
  {
    id: "balanced",
    labelFa: "متعادل و رستورانی",
    labelEn: "Restaurant Balance",
    salt: 78,
    fat: 74,
    acid: 74,
    umami: 82,
    color: "#10b981",
    fixFa: "تعادل طلایی ۴ محور",
    fixEn: "4-Axis Harmony",
    noteFa: "نمک عطر را بیدار، چربی ماندگاری، اومامی عمق و اسید روشنایی می‌بخشد — هر لقمه زنده است.",
    noteEn: "Salt amplifies, fat carries, umami deepens, and bright acid cuts cleanly for vivid balance.",
  },
  {
    id: "sharp",
    labelFa: "ترش یا تندِ بیش‌ازحد",
    labelEn: "Too Sour / Sharp",
    salt: 68,
    fat: 25,
    acid: 94,
    umami: 45,
    color: "#fb7185",
    fixFa: "+ چربی + کمی شیرینی",
    fixEn: "+ Fat & Touch of Sweet",
    noteFa: "اسیدیته یا تندی غالب شده: اضافه کردن کره، روغن زیتون، لبنیات یا کمی شیرینی تیزی را گرد می‌کند.",
    noteEn: "Excess acid or heat feels sharp—round it out smoothly with rich fat and a pinch of sweetness.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Salt, Fat, Acid & Umami Balance Matrix.
 */
export function FlavorBalanceMatrixExplainer() {
  const { L } = useExplainerLocale();
  const [profile, setProfile] = useState<DishProfile>("balanced");
  const active = PROFILES.find((p) => p.id === profile) ?? PROFILES[2];

  const bars = [
    { name: "SALT", val: active.salt, fill: "#38bdf8" },
    { name: "FAT", val: active.fat, fill: "#f59e0b" },
    { name: "ACID", val: active.acid, fill: "#a3e635" },
    { name: "UMAMI", val: active.umami, fill: "#c084fc" },
  ];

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
                ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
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
        aria-label={L("نمودار تعادل طعم: نمک، چربی، اسید و اومامی", "Flavor balance matrix showing salt, fat, acid, and umami levels and tasting fixes")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* 4 Equalizer Bars */}
        <g direction="ltr" fontFamily="monospace">
          <text x="36" y="34" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            PALATE BALANCE EQUALIZER
          </text>
          {/* Target Harmony Zone band */}
          <rect x="34" y="54" width="216" height="26" rx="4" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeDasharray="3 3" strokeWidth="1" />
          <text x="246" y="64" fontSize="6.8" fill="#34d399" textAnchor="end">
            SWEET SPOT
          </text>

          {bars.map((b, idx) => {
            const bx = 46 + idx * 52;
            const h = Math.round((b.val / 100) * 102);
            const by = 154 - h;
            return (
              <g key={b.name}>
                <rect x={bx} y="52" width="32" height="102" rx="5" fill="#161f33" />
                <rect
                  x={bx}
                  y={by}
                  width="32"
                  height={h}
                  rx="5"
                  fill={b.fill}
                  fillOpacity="0.88"
                  className="transition-all duration-300"
                />
                <text x={bx + 16} y={by - 4} fontSize="7.5" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
                  {b.val}%
                </text>
                <text x={bx + 16} y="168" fontSize="7.5" fontWeight="700" fill="#94a3b8" textAnchor="middle">
                  {b.name}
                </text>
              </g>
            );
          })}
        </g>

        {/* Right Chef Diagnostic Box */}
        <rect x="266" y="28" width="122" height="142" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="327" y="48" fontSize="7.5" fontWeight="700" fill="#94a3b8">
            CHEF DIAGNOSIS
          </text>
          <text x="327" y="72" fontSize="10" fontWeight="800" fill={active.color}>
            {active.labelEn}
          </text>
          <line x1="280" y1="86" x2="374" y2="86" stroke="#1e293b" strokeWidth="1" />
          <text x="327" y="106" fontSize="7.5" fill="#94a3b8">
            NEXT ACTION
          </text>
          <rect x="276" y="114" width="102" height="24" rx="6" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="327" y="129" fontSize="7.2" fontWeight="700" fill="#f8fafc">
            {active.fixEn}
          </text>
          <text x="327" y="156" fontSize="6.8" fill="#64748b">
            Taste on a cooled spoon
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
