"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — OS Virtual Memory & Page Table Translation.
 * Visualizes a process accessing virtual pages translated via MMU/Page Table into physical RAM frames.
 */
export function OsMemoryExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 5.6, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("حافظه مجازی و جدول صفحات سیستم‌عامل", "OS virtual memory and page table")}
    >
      {/* Virtual Address Space */}
      <text x="64" y="26" textAnchor="middle" fill="#c6cbdd" fontSize="9.5" fontWeight="700">
        {L("حافظهٔ مجازی", "Virtual Pages")}
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x="22"
            y={38 + i * 36}
            width="84"
            height="28"
            rx="6"
            fill="#12141f"
            stroke={i === 1 ? "#818cf8" : "#2e344b"}
            strokeWidth={i === 1 ? "1.6" : "1"}
          />
          <text x="64" y={56 + i * 36} textAnchor="middle" fill="#c6cbdd" fontSize="9.5" fontFamily="monospace">
            Page 0x0{i}
          </text>
        </g>
      ))}

      {/* MMU / Page Table */}
      <rect x="150" y="54" width="118" height="106" rx="12" fill="#12141f" stroke="#22d3ee" strokeWidth="1.5" />
      <text x="209" y="76" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">
        MMU / Page Table
      </text>
      <text x="209" y="100" textAnchor="middle" fill="#c6cbdd" fontSize="9" fontFamily="monospace">
        0x00 → Frame 2
      </text>
      <motion.rect
        x="160"
        y="108"
        width="98"
        height="20"
        rx="4"
        fill="#22d3ee"
        animate={{ opacity: [0.06, 0.24, 0.06] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <text x="209" y="122" textAnchor="middle" fill="#eceef6" fontSize="9" fontFamily="monospace">
        0x01 → Frame 3
      </text>
      <text x="209" y="144" textAnchor="middle" fill="#8b93ab" fontSize="8.5" fontFamily="monospace">
        TLB Cache · RWX
      </text>

      {/* Physical RAM */}
      <text x="354" y="26" textAnchor="middle" fill="#c6cbdd" fontSize="9.5" fontWeight="700">
        {L("رم فیزیکی (RAM)", "Physical RAM")}
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x="312"
            y={38 + i * 36}
            width="86"
            height="28"
            rx="6"
            fill="#12141f"
            stroke={i === 3 ? "#34d399" : "#2e344b"}
            strokeWidth={i === 3 ? "1.6" : "1"}
          />
          <text x="355" y={56 + i * 36} textAnchor="middle" fill={i === 3 ? "#6ee7b7" : "#8b93ab"} fontSize="9.5" fontFamily="monospace">
            Frame {i}
          </text>
        </g>
      ))}

      {/* Mapping lines */}
      <path d="M 106 88 L 150 118" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M 268 118 L 312 160" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Moving translation lookup pulses (strictly along arrows, never overlapping text) */}
      <motion.circle
        r="4"
        fill="#818cf8"
        animate={{
          cx: [106, 150, 150],
          cy: [88, 118, 118],
          opacity: [0, 1, 0],
        }}
        transition={{ ...loop, times: [0, 0.35, 0.42] }}
      />
      <motion.circle
        r="4"
        fill="#34d399"
        animate={{
          cx: [268, 268, 312],
          cy: [118, 118, 160],
          opacity: [0, 1, 0],
        }}
        transition={{ ...loop, times: [0.55, 0.62, 1] }}
      />

      <text x="210" y="214" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("هر پردازه فضای حافظهٔ ایزوله دارد؛ MMU آدرس مجازی را به RAM نگاشت می‌کند", "each process sees isolated virtual memory; MMU maps pages to RAM")}
      </text>
    </svg>
  );
}
