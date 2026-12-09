"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Curling Sheet, House Scoring, Hammer & Sweeping Physics.
 * Toggle Sweeping ON vs OFF to compare stone curl, friction melt & Button arrival.
 */
export function CurlingHouseHammerExplainer() {
  const { L } = useExplainerLocale();
  const [sweeping, setSweeping] = useState(true);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setSweeping(true)}
          aria-pressed={sweeping}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            sweeping
              ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("جاروکشیدن فعال (Hurry Hard!)", "Sweeping ON (Hurry Hard!)")}
        </button>
        <button
          type="button"
          onClick={() => setSweeping(false)}
          aria-pressed={!sweeping}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            !sweeping
              ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("بدون جارو (چرخیدن بیشتر)", "No Sweeping (More Curl)")}
        </button>
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("زمین کرلینگ، خانه، دکمه و فیزیک جاروکشیدن", "Curling house, hammer stone, and sweeping physics")}
      >
        {/* Ice sheet */}
        <rect x="20" y="24" width="380" height="148" rx="10" fill="#0d1726" stroke="#253b59" strokeWidth="1.6" />

        {/* Hog Line */}
        <line x1="128" y1="24" x2="128" y2="172" stroke="#ef4444" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.7" />
        <text x="128" y="18" textAnchor="middle" fill="#fca5a5" fontSize="7.5" fontFamily="monospace">
          HOG LINE
        </text>

        {/* Center line */}
        <line x1="20" y1="98" x2="400" y2="98" stroke="#1e3450" strokeWidth="1" />

        {/* The House concentric circles */}
        <g transform="translate(324, 98)">
          <circle r="54" fill="#1d4ed8" opacity="0.35" stroke="#60a5fa" strokeWidth="1.2" />
          <circle r="36" fill="#0d1726" stroke="#93c5fd" strokeWidth="1" />
          <circle r="20" fill="#dc2626" opacity="0.48" stroke="#f87171" strokeWidth="1.2" />
          <circle r="7" fill="#f8fafc" />
          <text x="0" y="-60" textAnchor="middle" fill="#93c5fd" fontSize="7.5" fontWeight="700" fontFamily="monospace">
            HOUSE &amp; BUTTON
          </text>
        </g>

        {/* Opponent Yellow Stones */}
        <g>
          {/* Guard stone */}
          <circle cx="212" cy="108" r="8" fill="#422006" stroke="#facc15" strokeWidth="2.4" />
          {/* Yellow stone in house */}
          <circle cx="308" cy="118" r="8" fill="#422006" stroke="#facc15" strokeWidth="2.4" />
        </g>

        {/* Stone trajectories */}
        {/* Straight + longer path when sweeping ON */}
        <path
          d="M 52 86 Q 190 78 322 96"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={sweeping ? "2.2" : "1"}
          strokeDasharray="4 3"
          opacity={sweeping ? 0.95 : 0.25}
        />
        {/* Sharper curl + shorter stop when sweeping OFF */}
        <path
          d="M 52 86 Q 170 84 268 124"
          fill="none"
          stroke="#fbbf24"
          strokeWidth={!sweeping ? "2.2" : "1"}
          strokeDasharray="4 3"
          opacity={!sweeping ? 0.95 : 0.25}
        />

        {/* Animated Sweeping friction glow */}
        {sweeping && (
          <motion.ellipse
            rx="16"
            ry="6"
            fill="#38bdf8"
            animate={{
              cx: [88, 286],
              cy: [84, 93],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}

        {/* Animated Hammer Red Stone */}
        <motion.g
          key={sweeping ? "sweep-on" : "sweep-off"}
          animate={
            sweeping
              ? { x: [52, 190, 322], y: [86, 82, 96] }
              : { x: [52, 165, 268], y: [86, 94, 124] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        >
          <circle cx="0" cy="0" r="9" fill="#450a0a" stroke="#ef4444" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="3" fill="#fca5a5" />
        </motion.g>

        {/* Score readout */}
        <rect x="28" y="138" width="134" height="24" rx="6" fill="#12141f" stroke={sweeping ? "#38bdf8" : "#fbbf24"} strokeWidth="1" />
        <text x="95" y="154" textAnchor="middle" fill="#f1f5f9" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          {sweeping ? L("همر روی دکمه (+۱ قرمز)", "Button Draw (+1 Red)") : L("توقف کوتاه (+۱ زرد)", "Short Curl (+1 Yellow)")}
        </text>

        <text x="210" y="202" textAnchor="middle" fill="#9ca3bc" fontSize="8.8">
          {sweeping
            ? L("جاروکشیدن لایهٔ میکروسکوپی آب می‌سازد: سنگ ۲ تا ۴ متر دورتر و صاف‌تر به Button می‌رسد.", "Sweeping melts micro-pebbles: the stone travels 2–4m farther and stays straighter.")
            : L("بدون جارو اصطکاک بیشتر است: سنگ زودتر می‌ایستد و قوسِ پیچش (Curl) آن شدیدتر می‌شود.", "Without sweeping, higher ice friction slows the stone early and bends its curl.")}
        </text>
      </svg>
    </div>
  );
}
