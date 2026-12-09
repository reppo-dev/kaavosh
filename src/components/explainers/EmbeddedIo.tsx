"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Embedded MCU Interrupt, DMA & RTOS Task Pipeline.
 * Visualizes a hardware sensor firing an ISR/DMA into an RTOS ring buffer processed within deadline.
 */
export function EmbeddedIoExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 4.8, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("چرخه وقفه سخت‌افزاری، DMA و RTOS در سیستم نهفته", "Embedded interrupt, DMA and RTOS pipeline")}
    >
      {/* Sensor / Peripheral */}
      <rect x="18" y="64" width="88" height="72" rx="10" fill="#12141f" stroke="#fbbf24" strokeWidth="1.5" />
      <text x="62" y="92" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
        {L("حسگر (I2C/SPI)", "Sensor (SPI)")}
      </text>
      <text x="62" y="112" textAnchor="middle" fill="#8b93ab" fontSize="8.5" fontFamily="monospace">
        IRQ · GPIO
      </text>

      {/* ISR + DMA Buffer */}
      <rect x="148" y="48" width="124" height="104" rx="12" fill="#12141f" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="210" y="70" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">
        ISR + DMA Ring
      </text>
      <motion.rect
        x="162"
        y="84"
        width="96"
        height="22"
        rx="5"
        fill="#22d3ee"
        animate={{ opacity: [0.08, 0.25, 0.08] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
      <text x="210" y="98" textAnchor="middle" fill="#eceef6" fontSize="8.5" fontFamily="monospace">
        [ 0x4A | 0x9F | ... ]
      </text>
      <text x="210" y="128" textAnchor="middle" fill="#8b93ab" fontSize="8.5" fontFamily="monospace">
        {L("بدون مسدودسازی CPU", "Zero-copy · Non-blocking")}
      </text>

      {/* RTOS Task & Actuator / MQTT */}
      <rect x="314" y="64" width="88" height="72" rx="10" fill="#12141f" stroke="#34d399" strokeWidth="1.5" />
      <text x="358" y="92" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
        {L("تسک RTOS", "RTOS Task")}
      </text>
      <text x="358" y="112" textAnchor="middle" fill="#8b93ab" fontSize="8.5" fontFamily="monospace">
        Deadline &lt; 2ms
      </text>

      {/* Connecting paths */}
      <line x1="106" y1="100" x2="148" y2="100" stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="3 3" />
      <line x1="272" y1="100" x2="314" y2="100" stroke="#34d399" strokeWidth="1.6" strokeDasharray="3 3" />

      {/* Pulses strictly along arrows */}
      <motion.circle
        r="4"
        fill="#fbbf24"
        animate={{ cx: [106, 148, 148], cy: [100, 100, 100], opacity: [0, 1, 0] }}
        transition={{ ...loop, times: [0, 0.35, 0.42] }}
      />
      <motion.circle
        r="4"
        fill="#34d399"
        animate={{ cx: [272, 272, 314], cy: [100, 100, 100], opacity: [0, 1, 0] }}
        transition={{ ...loop, times: [0.55, 0.62, 1] }}
      />

      {/* Footer caption */}
      <text x="210" y="198" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("وقفهٔ کوتاه داده را در بافر می‌گذارد؛ تسک RTOS پردازش قطعی انجام می‌دهد", "short ISR buffers hardware data; RTOS task processes within deterministic deadline")}
      </text>
    </svg>
  );
}
