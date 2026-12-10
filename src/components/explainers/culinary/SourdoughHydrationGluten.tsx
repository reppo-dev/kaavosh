"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type DoughState = "tight" | "open" | "under" | "over";

const DOUGH_STATES: {
  id: DoughState;
  labelFa: string;
  labelEn: string;
  hydration: string;
  badge: string;
  color: string;
  domePath: string;
  holes: { cx: number; cy: number; r: number }[];
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "tight",
    labelFa: "۶۰٪ هیدراتاسیون (نان تست)",
    labelEn: "60% Tight Crumb",
    hydration: "60%",
    badge: "EVEN & TENDER",
    color: "#38bdf8",
    domePath: "M64 156 Q64 74 146 74 Q228 74 228 156 Z",
    holes: [
      { cx: 102, cy: 120, r: 4 }, { cx: 126, cy: 104, r: 4 }, { cx: 152, cy: 118, r: 4.5 },
      { cx: 180, cy: 108, r: 4 }, { cx: 114, cy: 140, r: 4 }, { cx: 144, cy: 138, r: 4 },
      { cx: 174, cy: 136, r: 4 }, { cx: 196, cy: 128, r: 3.5 },
    ],
    noteFa: "آب کمتر = خمیر سفت و خوش‌دست با حفره‌های ریز و یکنواخت (مناسب بگل و نان ساندویچ).",
    noteEn: "Lower water builds easy-to-handle dough with tight, uniform pores ideal for sandwich loaves.",
  },
  {
    id: "open",
    labelFa: "۷۵٪ متعادل (مغز باز)",
    labelEn: "75% Peak Open Crumb",
    hydration: "75%",
    badge: "PEAK FERMENT",
    color: "#10b981",
    domePath: "M58 156 Q62 56 146 56 Q230 56 234 156 Z",
    holes: [
      { cx: 102, cy: 112, r: 9 }, { cx: 138, cy: 90, r: 11 }, { cx: 176, cy: 106, r: 10 },
      { cx: 120, cy: 136, r: 8 }, { cx: 158, cy: 132, r: 9.5 }, { cx: 196, cy: 134, r: 7 },
      { cx: 88, cy: 138, r: 6.5 },
    ],
    noteFa: "تخمیر دقیق + بخار فر = جهش پف عالی، گوش ترد و حفره‌های براق و یکنواخت در کل مغز نان.",
    noteEn: "Peak bulk + steam = dramatic oven spring, crisp ear, and lacy open alveoli from top to bottom.",
  },
  {
    id: "under",
    labelFa: "آندرپروف (کم‌تخمیر)",
    labelEn: "Under-Proofed",
    hydration: "75%",
    badge: "FOOL'S CRUMB",
    color: "#f59e0b",
    domePath: "M68 156 Q72 68 146 68 Q220 68 224 156 Z",
    holes: [
      { cx: 122, cy: 90, r: 15 }, { cx: 168, cy: 94, r: 14 },
      { cx: 110, cy: 146, r: 2 }, { cx: 146, cy: 146, r: 2 }, { cx: 182, cy: 146, r: 2 },
    ],
    noteFa: "کم‌تخمیری باعث حفره‌های غول‌پیکر زیر سقف و نوار خمیری و متراکم در کف نان می‌شود.",
    noteEn: "Under-fermentation creates cavernous tunnels near the ceiling over a dense gummy bottom band.",
  },
  {
    id: "over",
    labelFa: "اورپروف (بیش‌تخمیر)",
    labelEn: "Over-Proofed Flat",
    hydration: "75%",
    badge: "COLLAPSED GLUTEN",
    color: "#fb7185",
    domePath: "M46 156 Q60 112 146 112 Q232 112 246 156 Z",
    holes: [
      { cx: 86, cy: 134, r: 4 }, { cx: 112, cy: 130, r: 4.5 }, { cx: 140, cy: 134, r: 4 },
      { cx: 168, cy: 130, r: 4.5 }, { cx: 196, cy: 135, r: 4 }, { cx: 124, cy: 146, r: 3.5 },
      { cx: 158, cy: 146, r: 3.5 },
    ],
    noteFa: "تخمیر بیش‌ازحد شبکهٔ گلوتن را خسته می‌کند و نان در فر به‌جای قدکشیدن، پهن و تخت می‌شود.",
    noteEn: "Over-fermentation weakens gluten walls so gas escapes and the loaf bakes wide and flat.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Sourdough Hydration, Gluten & Crumb Diagnostics.
 */
export function SourdoughHydrationGlutenExplainer() {
  const { L } = useExplainerLocale();
  const [state, setState] = useState<DoughState>("open");
  const active = DOUGH_STATES.find((d) => d.id === state) ?? DOUGH_STATES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {DOUGH_STATES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setState(d.id)}
            aria-pressed={state === d.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              state === d.id
                ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(d.labelFa, d.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نمودار تشخیص مغز نان خمیرترش بر اساس هیدراتاسیون و میزان تخمیر", "Sourdough crumb cross-section diagnostic comparing hydration and fermentation states")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Loaf Cross-Section */}
        <g direction="ltr">
          <rect x="30" y="26" width="232" height="146" rx="8" fill="#111827" stroke="#243047" strokeWidth="1.2" />
          <text x="146" y="42" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#94a3b8" textAnchor="middle">
            LOAF CROSS-SECTION (CRUMB READ)
          </text>
          {/* Loaf silhouette */}
          <path
            d={active.domePath}
            fill="#e5c89f"
            stroke="#92400e"
            strokeWidth="4.5"
            className="transition-all duration-300"
          />
          {/* Gummy bottom indicator if under-proofed */}
          {state === "under" && (
            <rect x="74" y="140" width="144" height="13" rx="3" fill="#b45309" fillOpacity="0.45" />
          )}
          {/* Crumb holes */}
          {active.holes.map((h, i) => (
            <circle key={i} cx={h.cx} cy={h.cy} r={h.r} fill="#78350f" fillOpacity="0.65" />
          ))}
        </g>

        {/* Right Specs Box */}
        <rect x="274" y="26" width="116" height="146" rx="8" fill="#111827" stroke={active.color} strokeWidth="1.2" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="332" y="46" fontSize="7.5" fill="#94a3b8">
            HYDRATION
          </text>
          <text x="332" y="70" fontSize="20" fontWeight="800" fill="#f8fafc">
            {active.hydration}
          </text>
          <rect x="284" y="80" width="96" height="18" rx="9" fill={active.color} fillOpacity="0.18" stroke={active.color} strokeWidth="1" />
          <text x="332" y="92" fontSize="7" fontWeight="800" fill={active.color}>
            {active.badge}
          </text>
          <line x1="286" y1="110" x2="378" y2="110" stroke="#1e293b" strokeWidth="1" />
          <text x="332" y="128" fontSize="7" fill="#94a3b8">
            BAKER&apos;S RATIO
          </text>
          <text x="332" y="143" fontSize="7.5" fill="#fde68a">
            100% Flour · 2% Salt
          </text>
          <text x="332" y="157" fontSize="7.5" fill="#7dd3fc">
            20% Levain
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
