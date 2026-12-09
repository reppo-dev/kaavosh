"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ChannelKey = "wing" | "half-space" | "center";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Football 5-Channel Pitch Geometry, Half-Spaces & xG.
 * Lets learners toggle between Wing, Half-Space, and Center attacking zones.
 */
export function FootballHalfSpaceExplainer() {
  const { L } = useExplainerLocale();
  const [channel, setChannel] = useState<ChannelKey>("half-space");

  const modes: {
    id: ChannelKey;
    label: string;
    xg: string;
    note: string;
    ballFrom: { x: number; y: number };
    ballTo: { x: number; y: number };
    highlightRect: { x: number; w: number; color: string };
  }[] = [
    {
      id: "wing",
      label: L("کنار خط (Wing)", "Wide Wing"),
      xg: "0.07 xG",
      note: L(
        "خط طولی مثل یک مدافع اضافه راه را می‌بندد؛ سانتر هوایی نرخ تبدیل پایین‌تری دارد.",
        "Touchline acts like an extra defender; lofted crosses carry lower xG."
      ),
      ballFrom: { x: 64, y: 122 },
      ballTo: { x: 210, y: 58 },
      highlightRect: { x: 30, w: 68, color: "#38bdf8" },
    },
    {
      id: "half-space",
      label: L("نیم‌فضا (Half-Space)", "Half-Space"),
      xg: "0.34 xG",
      note: L(
        "زاویهٔ مورب طلایی: هم پاس در عمق و کات‌بک باز است، هم مدافع میانی و کناری گیج می‌شوند.",
        "Golden diagonal angle: unlocks cut-backs & through-balls while splitting defenders."
      ),
      ballFrom: { x: 132, y: 112 },
      ballTo: { x: 210, y: 50 },
      highlightRect: { x: 98, w: 68, color: "#10b981" },
    },
    {
      id: "center",
      label: L("مرکز (Center)", "Central Zone"),
      xg: "0.14 xG",
      note: L(
        "مرکز زمین پر از مدافع است؛ بدون بازکردن دفاع از نیم‌فضا، مسیر شوت مسدود می‌شود.",
        "Heavily congested by center-backs & pivots; direct central shots get blocked."
      ),
      ballFrom: { x: 210, y: 130 },
      ballTo: { x: 210, y: 74 },
      highlightRect: { x: 166, w: 88, color: "#f59e0b" },
    },
  ];

  const active = modes.find((m) => m.id === channel) ?? modes[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setChannel(m.id)}
            aria-pressed={channel === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              channel === m.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("هندسه پنج کریدور و نیم‌فضا در فوتبال", "Football 5-channel pitch geometry and half-space")}
      >
        {/* Pitch frame */}
        <rect x="30" y="18" width="360" height="162" rx="8" fill="#0d1715" stroke="#234238" strokeWidth="1.6" />

        {/* 5 Vertical channels */}
        {[98, 166, 254, 322].map((vx) => (
          <line
            key={vx}
            x1={vx}
            y1="18"
            x2={vx}
            y2="180"
            stroke="#1f3b32"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        ))}

        {/* Active highlighted channel */}
        <motion.rect
          key={active.id}
          x={active.highlightRect.x}
          y="18"
          width={active.highlightRect.w}
          height="162"
          fill={active.highlightRect.color}
          initial={{ opacity: 0.04 }}
          animate={{ opacity: [0.1, 0.24, 0.1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />

        {/* Penalty box & goal */}
        <rect x="130" y="18" width="160" height="58" fill="none" stroke="#3b6e5c" strokeWidth="1.4" />
        <rect x="172" y="18" width="76" height="22" fill="none" stroke="#3b6e5c" strokeWidth="1.2" />
        <rect x="186" y="12" width="48" height="6" rx="2" fill="#10b981" opacity="0.85" />
        <circle cx="210" cy="56" r="2.2" fill="#6ee7b7" />

        {/* Channel labels */}
        <text x="64" y="172" textAnchor="middle" fill="#7fa396" fontSize="8" fontFamily="monospace">
          WING
        </text>
        <text x="132" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="700" fontFamily="monospace">
          HALF-SPACE
        </text>
        <text x="210" y="172" textAnchor="middle" fill="#7fa396" fontSize="8" fontFamily="monospace">
          CENTER
        </text>
        <text x="288" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace">
          HALF-SPACE
        </text>
        <text x="356" y="172" textAnchor="middle" fill="#7fa396" fontSize="8" fontFamily="monospace">
          WING
        </text>

        {/* Defenders (compact backline) */}
        {[
          { x: 112, y: 74 },
          { x: 184, y: 70 },
          { x: 236, y: 70 },
          { x: 306, y: 74 },
        ].map((d, i) => (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r="7" fill="#1e1b2e" stroke="#fb7185" strokeWidth="1.6" />
            <text x={d.x} y={d.y + 3} textAnchor="middle" fill="#fda4af" fontSize="7.5" fontWeight="700">
              D
            </text>
          </g>
        ))}

        {/* Attacking runner in box */}
        <circle cx="212" cy="48" r="7" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
        <text x="212" y="51" textAnchor="middle" fill="#a7f3d0" fontSize="7.5" fontWeight="700">
          9
        </text>

        {/* Ball carrier */}
        <circle cx={active.ballFrom.x} cy={active.ballFrom.y} r="8" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
        <text
          x={active.ballFrom.x}
          y={active.ballFrom.y + 3}
          textAnchor="middle"
          fill="#ecfdf5"
          fontSize="8"
          fontWeight="700"
        >
          10
        </text>

        {/* Pass/Shot trajectory */}
        <line
          x1={active.ballFrom.x}
          y1={active.ballFrom.y}
          x2={active.ballTo.x}
          y2={active.ballTo.y}
          stroke={active.highlightRect.color}
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />

        {/* Animated ball */}
        <motion.circle
          key={`ball-${active.id}`}
          r="4.5"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="1.2"
          animate={{
            cx: [active.ballFrom.x, active.ballTo.x],
            cy: [active.ballFrom.y, active.ballTo.y],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* xG readout badge */}
        <rect x="304" y="26" width="76" height="24" rx="6" fill="#12141f" stroke={active.highlightRect.color} strokeWidth="1.2" />
        <text x="342" y="42" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700" fontFamily="monospace">
          {active.xg}
        </text>

        {/* Caption */}
        <text x="210" y="204" textAnchor="middle" fill="#9ca3bc" fontSize="9">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
