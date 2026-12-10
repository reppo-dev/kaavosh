"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type ShotMode = "fast" | "channel" | "sweet" | "choked";

const SHOTS: {
  id: ShotMode;
  labelFa: string;
  labelEn: string;
  time: string;
  ratio: string;
  color: string;
  badge: string;
  tasteEn: string;
  fixEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "fast",
    labelFa: "آسیاب درشت (۱۵ ثانیه)",
    labelEn: "Too Coarse (15s Gush)",
    time: "15s",
    ratio: "18g → 36g",
    color: "#f59e0b",
    badge: "GUSHING FAST",
    tasteEn: "Sharp Sour · Thin",
    fixEn: "Grind Finer",
    noteFa: "آب در ۱۵ ثانیه از پاک رد می‌شود؛ اسیدها خارج می‌شوند اما شیرینی و بادی کامل شکل نمی‌گیرد.",
    noteEn: "Water blasts through in 15s—thin crema and sharp lemony sourness. Grind finer.",
  },
  {
    id: "channel",
    labelFa: "کانال‌زنی (شکاف پاک)",
    labelEn: "Channeling (Spurts)",
    time: "22s",
    ratio: "18g → 36g",
    color: "#c084fc",
    badge: "PUCK CRACK",
    tasteEn: "Sour + Bitter Astringent",
    fixEn: "WDT + Level Tamp",
    noteFa: "شکاف در پاک باعث پاشش و طعم هم‌زمان ترش و گس می‌شود؛ سوزن WDT و تمپ صاف درمانش است.",
    noteEn: "A crack inside the puck causes sour + bitter astringency simultaneously—fix puck prep with WDT.",
  },
  {
    id: "sweet",
    labelFa: "کالیبرهٔ دقیق (۲۸ ثانیه)",
    labelEn: "Dialed-In (28s Honey)",
    time: "28s",
    ratio: "18g → 36g",
    color: "#10b981",
    badge: "TIGER STRIPES",
    tasteEn: "Syrupy · Sweet · Clean",
    fixEn: "Stir & Enjoy!",
    noteFa: "جریان یکنواخت شبیه عسل گرم در مرکز پرتافیلتر؛ تعادل شیرینی، بادی و کرمای فندقی.",
    noteEn: "Centered honey-like stream coalescing cleanly—syrupy sweetness and balanced acidity.",
  },
  {
    id: "choked",
    labelFa: "آسیاب زیادی ریز (۴۸ ثانیه)",
    labelEn: "Choked (48s Drips)",
    time: "48s",
    ratio: "18g → 36g",
    color: "#fb7185",
    badge: "OVER-EXTRACTED",
    tasteEn: "Harsh Bitter · Dry",
    fixEn: "Grind Coarser",
    noteFa: "پاک بیش‌ازحد متراکم است و شات قطره‌ای و تلخ می‌ریزد؛ درجهٔ آسیاب را بازتر (درشت‌تر) کن.",
    noteEn: "Over-fine grounds choke flow to slow drips, dragging out dry bitterness—coarsen the grind.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Espresso Puck Physics, Channeling & Dial-In Diagnostics.
 */
export function EspressoDialInExplainer() {
  const { L } = useExplainerLocale();
  const [shot, setShot] = useState<ShotMode>("sweet");
  const active = SHOTS.find((s) => s.id === shot) ?? SHOTS[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SHOTS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setShot(s.id)}
            aria-pressed={shot === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              shot === s.id
                ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200"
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
        aria-label={L("شبیه‌ساز پاک اسپرسو، کانال‌زنی و زمان عصاره‌گیری", "Espresso portafilter puck cross-section showing fast, channeling, balanced, and choked extractions")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Portafilter & Puck Cross Section */}
        <g direction="ltr">
          <rect x="34" y="26" width="214" height="146" rx="8" fill="#111827" stroke="#243047" strokeWidth="1.2" />
          <text x="141" y="42" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#94a3b8" textAnchor="middle">
            9-BAR PORTAFILTER PUCK FLOW
          </text>

          {/* Incoming 9-bar water arrows */}
          <g stroke="#38bdf8" strokeWidth="1.8" opacity="0.85">
            <line x1="94" y1="50" x2="94" y2="66" />
            <line x1="141" y1="50" x2="141" y2="66" />
            <line x1="188" y1="50" x2="188" y2="66" />
          </g>

          {/* Steel Basket + Coffee Puck */}
          <path d="M74 68 L74 108 L208 108 L208 68" fill="none" stroke="#64748b" strokeWidth="3" />
          <rect x="78" y="72" width="126" height="32" rx="3" fill="#5c3a21" />

          {/* Channeling crack overlay */}
          {shot === "channel" && (
            <path d="M166 72 L158 88 L170 104" stroke="#38bdf8" strokeWidth="3.5" fill="none" />
          )}

          {/* Extraction Stream below basket */}
          {shot === "fast" && (
            <path d="M124 110 Q141 136 141 158 M158 110 Q141 136 141 158" stroke="#f59e0b" strokeWidth="6" fill="none" opacity="0.85" />
          )}
          {shot === "channel" && (
            <g>
              <path d="M168 110 L182 146" stroke="#c084fc" strokeWidth="2.5" strokeDasharray="4 2" />
              <circle cx="186" cy="152" r="2.5" fill="#c084fc" />
              <path d="M114 110 Q124 134 128 156" stroke="#d97706" strokeWidth="3" fill="none" />
            </g>
          )}
          {shot === "sweet" && (
            <path d="M134 110 Q141 124 141 158 Q141 124 148 110 Z" fill="#d97706" />
          )}
          {shot === "choked" && (
            <g fill="#fb7185">
              <circle cx="141" cy="118" r="3" />
              <circle cx="141" cy="134" r="2.5" />
              <circle cx="141" cy="150" r="2.5" />
            </g>
          )}

          {/* Espresso Cup Base */}
          <path d="M112 158 L170 158 L164 168 L118 168 Z" fill="#334155" />
        </g>

        {/* Right Telemetry Card */}
        <rect x="262" y="26" width="126" height="146" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="325" y="45" fontSize="7.5" fill="#94a3b8">
            SHOT TIME ({active.ratio})
          </text>
          <text x="325" y="70" fontSize="20" fontWeight="800" fill={active.color}>
            {active.time}
          </text>
          <rect x="275" y="79" width="100" height="17" rx="8.5" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="325" y="90.5" fontSize="7" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <text x="325" y="114" fontSize="7.5" fill="#e2e8f0">
            {active.tasteEn}
          </text>
          <line x1="276" y1="126" x2="374" y2="126" stroke="#1e293b" strokeWidth="1" />
          <text x="325" y="141" fontSize="7" fill="#94a3b8">
            NEXT ADJUSTMENT
          </text>
          <text x="325" y="157" fontSize="8.5" fontWeight="700" fill="#f8fafc">
            {active.fixEn}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
