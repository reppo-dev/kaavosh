"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type Mode = "bullwhip" | "pos-sync" | "toc";

const MODES: {
  id: Mode;
  labelFa: string;
  labelEn: string;
  tag: string;
  color: string;
  swings: number[];
  labelsFa: string[];
  labelsEn: string[];
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "bullwhip",
    labelFa: "اثر شلاقی (سفارش کورکورانه)",
    labelEn: "Bullwhip Distortion",
    tag: "5% RETAIL WOBBLE → 55% FACTORY SWING",
    color: "#fb7185",
    swings: [14, 34, 62, 96],
    labelsFa: ["فروشگاه", "عمده‌فروش", "توزیع‌کننده", "کارخانه"],
    labelsEn: ["Retail", "Wholesaler", "Distributor", "Factory"],
    noteFa: "بدون دید به تقاضای واقعی، هر حلقه حاشیهٔ ترس اضافه می‌کند و نوسان ۵٪ به بحران ۵۵٪ می‌رسد.",
    noteEn: "Without real demand visibility, each tier adds panic buffers—turning 5% noise into a 55% factory whip.",
  },
  {
    id: "pos-sync",
    labelFa: "همگام‌سازی دادهٔ فروش (POS)",
    labelEn: "Real-Time POS Sync",
    tag: "SHARED DEMAND · SMOOTH FLOW",
    color: "#10b981",
    swings: [14, 18, 20, 24],
    labelsFa: ["فروشگاه", "عمده‌فروش", "توزیع‌کننده", "کارخانه"],
    labelsEn: ["Retail", "Wholesaler", "Distributor", "Factory"],
    noteFa: "اشتراک لحظه‌ای دادهٔ صندوق فروش و سفارش‌های کوچک (Heijunka) نوسان کارخانه را مهار می‌کند.",
    noteEn: "Sharing live point-of-sale demand and smaller frequent batches tames upstream oscillations.",
  },
  {
    id: "toc",
    labelFa: "گلوگاه TOC (نظریه محدودیت‌ها)",
    labelEn: "TOC Bottleneck Focus",
    tag: "SYSTEM OUTPUT = BOTTLENECK CAPACITY",
    color: "#38bdf8",
    swings: [76, 82, 28, 72],
    labelsFa: ["طراحی", "تولید", "تست (گلوگاه)", "تحویل"],
    labelsEn: ["Design", "Build", "QA (Limit)", "Ship"],
    noteFa: "خروجی کل سیستم به کندترین حلقه (ستون ۳) محدود است؛ سریع‌تر کردن مراحل قبل فقط صف می‌سازد.",
    noteEn: "Total throughput equals the narrowest stage (bar 3); speeding upstream steps only piles up WIP.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Supply Chain Bullwhip Effect, POS Sync & TOC Bottleneck.
 */
export function SupplyChainBullwhipExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<Mode>("bullwhip");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

  const pctLabels =
    mode === "bullwhip"
      ? ["±5%", "±16%", "±32%", "±55%"]
      : mode === "pos-sync"
        ? ["±5%", "±7%", "±8%", "±10%"]
        : ["80/wk", "85/wk", "30/wk!", "75/wk"];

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
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("اثر شلاقی زنجیره تأمین، همگام‌سازی POS و گلوگاه نظریه محدودیت‌ها", "Supply chain Bullwhip Effect, POS data sync, and Theory of Constraints bottleneck")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Tag Pill */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="78" y="21" width="264" height="17" rx="8.5" fill={active.color} fillOpacity="0.16" stroke={active.color} strokeWidth="1" />
          <text x="210" y="32.5" fontSize="7.6" fontWeight="700" fill={active.color} textAnchor="middle">
            {active.tag}
          </text>
        </g>

        {/* Baseline */}
        <line x1="40" y1="152" x2="380" y2="152" stroke="#334155" strokeWidth="1.4" />

        {/* 4 Tier Bars */}
        {active.swings.map((h, idx) => {
          const cx = 82 + idx * 85;
          const barW = 54;
          const x = cx - barW / 2;
          const y = 152 - h;
          const isBottleneck = mode === "toc" && idx === 2;
          const fill = isBottleneck ? "#f43f5e" : active.color;

          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx="5"
                fill={fill}
                fillOpacity={isBottleneck ? 0.92 : 0.78}
                className="transition-all duration-300"
              />
              <text
                x={cx}
                y={y - 6}
                direction="ltr"
                fontFamily="monospace"
                fontSize="8.5"
                fontWeight="800"
                fill={isBottleneck ? "#fda4af" : fill}
                textAnchor="middle"
              >
                {pctLabels[idx]}
              </text>
              <text x={cx} y="168" fontSize="8.8" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
                {L(active.labelsFa[idx], active.labelsEn[idx])}
              </text>
              {/* Arrow to next tier */}
              {idx < 3 && (
                <g>
                  <line x1={cx + 30} y1="114" x2={cx + 51} y2="114" stroke="#475569" strokeWidth="1.4" />
                  <polygon points={`${cx + 50},110.5 ${cx + 55},114 ${cx + 50},117.5`} fill="#64748b" />
                </g>
              )}
            </g>
          );
        })}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
