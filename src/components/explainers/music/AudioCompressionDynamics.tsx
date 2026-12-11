"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type CompMode = "bypass" | "glue" | "punch" | "limit";

const MODES: {
  id: CompMode;
  labelFa: string;
  labelEn: string;
  ratioLabel: string;
  grDb: string;
  curveEndY: number;
  outPeakH: number;
  transientH: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "bypass",
    labelFa: "بای‌پس (۱:۱ خام)",
    labelEn: "Bypass (1:1 Raw)",
    ratioLabel: "1 : 1 · NO GR",
    grDb: "0.0 dB GR",
    curveEndY: 42,
    outPeakH: 92,
    transientH: 92,
    color: "#94a3b8",
    noteFa: "بدون فشرده‌سازی: ورودی و خروجی دقیقاً خطی (۱:۱) هستند و اختلاف بین قله‌ها و بخش آرام دست‌نخورده است.",
    noteEn: "Uncompressed 1:1 linear line: peaks and quiet tails pass untouched with full raw dynamic range.",
  },
  {
    id: "glue",
    labelFa: "باس چسبنده (۲:۱)",
    labelEn: "Mix Bus Glue (2:1)",
    ratioLabel: "2 : 1 · SOFT KNEE",
    grDb: "−2.5 dB GR",
    curveEndY: 64,
    outPeakH: 72,
    transientH: 78,
    color: "#34d399",
    noteFa: "نسبت ملایم ۲:۱ و فقط ۲ دسی‌بل کاهش: سازها را بی‌سر‌و‌صدا به هم می‌چسباند بدون آنکه نفس میکس را بگیرد.",
    noteEn: "Gentle 2:1 ratio with ~2 dB gain reduction glues instruments together while keeping natural breathing room.",
  },
  {
    id: "punch",
    labelFa: "پانچ اسنیر (Attack کُند)",
    labelEn: "Snare Punch (Slow Atk)",
    ratioLabel: "4 : 1 · 25ms ATK",
    grDb: "−6.0 dB GR",
    curveEndY: 78,
    outPeakH: 58,
    transientH: 90,
    color: "#22d3ee",
    noteFa: "Attack کُند ۲۵ms اجازه می‌دهد ضربهٔ اول (Transient) تیز رد شود و فقط بدنه را فشرده می‌کند—اسنیر کوبنده‌تر می‌شود!",
    noteEn: "A slow 25 ms Attack lets the crisp drum transient slip through untouched before clamping the body for extra snap.",
  },
  {
    id: "limit",
    labelFa: "لیمیتر دیوارآجری (∞:۱)",
    labelEn: "Brickwall Limiter (∞:1)",
    ratioLabel: "∞ : 1 · −1 dBTP",
    grDb: "−9.5 dB GR",
    curveEndY: 96,
    outPeakH: 48,
    transientH: 48,
    color: "#f43f5e",
    noteFa: "نسبت ∞:۱ هیچ قله‌ای را از سقف Threshold رد نمی‌کند؛ عالی برای حفاظت مستر، ولی فشار بیش‌ازحد پانچ را له می‌کند.",
    noteEn: "An ∞:1 brickwall ceiling blocks every peak past threshold—essential for mastering safety, fatiguing if pushed too hard.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Audio Compressor Transfer Curve & Transient Waveform Shaping.
 */
export function AudioCompressionDynamicsExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<CompMode>("punch");
  const active = MODES.find((m) => m.id === mode) ?? MODES[2];

  // Transfer curve: Origin (42, 154) -> Threshold knee (112, 96) -> Top-right (178, active.curveEndY)
  const curvePath = `M42 154 L112 96 L178 ${active.curveEndY}`;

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
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("منحنی انتقال کمپرسور (ورودی در برابر خروجی) و تاثیر Attack روی ترنزینت", "Compressor transfer curve (Input vs Output dB) and transient waveform response")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Transfer Curve (Input vs Output dB) */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="166" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            TRANSFER (IN/OUT)
          </text>
          <text x="186" y="36" fontSize="6.6" fontWeight="800" fill={active.color} textAnchor="end">
            {active.ratioLabel}
          </text>

          {/* Axes */}
          <line x1="42" y1="46" x2="42" y2="154" stroke="#475569" strokeWidth="1.2" />
          <line x1="42" y1="154" x2="180" y2="154" stroke="#475569" strokeWidth="1.2" />
          {/* 1:1 Reference diagonal */}
          <line x1="42" y1="154" x2="178" y2="46" stroke="#334155" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Threshold dashed guides */}
          <line x1="112" y1="46" x2="112" y2="154" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" opacity="0.65" />
          <text x="112" y="166" fontSize="6.8" fill="#f59e0b" textAnchor="middle">
            THRESHOLD
          </text>

          <path d={curvePath} fill="none" stroke={active.color} strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="112" cy="96" r="4.5" fill="#f59e0b" stroke="#0d1320" strokeWidth="1.5" />
        </g>

        {/* Right: Waveform Before/After + GR Meter */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="206" y="22" width="186" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="216" y="37" fontSize="7.3" fontWeight="700" fill="#94a3b8">
            OUTPUT TRANSIENT SHAPE
          </text>
          <text x="382" y="37" fontSize="7.5" fontWeight="800" fill={active.color} textAnchor="end">
            {active.grDb}
          </text>

          {/* Threshold horizontal line */}
          <line x1="216" y1="84" x2="382" y2="84" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <line x1="216" y1="146" x2="382" y2="146" stroke="#334155" strokeWidth="1.2" />

          {/* Ghost original peak bars */}
          {[92, 74, 58, 42, 30].map((h, i) => (
            <rect
              key={`g-${i}`}
              x={226 + i * 28}
              y={146 - h}
              width="18"
              height={h}
              rx="2"
              fill="#334155"
              fillOpacity="0.35"
            />
          ))}

          {/* Processed bars */}
          {[active.transientH, active.outPeakH, Math.round(active.outPeakH * 0.8), 40, 28].map((h, i) => (
            <rect
              key={`p-${i}`}
              x={228 + i * 28}
              y={146 - h}
              width="14"
              height={h}
              rx="2"
              fill={active.color}
              fillOpacity={i === 0 ? 0.95 : 0.72}
              className="transition-all duration-300"
            />
          ))}

          <text x="235" y="160" fontSize="6.5" fill="#f8fafc" textAnchor="middle">
            ATK
          </text>
          <text x="299" y="160" fontSize="6.5" fill="#94a3b8" textAnchor="middle">
            BODY / SUSTAIN
          </text>
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
