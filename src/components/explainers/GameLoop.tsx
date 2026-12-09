"use client";

import { motion } from "motion/react";
import { useExplainerLocale } from "./useExplainerLocale";

/**
 * ANIMATED EXPLAINER — Real-time Game Loop (Input → Update Δt → Render).
 * Displays a continuous 60 FPS cycle with an orbiting frame token and Δt readout.
 */
export function GameLoopExplainer() {
  const { L } = useExplainerLocale();
  const loop = { duration: 4.8, repeat: Infinity, ease: "linear" as const };

  const nodes = [
    { x: 64, y: 88, label: L("ورودی", "Input"), sub: "Keys / Gamepad", color: "#818cf8" },
    { x: 210, y: 40, label: L("فیزیک و منطق", "Update (Δt)"), sub: "ECS · Collision", color: "#22d3ee" },
    { x: 356, y: 88, label: L("رندر GPU", "Render"), sub: "Shaders · Draw", color: "#a3e635" },
    { x: 210, y: 152, label: L("نمایش فریم", "Present"), sub: "16.6ms · 60 FPS", color: "#fbbf24" },
  ];

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full"
      role="img"
      aria-label={L("چرخه فریم بازی (Game Loop)", "Real-time game loop cycle")}
    >
      {/* Orbital loop track */}
      <ellipse
        cx="210"
        cy="98"
        rx="146"
        ry="56"
        fill="none"
        stroke="#262a3a"
        strokeWidth="2"
        strokeDasharray="5 5"
      />

      {/* Center FPS badge */}
      <rect x="164" y="84" width="92" height="28" rx="8" fill="#12141f" stroke="#3a4056" />
      <text x="210" y="102" textAnchor="middle" fill="#a3e635" fontSize="10" fontFamily="monospace">
        60 FPS · Δt
      </text>

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={n.sub}>
          <rect
            x={n.x - 52}
            y={n.y - 22}
            width="104"
            height="44"
            rx="10"
            fill="#12141f"
            stroke={n.color}
            strokeWidth="1.4"
          />
          <motion.rect
            x={n.x - 52}
            y={n.y - 22}
            width="104"
            height="44"
            rx="10"
            fill={n.color}
            animate={{ opacity: [0.04, 0.2, 0.04] }}
            transition={{ duration: 4.8, delay: i * 1.2, repeat: Infinity }}
          />
          <text x={n.x} y={n.y - 2} textAnchor="middle" fill="#eceef6" fontSize="10" fontWeight="700">
            {n.label}
          </text>
          <text x={n.x} y={n.y + 13} textAnchor="middle" fill="#9ca3bc" fontSize="8" fontFamily="monospace">
            {n.sub}
          </text>
        </g>
      ))}

      {/* Orbiting frame packet */}
      <motion.circle
        r="5.5"
        animate={{
          cx: [64, 210, 356, 210, 64],
          cy: [88, 40, 88, 152, 88],
          fill: ["#818cf8", "#22d3ee", "#a3e635", "#fbbf24", "#818cf8"],
        }}
        transition={loop}
      />

      <text x="210" y="214" textAnchor="middle" fill="#8b93ab" fontSize="9">
        {L("در هر ۱۶٫۶ میلی‌ثانیه: دریافت ورودی → به‌روزرسانی با Δt → رندر فریم", "every 16.6ms: poll input → update with Δt → render frame")}
      </text>
    </svg>
  );
}
