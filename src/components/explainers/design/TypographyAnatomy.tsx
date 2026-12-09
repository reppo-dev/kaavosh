"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type Mode = "anatomy" | "kerning" | "overshoot";

const MODES: {
  id: Mode;
  labelFa: string;
  labelEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "anatomy",
    labelFa: "خط پایه و x-Height",
    labelEn: "Baseline & x-Height",
    noteFa: "ارتفاع x بزرگ‌تر (x-Height) متن‌های ریز موبایل را به‌طور محسوسی خواناتر می‌کند.",
    noteEn: "A generous x-height with clear ascenders and descenders keeps small UI text crisp.",
  },
  {
    id: "kerning",
    labelFa: "کرنینگ در برابر ترکینگ",
    labelEn: "Kerning vs Tracking",
    noteFa: "کرنینگ شکاف نوری میان جفت حروف خاص (A و V) را می‌بندد؛ ترکینگ همهٔ حروف را یکسان باز می‌کند.",
    noteEn: "Kerning fixes individual optical pairs (AV), while tracking adjusts all letter spacing uniformly.",
  },
  {
    id: "overshoot",
    labelFa: "بیش‌جهش نوری (H و O)",
    labelEn: "Optical Overshoot",
    noteFa: "حرف گرد O باید ۲ تا ۴٪ از خط سقف و پایه بیرون بزند تا هم‌قد حرف تخت H دیده شود.",
    noteEn: "Curved letters like O extend 2–4% past Cap and Baseline so they appear optically equal to H.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Typography Anatomy, Kerning vs Tracking & Optical Overshoot.
 */
export function TypographyAnatomyExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<Mode>("anatomy");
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
                ? "border-indigo-400/70 bg-indigo-500/20 text-indigo-200"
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
        aria-label={L("آناتومی تایپوگرافی شامل خط پایه، ارتفاع x، کرنینگ و بیش‌جهش نوری", "Typography anatomy showing baseline, x-height, kerning, and optical overshoot")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {mode === "anatomy" && (
          <g direction="ltr">
            {/* Guide lines */}
            <line x1="36" y1="48" x2="314" y2="48" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="36" y1="78" x2="314" y2="78" stroke="#a78bfa" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="36" y1="130" x2="314" y2="130" stroke="#10b981" strokeWidth="1.5" />
            <line x1="36" y1="158" x2="314" y2="158" stroke="#fb7185" strokeWidth="1" strokeDasharray="3 3" />

            {/* x-height highlight band */}
            <rect x="36" y="78" width="278" height="52" fill="#a78bfa" fillOpacity="0.09" />

            {/* Crisp specimen word */}
            <motion.text
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              x="174"
              y="130"
              fontFamily="Georgia, serif"
              fontSize="74"
              fontWeight="700"
              fill="#f8fafc"
              textAnchor="middle"
            >
              Typeg
            </motion.text>

            {/* Right metric labels */}
            <g fontFamily="monospace" fontSize="8" textAnchor="middle">
              <text x="356" y="51" fill="#38bdf8" fontWeight="700">ASCENDER</text>
              <text x="356" y="81" fill="#c4b5fd" fontWeight="700">x-HEIGHT</text>
              <text x="356" y="133" fill="#34d399" fontWeight="700">BASELINE</text>
              <text x="356" y="161" fill="#fb7185" fontWeight="700">DESCENDER</text>
            </g>
          </g>
        )}

        {mode === "kerning" && (
          <g direction="ltr">
            {/* Left panel: Unkerned vs Kerned */}
            <rect x="32" y="26" width="170" height="146" rx="7" fill="#131b2e" stroke="#334155" strokeWidth="1" />
            <text x="117" y="45" fontFamily="monospace" fontSize="8.5" fontWeight="700" fill="#fb7185" textAnchor="middle">
              RAW (NO KERNING)
            </text>
            <text x="84" y="114" fontFamily="system-ui, sans-serif" fontSize="56" fontWeight="800" fill="#e2e8f0" textAnchor="middle">A</text>
            <text x="148" y="114" fontFamily="system-ui, sans-serif" fontSize="56" fontWeight="800" fill="#e2e8f0" textAnchor="middle">V</text>
            {/* Awkward gap highlight */}
            <rect x="104" y="64" width="24" height="54" fill="#fb7185" fillOpacity="0.24" stroke="#fb7185" strokeDasharray="3 2" />
            <text x="117" y="152" fontFamily="monospace" fontSize="8" fill="#fca5a5" textAnchor="middle">OPTICAL GAP</text>

            {/* Right panel: Optical Kerning */}
            <rect x="218" y="26" width="170" height="146" rx="7" fill="#131b2e" stroke="#10b981" strokeWidth="1.2" />
            <text x="303" y="45" fontFamily="monospace" fontSize="8.5" fontWeight="700" fill="#34d399" textAnchor="middle">
              OPTICAL KERNING
            </text>
            <motion.text
              initial={{ x: 0 }}
              animate={{ x: 9 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              x="276"
              y="114"
              fontFamily="system-ui, sans-serif"
              fontSize="56"
              fontWeight="800"
              fill="#f8fafc"
              textAnchor="middle"
            >
              A
            </motion.text>
            <motion.text
              initial={{ x: 0 }}
              animate={{ x: -9 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              x="330"
              y="114"
              fontFamily="system-ui, sans-serif"
              fontSize="56"
              fontWeight="800"
              fill="#f8fafc"
              textAnchor="middle"
            >
              V
            </motion.text>
            <text x="303" y="152" fontFamily="monospace" fontSize="8" fill="#6ee7b7" textAnchor="middle">BALANCED (-18px)</text>
          </g>
        )}

        {mode === "overshoot" && (
          <g direction="ltr">
            {/* Cap line & Baseline */}
            <line x1="42" y1="54" x2="310" y2="54" stroke="#38bdf8" strokeWidth="1.3" />
            <line x1="42" y1="142" x2="310" y2="142" stroke="#10b981" strokeWidth="1.3" />

            {/* Flat H sits strictly between y=54 and y=142 */}
            <g fill="#e2e8f0">
              <rect x="78" y="54" width="16" height="88" rx="1" />
              <rect x="134" y="54" width="16" height="88" rx="1" />
              <rect x="94" y="90" width="40" height="14" />
            </g>

            {/* Curved O extends 4px past Cap (y=50) and Baseline (y=146) */}
            <motion.ellipse
              initial={{ ry: 44 }}
              animate={{ ry: 48 }}
              transition={{ duration: 0.45 }}
              cx="230"
              cy="98"
              rx="38"
              ry={48}
              fill="none"
              stroke="#f8fafc"
              strokeWidth="15"
            />

            {/* Highlight overshoot arcs */}
            <rect x="184" y="42" width="92" height="12" rx="2" fill="#f59e0b" fillOpacity="0.28" stroke="#f59e0b" strokeWidth="1" />
            <rect x="184" y="142" width="92" height="12" rx="2" fill="#f59e0b" fillOpacity="0.28" stroke="#f59e0b" strokeWidth="1" />

            <g fontFamily="monospace" fontSize="8" textAnchor="middle">
              <text x="354" y="52" fill="#fbbf24" fontWeight="700">+3% OVER</text>
              <text x="354" y="98" fill="#94a3b8">CAP = 88px</text>
              <text x="354" y="149" fill="#fbbf24" fontWeight="700">+3% UNDER</text>
            </g>
          </g>
        )}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
