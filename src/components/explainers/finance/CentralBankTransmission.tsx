"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type StanceKey = "hike" | "cut";

/**
 * INTERACTIVE EXPLAINER — Central Bank Monetary Transmission Chain (Rate Hike vs Rate Cut).
 */
export function CentralBankTransmissionExplainer() {
  const { L } = useExplainerLocale();
  const [stance, setStance] = useState<StanceKey>("hike");

  const isHike = stance === "hike";
  const accent = isHike ? "#fb7185" : "#10b981";

  const nodes = [
    {
      x: 20,
      title: L("نرخ بهرهٔ پایه", "Policy Rate"),
      badge: isHike ? "↑ +50 bps" : "↓ −50 bps",
    },
    {
      x: 118,
      title: L("وام و اعتبار بانکی", "Bank Credit"),
      badge: isHike ? "Costlier ↑" : "Cheaper ↓",
    },
    {
      x: 216,
      title: L("مصرف و سرمایه‌گذاری", "Demand"),
      badge: isHike ? "Cools ↓" : "Expands ↑",
    },
    {
      x: 314,
      title: L("تورم و قیمت‌ها", "Inflation"),
      badge: isHike ? "Eases ↓" : "Lifts ↑",
    },
  ];

  const caption = isHike
    ? L(
        "سیاست انقباضی: رشد نرخ بهره وام را گران، تقاضا را آرام و تورم را مهار می‌کند.",
        "Tightening: higher rates raise borrowing costs, cool demand, and tame inflation."
      )
    : L(
        "سیاست انبساطی: کاهش نرخ بهره اعتبار را ارزان کرده و تولید و اشتغال را تحریک می‌کند.",
        "Easing: lower rates stimulate credit, spending, and hiring in a slowdown."
      );

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setStance("hike")}
          aria-pressed={isHike}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isHike
              ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("افزایش نرخ (انقباضی / Hawkish)", "Rate Hike (Tightening)")}
        </button>
        <button
          type="button"
          onClick={() => setStance("cut")}
          aria-pressed={!isHike}
          className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            !isHike
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
              : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
          }`}
        >
          {L("کاهش نرخ (انبساطی / Dovish)", "Rate Cut (Easing)")}
        </button>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("کانال انتقال سیاست پولی بانک مرکزی", "Central bank monetary transmission chain")}
      >
        <rect x="10" y="14" width="400" height="170" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Header label */}
        <text x="210" y="38" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
          {isHike
            ? L("مسیر ترمز تورم با تاخیر ۶ تا ۱۸ ماهه", "Inflation-Cooling Transmission (6–18m Lag)")
            : L("مسیر تحریک رشد اقتصادی و اشتغال", "Growth & Employment Stimulus Chain")}
        </text>

        {/* Animated arrows between nodes */}
        {[106, 204, 302].map((ax, i) => (
          <g key={ax}>
            <line x1={ax} y1="102" x2={ax + 12} y2="102" stroke={accent} strokeWidth="2" />
            <motion.circle
              key={`cb-${stance}-${i}`}
              r="3"
              fill={accent}
              cy={102}
              animate={{ cx: [ax, ax + 12] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.2 }}
            />
          </g>
        ))}

        {/* 4 Transmission Nodes */}
        {nodes.map((n, idx) => (
          <motion.g
            key={`${stance}-${idx}`}
            initial={{ opacity: 0.6, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
          >
            <rect
              x={n.x}
              y="62"
              width="86"
              height="82"
              rx="8"
              fill="#121a2b"
              stroke={accent}
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            <text x={n.x + 43} y="88" textAnchor="middle" fill="#e2e8f0" fontSize="8.8" fontWeight="700">
              {n.title}
            </text>
            <g direction="ltr">
              <rect x={n.x + 8} y="106" width="70" height="24" rx="5" fill="#0d1320" stroke={accent} strokeWidth="1" />
              <text x={n.x + 43} y="122" textAnchor="middle" fill={accent} fontSize="8.5" fontWeight="700" fontFamily="monospace">
                {n.badge}
              </text>
            </g>
          </motion.g>
        ))}

        <text x="210" y="168" textAnchor="middle" fill="#64748b" fontSize="8.5">
          {L("سیاست پولی معمولاً با تاخیر زمانی روی اقتصاد واقعی اثر می‌گذارد", "Monetary policy operates with long and variable lags")}
        </text>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {caption}
        </text>
      </svg>
    </div>
  );
}
