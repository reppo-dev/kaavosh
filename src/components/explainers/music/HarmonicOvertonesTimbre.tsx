"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type TimbreId = "sine" | "saw" | "square" | "tar";

const TIMBRES: {
  id: TimbreId;
  labelFa: string;
  labelEn: string;
  wavePath: string;
  harmonics: number[];
  badge: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "sine",
    labelFa: "سینوسی (خالص)",
    labelEn: "Sine (Pure)",
    wavePath: "M34 98 C50 56, 68 56, 84 98 C100 140, 118 140, 134 98 C150 56, 168 56, 184 98",
    harmonics: [1.0, 0, 0, 0, 0, 0, 0, 0],
    badge: "ONLY FUNDAMENTAL (f1)",
    color: "#38bdf8",
    noteFa: "موج سینوسی هیچ هارمونیک اضافه‌ای ندارد (فقط فرکانس پایه f1)—صاف، شفاف و ایده‌آل برای ساب‌بیس.",
    noteEn: "A pure Sine wave carries zero overtones (fundamental f1 only)—smooth and clean for deep sub-bass.",
  },
  {
    id: "saw",
    labelFa: "دندانه‌اره‌ای (غنی)",
    labelEn: "Sawtooth (Rich)",
    wavePath: "M34 132 L84 64 L84 132 L134 64 L134 132 L184 64",
    harmonics: [1.0, 0.52, 0.36, 0.27, 0.21, 0.17, 0.14, 0.12],
    badge: "ALL EVEN & ODD (1/n)",
    color: "#f59e0b",
    noteFa: "دندانه‌اره‌ای تمام هارمونیک‌های زوج و فرد را دارد؛ صدایی درخشان، تیز و بهترین مادهٔ خام برای فیلتر سینتی‌سایزر.",
    noteEn: "Sawtooth packs every even and odd harmonic (1/n decay)—bright, brassy raw fuel for subtractive synth filters.",
  },
  {
    id: "square",
    labelFa: "مربعی (فرد / رترو)",
    labelEn: "Square (Odd Only)",
    wavePath: "M34 132 L34 64 L84 64 L84 132 L134 132 L134 64 L184 64",
    harmonics: [1.0, 0, 0.38, 0, 0.23, 0, 0.16, 0],
    badge: "ODD HARMONICS ONLY (1,3,5,7)",
    color: "#c084fc",
    noteFa: "موج مربعی فقط هارمونیک‌های فرد (۱، ۳، ۵، ۷) دارد و صدایی توخالی، چوبی و شبیه کلارینت یا بازی‌های ۸بیتی می‌سازد.",
    noteEn: "Square waves contain only odd harmonics (1, 3, 5, 7), giving that hollow clarinet-like and retro chiptune character.",
  },
  {
    id: "tar",
    labelFa: "ساز زخمه‌ای (تار/گیتار)",
    labelEn: "Plucked Acoustic (Tar)",
    wavePath: "M34 98 Q46 58 60 112 Q74 70 92 126 Q112 74 136 116 Q158 84 184 98",
    harmonics: [0.85, 0.95, 0.62, 0.45, 0.58, 0.32, 0.22, 0.15],
    badge: "BODY RESONANCE + RICH OVERTONES",
    color: "#34d399",
    noteFa: "در سازهای آکوستیک (مثل تار و گیتار)، رزونانس جعبهٔ چوبی/پوستی هارمونیک‌های ۲ و ۵ را تقویت کرده و رنگ صدای زنده می‌سازد.",
    noteEn: "Acoustic instruments like Persian Tar or guitar boost specific upper overtones via body resonance, creating unique timbre.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Waveforms, Harmonic Overtone Series & Acoustic Timbre.
 */
export function HarmonicOvertonesTimbreExplainer() {
  const { L } = useExplainerLocale();
  const [timbre, setTimbre] = useState<TimbreId>("saw");
  const active = TIMBRES.find((t) => t.id === timbre) ?? TIMBRES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TIMBRES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTimbre(t.id)}
            aria-pressed={timbre === t.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              timbre === t.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(t.labelFa, t.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("رابطهٔ شکل موج با طیف هارمونیک‌ها و رنگ صدا (Timbre)", "Waveform shape versus harmonic overtone spectrum defining musical timbre")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Time-domain Waveform */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="24" width="166" height="148" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="38" y="40" fontSize="7.5" fontWeight="700" fill="#94a3b8">
            WAVEFORM (TIME)
          </text>
          <line x1="34" y1="98" x2="184" y2="98" stroke="#334155" strokeWidth="1" strokeDasharray="3 2" />
          <path
            d={active.wavePath}
            fill="none"
            stroke={active.color}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="111" y="160" fontSize="7.2" fontWeight="700" fill={active.color} textAnchor="middle">
            PITCH = SAME 440 Hz (A4)
          </text>
        </g>

        {/* Right: Frequency-domain Harmonic Bars */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="206" y="24" width="186" height="148" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="216" y="40" fontSize="7.5" fontWeight="700" fill="#94a3b8">
            HARMONIC SPECTRUM (f1–f8)
          </text>
          <line x1="216" y1="142" x2="382" y2="142" stroke="#334155" strokeWidth="1.2" />

          {active.harmonics.map((amp, idx) => {
            const barH = Math.max(2, amp * 84);
            const x = 220 + idx * 20;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={142 - barH}
                  width="13"
                  height={barH}
                  rx="2.5"
                  fill={amp > 0 ? active.color : "#1e293b"}
                  fillOpacity={idx === 0 ? 0.95 : 0.72}
                  className="transition-all duration-300"
                />
                <text x={x + 6.5} y="154" fontSize="6.8" fill="#94a3b8" textAnchor="middle">
                  f{idx + 1}
                </text>
              </g>
            );
          })}

          <text x="299" y="166" fontSize="6.8" fontWeight="700" fill={active.color} textAnchor="middle">
            {active.badge}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
