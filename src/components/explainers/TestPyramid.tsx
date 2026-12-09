"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Software testing pyramid.
 * Shows fast, numerous Unit tests at the base, Integration in the middle,
 * and slower high-confidence E2E tests at the apex, each lighting up in turn.
 */
export function TestPyramidExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 6, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("هرم تست نرم‌افزار", "Software testing pyramid")}
    >
      {/* Unit base trapezoid */}
      <polygon
        points="68,184 352,184 316,136 104,136"
        fill="#12141f"
        stroke="#34d399"
        strokeWidth="1.5"
      />
      <motion.polygon
        points="68,184 352,184 316,136 104,136"
        fill="#34d399"
        animate={{ opacity: [0.06, 0.24, 0.08, 0.08] }}
        transition={{ ...loop, times: [0, 0.22, 0.35, 1] }}
      />
      <text x="210" y="158" textAnchor="middle" fill="#eceef6" fontSize="11" fontWeight="700">
        {L("تست واحد (Unit)", "Unit Tests")}
      </text>
      <text x="210" y="174" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="monospace">
        {L("سریع · زیاد · ایزوله ✓", "fast · many · isolated ✓")}
      </text>

      {/* Integration middle trapezoid */}
      <polygon
        points="108,130 312,130 276,84 144,84"
        fill="#12141f"
        stroke="#22d3ee"
        strokeWidth="1.5"
      />
      <motion.polygon
        points="108,130 312,130 276,84 144,84"
        fill="#22d3ee"
        animate={{ opacity: [0.05, 0.05, 0.24, 0.08, 0.08] }}
        transition={{ ...loop, times: [0, 0.32, 0.52, 0.66, 1] }}
      />
      <text x="210" y="106" textAnchor="middle" fill="#eceef6" fontSize="11" fontWeight="700">
        {L("یکپارچگی (Integration)", "Integration")}
      </text>
      <text x="210" y="121" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">
        {L("API + دیتابیس ✓", "API + DB ✓")}
      </text>

      {/* E2E apex triangle */}
      <polygon
        points="148,78 272,78 210,20"
        fill="#12141f"
        stroke="#fbbf24"
        strokeWidth="1.5"
      />
      <motion.polygon
        points="148,78 272,78 210,20"
        fill="#fbbf24"
        animate={{ opacity: [0.05, 0.05, 0.26, 0.1] }}
        transition={{ ...loop, times: [0, 0.62, 0.8, 1] }}
      />
      <text x="210" y="57" textAnchor="middle" fill="#eceef6" fontSize="10" fontWeight="700">
        E2E
      </text>
      <text x="210" y="70" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="monospace">
        {L("جریان واقعی ✓", "real user ✓")}
      </text>

      {/* Side speed / confidence arrows */}
      <line x1="34" y1="176" x2="34" y2="34" stroke="#3a4056" strokeWidth="1.5" />
      <path d="M 30 40 L 34 32 L 38 40" stroke="#fbbf24" strokeWidth="1.5" fill="none" />
      <text x="34" y="24" textAnchor="middle" fill="#fde68a" fontSize="8">
        {L("اطمینان", "confidence")}
      </text>
      <text x="34" y="192" textAnchor="middle" fill="#6ee7b7" fontSize="8">
        {L("سرعت", "speed")}
      </text>

      {/* Animated runner pulse climbing the pyramid */}
      <motion.circle
        r="5"
        cx="380"
        fill="#34d399"
        animate={{
          cy: [160, 160, 108, 108, 56, 56],
          fill: ["#34d399", "#34d399", "#22d3ee", "#22d3ee", "#fbbf24", "#fbbf24"],
        }}
        transition={{ ...loop, times: [0, 0.28, 0.42, 0.62, 0.78, 1] }}
      />
      <line x1="380" y1="56" x2="380" y2="160" stroke="#262a3a" strokeWidth="1.5" strokeDasharray="3 4" />

      <text x="210" y="216" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("پایهٔ پهن از تست‌های سریع + نوک باریک از تست‌های سراسری", "wide fast base + lean high-confidence E2E top")}
      </text>
    </svg>
  );
}
