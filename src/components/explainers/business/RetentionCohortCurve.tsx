"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type CurveMode = "leaky" | "pmf" | "smiling";

const CURVES: {
  id: CurveMode;
  labelFa: string;
  labelEn: string;
  m12: string;
  verdict: string;
  color: string;
  path: string;
  endY: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "leaky",
    labelFa: "سطل سوراخ (بدون PMF)",
    labelEn: "Leaky Bucket (No PMF)",
    m12: "3%",
    verdict: "NO PMF",
    color: "#fb7185",
    path: "M 54 48 C 110 105, 185 142, 344 162",
    endY: 162,
    noteFa: "منحنی مدام به صفر نزدیک می‌شود؛ تبلیغات بیشتر فقط سرعت اتلاف بودجه را زیاد می‌کند.",
    noteEn: "Retention slides steadily toward zero; adding ad spend only fills a leaky bucket.",
  },
  {
    id: "pmf",
    labelFa: "منحنی مسطح (PMF واقعی)",
    labelEn: "Flattening Curve (PMF)",
    m12: "38%",
    verdict: "STRONG PMF",
    color: "#38bdf8",
    path: "M 54 48 C 102 98, 155 112, 220 116 L 344 116",
    endY: 116,
    noteFa: "منحنی پس از ماه سوم روی ۳۸٪ صاف می‌شود؛ نشانهٔ هستهٔ وفادار و تناسب محصول و بازار.",
    noteEn: "The curve flattens into a 38% plateau—proof of a sticky core with real Product-Market Fit.",
  },
  {
    id: "smiling",
    labelFa: "منحنی خندان (NRR ۱۲۴٪)",
    labelEn: "Smiling Curve (124% NRR)",
    m12: "124%",
    verdict: "EXPANSION ENGINE",
    color: "#10b981",
    path: "M 54 78 C 108 106, 156 108, 212 96 C 266 84, 304 60, 344 42",
    endY: 42,
    noteFa: "درآمد هر کوهورت با ارتقای پلن و افزودن تیم بیشتر از ریزش رشد می‌کند (منحنی خندان).",
    noteEn: "Seat expansion and upsells overpower churn, bending cohort revenue above 100%.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Cohort Retention Curves: Leaky Bucket vs PMF vs Smiling NRR.
 */
export function RetentionCohortCurveExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<CurveMode>("pmf");
  const active = CURVES.find((c) => c.id === mode) ?? CURVES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CURVES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setMode(c.id)}
            aria-pressed={mode === c.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              mode === c.id
                ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(c.labelFa, c.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("منحنی ماندگاری کوهورت: سطل سوراخ، تناسب محصول-بازار و منحنی خندان NRR", "Cohort retention curve comparing leaky bucket, flattening PMF, and smiling NRR expansion")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Axes & Grid */}
        <g direction="ltr" fontFamily="monospace">
          {/* 100% Reference Line */}
          <line x1="54" y1={mode === "smiling" ? 78 : 48} x2="348" y2={mode === "smiling" ? 78 : 48} stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="54" y1="116" x2="348" y2="116" stroke="#1e293b" strokeWidth="1" />
          <line x1="54" y1="166" x2="348" y2="166" stroke="#475569" strokeWidth="1.4" />
          <line x1="54" y1="30" x2="54" y2="166" stroke="#475569" strokeWidth="1.4" />

          {/* Y Labels */}
          <text x="48" y={mode === "smiling" ? 81 : 51} fontSize="7.5" fill="#94a3b8" textAnchor="end">
            100%
          </text>
          {mode === "smiling" && (
            <text x="48" y="45" fontSize="7.5" fill="#10b981" textAnchor="end">
              125%
            </text>
          )}
          <text x="48" y="119" fontSize="7.5" fill="#64748b" textAnchor="end">
            40%
          </text>
          <text x="48" y="168" fontSize="7.5" fill="#64748b" textAnchor="end">
            0%
          </text>

          {/* X Labels */}
          <text x="54" y="179" fontSize="7.5" fill="#94a3b8" textAnchor="middle">M0</text>
          <text x="126" y="179" fontSize="7.5" fill="#94a3b8" textAnchor="middle">M3</text>
          <text x="199" y="179" fontSize="7.5" fill="#94a3b8" textAnchor="middle">M6</text>
          <text x="272" y="179" fontSize="7.5" fill="#94a3b8" textAnchor="middle">M9</text>
          <text x="344" y="179" fontSize="7.5" fill="#94a3b8" textAnchor="middle">M12</text>

          {/* Ghost comparison curves */}
          {CURVES.map((c) => (
            <path
              key={c.id}
              d={c.path}
              fill="none"
              stroke={c.id === mode ? c.color : "#334155"}
              strokeWidth={c.id === mode ? 3 : 1.2}
              strokeOpacity={c.id === mode ? 1 : 0.35}
              strokeDasharray={c.id === mode ? undefined : "3 3"}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          ))}

          {/* Active Endpoint Dot & Readout */}
          <circle
            cx="344"
            cy={active.endY}
            r="5.5"
            fill={active.color}
            stroke="#0d1320"
            strokeWidth="2"
          />

          <rect x="242" y="20" width="146" height="24" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" />
          <text x="315" y="35" fontSize="8.2" fontWeight="700" fill={active.color} textAnchor="middle">
            M12: {active.m12} · {active.verdict}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
