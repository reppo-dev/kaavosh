"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type Mode = "funnel" | "viral-loop" | "content-loop";

const MODES: {
  id: Mode;
  labelFa: string;
  labelEn: string;
  tag: string;
  color: string;
  step1Fa: string;
  step1En: string;
  step2Fa: string;
  step2En: string;
  step3Fa: string;
  step3En: string;
  outputFa: string;
  outputEn: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "funnel",
    labelFa: "قیف خطی تبلیغاتی",
    labelEn: "Linear Paid Funnel",
    tag: "LINEAR · STOPS WITHOUT ADS",
    color: "#f43f5e",
    step1Fa: "بودجهٔ تبلیغات",
    step1En: "Ad Spend",
    step2Fa: "صفحهٔ فرود",
    step2En: "Landing Page",
    step3Fa: "خرید یک‌باره",
    step3En: "Purchase",
    outputFa: "خروجی تمام می‌شود",
    outputEn: "No Reinvestment",
    noteFa: "در قیف خطی هر بار باید دوباره پول تبلیغ بدهید؛ با توقف بودجه رشد فوراً صفر می‌شود.",
    noteEn: "In a linear funnel, growth halts the second ad spend stops—rising CPCs squeeze margin.",
  },
  {
    id: "viral-loop",
    labelFa: "حلقهٔ رشد ویروسی/محصولی",
    labelEn: "Viral / Product Growth Loop",
    tag: "COMPOUNDING · K-FACTOR",
    color: "#10b981",
    step1Fa: "کاربر جدید",
    step1En: "New User",
    step2Fa: "ایجاد سند/لینک",
    step2En: "Creates Artifact",
    step3Fa: "اشتراک با تیم",
    step3En: "Shares w/ Team",
    outputFa: "دعوت کاربران بعدی",
    outputEn: "Invites Next Cohort",
    noteFa: "خروجی هر کاربر (ارسال فایل، لینک جلسه یا دعوت همکار) مستقیم ورودی چرخهٔ بعدی را تغذیه می‌کند.",
    noteEn: "Each user's core action (sharing a doc or invite) automatically acquires the next cohort.",
  },
  {
    id: "content-loop",
    labelFa: "حلقهٔ محتوا و سئو (UGC)",
    labelEn: "Content / SEO Growth Loop",
    tag: "COMPOUNDING · ORGANIC MOAT",
    color: "#38bdf8",
    step1Fa: "بازدیدکنندهٔ گوگل",
    step1En: "Search Visitor",
    step2Fa: "ثبت‌نام و ساخت محتوا",
    step2En: "Publishes Page",
    step3Fa: "ایندکس در جست‌وجو",
    step3En: "Indexed in SEO",
    outputFa: "ترافیک ارگانیک جدید",
    outputEn: "New Search Traffic",
    noteFa: "محتوای ارزشمند و صفحات کاربری در گوگل ایندکس می‌شوند و ترافیک رایگانِ انباشت‌پذیر می‌سازند.",
    noteEn: "User-generated or programmatic pages rank in search, pulling in free compounding traffic.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Linear Paid Funnel vs Compounding Growth Loops.
 */
export function FunnelVsGrowthLoopExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<Mode>("viral-loop");
  const active = MODES.find((m) => m.id === mode) ?? MODES[1];
  const isLoop = mode !== "funnel";

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            aria-pressed={mode === m.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === m.id
                ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(m.labelFa, m.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("مقایسه قیف خطی تبلیغات با حلقه‌های رشد مرکب ویروسی و محتوایی", "Comparison of a linear paid funnel against compounding viral and content growth loops")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Mode Badge */}
        <g direction="ltr" fontFamily="monospace">
          <rect
            x="120"
            y="22"
            width="180"
            height="17"
            rx="8.5"
            fill={active.color}
            fillOpacity="0.16"
            stroke={active.color}
            strokeWidth="1"
          />
          <text x="210" y="33.5" fontSize="7.8" fontWeight="700" fill={active.color} textAnchor="middle">
            {active.tag}
          </text>
        </g>

        {/* Three Main Stage Boxes */}
        <rect x="34" y="58" width="96" height="44" rx="7" fill="#131c2e" stroke={active.color} strokeWidth="1.4" className="transition-colors duration-300" />
        <text x="82" y="77" fontSize="9.5" fontWeight="700" fill="#f8fafc" textAnchor="middle">
          {L(active.step1Fa, active.step1En)}
        </text>
        <text x="82" y="92" direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
          STEP 1 · INPUT
        </text>

        <rect x="162" y="58" width="96" height="44" rx="7" fill="#131c2e" stroke={active.color} strokeWidth="1.4" className="transition-colors duration-300" />
        <text x="210" y="77" fontSize="9.5" fontWeight="700" fill="#f8fafc" textAnchor="middle">
          {L(active.step2Fa, active.step2En)}
        </text>
        <text x="210" y="92" direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
          STEP 2 · ACTION
        </text>

        <rect x="290" y="58" width="96" height="44" rx="7" fill="#131c2e" stroke={active.color} strokeWidth="1.4" className="transition-colors duration-300" />
        <text x="338" y="77" fontSize="9.5" fontWeight="700" fill="#f8fafc" textAnchor="middle">
          {L(active.step3Fa, active.step3En)}
        </text>
        <text x="338" y="92" direction="ltr" fontFamily="monospace" fontSize="7.5" fill="#94a3b8" textAnchor="middle">
          STEP 3 · OUTPUT
        </text>

        {/* Forward Connectors */}
        <line x1="130" y1="80" x2="156" y2="80" stroke={active.color} strokeWidth="2" />
        <polygon points="155,75.5 162,80 155,84.5" fill={active.color} />

        <line x1="258" y1="80" x2="284" y2="80" stroke={active.color} strokeWidth="2" />
        <polygon points="283,75.5 290,80 283,84.5" fill={active.color} />

        {/* Return Loop vs Dead End */}
        {isLoop ? (
          <g>
            <path
              d="M 338 102 L 338 148 Q 338 158 328 158 L 92 158 Q 82 158 82 148 L 82 108"
              fill="none"
              stroke={active.color}
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />
            <polygon points="77.5,110 82,102 86.5,110" fill={active.color} />
            <rect x="136" y="142" width="148" height="28" rx="6" fill="#0f1b2d" stroke={active.color} strokeWidth="1.2" />
            <text x="210" y="159" fontSize="9" fontWeight="700" fill={active.color} textAnchor="middle">
              {L(active.outputFa, active.outputEn)}
            </text>
          </g>
        ) : (
          <g>
            <line x1="338" y1="102" x2="338" y2="144" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="266" y="144" width="124" height="26" rx="6" fill="#1f1218" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="328" y="160" fontSize="8.8" fontWeight="700" fill="#fda4af" textAnchor="middle">
              {L(active.outputFa, active.outputEn)}
            </text>
            {/* Paid top-up indicator */}
            <rect x="34" y="144" width="160" height="26" rx="6" fill="#131c2e" stroke="#334155" strokeWidth="1" />
            <text x="114" y="160" fontSize="8.5" fill="#94a3b8" textAnchor="middle">
              {L("نیاز دائمی به تزریق بودجهٔ تازه", "Requires constant new ad spend")}
            </text>
          </g>
        )}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
