"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type MasterScenario = "balanced" | "wideChorus" | "phaseRisk" | "overLimited";

const SCENARIOS: {
  id: MasterScenario;
  labelFa: string;
  labelEn: string;
  lufs: string;
  truePeak: string;
  corr: string;
  corrX: number;
  spreadRx: number;
  spreadRy: number;
  statusColor: string;
  statusBadge: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "balanced",
    labelFa: "متعادل (−14 LUFS)",
    labelEn: "Balanced (−14 LUFS)",
    lufs: "-13.8 LUFS",
    truePeak: "-1.0 dBTP",
    corr: "+0.82",
    corrX: 356,
    spreadRx: 28,
    spreadRy: 44,
    statusColor: "#34d399",
    statusBadge: "STREAMING READY · CLEAN MONO",
    noteFa: "بیس در مرکز، سقف ‎-1 dBTP و فاز ‎+0.82؛ هم در هدفون عریض و هم در موبایل شفاف.",
    noteEn: "Centered mono bass, -1.0 dBTP True Peak ceiling, and +0.82 correlation—clean on clubs and phones.",
  },
  {
    id: "wideChorus",
    labelFa: "کورس عریض (M/S)",
    labelEn: "Wide M/S Chorus",
    lufs: "-10.5 LUFS",
    truePeak: "-1.0 dBTP",
    corr: "+0.45",
    corrX: 332,
    spreadRx: 52,
    spreadRy: 40,
    statusColor: "#22d3ee",
    statusBadge: "WIDE POP MASTER · SAFE PHASE",
    noteFa: "بالای ۱۲۰Hz در Side عریض شده ولی وکال و کیک در مرکز و فاز در ناحیهٔ سبز مانده‌اند.",
    noteEn: "High-passed Side air widens guitars and synths while center kick/vocal anchor phase safely green.",
  },
  {
    id: "phaseRisk",
    labelFa: "خطر لغو فاز (−0.4)",
    labelEn: "Phase Danger (−0.4)",
    lufs: "-13.2 LUFS",
    truePeak: "-0.8 dBTP",
    corr: "-0.42",
    corrX: 266,
    spreadRx: 64,
    spreadRy: 14,
    statusColor: "#f43f5e",
    statusBadge: "MONO COLLAPSE WARNING!",
    noteFa: "عرض مصنوعی چپ و راست را معکوس کرده؛ در پخش مونو (موبایل/کلاب) صداها توخالی می‌شوند!",
    noteEn: "Excessive stereo widening pushes L & R out of phase—summed to mono on phones, instruments vanish!",
  },
  {
    id: "overLimited",
    labelFa: "بیش‌ازحد لیمیت (−6 LUFS)",
    labelEn: "Over-Limited (−6 LUFS)",
    lufs: "-6.2 LUFS",
    truePeak: "+0.6 dBTP",
    corr: "+0.75",
    corrX: 350,
    spreadRx: 36,
    spreadRy: 44,
    statusColor: "#f59e0b",
    statusBadge: "TURNED DOWN −7.8 dB BY SPOTIFY",
    noteFa: "لیمیت شدید پانچ را له کرده و کلیپ می‌زند؛ اسپاتیفای ۸dB صدایش را کم می‌کند!",
    noteEn: "Brickwall-crushing kills punch and clips (+0.6 dBTP)—Spotify turns it down 8 dB, leaving it flat.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Stereo Field Vectorscope, Phase Correlation & Streaming LUFS Mastering.
 */
export function StereoFieldLufsMasteringExplainer() {
  const { L } = useExplainerLocale();
  const [scenario, setScenario] = useState<MasterScenario>("balanced");
  const active = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScenario(s.id)}
            aria-pressed={scenario === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              scenario === s.id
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
        aria-label={L("وکتوراسکوپ میدان استریو، سنجشگر فاز و سطح LUFS مسترینگ", "Stereo vectorscope, phase correlation meter, and streaming LUFS mastering dashboard")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Stereo Vectorscope / Mid-Side Stage */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="176" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="38" y="37" fontSize="7.3" fontWeight="700" fill="#94a3b8">
            STEREO VECTORSCOPE (M/S)
          </text>

          {/* Axes: Vertical = Mid (Mono), Horizontal = Side (L-R) */}
          <line x1="116" y1="52" x2="116" y2="152" stroke="#334155" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="46" y1="102" x2="186" y2="102" stroke="#334155" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="116" y="49" fontSize="6.8" fill="#34d399" textAnchor="middle">
            MID (MONO)
          </text>
          <text x="44" y="105" fontSize="6.8" fill="#94a3b8" textAnchor="end">
            L
          </text>
          <text x="189" y="105" fontSize="6.8" fill="#94a3b8">
            R
          </text>

          {/* Stereo Cloud Ellipse */}
          <ellipse
            cx="116"
            cy="102"
            rx={active.spreadRx}
            ry={active.spreadRy}
            fill={active.statusColor}
            fillOpacity="0.22"
            stroke={active.statusColor}
            strokeWidth="2"
            className="transition-all duration-300"
          />
          {/* Centered Sub-bass dot */}
          <circle cx="116" cy="102" r="5" fill="#f8fafc" fillOpacity="0.85" />
          <text x="116" y="166" fontSize="6.8" fill="#94a3b8" textAnchor="middle">
            SUB &lt;110Hz LOCKED CENTER
          </text>
        </g>

        {/* Right: Loudness & Phase Dashboard */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="214" y="22" width="178" height="152" rx="6" fill="#111827" stroke={active.statusColor} strokeWidth="1.1" strokeOpacity="0.7" />
          <text x="224" y="38" fontSize="7.3" fontWeight="700" fill="#94a3b8">
            MASTERING METERS
          </text>

          {/* LUFS & True Peak KPIs */}
          <rect x="224" y="46" width="76" height="44" rx="5" fill="#0d1320" stroke="#243047" strokeWidth="1" />
          <text x="262" y="61" fontSize="6.5" fill="#94a3b8" textAnchor="middle">
            INTEGRATED
          </text>
          <text x="262" y="79" fontSize="10" fontWeight="800" fill={active.statusColor} textAnchor="middle">
            {active.lufs}
          </text>

          <rect x="306" y="46" width="76" height="44" rx="5" fill="#0d1320" stroke="#243047" strokeWidth="1" />
          <text x="344" y="61" fontSize="6.5" fill="#94a3b8" textAnchor="middle">
            TRUE PEAK
          </text>
          <text x="344" y="79" fontSize="10" fontWeight="800" fill={active.truePeak.startsWith("+") ? "#f43f5e" : "#f8fafc"} textAnchor="middle">
            {active.truePeak}
          </text>

          {/* Phase Correlation Bar (-1 to +1) */}
          <text x="224" y="109" fontSize="7" fill="#94a3b8">
            PHASE CORRELATION ({active.corr})
          </text>
          <rect x="224" y="116" width="79" height="10" rx="3" fill="#f43f5e" fillOpacity="0.35" />
          <rect x="303" y="116" width="79" height="10" rx="3" fill="#34d399" fillOpacity="0.35" />
          <line x1="303" y1="113" x2="303" y2="129" stroke="#f8fafc" strokeWidth="1.2" />
          <circle
            cx={active.corrX}
            cy="121"
            r="5.5"
            fill="#0d1320"
            stroke={active.statusColor}
            strokeWidth="2.4"
            className="transition-all duration-300"
          />
          <text x="224" y="138" fontSize="6.5" fill="#f43f5e">
            -1
          </text>
          <text x="303" y="138" fontSize="6.5" fill="#94a3b8" textAnchor="middle">
            0
          </text>
          <text x="382" y="138" fontSize="6.5" fill="#34d399" textAnchor="end">
            +1
          </text>

          {/* Status Pill */}
          <rect x="224" y="146" width="158" height="19" rx="4" fill={active.statusColor} fillOpacity="0.16" />
          <text x="303" y="158" fontSize="6.7" fontWeight="800" fill={active.statusColor} textAnchor="middle">
            {active.statusBadge}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.3" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
