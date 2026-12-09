"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type ViewportKey = "desktop" | "tablet" | "mobile";

const VIEWPORTS: {
  id: ViewportKey;
  labelFa: string;
  labelEn: string;
  cols: number;
  gutter: number;
  margin: number;
  frameX: number;
  frameW: number;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "desktop",
    labelFa: "دسکتاپ (۱۲ ستون)",
    labelEn: "Desktop (12-Col)",
    cols: 12,
    gutter: 6,
    margin: 14,
    frameX: 34,
    frameW: 352,
    noteFa: "۱۲ ستون بر ۲، ۳، ۴ و ۶ بخش‌پذیر است؛ فاصله‌ها از پلهٔ ۸ پیکسلی پیروی می‌کنند.",
    noteEn: "12 columns divide cleanly by 2, 3, 4, and 6—paired with crisp 8pt vertical spacing.",
  },
  {
    id: "tablet",
    labelFa: "تبلت (۸ ستون)",
    labelEn: "Tablet (8-Col)",
    cols: 8,
    gutter: 7,
    margin: 14,
    frameX: 82,
    frameW: 256,
    noteFa: "در عرض تبلت، کارت‌ها روی ۸ ستون (دو ستون ۴تایی) با گاتر ۲۴px چیده می‌شوند.",
    noteEn: "At tablet width, cards collapse cleanly onto 8 columns (two 4-col spans) with 24px gutters.",
  },
  {
    id: "mobile",
    labelFa: "موبایل (۴ ستون)",
    labelEn: "Mobile (4-Col)",
    cols: 4,
    gutter: 8,
    margin: 12,
    frameX: 146,
    frameW: 128,
    noteFa: "در موبایل ۴ ستون با حاشیهٔ ۱۶px و گاتر ۱۶px بیشترین خوانایی و لمس راحت را می‌دهد.",
    noteEn: "Mobile uses 4 columns with 16px margins and 16px gutters for calm single-column reading.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Responsive 12/8/4 Column Grids & 8pt Spatial Rhythm.
 */
export function GridSpacingSystemExplainer() {
  const { L } = useExplainerLocale();
  const [vp, setVp] = useState<ViewportKey>("desktop");
  const active = VIEWPORTS.find((v) => v.id === vp) ?? VIEWPORTS[0];

  const innerW = active.frameW - active.margin * 2;
  const colW = (innerW - active.gutter * (active.cols - 1)) / active.cols;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {VIEWPORTS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVp(v.id)}
            aria-pressed={vp === v.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              vp === v.id
                ? "border-indigo-400/70 bg-indigo-500/20 text-indigo-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(v.labelFa, v.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("سیستم شبکه ستونی ریسپانسیو ۱۲، ۸ و ۴ ستونه و ریتم ۸ پیکسلی", "Responsive 12, 8, and 4 column grid system with 8pt spacing scale")}
      >
        <rect x="16" y="12" width="388" height="174" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Animated Viewport Frame */}
        <rect
          x={active.frameX}
          width={active.frameW}
          y={24}
          height={108}
          rx={7}
          fill="#111827"
          stroke="#475569"
          strokeWidth="1.3"
          className="transition-all duration-300"
        />

        {/* Columns inside viewport */}
        {Array.from({ length: active.cols }).map((_, idx) => {
          const cx = active.frameX + active.margin + idx * (colW + active.gutter);
          return (
            <motion.rect
              key={`${active.id}-${idx}`}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: idx * 0.015 }}
              x={cx}
              y={32}
              width={colW}
              height={92}
              rx={2}
              fill="#6366f1"
              fillOpacity={0.22}
              stroke="#818cf8"
              strokeOpacity={0.55}
              strokeWidth="0.8"
            />
          );
        })}

        {/* Sample Cards aligned to columns */}
        {active.id === "desktop" && (
          <g>
            <rect x={active.frameX + active.margin} y={42} width={colW * 7 + active.gutter * 6} height={36} rx={4} fill="#38bdf8" fillOpacity={0.22} stroke="#38bdf8" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin + (colW + active.gutter) * 7} y={42} width={colW * 5 + active.gutter * 4} height={36} rx={4} fill="#a78bfa" fillOpacity={0.22} stroke="#a78bfa" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin} y={86} width={colW * 4 + active.gutter * 3} height={28} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin + (colW + active.gutter) * 4} y={86} width={colW * 4 + active.gutter * 3} height={28} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin + (colW + active.gutter) * 8} y={86} width={colW * 4 + active.gutter * 3} height={28} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
          </g>
        )}
        {active.id === "tablet" && (
          <g>
            <rect x={active.frameX + active.margin} y={42} width={colW * 8 + active.gutter * 7} height={34} rx={4} fill="#38bdf8" fillOpacity={0.22} stroke="#38bdf8" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin} y={84} width={colW * 4 + active.gutter * 3} height={30} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin + (colW + active.gutter) * 4} y={84} width={colW * 4 + active.gutter * 3} height={30} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
          </g>
        )}
        {active.id === "mobile" && (
          <g>
            <rect x={active.frameX + active.margin} y={40} width={innerW} height={32} rx={4} fill="#38bdf8" fillOpacity={0.22} stroke="#38bdf8" strokeWidth="1.2" />
            <rect x={active.frameX + active.margin} y={80} width={innerW} height={34} rx={4} fill="#34d399" fillOpacity={0.22} stroke="#34d399" strokeWidth="1.2" />
          </g>
        )}

        {/* 8pt Spacing Rhythm Strip */}
        <g direction="ltr" fontFamily="monospace" fontSize="8" textAnchor="middle">
          <text x="64" y="158" fill="#94a3b8" fontWeight="700">8pt SCALE:</text>
          {[
            { px: 4, w: 12, x: 112, c: "#38bdf8" },
            { px: 8, w: 20, x: 140, c: "#6366f1" },
            { px: 16, w: 32, x: 178, c: "#8b5cf6" },
            { px: 24, w: 46, x: 230, c: "#a855f7" },
            { px: 32, w: 60, x: 298, c: "#ec4899" },
          ].map((b) => (
            <g key={b.px}>
              <rect x={b.x} y={147} width={b.w} height={14} rx={3} fill={b.c} fillOpacity={0.3} stroke={b.c} strokeWidth="1" />
              <text x={b.x + b.w / 2} y={173} fill="#cbd5e1" fontSize="7.5">{b.px}px</text>
            </g>
          ))}
        </g>

        <text x="210" y="205" fontSize="8.5" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
