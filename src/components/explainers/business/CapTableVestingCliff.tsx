"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type Stage = "vesting" | "seed" | "series-a";

const STAGES: {
  id: Stage;
  labelFa: string;
  labelEn: string;
  valLabel: string;
  foundersPct: number;
  poolPct: number;
  seedPct: number;
  seriesAPct: number;
  founderValue: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "vesting",
    labelFa: "وستینگ ۴ساله + کلیف ۱ساله",
    labelEn: "4-Yr Vesting / 1-Yr Cliff",
    valLabel: "FOUNDING · $1M",
    foundersPct: 90,
    poolPct: 10,
    seedPct: 0,
    seriesAPct: 0,
    founderValue: "90% · 48m Vest",
    noteFa: "پیش از ماه ۱۲ صفر درصد آزاد می‌شود (Cliff)، سر یک سال ۲۵٪ و سپس ماهانه تا پایان سال چهارم.",
    noteEn: "0% vests before month 12 (the cliff), 25% unlocks at year 1, then monthly through year 4.",
  },
  {
    id: "seed",
    labelFa: "جذب Seed (Post-Money SAFE)",
    labelEn: "Seed Post-Money SAFE",
    valLabel: "SEED · $10M POST",
    foundersPct: 72,
    poolPct: 8,
    seedPct: 20,
    seriesAPct: 0,
    founderValue: "72% = $7.2M",
    noteFa: "جذب ۲ میلیون با سقف ۱۰ میلیون Post-Money دقیقاً ۲۰٪ به سرمایه‌گذار می‌دهد؛ سهم بنیان‌گذاران ۷۲٪ می‌شود.",
    noteEn: "Raising $2M on a $10M post-money cap sells 20%; founders' smaller 72% slice is now worth $7.2M.",
  },
  {
    id: "series-a",
    labelFa: "راند Series A + استخر سهام",
    labelEn: "Series A + Option Pool",
    valLabel: "SERIES A · $40M POST",
    foundersPct: 50,
    poolPct: 14,
    seedPct: 16,
    seriesAPct: 20,
    founderValue: "50% = $20.0M",
    noteFa: "تکمیل استخر سهام و ورود ۲۰٪ سرمایه‌گذار Series A درصد را به ۵۰٪ می‌آورد، اما ارزش دلاری تقریباً ۳ برابر شده!",
    noteEn: "Pool top-up + 20% Series A trims founder ownership to 50%, while founder equity value nearly triples to $20M.",
  },
];

/**
 * INTERACTIVE EXPLAINER — 4-Year Vesting Cliff & Cap Table Dilution from Founding to Series A.
 */
export function CapTableVestingCliffExplainer() {
  const { L } = useExplainerLocale();
  const [stage, setStage] = useState<Stage>("vesting");
  const active = STAGES.find((s) => s.id === stage) ?? STAGES[0];

  const barTotal = 352;
  const wFounders = Math.round((active.foundersPct / 100) * barTotal);
  const wPool = Math.round((active.poolPct / 100) * barTotal);
  const wSeed = Math.round((active.seedPct / 100) * barTotal);
  const wSeriesA = barTotal - wFounders - wPool - wSeed;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStage(s.id)}
            aria-pressed={stage === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              stage === s.id
                ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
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
        aria-label={L("جدول سهام، برنامه وستینگ ۴ساله با کلیف ۱ساله و رقیق‌شدن سهام", "Cap table ownership bar and 4-year vesting with 1-year cliff timeline")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Header Strip */}
        <g direction="ltr" fontFamily="monospace">
          <text x="34" y="32" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            CAP TABLE SPLIT · {active.valLabel}
          </text>
          <text x="386" y="32" fontSize="8.5" fontWeight="800" fill="#38bdf8" textAnchor="end">
            {active.founderValue}
          </text>

          {/* Stacked Ownership Bar */}
          <rect x="34" y="40" width={wFounders} height="28" rx="4" fill="#38bdf8" className="transition-all duration-300" />
          <rect x={34 + wFounders} y="40" width={wPool} height="28" fill="#a78bfa" className="transition-all duration-300" />
          {wSeed > 0 && (
            <rect x={34 + wFounders + wPool} y="40" width={wSeed} height="28" fill="#10b981" className="transition-all duration-300" />
          )}
          {wSeriesA > 0 && (
            <rect x={34 + wFounders + wPool + wSeed} y="40" width={wSeriesA} height="28" rx="4" fill="#f59e0b" className="transition-all duration-300" />
          )}

          {/* Legend Row */}
          <rect x="34" y="76" width="8" height="8" rx="2" fill="#38bdf8" />
          <text x="46" y="83" fontSize="7.6" fill="#e2e8f0">Founders {active.foundersPct}%</text>

          <rect x="128" y="76" width="8" height="8" rx="2" fill="#a78bfa" />
          <text x="140" y="83" fontSize="7.6" fill="#e2e8f0">Pool {active.poolPct}%</text>

          <rect x="206" y="76" width="8" height="8" rx="2" fill="#10b981" />
          <text x="218" y="83" fontSize="7.6" fill={active.seedPct > 0 ? "#e2e8f0" : "#64748b"}>Seed {active.seedPct}%</text>

          <rect x="282" y="76" width="8" height="8" rx="2" fill="#f59e0b" />
          <text x="294" y="83" fontSize="7.6" fill={active.seriesAPct > 0 ? "#e2e8f0" : "#64748b"}>Series A {active.seriesAPct}%</text>

          {/* Bottom 4-Year Vesting / 1-Year Cliff Chart */}
          <rect x="34" y="96" width="352" height="78" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="44" y="110" fontSize="7.5" fontWeight="700" fill="#94a3b8">
            4-YEAR VESTING SCHEDULE (1-YEAR CLIFF = 25% UNLOCK)
          </text>

          {/* Axes */}
          <line x1="60" y1="158" x2="366" y2="158" stroke="#334155" strokeWidth="1.2" />
          <line x1="60" y1="118" x2="60" y2="158" stroke="#334155" strokeWidth="1.2" />

          {/* Cliff Step Path: 0% until Yr1 (x=136), jumps to 25% (y=148), ramps linearly to 100% at Yr4 (x=366, y=120) */}
          <path
            d="M 60 158 L 136 158 L 136 148 L 366 120"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cliff vertical marker */}
          <line x1="136" y1="118" x2="136" y2="158" stroke="#f43f5e" strokeWidth="1.1" strokeDasharray="3 2" />
          <circle cx="136" cy="148" r="4" fill="#f43f5e" />
          <text x="142" y="138" fontSize="7.2" fontWeight="700" fill="#fda4af">
            CLIFF 25%
          </text>

          {/* Milestones */}
          <circle cx="212" cy="139" r="3" fill="#38bdf8" />
          <circle cx="289" cy="129" r="3" fill="#38bdf8" />
          <circle cx="366" cy="120" r="4" fill="#10b981" />

          <text x="60" y="169" fontSize="7" fill="#64748b" textAnchor="middle">M0</text>
          <text x="136" y="169" fontSize="7" fill="#fda4af" textAnchor="middle">Yr 1</text>
          <text x="212" y="169" fontSize="7" fill="#94a3b8" textAnchor="middle">Yr 2 (50%)</text>
          <text x="289" y="169" fontSize="7" fill="#94a3b8" textAnchor="middle">Yr 3 (75%)</text>
          <text x="366" y="169" fontSize="7" fill="#10b981" textAnchor="middle">Yr 4 (100%)</text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
