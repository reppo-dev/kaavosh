"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ScenarioKey = "screening" | "confirm" | "rare";

const SCENARIOS: {
  id: ScenarioKey;
  labelFa: string;
  labelEn: string;
  prevalence: string;
  tp: number;
  fp: number;
  fn: number;
  tn: number;
  sens: string;
  spec: string;
  ppv: number;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "screening",
    labelFa: "غربالگری حساس (۹۸٪)",
    labelEn: "High-Sensitivity Screen",
    prevalence: "Prev: 10% (N=1,000)",
    tp: 98,
    fp: 135,
    fn: 2,
    tn: 765,
    sens: "98%",
    spec: "85%",
    ppv: 42,
    color: "#38bdf8",
    noteFa: "تور گشاد تقریباً هیچ بیماری را جا نمی‌گذارد (FN=2)، اما مثبت کاذب بیشتری می‌گیرد.",
    noteEn: "Wide net catches nearly every case (FN=2) but generates extra false alarms.",
  },
  {
    id: "confirm",
    labelFa: "تأیید تشخیصی (ویژگی ۹۹٪)",
    labelEn: "High-Specificity Confirm",
    prevalence: "Prev: 40% (Symptomatic)",
    tp: 360,
    fp: 6,
    fn: 40,
    tn: 594,
    sens: "90%",
    spec: "99%",
    ppv: 98,
    color: "#10b981",
    noteFa: "در فرد علامت‌دار با تست با ویژگی ۹۹٪، نتیجهٔ مثبت با اطمینان ۹۸٪ واقعی (PPV) است.",
    noteEn: "In symptomatic patients with 99% specificity, a positive test has 98% PPV.",
  },
  {
    id: "rare",
    labelFa: "تلهٔ بیماری نادر (شیوع ۰٫۱٪)",
    labelEn: "Rare-Disease PPV Trap",
    prevalence: "Prev: 0.1% (N=1,000)",
    tp: 1,
    fp: 50,
    fn: 0,
    tn: 949,
    sens: "95%",
    spec: "95%",
    ppv: 2,
    color: "#fb7185",
    noteFa: "در شیوع ۱ در ۱۰۰۰ حتی با تست ۹۵٪، از ۵۱ مثبت فقط ۱ مورد واقعی (PPV ≈ ۲٪) است!",
    noteEn: "At 1-in-1,000 prevalence, even a 95%/95% test yields 50 false positives per 1 true case!",
  },
];

/**
 * INTERACTIVE EXPLAINER — Diagnostic Test 2×2 Matrix (Sensitivity, Specificity & PPV Base-Rate Trap).
 */
export function DiagnosticMatrixExplainer() {
  const { L } = useExplainerLocale();
  const [scenario, setScenario] = useState<ScenarioKey>("rare");

  const active = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[2];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScenario(s.id)}
            aria-pressed={scenario === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              scenario === s.id
                ? "border-sky-400/70 bg-sky-500/20 text-sky-200"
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
        aria-label={L("جدول ۲ در ۲ حساسیت، ویژگی و ارزش اخباری مثبت تست تشخیصی", "2x2 diagnostic test matrix showing TP, FP, FN, TN and PPV")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: 2x2 Confusion Matrix */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" fill="#94a3b8" textAnchor="middle">
          <text x="108" y="31" fontWeight="700" fill="#cbd5e1">Disease +</text>
          <text x="190" y="31" fontWeight="700" fill="#cbd5e1">Healthy −</text>
          <text x="48" y="70" fontWeight="700" fill="#e2e8f0">Test +</text>
          <text x="48" y="128" fontWeight="700" fill="#e2e8f0">Test −</text>
        </g>

        {/* TP cell */}
        <rect x="70" y="39" width="76" height="52" rx="6" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.3" />
        {/* FP cell */}
        <rect x="152" y="39" width="76" height="52" rx="6" fill="#fb7185" fillOpacity="0.18" stroke="#fb7185" strokeWidth="1.3" />
        {/* FN cell */}
        <rect x="70" y="97" width="76" height="52" rx="6" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="1.3" />
        {/* TN cell */}
        <rect x="152" y="97" width="76" height="52" rx="6" fill="#38bdf8" fillOpacity="0.14" stroke="#38bdf8" strokeWidth="1.3" />

        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="108" y="58" fill="#6ee7b7" fontSize="8" fontWeight="700">TP (True +)</text>
          <text x="108" y="78" fill="#ffffff" fontSize="14" fontWeight="700">{active.tp}</text>

          <text x="190" y="58" fill="#fda4af" fontSize="8" fontWeight="700">FP (False +)</text>
          <text x="190" y="78" fill="#ffffff" fontSize="14" fontWeight="700">{active.fp}</text>

          <text x="108" y="116" fill="#fde68a" fontSize="8" fontWeight="700">FN (Missed)</text>
          <text x="108" y="136" fill="#ffffff" fontSize="14" fontWeight="700">{active.fn}</text>

          <text x="190" y="116" fill="#7dd3fc" fontSize="8" fontWeight="700">TN (True −)</text>
          <text x="190" y="136" fill="#ffffff" fontSize="14" fontWeight="700">{active.tn}</text>

          <text x="149" y="168" fill="#94a3b8" fontSize="8">{active.prevalence}</text>
        </g>

        {/* Right: Metrics & PPV Gauge */}
        <line x1="242" y1="26" x2="242" y2="172" stroke="#1e293b" strokeWidth="1.2" />

        <g direction="ltr" fontFamily="monospace">
          <text x="256" y="42" fill="#94a3b8" fontSize="8">Sensitivity:</text>
          <text x="386" y="42" textAnchor="end" fill="#e2e8f0" fontSize="9.5" fontWeight="700">{active.sens}</text>

          <text x="256" y="62" fill="#94a3b8" fontSize="8">Specificity:</text>
          <text x="386" y="62" textAnchor="end" fill="#e2e8f0" fontSize="9.5" fontWeight="700">{active.spec}</text>
        </g>

        <text x="321" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontWeight="700">
          {L("احتمال واقعی بودن تست مثبت (PPV)", "True Probability if Positive (PPV)")}
        </text>

        {/* PPV bar track */}
        <rect x="256" y="102" width="130" height="16" rx="4" fill="#162033" stroke="#334155" />
        <motion.rect
          x="256"
          y="102"
          height="16"
          rx="4"
          fill={active.color}
          animate={{ width: Math.max(6, (active.ppv / 100) * 130) }}
          transition={{ type: "spring", stiffness: 150, damping: 18 }}
        />

        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="321" y="143" fill={active.color} fontSize="18" fontWeight="700">
            PPV = {active.ppv}%
          </text>
          <text x="321" y="162" fill="#94a3b8" fontSize="7.5">
            TP / (TP + FP) = {active.tp} / {active.tp + active.fp}
          </text>
        </g>

        <text x="210" y="205" textAnchor="middle" fill="#9ca3bc" fontSize="8.5">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
