"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type NegMode = "positive" | "negative" | "batna-shift";

const MODES: {
  id: NegMode;
  labelFa: string;
  labelEn: string;
  sellerMin: number;
  buyerMax: number;
  sellerX: number;
  buyerX: number;
  verdict: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "positive",
    labelFa: "ZOPA مثبت (بازهٔ توافق)",
    labelEn: "Positive ZOPA Overlap",
    sellerMin: 65,
    buyerMax: 85,
    sellerX: 162,
    buyerX: 286,
    verdict: "ZOPA: $65k – $85k (DEAL POSSIBLE)",
    color: "#10b981",
    noteFa: "کف فروشنده (۶۵ هزار) پایین‌تر از سقف خریدار (۸۵ هزار) است؛ توافق برد-برد در همین بازه شکل می‌گیرد.",
    noteEn: "Seller's $65k floor sits below Buyer's $85k ceiling—any price inside this green band creates surplus.",
  },
  {
    id: "negative",
    labelFa: "ZOPA منفی (انصراف / بازطراحی)",
    labelEn: "Negative ZOPA (Walk Away)",
    sellerMin: 82,
    buyerMax: 60,
    sellerX: 268,
    buyerX: 132,
    verdict: "NO OVERLAP · GAP = $22k (WALK AWAY)",
    color: "#fb7185",
    noteFa: "وقتی سقف خریدار کمتر از کف فروشنده باشد، باید محترمانه سراغ BATNA رفت یا شروط غیرقیمتی معامله را عوض کرد.",
    noteEn: "When Buyer's max sits below Seller's floor, walk away to your BATNA or reshape non-price terms.",
  },
  {
    id: "batna-shift",
    labelFa: "تقویت BATNA فروشنده",
    labelEn: "Stronger Seller BATNA",
    sellerMin: 78,
    buyerMax: 85,
    sellerX: 242,
    buyerX: 286,
    verdict: "BATNA +$13k → ZOPA: $78k – $85k",
    color: "#f59e0b",
    noteFa: "وقتی فروشنده پیشنهاد واقعی دوم به ارزش ۷۸ هزار دلار می‌سازد، ZOPA تنگ‌تر و نتیجهٔ نهایی خیلی به نفعش می‌شود.",
    noteEn: "Securing a real $78k competing offer lifts Seller's reservation floor, shifting the deal zone sharply right.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Negotiation ZOPA (Zone of Possible Agreement) & BATNA Leverage.
 */
export function NegotiationZopaBatnaExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<NegMode>("positive");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];
  const hasOverlap = active.buyerX > active.sellerX;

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
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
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
        aria-label={L("نمودار مذاکره اصولی: منطقه توافق ممکن ZOPA و قدرت جایگزین BATNA", "Principled negotiation diagram showing ZOPA overlap and BATNA leverage shift")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Verdict Header */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="74" y="22" width="272" height="18" rx="9" fill={active.color} fillOpacity="0.16" stroke={active.color} strokeWidth="1" />
          <text x="210" y="34" fontSize="7.8" fontWeight="700" fill={active.color} textAnchor="middle">
            {active.verdict}
          </text>

          {/* Price Scale Track ($40k to $100k mapped to x=44..376) */}
          <line x1="44" y1="112" x2="376" y2="112" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />

          {/* Tick Marks */}
          {[
            { label: "$40k", x: 44 },
            { label: "$60k", x: 132 },
            { label: "$70k", x: 194 },
            { label: "$80k", x: 256 },
            { label: "$100k", x: 376 },
          ].map((t) => (
            <g key={t.label}>
              <line x1={t.x} y1="107" x2={t.x} y2="117" stroke="#475569" strokeWidth="1.2" />
              <text x={t.x} y="130" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
                {t.label}
              </text>
            </g>
          ))}

          {/* Buyer Acceptable Range (left up to buyerX) */}
          <rect
            x="44"
            y="64"
            width={Math.max(10, active.buyerX - 44)}
            height="14"
            rx="4"
            fill="#38bdf8"
            fillOpacity="0.35"
            stroke="#38bdf8"
            strokeWidth="1.2"
            className="transition-all duration-300"
          />
          <text x="48" y="58" fontSize="7.5" fontWeight="700" fill="#7dd3fc">
            BUYER RANGE (MAX ${active.buyerMax}k)
          </text>

          {/* Seller Acceptable Range (sellerX to right) */}
          <rect
            x={active.sellerX}
            y="142"
            width={Math.max(10, 376 - active.sellerX)}
            height="14"
            rx="4"
            fill="#f59e0b"
            fillOpacity="0.35"
            stroke="#f59e0b"
            strokeWidth="1.2"
            className="transition-all duration-300"
          />
          <text x="372" y="170" fontSize="7.5" fontWeight="700" fill="#fcd34d" textAnchor="end">
            SELLER RANGE (MIN / BATNA ${active.sellerMin}k)
          </text>

          {/* Highlight ZOPA Band or Gap */}
          {hasOverlap ? (
            <g>
              <rect
                x={active.sellerX}
                y="84"
                width={active.buyerX - active.sellerX}
                height="50"
                rx="4"
                fill={active.color}
                fillOpacity="0.22"
                stroke={active.color}
                strokeWidth="1.4"
                strokeDasharray="4 2"
                className="transition-all duration-300"
              />
              <text
                x={(active.sellerX + active.buyerX) / 2}
                y="104"
                fontSize="8.5"
                fontWeight="800"
                fill={active.color}
                textAnchor="middle"
              >
                ZOPA
              </text>
            </g>
          ) : (
            <g>
              <rect
                x={active.buyerX}
                y="88"
                width={active.sellerX - active.buyerX}
                height="42"
                rx="4"
                fill="#fb7185"
                fillOpacity="0.15"
                stroke="#fb7185"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                className="transition-all duration-300"
              />
              <text
                x={(active.buyerX + active.sellerX) / 2}
                y="105"
                fontSize="8"
                fontWeight="800"
                fill="#fda4af"
                textAnchor="middle"
              >
                DEADLOCK GAP
              </text>
            </g>
          )}

          {/* Reservation Markers */}
          <circle cx={active.buyerX} cy="112" r="5" fill="#38bdf8" stroke="#0d1320" strokeWidth="1.8" className="transition-all duration-300" />
          <circle cx={active.sellerX} cy="112" r="5" fill="#f59e0b" stroke="#0d1320" strokeWidth="1.8" className="transition-all duration-300" />
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
