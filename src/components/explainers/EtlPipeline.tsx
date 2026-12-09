"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Data Engineering ETL / Lakehouse Pipeline.
 * Raw events from DB/API/Logs flow through Extract → Transform → Warehouse/Lakehouse.
 */
export function EtlPipelineExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 5.5, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("خط لوله داده ETL و لیک‌هاوس", "ETL and lakehouse data pipeline")}
    >
      {/* Sources column */}
      {[
        { y: 34, label: "App DB", color: "#818cf8" },
        { y: 92, label: "Events API", color: "#22d3ee" },
        { y: 150, label: "Logs / Files", color: "#a78bfa" },
      ].map((src) => (
        <g key={src.label}>
          <rect x="18" y={src.y} width="84" height="36" rx="8" fill="#12141f" stroke={src.color} strokeWidth="1.2" />
          <text x="60" y={src.y + 22} textAnchor="middle" fill="#eceef6" fontSize="9.5" fontFamily="monospace">
            {src.label}
          </text>
          <path
            d={`M 102 ${src.y + 18} C 122 ${src.y + 18}, 126 110, 146 110`}
            fill="none"
            stroke="#2e344b"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Transform Engine (Spark / dbt) */}
      <rect x="148" y="64" width="118" height="92" rx="12" fill="#12141f" stroke="#22d3ee" strokeWidth="1.5" />
      <motion.rect
        x="148"
        y="64"
        width="118"
        height="92"
        rx="12"
        fill="#22d3ee"
        animate={{ opacity: [0.04, 0.16, 0.04] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <text x="207" y="92" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">
        {L("پالایش و تبدیل", "Transform")}
      </text>
      <text x="207" y="112" textAnchor="middle" fill="#c6cbdd" fontSize="9" fontFamily="monospace">
        Clean · Join · Dedup
      </text>
      <text x="207" y="132" textAnchor="middle" fill="#8b93ab" fontSize="8.5" fontFamily="monospace">
        Spark / dbt / Airflow
      </text>

      {/* Connector to Lakehouse */}
      <line x1="266" y1="110" x2="306" y2="110" stroke="#3a4056" strokeWidth="1.6" />
      <path d="M 300 105 L 308 110 L 300 115" fill="none" stroke="#34d399" strokeWidth="1.6" />

      {/* Lakehouse / Warehouse cylinder */}
      <rect x="310" y="62" width="92" height="96" rx="12" fill="#12141f" stroke="#34d399" strokeWidth="1.5" />
      <ellipse cx="356" cy="76" rx="34" ry="8" fill="#1c1f2e" stroke="#34d399" strokeWidth="1.2" />
      <text x="356" y="106" textAnchor="middle" fill="#eceef6" fontSize="10" fontWeight="700">
        {L("انبار داده", "Lakehouse")}
      </text>
      <text x="356" y="124" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">
        BI · SQL · ML
      </text>
      <text x="356" y="142" textAnchor="middle" fill="#8b93ab" fontSize="8">
        {L("آماده تحلیل ✓", "analytics-ready ✓")}
      </text>

      {/* Moving raw → clean data packets */}
      <motion.circle
        r="4.5"
        fill="#818cf8"
        animate={{
          cx: [104, 146, 208, 270, 314],
          cy: [52, 110, 110, 110, 110],
          fill: ["#818cf8", "#22d3ee", "#22d3ee", "#34d399", "#34d399"],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ ...loop, times: [0, 0.25, 0.55, 0.82, 1] }}
      />
      <motion.circle
        r="4.5"
        fill="#a78bfa"
        animate={{
          cx: [104, 146, 208, 270, 314],
          cy: [168, 110, 110, 110, 110],
          fill: ["#a78bfa", "#22d3ee", "#22d3ee", "#34d399", "#34d399"],
          opacity: [0, 1, 1, 1, 0],
        }}
        transition={{ ...loop, delay: 1.8, times: [0, 0.25, 0.55, 0.82, 1] }}
      />

      <text x="210" y="214" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("استخراج از منابع خام → پالایش و اعتبارسنجی → بارگذاری در انبار داده", "extract raw sources → clean & validate → load to warehouse")}
      </text>
    </svg>
  );
}
