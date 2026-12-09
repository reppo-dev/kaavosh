"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ClimateMode = "summer" | "winter" | "badgir";

const MODES: {
  id: ClimateMode;
  labelFa: string;
  labelEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "summer",
    labelFa: "آفتاب تابستان + سایه‌بان",
    labelEn: "Summer Overhang Shade",
    noteFa: "خورشید تند ۷۲ درجهٔ تابستان با پیش‌آمدگی بام مسدود می‌شود و داخل خنک می‌ماند.",
    noteEn: "A calculated roof overhang blocks steep 72° summer sun to keep interiors naturally cool.",
  },
  {
    id: "winter",
    labelFa: "آفتاب زمستان + جرم حرارتی",
    labelEn: "Winter Passive Heat",
    noteFa: "خورشید مایل ۲۸ درجهٔ زمستان از زیر همان سایه‌بان می‌گذرد و کف سنگی را گرم می‌کند.",
    noteEn: "Low 28° winter sun slips under the same overhang, charging the thermal-mass stone floor.",
  },
  {
    id: "badgir",
    labelFa: "کلرستوری + بادگیر و تهویه",
    labelEn: "Clerestory + Badgir Flow",
    noteFa: "بادگیر نسیم خنک را به درون می‌کشد و پنجرهٔ فوقانی هوای گرم را بدون برق تخلیه می‌کند.",
    noteEn: "A windcatcher pulls cool air down while high clerestories exhaust warm air with zero power.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Architectural Section: Passive Solar Geometry, Thermal Mass & Badgir Ventilation.
 */
export function ArchitecturalSectionLightExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<ClimateMode>("summer");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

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
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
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
        aria-label={L("مقطع معماری خورشیدی غیرفعال، سایه‌بان، جرم حرارتی و تهویه بادگیر", "Architectural section showing passive solar overhangs, thermal mass, and windcatcher ventilation")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Ground line & Thermal mass slab */}
        <rect x="26" y="156" width="368" height="16" rx="2" fill="#1e293b" />
        <motion.rect
          fill={mode === "winter" ? "#b45309" : "#334155"}
          animate={{ fill: mode === "winter" ? "#b45309" : "#334155" }}
          x="130"
          y="150"
          width="174"
          height="10"
          rx="2"
          transition={{ duration: 0.4 }}
        />

        {/* Building Section Shell */}
        {/* Roof + South Overhang on left (x=96 to 130) */}
        <path d="M 94 74 L 250 56 L 250 74 L 304 74 L 304 150 L 296 150 L 296 82 L 242 82 L 242 66 L 138 78 L 138 92 L 130 92 L 130 80 L 94 80 Z" fill="#475569" />
        {/* South Glass Window */}
        <rect x="132" y="92" width="4" height="58" fill="#38bdf8" fillOpacity="0.65" />
        {/* High Clerestory opening at top ridge */}
        <rect x="244" y="64" width="5" height="18" fill="#7dd3fc" fillOpacity="0.85" />

        {/* Badgir Windcatcher Tower on right */}
        <path d="M 304 34 L 340 34 L 340 150 L 332 150 L 332 42 L 323 42 L 323 116 L 319 116 L 319 42 L 312 42 L 312 150 L 304 150 Z" fill="#64748b" />
        {/* Opening between tower and room */}
        <rect x="296" y="124" width="16" height="24" fill="#0d1320" />

        {/* Human Scale Silhouette */}
        <circle cx="212" cy="116" r="4.5" fill="#94a3b8" />
        <rect x="208.5" y="122" width="7" height="18" rx="3" fill="#94a3b8" />
        <line x1="210" y1="140" x2="209" y2="150" stroke="#94a3b8" strokeWidth="2" />
        <line x1="214" y1="140" x2="215" y2="150" stroke="#94a3b8" strokeWidth="2" />

        {/* Mode 1: High Summer Sun blocked by overhang */}
        {mode === "summer" && (
          <g direction="ltr">
            <motion.circle cx="62" cy="34" r="12" fill="#f59e0b" initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} />
            <motion.line x1="70" y1="44" x2="108" y2="74" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <motion.line x1="78" y1="38" x2="122" y2="73" stroke="#fbbf24" strokeWidth="2.2" strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <rect x="148" y="96" width="134" height="48" rx="5" fill="#38bdf8" fillOpacity="0.12" />
            <text x="215" y="106" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#7dd3fc" textAnchor="middle">SHADED COOL ZONE</text>
            <text x="64" y="64" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#fbbf24" textAnchor="middle">72° SUMMER</text>
          </g>
        )}

        {/* Mode 2: Low Winter Sun enters beneath overhang onto thermal mass */}
        {mode === "winter" && (
          <g direction="ltr">
            <motion.circle cx="52" cy="96" r="11" fill="#fb923c" initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} />
            <motion.line x1="64" y1="100" x2="248" y2="150" stroke="#fb923c" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <motion.line x1="62" y1="108" x2="196" y2="150" stroke="#fb923c" strokeWidth="2.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
            <text x="58" y="124" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#fdba74" textAnchor="middle">28° WINTER</text>
            <text x="216" y="167" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#fcd34d" textAnchor="middle">THERMAL MASS FLOOR (HEAT STORAGE)</text>
          </g>
        )}

        {/* Mode 3: Badgir Windcatcher + Clerestory Stack Exhaust */}
        {mode === "badgir" && (
          <g direction="ltr">
            {/* Cool breeze entering Badgir top-right, flowing down & across room */}
            <motion.path
              d="M 382 40 L 328 40 L 328 136 L 236 136"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="6 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85 }}
            />
            {/* Warm air rising out through Clerestory */}
            <motion.path
              d="M 192 128 Q 214 96 248 72 L 284 42"
              fill="none"
              stroke="#fb7185"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="5 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
            />
            <text x="366" y="32" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#7dd3fc" textAnchor="middle">COOL WIND</text>
            <text x="266" y="34" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#fda4af" textAnchor="middle">WARM EXHAUST</text>
            <text x="358" y="96" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#cbd5e1" textAnchor="middle">BADGIR</text>
          </g>
        )}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
