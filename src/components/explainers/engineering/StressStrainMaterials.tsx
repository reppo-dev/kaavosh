"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type MatPreset = "steel" | "aluminum" | "ceramic" | "plastic";

const MATERIALS: {
  id: MatPreset;
  labelFa: string;
  labelEn: string;
  modulus: string;
  yieldMpa: string;
  modeTag: string;
  path: string;
  yieldPt: [number, number];
  fracPt: [number, number];
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "steel",
    labelFa: "فولاد سازه‌ای (نرم)",
    labelEn: "Structural Steel (Ductile)",
    modulus: "E = 200 GPa",
    yieldMpa: "Sy ≈ 250 MPa",
    modeTag: "DUCTILE · HIGH E",
    path: "M48 152 L72 78 L92 78 Q138 56 178 66 L208 86",
    yieldPt: [72, 78],
    fracPt: [208, 86],
    color: "#38bdf8",
    noteFa: "فولاد شیب تند (صلبیت بالا) و ناحیهٔ پلاستیک بلند دارد؛ پیش از پاره شدن خم می‌شود و هشدار می‌دهد.",
    noteEn: "Steel pairs steep stiffness (200 GPa) with a long ductile plateau—bending visibly before fracture.",
  },
  {
    id: "aluminum",
    labelFa: "آلومینیوم ۶۰۶۱-T6",
    labelEn: "Aluminum 6061-T6",
    modulus: "E = 69 GPa",
    yieldMpa: "Sy ≈ 276 MPa",
    modeTag: "LIGHT · 1/3 STIFF",
    path: "M48 152 L98 76 Q130 68 158 74 L172 82",
    yieldPt: [98, 76],
    fracPt: [172, 82],
    color: "#84cc16",
    noteFa: "آلومینیوم ۶۰۶۱ سبک و هم‌تراز تسلیم فولاد است، اما مدول یانگ آن یک‌سوم فولاد (۳× بیشتر خم می‌شود).",
    noteEn: "6061-T6 matches mild steel's yield at 1/3 the weight, but has 1/3 the stiffness (flexes 3× more).",
  },
  {
    id: "ceramic",
    labelFa: "شیشه / سرامیک (ترد)",
    labelEn: "Glass / Ceramic (Brittle)",
    modulus: "E = 300 GPa",
    yieldMpa: "NO YIELD!",
    modeTag: "BRITTLE · SHATTERS",
    path: "M48 152 L68 54",
    yieldPt: [68, 54],
    fracPt: [68, 54],
    color: "#f43f5e",
    noteFa: "مواد ترد هیچ ناحیهٔ پلاستیکی ندارند؛ درست در پایان خط الاستیک بدون هیچ هشداری ناگهان خرد می‌شوند.",
    noteEn: "Brittle materials have zero plastic warning zone—they snap abruptly right off the elastic slope.",
  },
  {
    id: "plastic",
    labelFa: "پلاستیک مهندسی (ABS)",
    labelEn: "ABS Polymer",
    modulus: "E = 2.2 GPa",
    yieldMpa: "Sy ≈ 42 MPa",
    modeTag: "FLEXIBLE · LOW E",
    path: "M48 152 L116 124 Q158 122 212 128",
    yieldPt: [116, 124],
    fracPt: [212, 128],
    color: "#f59e0b",
    noteFa: "پلیمرها استحکام و مدول یانگ خیلی کمتری دارند اما کرنش کشسانی بالا و جذب ضربهٔ خوبی می‌دهند.",
    noteEn: "Polymers have low stiffness and yield strength (~42 MPa) but flex far before snapping.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Material Stress-Strain Curve (Elastic Slope, Yield, UTS & Fracture).
 */
export function StressStrainMaterialsExplainer() {
  const { L } = useExplainerLocale();
  const [mat, setMat] = useState<MatPreset>("steel");
  const active = MATERIALS.find((m) => m.id === mat) ?? MATERIALS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MATERIALS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMat(m.id)}
            aria-pressed={mat === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mat === m.id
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
        aria-label={L("نمودار تنش-کرنش مواد مهندسی (فولاد، آلومینیوم، سرامیک و پلاستیک)", "Engineering Stress-Strain curve comparing steel, aluminum, brittle ceramic, and polymer")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Stress-Strain Graph */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="206" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            STRESS (σ) vs STRAIN (ε)
          </text>
          <text x="226" y="36" fontSize="6.6" fontWeight="800" fill={active.color} textAnchor="end">
            {active.modulus}
          </text>

          {/* Axes */}
          <line x1="48" y1="46" x2="48" y2="152" stroke="#475569" strokeWidth="1.3" />
          <line x1="48" y1="152" x2="220" y2="152" stroke="#475569" strokeWidth="1.3" />
          <text x="44" y="54" fontSize="6.5" fill="#94a3b8" textAnchor="end">
            σ
          </text>
          <text x="216" y="164" fontSize="6.5" fill="#94a3b8" textAnchor="end">
            STRAIN (ε)
          </text>

          {/* Ghost curves for comparison */}
          {MATERIALS.map((m) => (
            <path
              key={m.id}
              d={m.path}
              fill="none"
              stroke="#334155"
              strokeWidth="1.1"
              strokeDasharray="3 3"
              opacity={m.id === active.id ? 0 : 0.45}
            />
          ))}

          {/* Active Curve */}
          <path d={active.path} fill="none" stroke={active.color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Yield marker */}
          <circle cx={active.yieldPt[0]} cy={active.yieldPt[1]} r="4.2" fill="#f59e0b" stroke="#0d1320" strokeWidth="1.4" />
          {/* Fracture X marker */}
          <circle cx={active.fracPt[0]} cy={active.fracPt[1]} r="4" fill="#f43f5e" stroke="#0d1320" strokeWidth="1.4" />
        </g>

        {/* Right: Engineering Properties Readout */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="244" y="22" width="148" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="252" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            MATERIAL SPECS
          </text>

          <rect x="254" y="48" width="128" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="262" y="60" fontSize="6" fill="#94a3b8">
            STIFFNESS (YOUNG&apos;S E)
          </text>
          <text x="262" y="73" fontSize="8" fontWeight="800" fill={active.color}>
            {active.modulus}
          </text>

          <rect x="254" y="88" width="128" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="262" y="100" fontSize="6" fill="#94a3b8">
            YIELD LIMIT (DESIGN CAP)
          </text>
          <text x="262" y="113" fontSize="8" fontWeight="800" fill="#f59e0b">
            {active.yieldMpa}
          </text>

          {/* Legend dots */}
          <circle cx="262" cy="134" r="3" fill="#f59e0b" />
          <text x="270" y="137" fontSize="6.2" fill="#cbd5e1">
            YIELD
          </text>
          <circle cx="316" cy="134" r="3" fill="#f43f5e" />
          <text x="324" y="137" fontSize="6.2" fill="#cbd5e1">
            FRACTURE
          </text>

          <rect x="254" y="146" width="128" height="20" rx="4" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="318" y="159" fontSize="6.6" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.modeTag}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
