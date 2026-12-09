"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type LawKey = "proximity" | "similarity" | "closure";

const LAWS: {
  id: LawKey;
  labelFa: string;
  labelEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "proximity",
    labelFa: "اصل مجاورت (Proximity)",
    labelEn: "Proximity",
    noteFa: "عناصر نزدیک به هم بدون هیچ خط و کادری به‌عنوان یک گروه واحد ادراک می‌شوند.",
    noteEn: "Elements placed close together are perceived as a unified group with zero borders.",
  },
  {
    id: "similarity",
    labelFa: "اصل شباهت (Similarity)",
    labelEn: "Similarity",
    noteFa: "عناصر هم‌رنگ یا هم‌شکل حتی با فاصله، در ذهن مخاطب هم‌خانواده و مرتبط دیده می‌شوند.",
    noteEn: "Shared color or shape binds elements into a visual family even when spaced apart.",
  },
  {
    id: "closure",
    labelFa: "بستار و شکل-زمینه (Closure)",
    labelEn: "Closure & Figure-Ground",
    noteFa: "مغز بخش‌های ناتمام را خودکار تکمیل می‌کند و پیش‌زمینه (شکل) را از زمینه جدا می‌سازد.",
    noteEn: "The brain effortlessly completes missing edges and separates foreground figure from ground.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Gestalt Perceptual Laws (Proximity, Similarity, Closure & Figure-Ground).
 */
export function GestaltPrinciplesExplainer() {
  const { L } = useExplainerLocale();
  const [law, setLaw] = useState<LawKey>("proximity");
  const active = LAWS.find((l) => l.id === law) ?? LAWS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {LAWS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLaw(l.id)}
            aria-pressed={law === l.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              law === l.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(l.labelFa, l.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمایش تعاملی اصول گشتالت شامل مجاورت، شباهت و بستار", "Interactive Gestalt principles: proximity, similarity, and closure")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {law === "proximity" && (
          <g direction="ltr">
            {/* Left: Uniform grid = 1 blob */}
            <rect x="34" y="26" width="150" height="146" rx="7" fill="#131b2e" stroke="#334155" strokeWidth="1" />
            <text x="109" y="44" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#94a3b8" textAnchor="middle">
              UNIFORM = 1 BLOCK
            </text>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <circle key={`u-${r}-${c}`} cx={67 + c * 28} cy={66 + r * 24} r="7" fill="#64748b" />
              )),
            )}

            {/* Right: Grouped by proximity = 2 clear columns */}
            <rect x="206" y="26" width="180" height="146" rx="7" fill="#131b2e" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="296" y="44" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#38bdf8" textAnchor="middle">
              PROXIMITY = 2 GROUPS
            </text>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const gx = c < 2 ? 238 + c * 22 : 308 + (c - 2) * 22;
                return (
                  <motion.circle
                    key={`p-${r}-${c}`}
                    initial={{ cx: 238 + c * 32 }}
                    animate={{ cx: gx }}
                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    cy={66 + r * 24}
                    r="7"
                    fill={c < 2 ? "#38bdf8" : "#a78bfa"}
                  />
                );
              }),
            )}
            <text x="249" y="160" fontFamily="monospace" fontSize="7.5" fill="#7dd3fc" textAnchor="middle">GROUP A</text>
            <text x="319" y="160" fontFamily="monospace" fontSize="7.5" fill="#c4b5fd" textAnchor="middle">GROUP B</text>
          </g>
        )}

        {law === "similarity" && (
          <g direction="ltr">
            <rect x="42" y="26" width="336" height="146" rx="7" fill="#131b2e" stroke="#334155" strokeWidth="1" />
            <text x="210" y="44" fontFamily="monospace" fontSize="8.5" fontWeight="700" fill="#cbd5e1" textAnchor="middle">
              EQUAL SPACING — GROUPED BY COLOR &amp; SHAPE
            </text>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => {
                const isAccent = r === 1;
                const cx = 85 + c * 50;
                const cy = 72 + r * 36;
                return isAccent ? (
                  <motion.rect
                    key={`s-${r}-${c}`}
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    x={cx - 9}
                    y={cy - 9}
                    width="18"
                    height="18"
                    rx="4"
                    fill="#10b981"
                  />
                ) : (
                  <circle key={`s-${r}-${c}`} cx={cx} cy={cy} r="9" fill="#475569" />
                );
              }),
            )}
            <text x="210" y="164" fontFamily="monospace" fontSize="8" fill="#34d399" textAnchor="middle">
              EYE READS MIDDLE ROW AS ONE CONNECTED ACTION BAR
            </text>
          </g>
        )}

        {law === "closure" && (
          <g direction="ltr">
            {/* Left: Kanizsa-style Closure Triangle */}
            <rect x="34" y="26" width="166" height="146" rx="7" fill="#131b2e" stroke="#334155" strokeWidth="1" />
            <text x="117" y="44" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#a78bfa" textAnchor="middle">
              CLOSURE (IMPLIED SHAPE)
            </text>
            {/* Three notched circles forming an invisible white triangle */}
            <circle cx="117" cy="68" r="16" fill="#8b5cf6" />
            <circle cx="80" cy="134" r="16" fill="#8b5cf6" />
            <circle cx="154" cy="134" r="16" fill="#8b5cf6" />
            <motion.polygon
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              points="117,68 80,134 154,134"
              fill="#131b2e"
            />
            <polygon points="117,68 80,134 154,134" fill="none" stroke="#c4b5fd" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.65" />

            {/* Right: Figure-Ground Scrim Modal */}
            <rect x="216" y="26" width="170" height="146" rx="7" fill="#0b101b" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="301" y="44" fontFamily="monospace" fontSize="8" fontWeight="700" fill="#38bdf8" textAnchor="middle">
              FIGURE vs GROUND
            </text>
            {/* Dimmed background content (Ground) */}
            <rect x="228" y="54" width="146" height="14" rx="3" fill="#1e293b" opacity="0.55" />
            <rect x="228" y="74" width="110" height="10" rx="3" fill="#1e293b" opacity="0.45" />
            <rect x="228" y="138" width="146" height="16" rx="3" fill="#1e293b" opacity="0.45" />
            {/* Elevated foreground card (Figure) */}
            <motion.rect
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              x="246"
              y="74"
              width="110"
              height="64"
              rx="7"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="1.4"
            />
            <text x="301" y="101" fontFamily="monospace" fontSize="8.5" fontWeight="700" fill="#f8fafc" textAnchor="middle">ACTIVE FIGURE</text>
            <rect x="268" y="112" width="66" height="16" rx="4" fill="#38bdf8" />
            <text x="301" y="123" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#0f172a" textAnchor="middle">CONFIRM</text>
          </g>
        )}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
