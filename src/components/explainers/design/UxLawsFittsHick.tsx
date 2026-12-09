"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type LawMode = "fitts" | "hick";

const MODES: {
  id: LawMode;
  labelFa: string;
  labelEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "fitts",
    labelFa: "قانون فیتس (اندازه و فاصلهٔ شست)",
    labelEn: "Fitts's Law (Size & Distance)",
    noteFa: "دکمهٔ بزرگ در ناحیهٔ دسترسی شست (۴۸px) تا ۳ برابر سریع‌تر از گوشهٔ دور لمس می‌شود.",
    noteEn: "Large 48px thumb-zone targets cut tap time and miss-clicks dramatically vs tiny corners.",
  },
  {
    id: "hick",
    labelFa: "قانون هیک (۴ گزینه در برابر ۱۶ گزینه)",
    labelEn: "Hick's Law (4 vs 16 Options)",
    noteFa: "افزایش گزینه‌های هم‌وزن زمان تصمیم را لگاریتمی بالا می‌برد؛ دسته‌بندی تصمیم را فوری می‌کند.",
    noteEn: "Decision time climbs logarithmically with extra equal options; curating unlocks speed.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Core UX Laws: Fitts's Law (Target Size/Distance) & Hick's Law (Choice Overload).
 */
export function UxLawsFittsHickExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<LawMode>("fitts");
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
                ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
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
        aria-label={L("مقایسه قانون فیتس و قانون هیک در تجربه کاربری", "Visual comparison of Fitts's Law target reach and Hick's Law decision time")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {mode === "fitts" ? (
          <g direction="ltr">
            {/* Left Phone: Poor Tiny Far Target */}
            <rect x="52" y="22" width="110" height="154" rx="14" fill="#111827" stroke="#475569" strokeWidth="1.4" />
            <rect x="64" y="34" width="22" height="14" rx="3" fill="#fb7185" />
            <text x="75" y="44" fontFamily="monospace" fontSize="6.5" fontWeight="700" fill="#0f172a" textAnchor="middle">GO</text>

            {/* Long travel arc from thumb to top-left */}
            <motion.path
              d="M 136 146 Q 112 90 77 48"
              fill="none"
              stroke="#fb7185"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6 }}
            />
            <circle cx="136" cy="146" r="10" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
            <text x="107" y="114" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#fca5a5" textAnchor="middle">FAR + TINY</text>
            <text x="107" y="128" fontFamily="monospace" fontSize="9" fontWeight="700" fill="#fb7185" textAnchor="middle">~1.4s / MISS</text>

            {/* Right Phone: Strong Thumb-Zone 48px Target */}
            <rect x="258" y="22" width="110" height="154" rx="14" fill="#111827" stroke="#10b981" strokeWidth="1.5" />
            {/* Natural thumb reach arc */}
            <path d="M 270 162 A 78 78 0 0 1 356 106 L 356 164 Z" fill="#10b981" fillOpacity="0.12" />
            <motion.rect
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              x="270"
              y="134"
              width="86"
              height="26"
              rx="7"
              fill="#10b981"
            />
            <text x="313" y="150" fontFamily="monospace" fontSize="8.5" fontWeight="800" fill="#0f172a" textAnchor="middle">PRIMARY 48px</text>
            <text x="313" y="84" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#6ee7b7" textAnchor="middle">THUMB ZONE</text>
            <text x="313" y="100" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill="#34d399" textAnchor="middle">~0.4s / FAST</text>

            {/* Center Formula Badge */}
            <rect x="172" y="78" width="76" height="44" rx="6" fill="#131b2e" stroke="#334155" strokeWidth="1" />
            <text x="210" y="95" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">FITTS LAW</text>
            <text x="210" y="111" fontFamily="monospace" fontSize="8.5" fontWeight="700" fill="#38bdf8" textAnchor="middle">T ∝ log(D/W)</text>
          </g>
        ) : (
          <g direction="ltr">
            {/* Left: 16 Cluttered Equal Buttons */}
            <rect x="30" y="26" width="170" height="146" rx="7" fill="#131b2e" stroke="#fb7185" strokeWidth="1.2" />
            <text x="115" y="43" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#fb7185" textAnchor="middle">
              16 EQUAL CHOICES (~3.4s)
            </text>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`h-${r}-${c}`}
                  x={42 + c * 38}
                  y={54 + r * 24}
                  width="32"
                  height="17"
                  rx="3"
                  fill="#334155"
                  stroke="#64748b"
                  strokeWidth="0.8"
                />
              )),
            )}
            <text x="115" y="162" fontFamily="monospace" fontSize="7.5" fill="#fca5a5" textAnchor="middle">CHOICE PARALYSIS</text>

            {/* Right: 4 Curated Choices */}
            <rect x="220" y="26" width="170" height="146" rx="7" fill="#131b2e" stroke="#10b981" strokeWidth="1.2" />
            <text x="305" y="43" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#34d399" textAnchor="middle">
              4 CURATED CHOICES (~0.9s)
            </text>
            {[0, 1, 2, 3].map((i) => (
              <motion.rect
                key={`c-${i}`}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.06 }}
                x={238}
                y={56 + i * 24}
                width="134"
                height="18"
                rx="4"
                fill={i === 0 ? "#10b981" : "#1e293b"}
                stroke={i === 0 ? "#34d399" : "#475569"}
                strokeWidth="1"
              />
            ))}
            <text x="305" y="68" fontFamily="monospace" fontSize="7.5" fontWeight="800" fill="#0f172a" textAnchor="middle">RECOMMENDED</text>
            <text x="305" y="162" fontFamily="monospace" fontSize="7.5" fill="#6ee7b7" textAnchor="middle">CLEAR DECISION</text>
          </g>
        )}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
