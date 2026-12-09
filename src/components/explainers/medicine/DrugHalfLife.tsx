"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ProfileKey = "short" | "caffeine" | "long";

const PROFILES: {
  id: ProfileKey;
  labelFa: string;
  labelEn: string;
  halfLifeText: string;
  clearText: string;
  color: string;
  /** SVG path for 0..24h decay inside x: 54..382, y: 40 (100%) .. 154 (0%) */
  pathD: string;
  halfX: number;
  quarterX: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "short",
    labelFa: "کوتاه‌اثر (نیمه‌عمر ۲ساعت)",
    labelEn: "Short (t½ = 2h)",
    halfLifeText: "t½ = 2h · 5×t½ = 10h",
    clearText: "Q6–8h dosing",
    color: "#38bdf8",
    pathD: "M 54 40 Q 82 97, 109 125 Q 150 147, 191 151 L 382 154",
    halfX: 81,
    quarterX: 109,
    noteFa: "دفع سریع باعث افت زودهنگام غلظت می‌شود؛ نیاز به مصرف هر ۶ تا ۸ ساعت.",
    noteEn: "Fast elimination clears in ~10h; requires multiple daily doses to stay active.",
  },
  {
    id: "caffeine",
    labelFa: "کافئین (نیمه‌عمر ۵ساعت)",
    labelEn: "Caffeine (t½ = 5h)",
    halfLifeText: "t½ = 5h · 5×t½ = 25h",
    clearText: "50% left at +5h",
    color: "#f59e0b",
    pathD: "M 54 40 Q 108 86, 163 116 Q 230 139, 310 148 L 382 151",
    halfX: 122,
    quarterX: 191,
    noteFa: "نیمی از قهوهٔ ساعت ۴ عصر هنوز ساعت ۹ شب در خون می‌چرخد و خواب را سبک می‌کند.",
    noteEn: "Half of a 4 PM coffee remains at 9 PM, quietly reducing deep sleep depth.",
  },
  {
    id: "long",
    labelFa: "طولانی‌اثر (نیمه‌عمر ۲۴ساعت)",
    labelEn: "Long (t½ = 24h)",
    halfLifeText: "t½ = 24h · 5×t½ = 5d",
    clearText: "Once-daily steady",
    color: "#10b981",
    pathD: "M 54 40 Q 160 64, 260 83 T 382 97",
    halfX: 382,
    quarterX: 382,
    noteFa: "کاهش آرام غلظت اجازه می‌دهد با روزی یک قرص سطح پایدار (Steady State) بسازد.",
    noteEn: "Slow elimination sustains therapeutic levels with convenient once-daily dosing.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Drug Half-Life & Exponential Clearance Curve.
 */
export function DrugHalfLifeExplainer() {
  const { L } = useExplainerLocale();
  const [profile, setProfile] = useState<ProfileKey>("caffeine");

  const active = PROFILES.find((p) => p.id === profile) ?? PROFILES[1];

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
        aria-label={L("منحنی نیمه‌عمر دارو و دفع نمایی از خون", "Drug half-life and exponential clearance curve")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Therapeutic window shaded band (30%..80% concentration) */}
        <rect x="54" y="62" width="328" height="58" fill="#10b981" fillOpacity="0.09" />
        <line x1="54" y1="62" x2="382" y2="62" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="3 3" />
        <line x1="54" y1="120" x2="382" y2="120" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="3 3" />
        <text x="332" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="600">
          {L("پنجرهٔ درمانی", "Therapeutic Window")}
        </text>

        {/* Axes */}
        <line x1="54" y1="36" x2="54" y2="154" stroke="#475569" strokeWidth="1.2" />
        <line x1="54" y1="154" x2="384" y2="154" stroke="#475569" strokeWidth="1.2" />

        {/* 50% horizontal guide */}
        <line x1="54" y1="97" x2="382" y2="97" stroke="#334155" strokeDasharray="2 3" />

        {/* Y-axis labels */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="end">
          <text x="48" y="43">100%</text>
          <text x="48" y="100">50%</text>
          <text x="48" y="129">25%</text>
          <text x="48" y="157">0%</text>
        </g>

        {/* X-axis ticks (0h .. 24h) */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="54" y="168">0h</text>
          <text x="136" y="168">6h</text>
          <text x="218" y="168">12h</text>
          <text x="300" y="168">18h</text>
          <text x="382" y="168">24h</text>
        </g>

        {/* Animated decay curve */}
        <motion.path
          key={active.id}
          d={active.pathD}
          fill="none"
          stroke={active.color}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />

        {/* 50% half-life marker */}
        <motion.g
          animate={{ x: active.halfX - 54 }}
          transition={{ type: "spring", stiffness: 150, damping: 18 }}
        >
          <line x1="54" y1="97" x2="54" y2="154" stroke={active.color} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="54" cy="97" r="4.5" fill={active.color} stroke="#0d1320" strokeWidth="1.5" />
        </motion.g>

        {/* 25% marker when inside 24h */}
        {active.quarterX < 382 && (
          <motion.circle
            cx={active.quarterX}
            cy="126"
            r="3.5"
            fill="#e2e8f0"
            stroke={active.color}
            strokeWidth="1.4"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
          />
        )}

        {/* Top readout badge */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="66" y="20" width="166" height="20" rx="4" fill="#131c2e" stroke={active.color} strokeOpacity="0.6" />
          <text x="149" y="33" textAnchor="middle" fill={active.color} fontSize="8.5" fontWeight="700">
            {active.halfLifeText}
          </text>
          <rect x="242" y="20" width="134" height="20" rx="4" fill="#131c2e" stroke="#334155" />
          <text x="309" y="33" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="600">
            {active.clearText}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
