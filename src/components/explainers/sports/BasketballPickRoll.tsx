"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type CoverageKey = "drop" | "switch" | "hedge";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Basketball Pick & Roll vs Drop, Switch & Hedge Coverages.
 */
export function BasketballPickRollExplainer() {
  const { L } = useExplainerLocale();
  const [coverage, setCoverage] = useState<CoverageKey>("drop");

  const specs: Record<
    CoverageKey,
    {
      label: string;
      bigPos: { x: number; y: number };
      guardDef: { x: number; y: number };
      readLabel: string;
      note: string;
      target: { x: number; y: number };
    }
  > = {
    drop: {
      label: L("دفاع Drop (عقب‌نشینی)", "Drop Coverage"),
      bigPos: { x: 210, y: 82 },
      guardDef: { x: 184, y: 126 },
      readLabel: L("شوت بازِ گارد", "Open Pull-Up"),
      note: L(
        "مدافع بلندقد زیر سبد می‌ماند تا لی‌آپ را ببندد؛ گارد صاحب توپ شوتِ باز می‌گیرد.",
        "Big drops to protect the rim; ball-handler gets an open pull-up jumper."
      ),
      target: { x: 162, y: 112 },
    },
    switch: {
      label: L("دفاع Switch (تعویض یار)", "Switch Defense"),
      bigPos: { x: 168, y: 124 },
      guardDef: { x: 224, y: 84 },
      readLabel: L("عدم‌تعادل قدی (Mismatch)", "Post Mismatch"),
      note: L(
        "مدافعان یار عوض می‌کنند تا شوت بسته شود؛ حالا رول‌من بلندقد مقابل گارد کوتاه زیر سبد است!",
        "Defenders swap to erase the jumper, creating a tall-vs-small mismatch inside."
      ),
      target: { x: 214, y: 66 },
    },
    hedge: {
      label: L("دفاع Hedge (فشار بالا)", "High Hedge / Blitz"),
      bigPos: { x: 164, y: 132 },
      guardDef: { x: 196, y: 136 },
      readLabel: L("پاس به رول‌من آزاد", "Pocket Pass to Roll"),
      note: L(
        "هر دو مدافع روی صاحب توپ فشار می‌آورند؛ پاس سریع به بازیکنِ در حال رول، حملهٔ ۴ به ۳ می‌سازد.",
        "Two defenders trap the handler, opening a pocket pass to the rolling big for 4-on-3."
      ),
      target: { x: 214, y: 74 },
    },
  };

  const active = specs[coverage];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {(["drop", "switch", "hedge"] as CoverageKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCoverage(key)}
            aria-pressed={coverage === key}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              coverage === key
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {specs[key].label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("پیک‌اند‌رول بسکتبال و واکنش‌های دفاعی", "Basketball pick and roll defensive coverages")}
      >
        {/* Half-court */}
        <rect x="34" y="16" width="352" height="164" rx="8" fill="#171310" stroke="#473524" strokeWidth="1.6" />

        {/* Paint & 3pt arc */}
        <rect x="164" y="16" width="92" height="76" fill="#231912" stroke="#7c5432" strokeWidth="1.3" />
        <path d="M 78 16 L 78 72 A 132 118 0 0 0 342 72 L 342 16" fill="none" stroke="#6b4a2e" strokeWidth="1.3" />
        {/* Hoop */}
        <line x1="192" y1="24" x2="228" y2="24" stroke="#cbd5e1" strokeWidth="2.4" />
        <circle cx="210" cy="32" r="5.5" fill="none" stroke="#f97316" strokeWidth="1.8" />

        {/* Screen bar (Pick) */}
        <line x1="196" y1="128" x2="216" y2="128" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />

        {/* Roll trajectory */}
        <path d="M 212 126 Q 222 98 214 66" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Handler drive path */}
        <path d="M 226 150 Q 190 132 162 112" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Defenders */}
        <motion.g animate={{ x: active.bigPos.x, y: active.bigPos.y }} transition={{ duration: 0.45 }}>
          <circle cx="0" cy="0" r="8.5" fill="#29121a" stroke="#fb7185" strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#fda4af" fontSize="8" fontWeight="700">
            X5
          </text>
        </motion.g>

        <motion.g animate={{ x: active.guardDef.x, y: active.guardDef.y }} transition={{ duration: 0.45 }}>
          <circle cx="0" cy="0" r="8.5" fill="#29121a" stroke="#fb7185" strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#fda4af" fontSize="8" fontWeight="700">
            X1
          </text>
        </motion.g>

        {/* Screener (5) rolling */}
        <motion.g
          key={`roll-${coverage}`}
          animate={{ x: [212, 214], y: [126, 66] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <circle cx="0" cy="0" r="8.5" fill="#3b2606" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#fef3c7" fontSize="8" fontWeight="700">
            5
          </text>
        </motion.g>

        {/* Ball handler (1) */}
        <motion.g
          key={`pg-${coverage}`}
          animate={{ x: [226, 162], y: [150, 112] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <circle cx="0" cy="0" r="8.5" fill="#0b283b" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="700">
            1
          </text>
        </motion.g>

        {/* Highlighted offensive read ring */}
        <motion.circle
          cx={active.target.x}
          cy={active.target.y}
          r="13"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
          animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.9, 0.25, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Read badge */}
        <rect x="276" y="24" width="102" height="24" rx="6" fill="#12141f" stroke="#34d399" strokeWidth="1.1" />
        <text x="327" y="40" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontWeight="700">
          {active.readLabel}
        </text>

        <text x="210" y="204" textAnchor="middle" fill="#9ca3bc" fontSize="8.8">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
