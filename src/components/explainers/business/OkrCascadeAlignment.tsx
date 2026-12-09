"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type OkrMode = "outcome" | "factory" | "bidirectional";

const MODES: {
  id: OkrMode;
  labelFa: string;
  labelEn: string;
  badge: string;
  color: string;
  objFa: string;
  objEn: string;
  krs: { fa: string; en: string; metric: string; pct: number }[];
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "outcome",
    labelFa: "OKR نتیجه‌محور (سالم)",
    labelEn: "Outcome-Driven OKR",
    badge: "OUTCOME ALIGNMENT · 70% = WIN",
    color: "#10b981",
    objFa: "هدف: آنبوردینگ خودخدمتِ بی‌اصطکاک",
    objEn: "Objective: Frictionless Self-Serve Onboarding",
    krs: [
      { fa: "فعال‌سازی هفتهٔ اول", en: "Week-1 Activation", metric: "32% → 55%", pct: 78 },
      { fa: "زمان رسیدن به ارزش", en: "Median Time to Value", metric: "18m → 5m", pct: 72 },
      { fa: "ماندگاری روز ۳۰", en: "Day-30 Retention", metric: "24% → 38%", pct: 68 },
    ],
    noteFa: "نتایج کلیدی تغییر رفتار واقعی مشتری را می‌سنجند؛ تیم آزاد است بهترین راه‌حل را کشف کند.",
    noteEn: "Key Results measure real user behavior change—empowering teams to discover the best solution.",
  },
  {
    id: "factory",
    labelFa: "تلهٔ «کارخانهٔ ویژگی»",
    labelEn: "Feature Factory Trap",
    badge: "OUTPUT CHECKLIST · ZERO IMPACT",
    color: "#fb7185",
    objFa: "هدف ظاهری: انتشار ویژگی‌های فصل",
    objEn: "Fake OKR: Ship Quarterly Ticket List",
    krs: [
      { fa: "انتشار فرم جدید ثبت‌نام", en: "Launch new signup form", metric: "DONE 100%", pct: 100 },
      { fa: "ارسال ۵ ایمیل خوش‌آمد", en: "Ship 5 welcome emails", metric: "DONE 100%", pct: 100 },
      { fa: "اثر واقعی بر ماندگاری", en: "Actual Retention Lift", metric: "+0.2% FLAT", pct: 12 },
    ],
    noteFa: "تیک‌زدن ۱۰۰٪ کارها بدون سنجش پیامد باعث شلوغی محصول و رشد صفر در شاخص‌های کسب‌وکار می‌شود.",
    noteEn: "Checking off 100% of shipped tasks without outcome metrics bloats products with flat retention.",
  },
  {
    id: "bidirectional",
    labelFa: "هم‌راستایی دوطرفهٔ تیم‌ها",
    labelEn: "Bi-Directional Alignment",
    badge: "40% TOP-DOWN · 60% BOTTOM-UP",
    color: "#38bdf8",
    objFa: "هدف شرکت: رسیدن به NRR ۱۲۰٪",
    objEn: "Company Objective: Reach 120% NRR",
    krs: [
      { fa: "محصول: افزایش استفادهٔ تیمی", en: "Product: Multi-Seat Adoption", metric: "+35% teams", pct: 80 },
      { fa: "موفقیت مشتری: کاهش ریزش", en: "CS: Cut 90-Day Churn", metric: "8% → 3%", pct: 74 },
      { fa: "بازاریابی: آموزش ارتقا", en: "Marketing: Expansion Playbook", metric: "140 upsells", pct: 70 },
    ],
    noteFa: "مدیریت جهت کلان را روشن می‌کند و هر تیم از پایین به بالا نتیجهٔ کلیدیِ قابل‌کنترل خودش را می‌نویسد.",
    noteEn: "Leadership sets north-star direction while each squad authors bottom-up KRs they directly move.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Outcome-Driven OKR Alignment vs Feature Factory Output Trap.
 */
export function OkrCascadeAlignmentExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<OkrMode>("outcome");
  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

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
                ? "border-indigo-400/70 bg-indigo-500/20 text-indigo-200"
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
        aria-label={L("هم‌راستایی OKR نتیجه‌محور در برابر کارخانهٔ ویژگی", "Outcome-driven OKR cascade compared against a feature-factory checklist")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Top Objective Banner */}
        <rect x="34" y="22" width="352" height="36" rx="7" fill="#131c2e" stroke={active.color} strokeWidth="1.4" className="transition-colors duration-300" />
        <text x="210" y="38" fontSize="10" fontWeight="700" fill="#f8fafc" textAnchor="middle">
          {L(active.objFa, active.objEn)}
        </text>
        <text x="210" y="51" direction="ltr" fontFamily="monospace" fontSize="7.4" fontWeight="700" fill={active.color} textAnchor="middle">
          {active.badge}
        </text>

        {/* Connector Trunk */}
        <line x1="210" y1="58" x2="210" y2="70" stroke={active.color} strokeWidth="1.6" />
        <line x1="88" y1="70" x2="332" y2="70" stroke={active.color} strokeWidth="1.4" />
        <line x1="88" y1="70" x2="88" y2="80" stroke={active.color} strokeWidth="1.4" />
        <line x1="210" y1="70" x2="210" y2="80" stroke={active.color} strokeWidth="1.4" />
        <line x1="332" y1="70" x2="332" y2="80" stroke={active.color} strokeWidth="1.4" />

        {/* Three KR Cards */}
        {active.krs.map((kr, idx) => {
          const x = 34 + idx * 122;
          const isBad = mode === "factory" && idx === 2;
          const barColor = isBad ? "#fb7185" : active.color;
          const barW = Math.round((kr.pct / 100) * 92);
          return (
            <g key={kr.en}>
              <rect x={x} y="80" width="108" height="92" rx="7" fill="#111827" stroke={isBad ? "#fb7185" : "#243047"} strokeWidth="1.2" />
              <text x={x + 54} y="97" direction="ltr" fontFamily="monospace" fontSize="7.5" fontWeight="700" fill="#94a3b8" textAnchor="middle">
                KR {idx + 1}
              </text>
              <text x={x + 54} y="114" fontSize="8.5" fontWeight="700" fill="#f1f5f9" textAnchor="middle">
                {L(kr.fa, kr.en)}
              </text>
              <text x={x + 54} y="135" direction="ltr" fontFamily="monospace" fontSize="8.5" fontWeight="800" fill={barColor} textAnchor="middle">
                {kr.metric}
              </text>
              {/* Progress Bar */}
              <rect x={x + 8} y="148" width="92" height="10" rx="5" fill="#1e293b" />
              <rect
                x={x + 8}
                y="148"
                width={barW}
                height="10"
                rx="5"
                fill={barColor}
                className="transition-all duration-300"
              />
            </g>
          );
        })}

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
