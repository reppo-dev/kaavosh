"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type PhaseId = "p1" | "p2" | "p3" | "p4";

const TRIAL_PHASES: {
  id: PhaseId;
  shortLabel: string;
  labelFa: string;
  labelEn: string;
  nText: string;
  goalFa: string;
  goalEn: string;
  survival: string;
  barW: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "p1",
    shortLabel: "Phase I",
    labelFa: "فاز I (ایمنی)",
    labelEn: "Phase I (Safety)",
    nText: "N = 20–80 volunteers",
    goalFa: "آیا ایمن است؟ دوز مناسب چیست؟",
    goalEn: "Is it safe? What dose is tolerated?",
    survival: "~52% advance",
    barW: 224,
    color: "#38bdf8",
    noteFa: "فاز ۱ فقط ایمنی پایه و نیمه‌عمر را می‌سنجد؛ موفقیت آن هنوز اثبات درمان نیست.",
    noteEn: "Phase I checks safety & dosing only—early success does not prove clinical cure.",
  },
  {
    id: "p2",
    shortLabel: "Phase II",
    labelFa: "فاز II (سرنخ اثر)",
    labelEn: "Phase II (Signal)",
    nText: "N = 100–300 patients",
    goalFa: "آیا سرنخ اولیهٔ اثربخشی دارد؟",
    goalEn: "Does it show biological efficacy?",
    survival: "~29% advance",
    barW: 192,
    color: "#f59e0b",
    noteFa: "بیشترین ریزش داروها در فاز ۲ رخ می‌دهد؛ جایی که بسیاری از ایده‌ها اثر کافی ندارند.",
    noteEn: "Most candidates fail in Phase II when efficacy signals fall short in real patients.",
  },
  {
    id: "p3",
    shortLabel: "Phase III",
    labelFa: "فاز III (RCT)",
    labelEn: "Phase III (RCT)",
    nText: "N = 1,000–5,000+ RCT",
    goalFa: "آیا از درمان استاندارد بهتر است؟",
    goalEn: "Does it beat standard care (RCT)?",
    survival: "~58% approved",
    barW: 160,
    color: "#10b981",
    noteFa: "فاز ۳ (کارآزمایی تصادفی دوسوکور بزرگ) شرط اصلی دریافت مجوز رسمی دارو است.",
    noteEn: "Large randomized Phase III trials prove benefit vs standard care for approval.",
  },
  {
    id: "p4",
    shortLabel: "Phase IV",
    labelFa: "فاز IV (پایش بازار)",
    labelEn: "Phase IV (Market)",
    nText: "Millions post-approval",
    goalFa: "کشف عوارض نادر و اثر بلندمدت",
    goalEn: "Spot rare side effects long-term",
    survival: "Post-market",
    barW: 130,
    color: "#a78bfa",
    noteFa: "پایش پس از عرضه (فاز ۴) عوارض نادرِ ۱ در ۵۰٬۰۰۰ نفر را در جمعیت واقعی کشف می‌کند.",
    noteEn: "Phase IV pharmacovigilance catches ultra-rare side effects across millions of users.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Clinical Trial Phases (I → IV) Attrition Funnel.
 */
export function ClinicalTrialFunnelExplainer() {
  const { L } = useExplainerLocale();
  const [phase, setPhase] = useState<PhaseId>("p3");

  const active = TRIAL_PHASES.find((p) => p.id === phase) ?? TRIAL_PHASES[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TRIAL_PHASES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPhase(p.id)}
            aria-pressed={phase === p.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              phase === p.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(p.labelFa, p.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("قیف چهار مرحله کارآزمایی بالینی از فاز یک تا چهار", "Four-phase clinical trial attrition funnel")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Centered Attrition Funnel Bars */}
        <text x="142" y="30" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
          {L("قیف ریزش داروها (~۱۲٪ تأیید نهایی)", "Drug Attrition Funnel (~12% Approved)")}
        </text>

        {TRIAL_PHASES.map((p, idx) => {
          const y = 40 + idx * 33;
          const x = 142 - p.barW / 2;
          const isSelected = p.id === active.id;
          return (
            <g key={p.id}>
              <motion.rect
                x={x}
                y={y}
                width={p.barW}
                height="26"
                rx="5"
                fill={p.color}
                animate={{
                  fillOpacity: isSelected ? 0.34 : 0.12,
                  strokeOpacity: isSelected ? 1 : 0.35,
                }}
                stroke={p.color}
                strokeWidth={isSelected ? 1.8 : 1}
              />
              <g direction="ltr" fontFamily="monospace" textAnchor="middle">
                <text
                  x="142"
                  y={y + 16}
                  fill={isSelected ? "#ffffff" : "#94a3b8"}
                  fontSize="8.5"
                  fontWeight={isSelected ? "700" : "500"}
                >
                  {p.shortLabel} · {p.survival}
                </text>
              </g>
            </g>
          );
        })}

        {/* Divider */}
        <line x1="264" y1="24" x2="264" y2="174" stroke="#1e293b" strokeWidth="1.2" />

        {/* Right: Active Phase Inspector Card */}
        <motion.g
          key={active.id}
          initial={{ opacity: 0.4, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <rect x="274" y="28" width="120" height="140" rx="7" fill="#131c2e" stroke={active.color} strokeOpacity="0.65" strokeWidth="1.3" />
          <g direction="ltr" fontFamily="monospace" textAnchor="middle">
            <text x="334" y="48" fill={active.color} fontSize="11" fontWeight="700">{active.shortLabel}</text>
            <text x="334" y="66" fill="#e2e8f0" fontSize="8">{active.nText}</text>
          </g>
          <line x1="286" y1="78" x2="382" y2="78" stroke="#243047" />
          <text x="334" y="98" textAnchor="middle" fill="#cbd5e1" fontSize="8.2" fontWeight="700">
            {L("پرسش اصلی مرحله:", "Primary Goal:")}
          </text>
          <text x="334" y="117" textAnchor="middle" fill="#f8fafc" fontSize="7.8">
            {L(active.goalFa, active.goalEn)}
          </text>
          <g direction="ltr" fontFamily="monospace" textAnchor="middle">
            <rect x="286" y="136" width="96" height="20" rx="4" fill={active.color} fillOpacity="0.18" />
            <text x="334" y="149" fill={active.color} fontSize="8" fontWeight="700">{active.survival}</text>
          </g>
        </motion.g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
