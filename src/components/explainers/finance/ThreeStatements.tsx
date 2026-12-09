"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type EventKey = "cash-sale" | "credit-sale" | "depreciation";

interface StatementImpact {
  id: EventKey;
  labelFa: string;
  labelEn: string;
  incomeLine: string;
  incomeDelta: string;
  cashLine: string;
  cashDelta: string;
  balanceLine: string;
  balanceDelta: string;
  accent: string;
  noteFa: string;
  noteEn: string;
}

const EVENTS: StatementImpact[] = [
  {
    id: "cash-sale",
    labelFa: "فروش نقدی ۱۰۰$",
    labelEn: "$100 Cash Sale",
    incomeLine: "Revenue +$100",
    incomeDelta: "Net Income +$100",
    cashLine: "Operating CF +$100",
    cashDelta: "Cash +$100",
    balanceLine: "Cash +$100",
    balanceDelta: "Equity +$100",
    accent: "#10b981",
    noteFa: "فروش نقدی هم سود خالص را بالا می‌برد و هم نقدینگی را فوراً در ترازنامه اضافه می‌کند.",
    noteEn: "A cash sale raises Net Income, increases Operating Cash Flow, and grows Cash + Retained Earnings.",
  },
  {
    id: "credit-sale",
    labelFa: "فروش نسیه ۱۰۰$",
    labelEn: "$100 Credit Sale",
    incomeLine: "Revenue +$100",
    incomeDelta: "Net Income +$100",
    cashLine: "AR Increase −$100",
    cashDelta: "Cash $0 (Wait!)",
    balanceLine: "Receivables +$100",
    balanceDelta: "Equity +$100",
    accent: "#f59e0b",
    noteFa: "فروش نسیه روی کاغذ سود می‌سازد اما تا وقتی مشتری پول نداده، جریان نقد صفر است!",
    noteEn: "Credit sales create profit on paper, but Cash Flow stays $0 until Accounts Receivable is collected.",
  },
  {
    id: "depreciation",
    labelFa: "استهلاک ۱۰$ (مالیات ۲۰٪)",
    labelEn: "$10 Depreciation (20% Tax)",
    incomeLine: "Dep −$10 / Tax +$2",
    incomeDelta: "Net Income −$8",
    cashLine: "Add back Dep +$10",
    cashDelta: "Cash +$2 (Tax Shield)",
    balanceLine: "PP&E −$10, Cash +$2",
    balanceDelta: "Equity −$8 (Balanced)",
    accent: "#38bdf8",
    noteFa: "استهلاک غیرنقدی است: سود را ۸$ کم می‌کند اما با سپر مالیاتی ۲$ نقد به صندوق می‌افزاید.",
    noteEn: "Non-cash depreciation trims Net Income by $8 yet raises Cash by $2 via the tax shield.",
  },
];

/**
 * INTERACTIVE EXPLAINER — How the Three Financial Statements Link (IS → CFS → BS).
 */
export function ThreeStatementsExplainer() {
  const { L } = useExplainerLocale();
  const [eventKey, setEventKey] = useState<EventKey>("depreciation");

  const active = EVENTS.find((e) => e.id === eventKey) ?? EVENTS[2];

  const boxes = [
    {
      x: 20,
      title: L("سود و زیان", "Income Stmt"),
      sub: "IS",
      line1: active.incomeLine,
      line2: active.incomeDelta,
    },
    {
      x: 152,
      title: L("جریان نقد", "Cash Flow"),
      sub: "CFS",
      line1: active.cashLine,
      line2: active.cashDelta,
    },
    {
      x: 284,
      title: L("ترازنامه", "Balance Sheet"),
      sub: "BS",
      line1: active.balanceLine,
      line2: active.balanceDelta,
    },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {EVENTS.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setEventKey(e.id)}
            aria-pressed={eventKey === e.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              eventKey === e.id
                ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(e.labelFa, e.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("ارتباط سه صورت مالی: سودوزیان، جریان نقد و ترازنامه", "Three financial statements linkage diagram")}
      >
        <rect x="10" y="14" width="400" height="170" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Connectors between the 3 statements */}
        {[136, 268].map((cx, idx) => (
          <g key={cx}>
            <line x1={cx} y1="98" x2={cx + 16} y2="98" stroke={active.accent} strokeWidth="2" />
            <motion.circle
              key={`pulse-${active.id}-${idx}`}
              r="3.2"
              fill={active.accent}
              animate={{ cx: [cx, cx + 16] }}
              cy={98}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        ))}

        {/* Statement Cards */}
        {boxes.map((b, idx) => (
          <motion.g
            key={`${active.id}-${idx}`}
            initial={{ opacity: 0.65, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
          >
            <rect
              x={b.x}
              y="34"
              width="116"
              height="128"
              rx="8"
              fill="#121a2b"
              stroke={active.accent}
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            <rect x={b.x + 8} y="42" width="100" height="22" rx="4" fill="#1a243a" />
            <text x={b.x + 58} y="56" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
              {b.title}
            </text>

            <g direction="ltr" fontFamily="monospace" textAnchor="middle">
              <text x={b.x + 58} y="82" fill="#64748b" fontSize="8">
                [{b.sub}]
              </text>
              <text x={b.x + 58} y="108" fill="#cbd5e1" fontSize="8.5">
                {b.line1}
              </text>
              <rect x={b.x + 7} y="122" width="102" height="26" rx="5" fill="#0d1320" stroke={active.accent} strokeWidth="1" />
              <text x={b.x + 58} y="138" fill={active.accent} fontSize="8.5" fontWeight="700">
                {b.line2}
              </text>
            </g>
          </motion.g>
        ))}

        {/* Accounting identity bar */}
        <g direction="ltr">
          <text x="210" y="176" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
            Assets = Liabilities + Equity
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
