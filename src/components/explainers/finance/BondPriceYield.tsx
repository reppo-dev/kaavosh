"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ShockKey = "cut" | "base" | "hike";

const SHOCKS: {
  id: ShockKey;
  labelFa: string;
  labelEn: string;
  yieldText: string;
  shortPrice: string;
  longPrice: string;
  tiltDeg: number;
  longBarH: number;
  shortBarH: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "cut",
    labelFa: "کاهش نرخ (−۲٪)",
    labelEn: "Rates Cut (−2%)",
    yieldText: "Yield: 3.0%",
    shortPrice: "$103.8 (+3.8%)",
    longPrice: "$117.0 (+17%)",
    tiltDeg: -11,
    shortBarH: 70,
    longBarH: 102,
    color: "#10b981",
    noteFa: "افت نرخ بهره، اوراق قدیمی با کوپن ثابت را گران‌تر می‌کند؛ دیرش بالاتر = جهش بیشتر.",
    noteEn: "Falling rates boost fixed coupons; higher duration amplifies the price jump.",
  },
  {
    id: "base",
    labelFa: "نرخ پایه (۵٪)",
    labelEn: "Base Rate (5%)",
    yieldText: "Yield: 5.0%",
    shortPrice: "$100.0 (Par)",
    longPrice: "$100.0 (Par)",
    tiltDeg: 0,
    shortBarH: 60,
    longBarH: 60,
    color: "#38bdf8",
    noteFa: "وقتی نرخ بازار برابر کوپن (۵٪) است، هر دو اوراق روی قیمت اسمی ۱۰۰ معامله می‌شوند.",
    noteEn: "When market yield matches the 5% coupon, both 2Y and 10Y bonds trade at $100 par.",
  },
  {
    id: "hike",
    labelFa: "افزایش نرخ (+۲٪)",
    labelEn: "Rates Hike (+2%)",
    yieldText: "Yield: 7.0%",
    shortPrice: "$96.4 (−3.6%)",
    longPrice: "$85.8 (−14.2%)",
    tiltDeg: 11,
    shortBarH: 52,
    longBarH: 34,
    color: "#fb7185",
    noteFa: "رشد نرخ بهره قیمت اوراق قدیمی را می‌اندازد؛ اوراق ۱۰ساله بسیار بیشتر از ۲ساله افت می‌کند.",
    noteEn: "Rising yields push bond prices down — longer duration magnifies the drop.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Bond Price vs Yield Seesaw & Duration Sensitivity.
 */
export function BondPriceYieldExplainer() {
  const { L } = useExplainerLocale();
  const [shock, setShock] = useState<ShockKey>("hike");

  const active = SHOCKS.find((s) => s.id === shock) ?? SHOCKS[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SHOCKS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setShock(s.id)}
            aria-pressed={shock === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              shock === s.id
                ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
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
        aria-label={L("رابطه معکوس قیمت اوراق قرضه و نرخ بهره با اثر دیرش", "Inverse bond price vs yield seesaw and duration")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left panel: Seesaw */}
        <text x="112" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
          {L("الاکلنگ قیمت و بازده", "Price ↔ Yield Seesaw")}
        </text>

        {/* Fulcrum triangle */}
        <polygon points="112,118 96,144 128,144" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />

        {/* Tilting beam */}
        <motion.g
          animate={{ rotate: active.tiltDeg }}
          style={{ originX: "112px", originY: "116px" }}
          transition={{ type: "spring", stiffness: 160, damping: 16 }}
        >
          <line x1="42" y1="116" x2="182" y2="116" stroke={active.color} strokeWidth="4" strokeLinecap="round" />
          <g direction="ltr" fontFamily="monospace" fontSize="8.5" fontWeight="700" textAnchor="middle">
            <rect x="34" y="88" width="54" height="24" rx="5" fill="#121a2b" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="61" y="103" fill="#e2e8f0">PRICE</text>

            <rect x="136" y="88" width="54" height="24" rx="5" fill="#121a2b" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="163" y="103" fill="#fde68a">YIELD</text>
          </g>
        </motion.g>

        <g direction="ltr">
          <text x="112" y="166" textAnchor="middle" fill={active.color} fontSize="9.5" fontWeight="700" fontFamily="monospace">
            {active.yieldText}
          </text>
        </g>

        {/* Divider */}
        <line x1="214" y1="26" x2="214" y2="172" stroke="#1e293b" strokeWidth="1.2" />

        {/* Right panel: 2Y vs 10Y Duration sensitivity */}
        <text x="308" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
          {L("مقایسهٔ حساسیت دیرش (Duration)", "Duration Impact (5% Coupon)")}
        </text>

        {/* Par dashed reference */}
        <line x1="234" y1="90" x2="384" y2="90" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
        <g direction="ltr">
          <text x="236" y="86" fill="#64748b" fontSize="7.5" fontFamily="monospace">$100 Par</text>
        </g>

        {/* 2Y Bar */}
        <motion.rect
          x="252"
          width="44"
          rx="5"
          fill="#38bdf8"
          fillOpacity="0.3"
          stroke="#38bdf8"
          strokeWidth="1.4"
          animate={{ y: 148 - active.shortBarH, height: active.shortBarH }}
          transition={{ type: "spring", stiffness: 150, damping: 18 }}
        />

        {/* 10Y Bar */}
        <motion.rect
          x="324"
          width="44"
          rx="5"
          fill={active.color}
          fillOpacity="0.35"
          stroke={active.color}
          strokeWidth="1.4"
          animate={{ y: 148 - active.longBarH, height: active.longBarH }}
          transition={{ type: "spring", stiffness: 150, damping: 18 }}
        />

        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="274" y="162" fill="#94a3b8" fontSize="8">2Y Bond</text>
          <text x="274" y="174" fill="#38bdf8" fontSize="8" fontWeight="700">{active.shortPrice}</text>
          <text x="346" y="162" fill="#94a3b8" fontSize="8">10Y Bond</text>
          <text x="346" y="174" fill={active.color} fontSize="8" fontWeight="700">{active.longPrice}</text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
