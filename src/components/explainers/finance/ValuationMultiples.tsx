"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ViewKey = "ev-bridge" | "dcf-wacc";

/**
 * INTERACTIVE EXPLAINER — Enterprise Value Bridge (MC + Debt − Cash) & DCF WACC Sensitivity.
 */
export function ValuationMultiplesExplainer() {
  const { L } = useExplainerLocale();
  const [view, setView] = useState<ViewKey>("ev-bridge");

  const isEv = view === "ev-bridge";

  const evBars = [
    { label: "Market Cap", val: "$100M", x: 46, y: 62, h: 92, color: "#38bdf8" },
    { label: "+ Debt", val: "+$40M", x: 132, y: 118, h: 36, color: "#fb7185" },
    { label: "− Cash", val: "−$20M", x: 218, y: 136, h: 18, color: "#10b981" },
    { label: "= EV", val: "$120M", x: 304, y: 44, h: 110, color: "#f59e0b" },
  ];

  const dcfBars = [
    { label: "WACC 7%", val: "$148", x: 56, y: 42, h: 112, color: "#10b981" },
    { label: "WACC 9%", val: "$112", x: 168, y: 70, h: 84, color: "#38bdf8" },
    { label: "WACC 11%", val: "$88", x: 280, y: 90, h: 64, color: "#fb7185" },
  ];

  const caption = isEv
    ? L(
        "ارزش کل شرکت (EV) برچسب قیمت واقعی خرید است: ارزش بازار + بدهی − پول نقد.",
        "Enterprise Value is true takeover price: Market Cap + Debt − Cash."
      )
    : L(
        "در DCF، افزایش نرخ تنزیل (WACC) ارزش فعلی سودهای آینده را کوچک‌تر می‌کند.",
        "In DCF valuation, a higher WACC shrinks the present value of future cash flows."
      );

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setView("ev-bridge")}
          aria-pressed={isEv}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isEv
              ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("پل ارزش شرکت (EV Bridge)", "Enterprise Value Bridge")}
        </button>
        <button
          type="button"
          onClick={() => setView("dcf-wacc")}
          aria-pressed={!isEv}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            !isEv
              ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("حساسیت DCF به نرخ تنزیل (WACC)", "DCF WACC Sensitivity")}
        </button>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("پل ارزش کل شرکت و حساسیت ارزش‌گذاری DCF", "Enterprise value bridge and DCF WACC sensitivity")}
      >
        <rect x="18" y="12" width="384" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Baseline */}
        <line x1="34" y1="154" x2="386" y2="154" stroke="#475569" strokeWidth="1.3" />

        {isEv ? (
          <g direction="ltr">
            <text x="210" y="30" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              EV = Market Cap + Debt − Cash
            </text>
            {evBars.map((b, i) => (
              <g key={b.label}>
                <motion.rect
                  key={`ev-${i}`}
                  x={b.x}
                  width="64"
                  rx="6"
                  fill={b.color}
                  fillOpacity="0.28"
                  stroke={b.color}
                  strokeWidth="1.5"
                  initial={{ y: 154, height: 0 }}
                  animate={{ y: b.y, height: b.h }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                />
                <text x={b.x + 32} y={b.y - 6} textAnchor="middle" fill={b.color} fontSize="9.5" fontWeight="700" fontFamily="monospace">
                  {b.val}
                </text>
                <text x={b.x + 32} y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                  {b.label}
                </text>
              </g>
            ))}
          </g>
        ) : (
          <g direction="ltr">
            <text x="210" y="30" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              Intrinsic Value per Share vs Discount Rate (WACC)
            </text>
            {dcfBars.map((b, i) => (
              <g key={b.label}>
                <motion.rect
                  key={`dcf-${i}`}
                  x={b.x}
                  width="82"
                  rx="6"
                  fill={b.color}
                  fillOpacity="0.28"
                  stroke={b.color}
                  strokeWidth="1.5"
                  initial={{ y: 154, height: 0 }}
                  animate={{ y: b.y, height: b.h }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                />
                <text x={b.x + 41} y={b.y - 6} textAnchor="middle" fill={b.color} fontSize="10.5" fontWeight="700" fontFamily="monospace">
                  {b.val}
                </text>
                <text x={b.x + 41} y="172" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                  {b.label}
                </text>
              </g>
            ))}
          </g>
        )}

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {caption}
        </text>
      </svg>
    </div>
  );
}
