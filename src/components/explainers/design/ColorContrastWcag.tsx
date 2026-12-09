"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type Mode = "balance" | "pass" | "fail";

const MODES: {
  id: Mode;
  labelFa: string;
  labelEn: string;
  ratio: string;
  badge: string;
  badgeColor: string;
  bg: string;
  fg: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "balance",
    labelFa: "تعادل رنگ ۶۰-۳۰-۱۰",
    labelEn: "60-30-10 Balance",
    ratio: "12.4 : 1",
    badge: "AAA PASS",
    badgeColor: "#10b981",
    bg: "#f8fafc",
    fg: "#0f172a",
    noteFa: "۶۰٪ بوم خنثی، ۳۰٪ سطوح پشتیبان و تنها ۱۰٪ رنگ تأکید زنده برای اقدام اصلی.",
    noteEn: "60% calm neutral canvas, 30% supporting surfaces, and 10% vibrant accent for primary CTAs.",
  },
  {
    id: "pass",
    labelFa: "کنتراست استاندارد ۷٫۲:۱ (AA+)",
    labelEn: "WCAG AA Pass (7.2:1)",
    ratio: "7.2 : 1",
    badge: "WCAG AAA",
    badgeColor: "#10b981",
    bg: "#1e1b4b",
    fg: "#e0e7ff",
    noteFa: "نسبت کنتراست ۷٫۲:۱ هم برای متن عادی و هم در نور روز خوانایی بی‌نقص دارد.",
    noteEn: "A 7.2:1 luminance ratio passes both WCAG AA (4.5:1) and AAA (7:1) effortlessly.",
  },
  {
    id: "fail",
    labelFa: "کنتراست ضعیف ۲٫۱:۱ (خطا)",
    labelEn: "Low Contrast Fail (2.1:1)",
    ratio: "2.1 : 1",
    badge: "WCAG FAIL",
    badgeColor: "#fb7185",
    bg: "#cbd5e1",
    fg: "#94a3b8",
    noteFa: "متن خاکستری کم‌رنگ زیر ۴٫۵:۱ در نور آفتاب و برای افراد کم‌بینا تقریباً ناخواناست.",
    noteEn: "Faint gray-on-gray text below 4.5:1 fails WCAG AA and disappears in bright daylight.",
  },
];

/**
 * INTERACTIVE EXPLAINER — 60-30-10 Color Balance & WCAG Luminance Contrast Checker.
 */
export function ColorContrastWcagExplainer() {
  const { L } = useExplainerLocale();
  const [mode, setMode] = useState<Mode>("balance");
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
                ? "border-rose-400/70 bg-rose-500/20 text-rose-200"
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
        aria-label={L("نسبت رنگ ۶۰-۳۰-۱۰ و سنجش کنتراست خوانایی WCAG", "60-30-10 color proportion bar and WCAG contrast ratio checker")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Top 60-30-10 Proportional Bar */}
        <g direction="ltr">
          <rect
            x={34}
            y={26}
            width={mode === "balance" ? 210 : 120}
            height={28}
            rx={5}
            fill="#e2e8f0"
            className="transition-all duration-300"
          />
          <rect
            x={mode === "balance" ? 248 : 158}
            y={26}
            width={mode === "balance" ? 105 : 112}
            height={28}
            rx={5}
            fill="#334155"
            className="transition-all duration-300"
          />
          <rect
            x={mode === "balance" ? 357 : 274}
            y={26}
            width={mode === "balance" ? 31 : 114}
            height={28}
            rx={5}
            fill={mode === "fail" ? "#94a3b8" : "#f43f5e"}
            className="transition-all duration-300"
          />

          <g fontFamily="monospace" fontSize="8" fontWeight="700" textAnchor="middle">
            <text x={mode === "balance" ? 139 : 94} y="43" fill="#0f172a">
              {mode === "balance" ? "60% CANVAS" : "BG"}
            </text>
            <text x={mode === "balance" ? 300 : 214} y="43" fill="#e2e8f0">
              {mode === "balance" ? "30% UI" : "SURFACE"}
            </text>
            <text x={mode === "balance" ? 372 : 331} y="43" fill="#ffffff">
              {mode === "balance" ? "10%" : "ACCENT"}
            </text>
          </g>
        </g>

        {/* Live Contrast Sample Card */}
        <rect
          fill={active.bg}
          x={34}
          y={70}
          width={216}
          height={100}
          rx={8}
          stroke="#475569"
          strokeWidth="1.2"
          className="transition-colors duration-300"
        />

        <text
          fill={active.fg}
          x="142"
          y="108"
          fontSize="16"
          fontWeight="800"
          textAnchor="middle"
          className="transition-colors duration-300"
        >
          {L("نمونهٔ خوانایی متن", "Sample Headline")}
        </text>
        <text
          fill={active.fg}
          x="142"
          y="132"
          fontSize="10"
          textAnchor="middle"
          className="transition-colors duration-300"
        >
          {L("متن بدنهٔ ۱۶ پیکسلی روی سطح کارت", "16px body text on surface card")}
        </text>

        {/* Pill indicator inside sample card */}
        <rect x="86" y="144" width="112" height="16" rx="8" fill={active.badgeColor} fillOpacity="0.2" stroke={active.badgeColor} strokeWidth="1" />
        <text x="142" y="155" direction="ltr" fontFamily="monospace" fontSize="8" fontWeight="700" fill={active.badgeColor} textAnchor="middle">
          {active.badge}
        </text>

        {/* Right Contrast Readout Panel */}
        <rect x="266" y="70" width="122" height="100" rx="8" fill="#111827" stroke="#243047" strokeWidth="1" />
        <g direction="ltr" fontFamily="monospace" textAnchor="middle">
          <text x="327" y="90" fontSize="8" fill="#94a3b8" fontWeight="700">CONTRAST RATIO</text>
          <text x="327" y="116" fontSize="18" fontWeight="800" fill={active.badgeColor}>
            {active.ratio}
          </text>
          <line x1="282" y1="128" x2="372" y2="128" stroke="#1e293b" strokeWidth="1" />
          <text x="327" y="144" fontSize="8" fill="#cbd5e1">AA Text: 4.5 : 1</text>
          <text x="327" y="159" fontSize="8" fill="#94a3b8">AA UI/Lg: 3.0 : 1</text>
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
