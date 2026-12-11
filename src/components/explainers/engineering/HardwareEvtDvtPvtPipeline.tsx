"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type StageId = "evt" | "dvt" | "pvt" | "mp";

const STAGES: {
  id: StageId;
  idx: number;
  labelFa: string;
  labelEn: string;
  units: string;
  goal: string;
  gateCheck: string;
  yieldTarget: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "evt",
    idx: 0,
    labelFa: "EVT (اعتبار مهندسی)",
    labelEn: "EVT (Engineering)",
    units: "10 – 50 units",
    goal: "PROVE CORE FUNCTION",
    gateCheck: "PCB + 3D/CNC Enclosure",
    yieldTarget: "Bring-up (60–80%)",
    color: "#38bdf8",
    noteFa: "در EVT اولین برد و مکانیک واقعی کنار هم قرار می‌گیرند تا عملکرد اصلی و باگ‌های بزرگ پیدا شوند.",
    noteEn: "EVT unites the first real PCB and mechanical housing to prove core functionality and squash major bugs.",
  },
  {
    id: "dvt",
    idx: 1,
    labelFa: "DVT (اعتبار طراحی)",
    labelEn: "DVT (Design Valid.)",
    units: "50 – 300 units",
    goal: "PASS ALL TORTURE TESTS",
    gateCheck: "EMC/FCC · Drop · IP67 · HALT",
    yieldTarget: "85–92% · Design Freeze",
    color: "#f59e0b",
    noteFa: "در DVT واحدهای با قالب نهایی از تست‌های سخت EMC، سقوط، گرما و عمر می‌گذرند و طراحی قفل می‌شود.",
    noteEn: "DVT runs tooling-intent units through FCC/CE, drop, thermal, and HALT torture tests before design freeze.",
  },
  {
    id: "pvt",
    idx: 2,
    labelFa: "PVT (اعتبار تولید)",
    labelEn: "PVT (Production)",
    units: "500 – 2,000 units",
    goal: "PROVE FACTORY LINE",
    gateCheck: "Golden Sample · ICT Jigs",
    yieldTarget: "FPY ≥ 95% · Cycle Time",
    color: "#84cc16",
    noteFa: "در PVT خط مونتاژ واقعی و جیگ‌های تست خودکار با نرخ بازده بالای ۹۵٪ و نمونهٔ طلایی تأیید می‌شوند.",
    noteEn: "PVT verifies real factory assembly lines, automated test jigs, Golden Samples, and ≥95% FPY.",
  },
  {
    id: "mp",
    idx: 3,
    labelFa: "MP (تولید انبوه)",
    labelEn: "MP (Mass Prod.)",
    units: "10,000+ units",
    goal: "SCALE & ECO CONTROL",
    gateCheck: "AVL Second Source · SPC",
    yieldTarget: "FPY ≥ 98% · Cost Down",
    color: "#a855f7",
    noteFa: "در تولید انبوه هر تغییر فقط با ECO رسمی انجام می‌شود و تأمین‌کنندهٔ دوم (AVL) مانع توقف خط است.",
    noteEn: "Mass production locks BOM changes behind formal ECOs and second sources while sustaining ≥98% yield.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Hardware Product Lifecycle Pipeline (EVT → DVT → PVT → Mass Production).
 */
export function HardwareEvtDvtPvtPipelineExplainer() {
  const { L } = useExplainerLocale();
  const [stage, setStage] = useState<StageId>("dvt");
  const active = STAGES.find((s) => s.id === stage) ?? STAGES[1];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStage(s.id)}
            aria-pressed={stage === s.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              stage === s.id
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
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
        aria-label={L("خط لولهٔ توسعه و تولید محصول سخت‌افزاری از EVT و DVT تا PVT و تولید انبوه", "Hardware product launch pipeline across EVT, DVT, PVT, and Mass Production gates")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Top: 4-Gate Pipeline Bar */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="364" height="62" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <line x1="66" y1="53" x2="354" y2="53" stroke="#334155" strokeWidth="2.5" />

          {STAGES.map((s, i) => {
            const x = 66 + i * 96;
            const isActive = s.id === active.id;
            const isPast = i <= active.idx;
            return (
              <g key={s.id}>
                <circle
                  cx={x}
                  cy="53"
                  r={isActive ? 16 : 12}
                  fill={isActive ? s.color : isPast ? "#1e293b" : "#0f172a"}
                  fillOpacity={isActive ? 0.25 : 1}
                  stroke={isPast ? s.color : "#475569"}
                  strokeWidth={isActive ? 2.4 : 1.4}
                />
                <text
                  x={x}
                  y="56"
                  fontSize={isActive ? "7.8" : "7"}
                  fontWeight="800"
                  fill={isActive ? s.color : isPast ? "#e2e8f0" : "#64748b"}
                  textAnchor="middle"
                >
                  {s.id.toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>

        {/* Bottom: Selected Gate Dashboard */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="94" width="364" height="80" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />

          <rect x="38" y="104" width="108" height="58" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="92" y="118" fontSize="6" fill="#94a3b8" textAnchor="middle">
            BUILD QUANTITY
          </text>
          <text x="92" y="136" fontSize="8.2" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.units}
          </text>
          <text x="92" y="151" fontSize="5.8" fill="#cbd5e1" textAnchor="middle">
            {active.goal}
          </text>

          <rect x="156" y="104" width="112" height="58" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="212" y="118" fontSize="6" fill="#94a3b8" textAnchor="middle">
            EXIT GATE CHECKS
          </text>
          <text x="212" y="138" fontSize="6.6" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            {active.gateCheck}
          </text>
          <text x="212" y="152" fontSize="5.8" fill="#94a3b8" textAnchor="middle">
            REQUIRED FOR SIGN-OFF
          </text>

          <rect x="278" y="104" width="104" height="58" rx="4" fill={active.color} fillOpacity="0.12" stroke={active.color} strokeWidth="1" />
          <text x="330" y="118" fontSize="6" fill="#cbd5e1" textAnchor="middle">
            YIELD / STATUS
          </text>
          <text x="330" y="138" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.yieldTarget}
          </text>
          <text x="330" y="152" fontSize="5.8" fill="#cbd5e1" textAnchor="middle">
            GATE {active.idx + 1} OF 4
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
