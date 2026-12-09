"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type F1Mode = "undercut" | "overcut" | "drs";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Formula 1 Pit Strategy (Undercut vs Overcut) & DRS Flap (<1.0s).
 */
export function F1UndercutDrsExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<F1Mode>("undercut");

  const modes: { id: F1Mode; label: string; note: string; badge: string; color: string }[] = [
    {
      id: "undercut",
      label: L("آندرکات (پیت زودتر)", "Undercut (Pit Early)"),
      badge: "P2 → P1 (-2.4s OUT-LAP)",
      color: "#a855f7",
      note: L(
        "خودروی دوم زودتر پیت می‌رود؛ لاستیک تازه در دور خروج ۲.۴ ثانیه سریع‌تر است و جلوی نفر اول درمی‌آید!",
        "Car B pits first; fresh rubber runs 2.4s faster on its out-lap to jump Car A!"
      ),
    },
    {
      id: "overcut",
      label: L("اوورکات (ماندن در هوای آزاد)", "Overcut (Stay Out)"),
      badge: "P1 HOLDS (CLEAN AIR)",
      color: "#22d3ee",
      note: L(
        "خودروی اول در هوای تمیز دورهای سریع می‌زند در حالی که رقیب پس از پیت پشت ترافیک گیر می‌افتد.",
        "Car A pumps fast laps in clean air while Car B loses time stuck in traffic after pitting."
      ),
    },
    {
      id: "drs",
      label: L("منطقه DRS (زیر ۱.۰ ثانیه)", "DRS Flap (< 1.0s)"),
      badge: "GAP 0.7s · FLAP OPEN (+18 km/h)",
      color: "#10b981",
      note: L(
        "فاصله در خط تشخیص زیر ۱ ثانیه است: بالچهٔ عقب باز می‌شود و پسا کم می‌شود تا سبقت ممکن گردد.",
        "Gap under 1.0s at detection line: rear wing flap opens to cut drag and boost top speed."
      ),
    },
  ];

  const active = modes.find((m) => m.id === mode) ?? modes[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === m.id
                ? "border-violet-400/70 bg-violet-500/20 text-violet-200"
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
        aria-label={L("استراتژی آندرکات، اوورکات و DRS در فرمول ۱", "Formula 1 undercut, overcut, and DRS visual explainer")}
      >
        {/* Main straight track */}
        <rect x="20" y="28" width="380" height="72" rx="10" fill="#131622" stroke="#2c334a" strokeWidth="1.5" />
        {/* Racing line dashes */}
        <line x1="30" y1="64" x2="390" y2="64" stroke="#334155" strokeWidth="1.2" strokeDasharray="8 6" />

        {/* Pit lane bypass */}
        <path
          d="M 80 100 L 116 146 L 304 146 L 340 100"
          fill="none"
          stroke="#475569"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <path
          d="M 80 100 L 116 146 L 304 146 L 340 100"
          fill="none"
          stroke="#10131e"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <text x="210" y="164" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          PIT LANE · 80 km/h LIMIT · 2.3s STOP
        </text>

        {/* Pit box marker */}
        <rect x="192" y="139" width="36" height="14" rx="3" fill="#1e293b" stroke="#fbbf24" strokeWidth="1" />
        <text x="210" y="149" textAnchor="middle" fill="#fef08a" fontSize="7" fontWeight="700" fontFamily="monospace">
          BOX
        </text>

        {/* DRS Detection line when in DRS mode */}
        {mode === "drs" && (
          <g>
            <line x1="140" y1="28" x2="140" y2="100" stroke="#10b981" strokeWidth="1.8" strokeDasharray="3 3" />
            <text x="140" y="22" textAnchor="middle" fill="#34d399" fontSize="7.5" fontWeight="700" fontFamily="monospace">
              DRS DETECTION (&lt;1.0s)
            </text>
            <rect x="140" y="28" width="246" height="72" fill="#10b981" opacity="0.08" />
          </g>
        )}

        {/* Car A (Leader — Cyan) */}
        <motion.g
          key={`carA-${mode}`}
          animate={
            mode === "undercut"
              ? { x: [110, 290, 315], y: [54, 54, 54] }
              : mode === "overcut"
                ? { x: [70, 230, 360], y: [54, 54, 54] }
                : { x: [140, 250, 325], y: [54, 54, 54] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="-18" y="-8" width="36" height="16" rx="5" fill="#083344" stroke="#22d3ee" strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#cffafe" fontSize="7.5" fontWeight="700" fontFamily="monospace">
            CAR A
          </text>
        </motion.g>

        {/* Car B (Chaser — Violet/Emerald) */}
        <motion.g
          key={`carB-${mode}`}
          animate={
            mode === "undercut"
              ? { x: [68, 124, 210, 304, 364], y: [74, 146, 146, 146, 74] }
              : mode === "overcut"
                ? { x: [56, 124, 210, 290, 308], y: [74, 146, 146, 146, 74] }
                : { x: [95, 225, 364], y: [74, 74, 74] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="-18" y="-8" width="36" height="16" rx="5" fill="#2e1065" stroke={active.color} strokeWidth="1.8" />
          <text x="0" y="3" textAnchor="middle" fill="#f3e8ff" fontSize="7.5" fontWeight="700" fontFamily="monospace">
            CAR B
          </text>
          {mode === "drs" && (
            <line x1="-22" y1="-5" x2="-36" y2="-5" stroke="#34d399" strokeWidth="1.8" strokeDasharray="3 2" />
          )}
        </motion.g>

        {/* Telemetry badge */}
        <rect x="24" y="172" width="372" height="20" rx="5" fill="#12141f" stroke={active.color} strokeWidth="1" />
        <text x="210" y="185" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700" fontFamily="monospace">
          {active.badge}
        </text>

        <text x="210" y="210" textAnchor="middle" fill="#9ca3bc" fontSize="8.6">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
