"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type AdsrPreset = "pluck" | "pad" | "kick808" | "brass";

const PRESETS: {
  id: AdsrPreset;
  labelFa: string;
  labelEn: string;
  a: number;
  d: number;
  s: number;
  r: number;
  valuesText: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "pluck",
    labelFa: "پلاک کوتاه (Pluck)",
    labelEn: "Snappy Pluck",
    a: 8,
    d: 58,
    s: 0.04,
    r: 32,
    valuesText: "A: 2ms · D: 220ms · S: 0% · R: 120ms",
    color: "#22d3ee",
    noteFa: "Attack صفر و Sustain صفر: صدا فوری ضربه می‌زند و با Decay کوتاه مثل تار یا سینث-پلاک محو می‌شود.",
    noteEn: "Zero Attack and zero Sustain: instant percussive snap followed by a crisp Decay tail.",
  },
  {
    id: "pad",
    labelFa: "پد ابری (Lush Pad)",
    labelEn: "Lush Cinematic Pad",
    a: 92,
    d: 44,
    s: 0.82,
    r: 108,
    valuesText: "A: 900ms · D: 500ms · S: 82% · R: 2.2s",
    color: "#c084fc",
    noteFa: "Attack کند و Release طولانی باعث می‌شود آکوردها مثل ابر آرام به هم گره بخورند و پس‌زمینهٔ فضایی بسازند.",
    noteEn: "Slow Attack and long Release melt chords into each other for dreamy ambient backgrounds.",
  },
  {
    id: "kick808",
    labelFa: "۸۰۸ کوبنده (808 Bass)",
    labelEn: "Punchy 808 Sub",
    a: 4,
    d: 118,
    s: 0.32,
    r: 52,
    valuesText: "A: 1ms · D: 650ms · S: 32% · R: 280ms",
    color: "#f59e0b",
    noteFa: "شروع آنی برای پانچ ضربهٔ کیک + Decay کشیده برای بدنهٔ ساب‌بیسِ لرزان هیپ‌هاپ و ترپ.",
    noteEn: "Instant transient attack paired with a long, smooth decay gives trap and hip-hop 808s their chesty boom.",
  },
  {
    id: "brass",
    labelFa: "سینث بادی (Synth Brass)",
    labelEn: "Analog Synth Brass",
    a: 42,
    d: 54,
    s: 0.64,
    r: 38,
    valuesText: "A: 140ms · D: 320ms · S: 64% · R: 180ms",
    color: "#34d399",
    noteFa: "Attack نیمه‌سریع همراه با افت ملایم به Sustain متوسط، نفَس گرم و شکوفای سازهای بادی برنجی را شبیه‌سازی می‌کند.",
    noteEn: "Medium-fast bloom settling into a sturdy Sustain mimics the warm swell of analog brass sections.",
  },
];

/**
 * INTERACTIVE EXPLAINER — ADSR Envelope Contour & Synth Sound Sculpting.
 */
export function AdsrEnvelopeSynthesisExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<AdsrPreset>("pluck");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];

  const baseY = 148;
  const topY = 48;
  const startX = 44;
  const xA = startX + active.a;
  const xD = xA + active.d;
  const sustainY = baseY - active.s * (baseY - topY);
  const xS = 266;
  const xR = Math.min(382, xS + active.r);

  const linePath = `M${startX} ${baseY} L${xA} ${topY} L${xD} ${sustainY} L${xS} ${sustainY} L${xR} ${baseY}`;
  const fillPath = `${linePath} Z`;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p.id)}
            aria-pressed={preset === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              preset === p.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("نمودار تعاملی انولوپ ADSR در سینتی‌سایزر", "Interactive ADSR synth envelope diagram comparing Pluck, Pad, 808 Sub, and Synth Brass")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        <g direction="ltr" fontFamily="monospace">
          <text x="34" y="30" fontSize="8.5" fontWeight="800" fill={active.color}>
            ADSR ENVELOPE GENERATOR
          </text>
          <text x="386" y="30" fontSize="7.3" fill="#94a3b8" textAnchor="end">
            {active.valuesText}
          </text>

          {/* Grid axes */}
          <line x1="44" y1="44" x2="44" y2="152" stroke="#334155" strokeWidth="1.2" />
          <line x1="44" y1="148" x2="386" y2="148" stroke="#334155" strokeWidth="1.2" />
          <line x1="44" y1="48" x2="386" y2="48" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />

          {/* Gate On / Note Off markers */}
          <line x1={xS} y1="44" x2={xS} y2="156" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <text x={startX} y="164" fontSize="7" fontWeight="700" fill="#34d399" textAnchor="middle">
            KEY ON
          </text>
          <text x={xS} y="164" fontSize="7" fontWeight="700" fill="#f43f5e" textAnchor="middle">
            KEY OFF
          </text>

          {/* Envelope Fill + Stroke */}
          <path d={fillPath} fill={active.color} fillOpacity="0.18" />
          <path d={linePath} fill="none" stroke={active.color} strokeWidth="2.8" strokeLinejoin="round" />

          {/* Control Points */}
          <circle cx={xA} cy={topY} r="4.5" fill="#0d1320" stroke={active.color} strokeWidth="2" />
          <circle cx={xD} cy={sustainY} r="4.5" fill="#0d1320" stroke={active.color} strokeWidth="2" />
          <circle cx={xS} cy={sustainY} r="4.5" fill="#0d1320" stroke={active.color} strokeWidth="2" />
          <circle cx={xR} cy={baseY} r="4.5" fill="#0d1320" stroke={active.color} strokeWidth="2" />

          {/* Stage Labels */}
          <text x={(startX + xA) / 2 + 4} y="42" fontSize="8" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            A
          </text>
          <text x={(xA + xD) / 2} y={Math.max(64, (topY + sustainY) / 2)} fontSize="8" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            D
          </text>
          <text x={(xD + xS) / 2} y={Math.max(66, sustainY - 8)} fontSize="8" fontWeight="800" fill={active.color} textAnchor="middle">
            S ({Math.round(active.s * 100)}%)
          </text>
          <text x={(xS + xR) / 2 + 8} y={Math.min(136, (sustainY + baseY) / 2)} fontSize="8" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            R
          </text>
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
