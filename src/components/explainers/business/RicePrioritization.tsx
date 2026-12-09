"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type BetId = "quick-win" | "big-bet" | "hippo";

const BETS: {
  id: BetId;
  labelFa: string;
  labelEn: string;
  reach: number;
  impact: number;
  confidence: number;
  effort: number;
  score: number;
  barW: number;
  rank: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "quick-win",
    labelFa: "برد سریع (امتیاز ۴۸۰)",
    labelEn: "Quick Win (RICE 480)",
    reach: 800,
    impact: 2,
    confidence: 90,
    effort: 3,
    score: 480,
    barW: 224,
    rank: "#1 BUILD NOW",
    color: "#10b981",
    noteFa: "دسترسی بالا، اطمینان ۹۰٪ مبتنی بر داده و تلاش ۳ نفر-ماه، این گزینه را اولویت اول می‌کند.",
    noteEn: "High reach, 90% evidence-backed confidence, and low effort launch this straight to #1.",
  },
  {
    id: "big-bet",
    labelFa: "شرط‌بندی بزرگ (امتیاز ۲۱۰)",
    labelEn: "Big Bet (RICE 210)",
    reach: 1200,
    impact: 3,
    confidence: 70,
    effort: 12,
    score: 210,
    barW: 118,
    rank: "#2 SLICE & VALIDATE",
    color: "#38bdf8",
    noteFa: "اثرگذاری بسیار بالاست، اما هزینهٔ ۱۲ نفر-ماهه یعنی باید اول با کشف سریع به مراحل کوچک‌تر شکسته شود.",
    noteEn: "Massive upside, but 12 person-months of effort means de-risk and slice it before committing.",
  },
  {
    id: "hippo",
    labelFa: "تلهٔ «بلندترین صدا» (۳۸)",
    labelEn: "HiPPO Trap (RICE 38)",
    reach: 150,
    impact: 2,
    confidence: 50,
    effort: 4,
    score: 38,
    barW: 36,
    rank: "#3 DEFER / DROP",
    color: "#fb7185",
    noteFa: "درخواست پرسروصدا با مخاطب محدود و اطمینان ۵۰٪ در فرمول RICE فوراً عریان و عقب انداخته می‌شود.",
    noteEn: "Loud executive pet requests with narrow reach and 50% hunch confidence get exposed fast.",
  },
];

/**
 * INTERACTIVE EXPLAINER — RICE Prioritization Formula: (Reach × Impact × Confidence) / Effort.
 */
export function RicePrioritizationExplainer() {
  const { L } = useExplainerLocale();
  const [selected, setSelected] = useState<BetId>("quick-win");
  const active = BETS.find((b) => b.id === selected) ?? BETS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {BETS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelected(b.id)}
            aria-pressed={selected === b.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              selected === b.id
                ? "border-violet-400/70 bg-violet-500/20 text-violet-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(b.labelFa, b.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("اولویت‌بندی محصول با فرمول RICE و مقایسه سه گزینهٔ نقشه راه", "RICE prioritization formula comparing Quick Win, Big Bet, and HiPPO trap")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Formula Header */}
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <rect x="34" y="22" width="352" height="22" rx="5" fill="#131c2e" stroke="#243047" strokeWidth="1" />
          <text x="210" y="36" fontSize="8.5" fontWeight="700" fill="#cbd5e1">
            RICE = (Reach × Impact × Confidence) ÷ Effort
          </text>
        </g>

        {/* Four Factor Cards */}
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          {[
            { k: "REACH", v: `${active.reach}`, sub: "users/qtr", x: 34, c: "#818cf8" },
            { k: "IMPACT", v: `${active.impact}x`, sub: "0.25–3x", x: 124, c: "#38bdf8" },
            { k: "CONF.", v: `${active.confidence}%`, sub: "evidence", x: 214, c: "#34d399" },
            { k: "EFFORT", v: `${active.effort}pm`, sub: "denominator", x: 304, c: "#fb7185" },
          ].map((item) => (
            <g key={item.k}>
              <rect x={item.x} y="54" width="82" height="50" rx="6" fill="#111827" stroke={item.c} strokeOpacity="0.6" strokeWidth="1.2" />
              <text x={item.x + 41} y="68" fontSize="7.5" fontWeight="700" fill="#94a3b8">
                {item.k}
              </text>
              <text x={item.x + 41} y="87" fontSize="14" fontWeight="800" fill={item.c}>
                {item.v}
              </text>
              <text x={item.x + 41} y="98" fontSize="6.8" fill="#64748b">
                {item.sub}
              </text>
            </g>
          ))}
        </g>

        {/* Bottom Comparison Bars for All 3 Bets */}
        <g direction="ltr" fontFamily="monospace">
          {BETS.map((b, idx) => {
            const y = 118 + idx * 21;
            const isSel = b.id === selected;
            return (
              <g key={b.id}>
                <text x="34" y={y + 11} fontSize="7.8" fontWeight={isSel ? "700" : "500"} fill={isSel ? "#f8fafc" : "#64748b"}>
                  {b.id === "quick-win" ? "QUICK WIN" : b.id === "big-bet" ? "BIG BET" : "HiPPO"}
                </text>
                <rect x="92" y={y} width="228" height="15" rx="4" fill="#161f33" />
                <rect
                  x="92"
                  y={y}
                  width={b.barW}
                  height="15"
                  rx="4"
                  fill={b.color}
                  fillOpacity={isSel ? 0.92 : 0.3}
                  className="transition-all duration-300"
                />
                <text x="328" y={y + 11} fontSize="8.5" fontWeight="700" fill={isSel ? b.color : "#64748b"}>
                  {b.score}
                </text>
              </g>
            );
          })}

          <rect x="358" y="118" width="28" height="57" rx="5" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="372" y="150" fontSize="11" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.rank.slice(0, 2)}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
