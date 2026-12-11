"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type ProgressionId = "pop" | "jazz" | "modal" | "relative";

const RING_MAJOR = ["C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
const RING_MINOR = ["Am", "Em", "Bm", "F#m", "C#m", "G#m", "D#m", "Bbm", "Fm", "Cm", "Gm", "Dm"];

const PRESETS: {
  id: ProgressionId;
  labelFa: string;
  labelEn: string;
  chords: string;
  roman: string;
  color: string;
  activeMajorIdx: number[];
  activeMinorIdx: number[];
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "pop",
    labelFa: "پاپ I–V–vi–IV",
    labelEn: "Pop I–V–vi–IV",
    chords: "C → G → Am → F",
    roman: "I  –  V  –  vi  –  IV",
    color: "#22d3ee",
    activeMajorIdx: [0, 1, 11],
    activeMinorIdx: [0],
    noteFa: "چهار آکورد همسایه روی دایرهٔ پنجم‌ها (C, G, F و مینور نسبی Am) بیشترین هارمونی مشترک و جذابیت پاپ را می‌سازند.",
    noteEn: "Four tight neighbors on the Circle (C, G, F, and relative Am) share smooth voice-leading behind countless pop hits.",
  },
  {
    id: "jazz",
    labelFa: "جَز ii–V–I",
    labelEn: "Jazz ii–V–I",
    chords: "Dm7 → G7 → Cmaj7",
    roman: "ii7  →  V7  →  Imaj7",
    color: "#f59e0b",
    activeMajorIdx: [0, 1],
    activeMinorIdx: [11],
    noteFa: "حرکت پادساعتگرد روی پنجم‌ها (D به G به C) قوی‌ترین کشش هارمونیک موسیقی جَز و کلاسیک را ایجاد می‌کند.",
    noteEn: "Counter-clockwise 5th resolution (Dm7 → G7 → Cmaj7) creates the strongest cadential gravity in jazz and classical harmony.",
  },
  {
    id: "modal",
    labelFa: "قرض مدال iv → I",
    labelEn: "Modal Borrow iv → I",
    chords: "C → F → Fm → C",
    roman: "I  –  IV  –  iv  –  I",
    color: "#c084fc",
    activeMajorIdx: [0, 11],
    activeMinorIdx: [8],
    noteFa: "قرض گرفتن آکورد Fm از گام هم‌نام C مینور، یک نت لا‌بمل (Ab) غمگین و سینمایی به قلب گام شاد C ماژور می‌آورد.",
    noteEn: "Borrowing Fm from parallel C minor drops a poignant Ab into bright C major for instant cinematic nostalgia.",
  },
  {
    id: "relative",
    labelFa: "مینور نسبی و سرکلید",
    labelEn: "Relative Minor & Sharps",
    chords: "G Major ↔ E Minor (1♯: F#)",
    roman: "Same Key Signature",
    color: "#34d399",
    activeMajorIdx: [1],
    activeMinorIdx: [1],
    noteFa: "هر گام ماژور و مینورِ روبه‌رویش روی حلقهٔ داخلی دقیقاً یک سرکلید و نت‌های یکسان دارند (هر پله ساعتگرد = یک دیز بیشتر).",
    noteEn: "Each outer Major key shares its exact key signature with the inner Relative Minor (each clockwise step adds one sharp).",
  },
];

/**
 * INTERACTIVE EXPLAINER — Circle of Fifths & Functional Harmony Progressions.
 */
export function CircleOfFifthsHarmonyExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<ProgressionId>("pop");
  const active = PRESETS.find((p) => p.id === preset) ?? PRESETS[0];

  const cx = 122;
  const cy = 98;
  const rOuter = 68;
  const rInner = 42;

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
        aria-label={L("دایرهٔ پنجم‌ها و توالی‌های آکورد کاربردی", "Interactive Circle of Fifths and harmonic chord progressions")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Circle of Fifths Wheel */}
        <g direction="ltr" fontFamily="monospace">
          <circle cx={cx} cy={cy} r={rOuter + 12} fill="#111827" stroke="#243047" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r={rInner + 12} fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={cx} cy={cy} r="22" fill="#0d1320" stroke={active.color} strokeWidth="1.2" strokeOpacity="0.6" />
          <text x={cx} y={cy - 2} fontSize="7.5" fontWeight="700" fill={active.color} textAnchor="middle">
            5THS
          </text>
          <text x={cx} y={cy + 8} fontSize="6.5" fill="#94a3b8" textAnchor="middle">
            +1♯ ↻
          </text>

          {RING_MAJOR.map((note, idx) => {
            const angle = (idx * 30 - 90) * (Math.PI / 180);
            const mx = Number((cx + rOuter * Math.cos(angle)).toFixed(2));
            const my = Number((cy + rOuter * Math.sin(angle)).toFixed(2));
            const ix = Number((cx + rInner * Math.cos(angle)).toFixed(2));
            const iy = Number((cy + rInner * Math.sin(angle)).toFixed(2));
            const isMaj = active.activeMajorIdx.includes(idx);
            const isMin = active.activeMinorIdx.includes(idx);

            return (
              <g key={note}>
                <circle
                  cx={mx}
                  cy={my}
                  r={isMaj ? 10.5 : 8.5}
                  fill={isMaj ? active.color : "#182234"}
                  fillOpacity={isMaj ? 0.25 : 0.9}
                  stroke={isMaj ? active.color : "#334155"}
                  strokeWidth={isMaj ? 1.8 : 0.9}
                  className="transition-all duration-300"
                />
                <text
                  x={mx}
                  y={my + 3}
                  fontSize="7.5"
                  fontWeight={isMaj ? "800" : "600"}
                  fill={isMaj ? "#f8fafc" : "#94a3b8"}
                  textAnchor="middle"
                >
                  {note}
                </text>

                <circle
                  cx={ix}
                  cy={iy}
                  r={isMin ? 8.5 : 6.5}
                  fill={isMin ? active.color : "#0f172a"}
                  fillOpacity={isMin ? 0.28 : 0.9}
                  stroke={isMin ? active.color : "#243047"}
                  strokeWidth={isMin ? 1.5 : 0.8}
                  className="transition-all duration-300"
                />
                <text
                  x={ix}
                  y={iy + 2.4}
                  fontSize="6"
                  fontWeight={isMin ? "800" : "500"}
                  fill={isMin ? "#f8fafc" : "#64748b"}
                  textAnchor="middle"
                >
                  {RING_MINOR[idx]}
                </text>
              </g>
            );
          })}
        </g>

        {/* Right Info Card */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="220" y="24" width="170" height="148" rx="7" fill="#111827" stroke={active.color} strokeWidth="1.2" strokeOpacity="0.7" />
          <text x="305" y="45" fontSize="8" fontWeight="700" fill="#94a3b8" textAnchor="middle">
            HARMONIC MOVEMENT
          </text>
          <text x="305" y="68" fontSize="11.5" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.chords}
          </text>
          <rect x="234" y="80" width="142" height="22" rx="4" fill="#0d1320" stroke="#243047" strokeWidth="1" />
          <text x="305" y="94" fontSize="8.5" fontWeight="700" fill="#f8fafc" textAnchor="middle">
            {active.roman}
          </text>

          {/* Harmonic Function Legend */}
          <text x="234" y="122" fontSize="7.2" fill="#22d3ee">
            ● Tonic (I / vi): Home & Rest
          </text>
          <text x="234" y="138" fontSize="7.2" fill="#f59e0b">
            ● Subdominant (IV / ii): Motion
          </text>
          <text x="234" y="154" fontSize="7.2" fill="#f43f5e">
            ● Dominant (V7): Pulls Back to I
          </text>
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
