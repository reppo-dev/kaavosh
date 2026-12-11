"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type CoolingMode = "bare" | "passive" | "forced" | "heatpipe";

const MODES: {
  id: CoolingMode;
  labelFa: string;
  labelEn: string;
  rTim: number;
  rSink: number;
  tjTemp: number;
  statusTag: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "bare",
    labelFa: "بدون هیت‌سینک (خطر!)",
    labelEn: "Bare Chip (Overheat!)",
    rTim: 4.0,
    rSink: 12.0,
    tjTemp: 170,
    statusTag: "Tj = 170°C · BURNS!",
    color: "#f43f5e",
    noteFa: "در توان ۱۰W بدون هیت‌سینک و TIM، مقاومت حرارتی ۱۷°C/W دمای هسته را از سقف ۱۲۵°C رد می‌کند!",
    noteEn: "At 10 W with no heatsink, total Rth drives junction temperature to 170 °C—past 125 °C limit!",
  },
  {
    id: "passive",
    labelFa: "هیت‌سینک + TIM (بی‌فن)",
    labelEn: "Passive Sink + TIM",
    rTim: 0.6,
    rSink: 5.4,
    tjTemp: 100,
    statusTag: "Tj = 100°C · SAFE",
    color: "#f59e0b",
    noteFa: "خمیر حرارتی حفره‌های هوا را پر می‌کند و پره‌های آلومینیومی با همرفت طبیعی دما را روی ۱۰۰°C می‌نشانند.",
    noteEn: "TIM fills air gaps and passive aluminum fins hold junction temperature safely at 100 °C.",
  },
  {
    id: "forced",
    labelFa: "هیت‌سینک + فن (اجباری)",
    labelEn: "Forced-Air Fan",
    rTim: 0.5,
    rSink: 2.0,
    tjTemp: 65,
    statusTag: "Tj = 65°C · COOL",
    color: "#84cc16",
    noteFa: "دمیدن هوا روی پره‌ها (همرفت اجباری) مقاومت هیت‌سینک را بیش از نصف و Tj را به ۶۵°C می‌رساند.",
    noteEn: "Forced airflow slashes heatsink Rth to 2.0 °C/W, dropping junction temp down to a cool 65 °C.",
  },
  {
    id: "heatpipe",
    labelFa: "لوله حرارتی + فن",
    labelEn: "Heat Pipe + Fan",
    rTim: 0.3,
    rSink: 0.9,
    tjTemp: 52,
    statusTag: "Tj = 52°C · PRO",
    color: "#22d3ee",
    noteFa: "لولهٔ حرارتی با تبخیر و تقطیر دو-فازی گرما را سریع به پره‌ها می‌رساند و دما را روی ۵۲°C نگه می‌دارد.",
    noteEn: "Two-phase evaporation/condensation inside a heat pipe locks the chip at just 52 °C.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Thermal Resistance Stack (Junction → Case → TIM → Heatsink → Ambient).
 */
export function HeatTransferThermalStackExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<CoolingMode>("forced");
  const active = MODES.find((m) => m.id === mode) ?? MODES[2];

  const rTotal = Number((1.0 + active.rTim + active.rSink).toFixed(1));
  const barH = Math.min(92, Math.round((active.tjTemp / 175) * 92));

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
        aria-label={L("پشتهٔ مقاومت حرارتی از هستهٔ تراشه تا محیط (ΔT = P × Rth)", "Thermal resistance stack from chip junction through TIM and heatsink to ambient air")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Physical Stack Cross-Section */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="218" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            THERMAL STACK (10W · Ta=30°C)
          </text>

          {/* Fins / Cooling top layer */}
          {active.id !== "bare" ? (
            <g>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect
                  key={`fin-${i}`}
                  x={56 + i * 24}
                  y="48"
                  width="12"
                  height="30"
                  rx="2"
                  fill={active.id === "heatpipe" ? "#22d3ee" : "#64748b"}
                  fillOpacity="0.65"
                />
              ))}
              <rect x="52" y="76" width="168" height="14" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="0.9" />
              <text x="136" y="86" fontSize="6.2" fontWeight="700" fill="#f8fafc" textAnchor="middle">
                HEATSINK (RθSA = {active.rSink} °C/W)
              </text>
            </g>
          ) : (
            <text x="136" y="70" fontSize="7" fontWeight="800" fill="#f43f5e" textAnchor="middle">
              NO HEATSINK — AIR GAP ONLY!
            </text>
          )}

          {/* TIM Layer */}
          <rect
            x="76"
            y="94"
            width="120"
            height="12"
            rx="2"
            fill={active.id === "bare" ? "#1e293b" : "#38bdf8"}
            fillOpacity={active.id === "bare" ? 0.5 : 0.7}
          />
          <text x="136" y="103" fontSize="5.8" fontWeight="700" fill="#f8fafc" textAnchor="middle">
            TIM / PASTE (RθCS = {active.rTim})
          </text>

          {/* Silicon Package */}
          <rect x="76" y="110" width="120" height="24" rx="3" fill="#1e293b" stroke={active.color} strokeWidth="1.4" />
          <text x="136" y="125" fontSize="6.5" fontWeight="800" fill={active.color} textAnchor="middle">
            SILICON DIE (RθJC = 1.0)
          </text>

          {/* PCB Base */}
          <rect x="44" y="138" width="184" height="16" rx="2" fill="#14532d" stroke="#22c55e" strokeWidth="0.9" />
          <text x="136" y="149" fontSize="6" fontWeight="700" fill="#bbf7d0" textAnchor="middle">
            FR-4 PCB · ΔT = P × ΣRth ({rTotal} °C/W)
          </text>
        </g>

        {/* Right: Junction Thermometer */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="256" y="22" width="136" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="264" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            JUNCTION TEMP
          </text>

          {/* Thermometer tube */}
          <rect x="278" y="48" width="24" height="92" rx="4" fill="#1e293b" />
          {/* 125°C Limit line (y = 140 - (125/175)*92 = 74) */}
          <line x1="270" y1="74" x2="314" y2="74" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="318" y="77" fontSize="6" fontWeight="700" fill="#f43f5e">
            125°C MAX
          </text>

          <rect
            x="278"
            y={140 - barH}
            width="24"
            height={barH}
            rx="4"
            fill={active.color}
            className="transition-all duration-300"
          />

          <text x="348" y="108" fontSize="14" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.tjTemp}°C
          </text>
          <text x="348" y="121" fontSize="6" fill="#94a3b8" textAnchor="middle">
            TOTAL {rTotal} °C/W
          </text>

          <rect x="264" y="146" width="120" height="20" rx="4" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="324" y="159" fontSize="6.4" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.statusTag}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
