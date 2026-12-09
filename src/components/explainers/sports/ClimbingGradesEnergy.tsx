"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ClimbFormat = "bouldering" | "lead" | "speed";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Sport Climbing Formats (Bouldering V-Scale, Lead, Speed) & Energy Systems.
 */
export function ClimbingGradesEnergyExplainer() {
  const { L } = useExplainerLocale();
  const [format, setFormat] = useState<ClimbFormat>("bouldering");

  const specs: Record<
    ClimbFormat,
    {
      label: string;
      wallHeight: string;
      gradeScale: string;
      duration: string;
      atpPct: number;
      glycoPct: number;
      aeroPct: number;
      color: string;
      note: string;
      holds: { x: number; y: number; crux?: boolean }[];
    }
  > = {
    bouldering: {
      label: L("بولدرینگ (V-Scale)", "Bouldering (V-Scale)"),
      wallHeight: "4.5m · No Rope",
      gradeScale: "V0 → V17",
      duration: "10–35 sec",
      atpPct: 78,
      glycoPct: 20,
      aeroPct: 2,
      color: "#a3e635",
      note: L(
        "دیوار کوتاه با تشک: ۴ تا ۸ حرکتِ فوق‌انفجاری (Dyno و Crux) با تکیه بر سیستم انرژی ATP-PC.",
        "Short wall over crash pads: 4–8 max-power puzzle moves fueled primarily by ATP-PC."
      ),
      holds: [
        { x: 90, y: 152 },
        { x: 118, y: 128 },
        { x: 86, y: 100, crux: true },
        { x: 124, y: 74 },
        { x: 104, y: 44 },
      ],
    },
    lead: {
      label: L("سرطناب (Lead Climbing)", "Lead Climbing"),
      wallHeight: "15m · Quickdraws",
      gradeScale: "5a → 9c",
      duration: "2–6 min",
      atpPct: 15,
      glycoPct: 55,
      aeroPct: 30,
      color: "#38bdf8",
      note: L(
        "دیوار ۱۵ متری با طناب و کلیپ‌زدن: بیش از ۴۰ حرکتِ استقامتی ساعد در برابر تجمع لاکتات.",
        "15m roped wall clipping quickdraws: 40+ moves testing forearm endurance against lactate pump."
      ),
      holds: [
        { x: 92, y: 158 },
        { x: 112, y: 138 },
        { x: 84, y: 118 },
        { x: 116, y: 98 },
        { x: 90, y: 76, crux: true },
        { x: 118, y: 56 },
        { x: 102, y: 36 },
      ],
    },
    speed: {
      label: L("سرعت (Speed 15m)", "Speed Climbing"),
      wallHeight: "15m · Standard",
      gradeScale: "Sub-5.0s WR!",
      duration: "< 5–7 sec",
      atpPct: 96,
      glycoPct: 4,
      aeroPct: 0,
      color: "#fb7185",
      note: L(
        "مسیر استاندارد جهانی یکسان: دوئل انفجاری زیر ۵ ثانیه با ۱۰۰٪ توان سیستم فسفاژن (ATP-PC).",
        "Identical standardized world route: sub-5-second vertical sprint powered almost purely by ATP-PC."
      ),
      holds: [
        { x: 102, y: 158 },
        { x: 106, y: 132 },
        { x: 98, y: 106 },
        { x: 108, y: 80 },
        { x: 102, y: 56 },
        { x: 102, y: 34 },
      ],
    },
  };

  const active = specs[format];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {(["bouldering", "lead", "speed"] as ClimbFormat[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFormat(f)}
            aria-pressed={format === f}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              format === f
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {specs[f].label}
          </button>
        ))}
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 225"
        className="w-full"
        role="img"
        aria-label={L("سنگ‌نوردی ورزشی: مقایسه بولدرینگ، سرطناب و سرعت", "Sport climbing formats and energy systems")}
      >
        {/* Left: Climbing Wall */}
        <rect x="24" y="16" width="152" height="164" rx="8" fill="#131620" stroke="#2b3145" />
        {/* Wall overhang facet lines */}
        <polygon points="36,174 56,22 152,22 164,174" fill="#181c2b" stroke="#2c334a" strokeWidth="1" />

        {/* Lead rope line */}
        {format === "lead" && (
          <path
            d="M 102 174 L 92 158 L 112 138 L 84 118 L 116 98 L 90 76 L 118 56 L 102 36"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
        )}

        {/* Holds */}
        {active.holds.map((h, i) => (
          <g key={`${format}-${i}`}>
            <circle
              cx={h.x}
              cy={h.y}
              r={h.crux ? 6 : 4.2}
              fill={h.crux ? "#f59e0b" : active.color}
              opacity={0.9}
            />
            {h.crux && (
              <text x={h.x + 12} y={h.y + 3} fill="#fbbf24" fontSize="7.5" fontWeight="700" fontFamily="monospace">
                CRUX
              </text>
            )}
          </g>
        ))}

        {/* Animated climber marker ascending holds */}
        <motion.circle
          key={`climber-${format}`}
          r="6"
          fill="#ffffff"
          stroke={active.color}
          strokeWidth="2.2"
          animate={{
            cx: active.holds.map((h) => h.x),
            cy: active.holds.map((h) => h.y),
          }}
          transition={{ duration: format === "speed" ? 1.5 : 3.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Right: Format specs & Energy System Mix */}
        <rect x="190" y="16" width="206" height="164" rx="8" fill="#12141f" stroke={active.color} strokeWidth="1.2" />

        <text x="204" y="37" fill={active.color} fontSize="10" fontWeight="800" fontFamily="monospace">
          {active.wallHeight}
        </text>
        <text x="204" y="53" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
          {L("درجه:", "Scale:")} {active.gradeScale} · {active.duration}
        </text>

        {/* Energy bars */}
        <text x="204" y="80" fill="#94a3b8" fontSize="8.2">
          ATP-PC ({L("انفجاری", "Explosive")}) · {active.atpPct}%
        </text>
        <rect x="204" y="85" width="176" height="9" rx="4" fill="#1e2436" />
        <motion.rect
          x="204"
          y="85"
          height="9"
          rx="4"
          fill="#fb7185"
          animate={{ width: (176 * active.atpPct) / 100 }}
          transition={{ duration: 0.35 }}
        />

        <text x="204" y="114" fill="#94a3b8" fontSize="8.2">
          {L("بی‌هوازی لاکتیک", "Anaerobic Glycolytic")} · {active.glycoPct}%
        </text>
        <rect x="204" y="119" width="176" height="9" rx="4" fill="#1e2436" />
        <motion.rect
          x="204"
          y="119"
          height="9"
          rx="4"
          fill="#fbbf24"
          animate={{ width: (176 * active.glycoPct) / 100 }}
          transition={{ duration: 0.35 }}
        />

        <text x="204" y="148" fill="#94a3b8" fontSize="8.2">
          {L("هوازی (استقامت)", "Aerobic Endurance")} · {active.aeroPct}%
        </text>
        <rect x="204" y="153" width="176" height="9" rx="4" fill="#1e2436" />
        <motion.rect
          x="204"
          y="153"
          height="9"
          rx="4"
          fill="#22d3ee"
          animate={{ width: (176 * active.aeroPct) / 100 }}
          transition={{ duration: 0.35 }}
        />

        <text x="210" y="206" textAnchor="middle" fill="#9ca3bc" fontSize="8.7">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
