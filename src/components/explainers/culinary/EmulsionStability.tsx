"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type EmulsionState = "split" | "emulsified" | "rescue";

const STATES: {
  id: EmulsionState;
  labelFa: string;
  labelEn: string;
  badge: string;
  color: string;
  statusEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "split",
    labelFa: "سس بُریده (جداشده)",
    labelEn: "Split / Broken Sauce",
    badge: "COALESCED OIL",
    color: "#fb7185",
    statusEn: "No Emulsifier Shield",
    noteFa: "بدون امولسیفایر یا در گرمای بالا، قطرات روغن دوباره به هم می‌چسبند و استخر چربی می‌سازند.",
    noteEn: "Without an emulsifier shield (or when overheated), oil droplets merge into a greasy slick.",
  },
  {
    id: "emulsified",
    labelFa: "امولسیون پایدار (مخملی)",
    labelEn: "Stable Emulsion",
    badge: "GLOSSY & SILKY",
    color: "#10b981",
    statusEn: "Lecithin / Mustard Bridge",
    noteFa: "سر چربی‌دوستِ لسیتین یا خردل به قطرهٔ روغن و سر آبدوستش به آب می‌چسبد تا سس براق بماند.",
    noteEn: "Amphiphilic emulsifiers wrap every oil micro-droplet so they stay smoothly suspended in water.",
  },
  {
    id: "rescue",
    labelFa: "نجات سس بُریده (۶۰ ثانیه)",
    labelEn: "60-Second Rescue",
    badge: "RE-EMULSIFYING",
    color: "#f59e0b",
    statusEn: "Whisk into 1 tsp Warm Water",
    noteFa: "یک قاشق آب گرم در کاسهٔ تمیز بریز و سس بُریده را قطره‌قطره در آن هم بزن تا امولسیون برگردد!",
    noteEn: "Whisk the broken sauce drop-by-drop into 1 tsp fresh warm water or yolk to rebuild the matrix.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Emulsion Physics & Broken Sauce Rescue.
 */
export function EmulsionStabilityExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<EmulsionState>("emulsified");
  const active = STATES.find((s) => s.id === mode) ?? STATES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STATES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setMode(s.id)}
            aria-pressed={mode === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === s.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(s.labelFa, s.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار فیزیک امولسیون و نحوهٔ پیوند قطرات روغن در آب با امولسیفایر", "Emulsion physics comparing split oil layers, emulsifier-coated droplets, and broken sauce rescue")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Microscopic View Vessel */}
        <g direction="ltr">
          <rect x="34" y="28" width="212" height="142" rx="8" fill="#0f253d" stroke="#2a4365" strokeWidth="1.4" />
          <text x="140" y="44" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#7dd3fc" textAnchor="middle">
            MICROSCOPIC WATER PHASE
          </text>

          {mode === "split" && (
            <g>
              {/* Oil pooled heavily on top */}
              <rect x="35" y="52" width="210" height="44" rx="4" fill="#f59e0b" fillOpacity="0.88" />
              <text x="140" y="77" fontSize="9.5" fontFamily="monospace" fontWeight="800" fill="#1e293b" textAnchor="middle">
                SEPARATED OIL POOL
              </text>
              <line x1="35" y1="98" x2="245" y2="98" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 3" />
              <text x="140" y="135" fontSize="9" fontFamily="monospace" fill="#93c5fd" textAnchor="middle">
                WATER / ACID LAYER BELOW
              </text>
            </g>
          )}

          {mode === "emulsified" && (
            <g>
              {[
                { cx: 74, cy: 82 },
                { cx: 138, cy: 76 },
                { cx: 202, cy: 86 },
                { cx: 92, cy: 132 },
                { cx: 158, cy: 128 },
                { cx: 212, cy: 138 },
              ].map((d, i) => (
                <g key={i}>
                  <circle cx={d.cx} cy={d.cy} r="17" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="3 2" />
                  <circle cx={d.cx} cy={d.cy} r="12" fill="#f59e0b" fillOpacity="0.92" />
                  <text x={d.cx} y={d.cy + 3} fontSize="6.5" fontFamily="monospace" fontWeight="800" fill="#1e293b" textAnchor="middle">
                    OIL
                  </text>
                </g>
              ))}
            </g>
          )}

          {mode === "rescue" && (
            <g>
              {/* Fresh water anchor pool + slow droplets */}
              <rect x="44" y="114" width="192" height="46" rx="6" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1" />
              <text x="140" y="152" fontSize="7.5" fontFamily="monospace" fill="#bae6fd" textAnchor="middle">
                FRESH WATER / YOLK BASE
              </text>
              {/* Slow drip arrow */}
              <path d="M140 54 L140 84" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="3 3" />
              <circle cx="140" cy="96" r="8" fill="#f59e0b" />
              {/* Reforming coated droplets */}
              <circle cx="88" cy="132" r="10" fill="#f59e0b" stroke="#10b981" strokeWidth="2" />
              <circle cx="140" cy="130" r="10" fill="#f59e0b" stroke="#10b981" strokeWidth="2" />
              <circle cx="192" cy="132" r="10" fill="#f59e0b" stroke="#10b981" strokeWidth="2" />
              <text x="140" y="64" fontSize="7.5" fontFamily="monospace" fill="#fde68a" textAnchor="middle">
                SLOW DRIP + WHISK
              </text>
            </g>
          )}
        </g>

        {/* Right Info Card */}
        <rect x="262" y="28" width="126" height="142" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="325" y="50" fontSize="7.5" fontWeight="700" fill="#94a3b8">
            EMULSION STATE
          </text>
          <rect x="274" y="60" width="102" height="18" rx="9" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="325" y="72" fontSize="7.5" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <text x="325" y="96" fontSize="7.5" fill="#e2e8f0">
            {active.statusEn}
          </text>
          <line x1="276" y1="108" x2="374" y2="108" stroke="#1e293b" strokeWidth="1" />
          <text x="325" y="126" fontSize="7" fill="#94a3b8">
            KEY EMULSIFIERS
          </text>
          <text x="325" y="141" fontSize="7.5" fill="#fde68a">
            Yolk · Mustard
          </text>
          <text x="325" y="155" fontSize="7.5" fill="#7dd3fc">
            Pasta Starch · Butter
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
