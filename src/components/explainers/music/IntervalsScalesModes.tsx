"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type ScaleId = "major" | "minor" | "dorian" | "shur";

const WHITE_KEYS = [
  { note: "C", x: 38, semi: 0 },
  { note: "D", x: 84, semi: 2 },
  { note: "E", x: 130, semi: 4 },
  { note: "F", x: 176, semi: 5 },
  { note: "G", x: 222, semi: 7 },
  { note: "A", x: 268, semi: 9 },
  { note: "B", x: 314, semi: 11 },
  { note: "C5", x: 360, semi: 12 },
];

const BLACK_KEYS = [
  { note: "C#", x: 69, semi: 1 },
  { note: "Eb", x: 115, semi: 3 },
  { note: "F#", x: 207, semi: 6 },
  { note: "Ab", x: 253, semi: 8 },
  { note: "Bb", x: 299, semi: 10 },
];

const SCALES: {
  id: ScaleId;
  labelFa: string;
  labelEn: string;
  formula: string;
  moodEn: string;
  color: string;
  semitones: number[];
  koronX?: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "major",
    labelFa: "ماژور (Ionian)",
    labelEn: "Major (Ionian)",
    formula: "W – W – H – W – W – W – H",
    moodEn: "Bright · Stable · Triad 1–3–5",
    color: "#22d3ee",
    semitones: [0, 2, 4, 5, 7, 9, 11, 12],
    noteFa: "الگوی پرده-پرده-نیم‌پرده-پرده-پرده-پرده-نیم‌پرده؛ تمام ۷ کلید سفید از Do تا Do بدون دیز و بمل.",
    noteEn: "Whole-Whole-Half-Whole-Whole-Whole-Half: all seven white keys from C to C with a bright major third.",
  },
  {
    id: "minor",
    labelFa: "مینور طبیعی (Aeolian)",
    labelEn: "Natural Minor",
    formula: "W – H – W – W – H – W – W",
    moodEn: "Melancholic · b3, b6, b7",
    color: "#818cf8",
    semitones: [0, 2, 3, 5, 7, 8, 10, 12],
    noteFa: "پایین آمدن درجه‌های سوم، ششم و هفتم (Eb, Ab, Bb) رنگ اندوهگین و درون‌گرای مینور را می‌سازد.",
    noteEn: "Lowering the 3rd, 6th, and 7th degrees (Eb, Ab, Bb) creates the classic introspective minor color.",
  },
  {
    id: "dorian",
    labelFa: "مد دورین (Dorian)",
    labelEn: "Dorian Mode",
    formula: "W – H – W – W – W – H – W",
    moodEn: "Groovy Minor · Natural 6th (A)",
    color: "#34d399",
    semitones: [0, 2, 3, 5, 7, 9, 10, 12],
    noteFa: "مینورِ با درجهٔ ششم طبیعی (A به جای Ab)؛ امضای جَز مدال، فانک و موسیقی متن‌های حماسی.",
    noteEn: "Minor scale with a raised natural 6th (A instead of Ab)—the soulful hallmark of modal jazz and funk.",
  },
  {
    id: "shur",
    labelFa: "دستگاه شور (کرن ایرانی)",
    labelEn: "Persian Shur (Koron)",
    formula: "3/4 – 3/4 – W – W – H – W – W",
    moodEn: "Microtonal · D Koron (D𝄳) = −50 cents",
    color: "#f59e0b",
    semitones: [0, 3, 5, 7, 8, 10, 12],
    koronX: 98,
    noteFa: "درجهٔ دومِ ربع‌پرده‌ای (رِ کُرُن، نیم‌بمل) بین C# و D قرار می‌گیرد و عطر اصیل دستگاه شور را می‌آفریند.",
    noteEn: "The second degree sits a quarter-tone flat (Koron, between C# and D), unlocking Persian Shur’s unmistakable soul.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Piano Keyboard Intervals, Western Modes & Persian Koron Microtone.
 */
export function IntervalsScalesModesExplainer() {
  const { L } = useExplainerLocale();
  const [scaleId, setScaleId] = useState<ScaleId>("major");
  const active = SCALES.find((s) => s.id === scaleId) ?? SCALES[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SCALES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScaleId(s.id)}
            aria-pressed={scaleId === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              scaleId === s.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(s.labelFa, s.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("کیبورد تعاملی گام‌ها، مدها و ربع‌پردهٔ کرن ایرانی", "Interactive keyboard comparing Major, Minor, Dorian, and Persian Shur quarter-tone scale")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Header Formula Bar */}
        <g direction="ltr" fontFamily="monospace">
          <text x="38" y="31" fontSize="9.5" fontWeight="800" fill={active.color}>
            {active.formula}
          </text>
          <text x="382" y="31" fontSize="7.5" fill="#94a3b8" textAnchor="end">
            {active.moodEn}
          </text>
        </g>

        {/* Piano Keyboard */}
        <g direction="ltr" fontFamily="monospace">
          {WHITE_KEYS.map((k) => {
            const on = active.semitones.includes(k.semi);
            return (
              <g key={k.note}>
                <rect
                  x={k.x}
                  y="44"
                  width="42"
                  height="126"
                  rx="4"
                  fill={on ? active.color : "#e2e8f0"}
                  fillOpacity={on ? 0.28 : 0.92}
                  stroke={on ? active.color : "#475569"}
                  strokeWidth={on ? 2 : 1}
                  className="transition-all duration-300"
                />
                {on && <circle cx={k.x + 21} cy="140" r="6" fill={active.color} />}
                <text
                  x={k.x + 21}
                  y="162"
                  fontSize="8"
                  fontWeight="700"
                  fill={on ? "#f8fafc" : "#334155"}
                  textAnchor="middle"
                >
                  {k.note}
                </text>
              </g>
            );
          })}

          {BLACK_KEYS.map((k) => {
            const on = active.semitones.includes(k.semi);
            return (
              <g key={k.note}>
                <rect
                  x={k.x}
                  y="44"
                  width="26"
                  height="78"
                  rx="3.5"
                  fill={on ? active.color : "#0f172a"}
                  stroke={on ? "#f8fafc" : "#334155"}
                  strokeWidth={on ? 1.8 : 1}
                  className="transition-all duration-300"
                />
                <text
                  x={k.x + 13}
                  y="112"
                  fontSize="7"
                  fontWeight="700"
                  fill={on ? "#0f172a" : "#94a3b8"}
                  textAnchor="middle"
                >
                  {k.note}
                </text>
              </g>
            );
          })}

          {/* Microtonal Koron Pin for Persian Shur */}
          {active.koronX && (
            <g>
              <line x1={active.koronX} y1="42" x2={active.koronX} y2="146" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
              <circle cx={active.koronX} cy="134" r="10" fill="#f59e0b" stroke="#0d1320" strokeWidth="2" />
              <text x={active.koronX} y="137" fontSize="8" fontWeight="800" fill="#0d1320" textAnchor="middle">
                D♭½
              </text>
              <rect x="64" y="148" width="76" height="16" rx="3" fill="#0d1320" stroke="#f59e0b" strokeWidth="1" />
              <text x="102" y="159" fontSize="6.8" fontWeight="700" fill="#fbbf24" textAnchor="middle">
                KORON (−50¢)
              </text>
            </g>
          )}
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
