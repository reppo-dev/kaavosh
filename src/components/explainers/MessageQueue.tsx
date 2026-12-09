"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Asynchronous Message Queue / Pub-Sub Broker.
 * Producers publish events to a durable queue; independent consumers process & ACK at their own pace.
 */
export function MessageQueueExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 5.2, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("صف پیام و معماری رویدادمحور", "Message queue and pub-sub architecture")}
    >
      {/* Producer */}
      <rect x="18" y="76" width="84" height="60" rx="10" fill="#12141f" stroke="#818cf8" strokeWidth="1.5" />
      <text x="60" y="102" textAnchor="middle" fill="#eceef6" fontSize="10" fontWeight="700">
        {L("تولیدکننده", "Producer")}
      </text>
      <text x="60" y="119" textAnchor="middle" fill="#a5b4fc" fontSize="8.5" fontFamily="monospace">
        Order API
      </text>

      {/* Durable Broker Queue */}
      <rect x="136" y="74" width="144" height="64" rx="12" fill="#12141f" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="208" y="64" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">
        {L("صف پیام (Kafka / RabbitMQ)", "Broker Queue")}
      </text>
      {[0, 1, 2, 3].map((slot) => (
        <motion.rect
          key={slot}
          x={148 + slot * 31}
          y="90"
          width="24"
          height="32"
          rx="5"
          fill="#1c1f2e"
          stroke="#22d3ee"
          strokeWidth="1"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2.6, delay: slot * 0.35, repeat: Infinity }}
        />
      ))}

      {/* Consumers */}
      {[
        { y: 34, label: L("ایمیل / اعلان", "Email Worker"), color: "#34d399" },
        { y: 122, label: L("انبار / تحلیل", "Inventory Worker"), color: "#fbbf24" },
      ].map((c) => (
        <g key={c.label}>
          <rect x="314" y={c.y} width="90" height="52" rx="10" fill="#12141f" stroke={c.color} strokeWidth="1.4" />
          <text x="359" y={c.y + 24} textAnchor="middle" fill="#eceef6" fontSize="9.5" fontWeight="700">
            {c.label}
          </text>
          <text x="359" y={c.y + 40} textAnchor="middle" fill={c.color} fontSize="8.5" fontFamily="monospace">
            ACK ✓
          </text>
          <path
            d={`M 280 106 C 296 106, 298 ${c.y + 26}, 314 ${c.y + 26}`}
            fill="none"
            stroke="#3a4056"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Producer → Broker line */}
      <line x1="102" y1="106" x2="136" y2="106" stroke="#3a4056" strokeWidth="1.5" />

      {/* Moving event pulses */}
      <motion.circle
        r="4.5"
        animate={{
          cx: [104, 150, 276, 314],
          cy: [106, 106, 106, 60],
          fill: ["#818cf8", "#22d3ee", "#22d3ee", "#34d399"],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ ...loop, times: [0, 0.25, 0.72, 1] }}
      />
      <motion.circle
        r="4.5"
        animate={{
          cx: [104, 150, 276, 314],
          cy: [106, 106, 106, 148],
          fill: ["#818cf8", "#22d3ee", "#22d3ee", "#fbbf24"],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ ...loop, delay: 2.2, times: [0, 0.25, 0.72, 1] }}
      />

      <text x="210" y="214" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("جداکردن سرویس‌ها: تولیدکننده منتظر نمی‌ماند؛ مصرف‌کننده‌ها با سرعت خود پردازش می‌کنند", "decoupled services: producer returns fast; consumers process & ACK independently")}
      </text>
    </svg>
  );
}
