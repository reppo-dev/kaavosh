"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type HeatZone = "steam" | "maillard" | "caramel" | "burn";

const ZONES: {
  id: HeatZone;
  labelFa: string;
  labelEn: string;
  temp: string;
  barPct: number;
  color: string;
  badge: string;
  reactionEn: string;
  surfaceFill: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "steam",
    labelFa: "۱۰۰°C بخارپز (رطوبت)",
    labelEn: "100°C Steaming (Wet)",
    temp: "100°C",
    barPct: 0.34,
    color: "#38bdf8",
    badge: "NO BROWNING",
    reactionEn: "Water Boiling Cap",
    surfaceFill: "#94a3b8",
    noteFa: "تا وقتی آب روی سطح یا کف تابه شلوغ بماند، دما روی ۱۰۰°C قفل می‌شود و غذا خاکستری می‌پزد.",
    noteEn: "Surface moisture pins the pan at 100°C—food turns gray and steams instead of browning.",
  },
  {
    id: "maillard",
    labelFa: "۱۴۵–۱۶۵°C مایارد",
    labelEn: "145–165°C Maillard",
    temp: "155°C",
    barPct: 0.62,
    color: "#f59e0b",
    badge: "FLAVOR PEAK",
    reactionEn: "Amino Acids + Sugars",
    surfaceFill: "#b45309",
    noteFa: "سطح خشک + تابهٔ داغ: پروتئین و قند صدها مولکول عطری طلایی و برشته می‌سازند.",
    noteEn: "Dry surface + hot pan: proteins and sugars forge hundreds of savory golden-brown aromas.",
  },
  {
    id: "caramel",
    labelFa: "۱۷۰–۱۸۵°C کارامل",
    labelEn: "170–185°C Caramel",
    temp: "178°C",
    barPct: 0.78,
    color: "#fb923c",
    badge: "SWEET & NUTTY",
    reactionEn: "Pure Sugar Breakdown",
    surfaceFill: "#9a3412",
    noteFa: "قندها به‌تنهایی می‌شکنند و طعم آجیلی، کهربایی و شیرین-تلخ پیاز کاراملی یا شربت می‌سازند.",
    noteEn: "Sugars thermally break down solo into deep amber, nutty, bittersweet caramel notes.",
  },
  {
    id: "burn",
    labelFa: "۲۱۰°C+ پیرولیز (سوختن)",
    labelEn: "210°C+ Pyrolysis (Burn)",
    temp: "225°C",
    barPct: 0.96,
    color: "#f43f5e",
    badge: "BITTER CARBON",
    reactionEn: "Charring / Acrid Smoke",
    surfaceFill: "#1e293b",
    noteFa: "عبور از ۲۰۰°C ترکیبات عطری را به کربن سیاه و تلخی سوزانندهٔ برگشت‌ناپذیر تبدیل می‌کند.",
    noteEn: "Past 200°C delicate aromatics break into pure black carbon and harsh, acrid bitterness.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Maillard Heat Zones: 100°C Steaming to 220°C Pyrolysis.
 */
export function MaillardHeatZonesExplainer() {
  const { L } = useExplainerLocale();
  const [zone, setZone] = useState<HeatZone>("maillard");
  const active = ZONES.find((z) => z.id === zone) ?? ZONES[1];
  const markerX = 44 + active.barPct * 332;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {ZONES.map((z) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setZone(z.id)}
            aria-pressed={zone === z.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              zone === z.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(z.labelFa, z.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار آستانه‌های حرارتی پخت از بخار تا مایارد و کارامل", "Thermal cooking thresholds from steaming through Maillard, caramelization, and burning")}
      >
        <defs>
          <linearGradient id="culHeatGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="48%" stopColor="#f59e0b" />
            <stop offset="76%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
        </defs>

        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Temperature Ladder */}
        <g direction="ltr" fontFamily="monospace">
          <text x="44" y="34" fontSize="8.5" fontWeight="700" fill="#94a3b8">
            SURFACE TEMPERATURE LADDER (°C)
          </text>
          <rect x="44" y="44" width="332" height="14" rx="7" fill="url(#culHeatGrad)" fillOpacity="0.85" />
          {/* Threshold ticks */}
          {[
            { x: 156, t: "100°C" },
            { x: 248, t: "155°C" },
            { x: 303, t: "178°C" },
            { x: 356, t: "215°C" },
          ].map((tk) => (
            <g key={tk.t}>
              <line x1={tk.x} y1="42" x2={tk.x} y2="62" stroke="#0d1320" strokeWidth="1.5" />
              <text x={tk.x} y="73" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
                {tk.t}
              </text>
            </g>
          ))}
          <circle
            cx={markerX}
            cy="51"
            r="8"
            fill="#0d1320"
            stroke={active.color}
            strokeWidth="3"
            className="transition-all duration-300"
          />
        </g>

        {/* Pan & Food Surface Cross-Section */}
        <g direction="ltr">
          <rect x="38" y="92" width="196" height="78" rx="7" fill="#111827" stroke="#243047" strokeWidth="1.2" />
          {/* Pan base */}
          <rect x="54" y="150" width="164" height="10" rx="3" fill="#334155" />
          {/* Food cross section */}
          <rect x="74" y="114" width="124" height="34" rx="7" fill="#d6b89c" />
          {/* Crust bottom layer */}
          <rect
            x="74"
            y="141"
            width="124"
            height="7"
            rx="3"
            fill={active.surfaceFill}
            className="transition-all duration-300"
          />
          {/* Rising steam or aroma wisps */}
          {zone === "steam" ? (
            <g stroke="#38bdf8" strokeWidth="1.8" fill="none" opacity="0.85">
              <path d="M98 110 Q94 102 100 96" />
              <path d="M136 110 Q132 102 138 96" />
              <path d="M174 110 Q170 102 176 96" />
            </g>
          ) : (
            <g stroke={active.color} strokeWidth="1.6" strokeDasharray="3 2" fill="none" opacity="0.9">
              <path d="M98 110 Q104 103 98 97" />
              <path d="M136 110 Q142 103 136 97" />
              <path d="M174 110 Q180 103 174 97" />
            </g>
          )}
          <text x="136" y="132" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1e293b" textAnchor="middle">
            {zone === "steam" ? "MOISTURE LOCKED" : zone === "burn" ? "CHARRED CRUST" : "CRISP BROWNING"}
          </text>
        </g>

        {/* Right KPI Box */}
        <rect x="248" y="92" width="136" height="78" rx="7" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="316" y="114" fontSize="18" fontWeight="800" fill={active.color}>
            {active.temp}
          </text>
          <text x="316" y="133" fontSize="8" fontWeight="700" fill="#f8fafc">
            {active.badge}
          </text>
          <text x="316" y="152" fontSize="7.5" fill="#94a3b8">
            {active.reactionEn}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
