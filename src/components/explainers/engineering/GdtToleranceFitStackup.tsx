"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type FitMode = "clearance" | "transition" | "press" | "stackup";

const MODES: {
  id: FitMode;
  labelFa: string;
  labelEn: string;
  isoCode: string;
  holeSpec: string;
  shaftSpec: string;
  gapText: string;
  shaftR: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "clearance",
    labelFa: "انطباق لقی (H7/g6)",
    labelEn: "Clearance (H7/g6)",
    isoCode: "H7 / g6",
    holeSpec: "20.000..20.021",
    shaftSpec: "19.980..19.993",
    gapText: "+7 to +41 µm GAP",
    shaftR: 28,
    color: "#38bdf8",
    noteFa: "سوراخ همیشه بزرگ‌تر از محور است؛ حرکت آزاد و روان بدون گیرپاژ (مناسب شفت چرخان و پیچ).",
    noteEn: "Hole always exceeds shaft diameter—guaranteed free sliding or rotation without binding.",
  },
  {
    id: "transition",
    labelFa: "انطباق انتقالی (H7/k6)",
    labelEn: "Transition (H7/k6)",
    isoCode: "H7 / k6",
    holeSpec: "20.000..20.021",
    shaftSpec: "20.002..20.015",
    gapText: "−15 to +19 µm",
    shaftR: 33,
    color: "#84cc16",
    noteFa: "بسیار کیپ و دقیق برای ترازکردن قطعات و پین‌های راهنما با ضربهٔ ملایم چکش پلاستیکی.",
    noteEn: "Snug precision locating fit for dowel pins and couplings—seats with light hand/mallet force.",
  },
  {
    id: "press",
    labelFa: "انطباق پرسی (H7/p6)",
    labelEn: "Press Fit (H7/p6)",
    isoCode: "H7 / p6",
    holeSpec: "20.000..20.021",
    shaftSpec: "20.022..20.035",
    gapText: "−35 to −1 µm TIGHT",
    shaftR: 37,
    color: "#f43f5e",
    noteFa: "محور بزرگ‌تر از سوراخ است؛ با پرس هیدرولیک یا انقباض حرارتی قفل دائمی بدون پیچ می‌سازد.",
    noteEn: "Shaft exceeds hole diameter—requires hydraulic press or thermal shrink to lock permanently.",
  },
  {
    id: "stackup",
    labelFa: "انباشت تلرانس (RSS)",
    labelEn: "Stack-Up (WC vs RSS)",
    isoCode: "3× ±0.10 mm",
    holeSpec: "WC: ±0.30 mm",
    shaftSpec: "RSS: ±0.17 mm",
    gapText: "43% LOOSER COST",
    shaftR: 31,
    color: "#f59e0b",
    noteFa: "در انباشت چند قطعه، جمع آماری RSS (√Σt²) به جای جمع خطی Worst-Case هزینهٔ تولید را به شدت کم می‌کند.",
    noteEn: "Statistical RSS (√Σt²) cuts combined tolerance spread vs linear Worst-Case, saving CNC cost.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Mechanical Fits (Clearance / Transition / Press) & Tolerance Stack-Up.
 */
export function GdtToleranceFitStackupExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<FitMode>("clearance");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

  const holeR = 34;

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
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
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
        aria-label={L("انطباق‌های مکانیکی سوراخ و محور (لقی، انتقالی، پرسی) و انباشت تلرانس GD&T", "Mechanical shaft-hole fits (Clearance, Transition, Press) and GD&T tolerance stack-up")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Shaft in Hole Cross-Section */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="184" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            BORE vs SHAFT
          </text>
          <text x="204" y="36" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="end">
            {active.isoCode}
          </text>

          {/* Outer housing block */}
          <rect x="66" y="52" width="108" height="96" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.3" />
          {/* Bore / Hole */}
          <circle cx="120" cy="100" r={holeR} fill="#0d1320" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Shaft */}
          <circle
            cx="120"
            cy="100"
            r={active.shaftR}
            fill={active.color}
            fillOpacity="0.28"
            stroke={active.color}
            strokeWidth="2.2"
            className="transition-all duration-300"
          />
          <text x="120" y="103" fontSize="7" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            Ø20 mm
          </text>

          {/* GD&T Feature Control Frame badge at bottom */}
          <rect x="44" y="154" width="152" height="15" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="0.9" />
          <text x="120" y="164" fontSize="6.2" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
            | ⌖ | Ø0.05 Ⓜ | A | B | C |
          </text>
        </g>

        {/* Right: Tolerance Band Specs */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="222" y="22" width="170" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="230" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            TOLERANCE ZONE
          </text>

          <rect x="232" y="48" width="150" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="240" y="60" fontSize="6" fill="#94a3b8">
            HOLE / WORST-CASE
          </text>
          <text x="374" y="73" fontSize="7.4" fontWeight="800" fill="#f8fafc" textAnchor="end">
            {active.holeSpec}
          </text>

          <rect x="232" y="88" width="150" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="240" y="100" fontSize="6" fill="#94a3b8">
            SHAFT / RSS TARGET
          </text>
          <text x="374" y="113" fontSize="7.4" fontWeight="800" fill={active.color} textAnchor="end">
            {active.shaftSpec}
          </text>

          <rect x="232" y="132" width="150" height="30" rx="4" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="307" y="144" fontSize="5.8" fill="#cbd5e1" textAnchor="middle">
            RESULTING FIT
          </text>
          <text x="307" y="156" fontSize="7.2" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.gapText}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
