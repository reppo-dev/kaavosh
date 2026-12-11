"use client";

import { useState } from "react";
import { useExplainerLocale } from "../useExplainerLocale";

type GearPreset = "r1" | "r3" | "r5" | "overdrive";

const RATIOS: {
  id: GearPreset;
  labelFa: string;
  labelEn: string;
  ratioText: string;
  r1: number;
  r2: number;
  outRpm: string;
  outTorque: string;
  powerW: string;
  color: string;
  noteFa: string;
  noteEn: string;
}[] = [
  {
    id: "r1",
    labelFa: "مستقیم ۱:۱",
    labelEn: "Direct 1:1",
    ratioText: "1 : 1",
    r1: 28,
    r2: 28,
    outRpm: "600 RPM",
    outTorque: "1.0 N·m",
    powerW: "63 W (CONSERVED)",
    color: "#38bdf8",
    noteFa: "در نسبت ۱:۱ سرعت و گشتاور هر دو برابر موتور می‌مانند و فقط جهت چرخش معکوس می‌شود.",
    noteEn: "At 1:1, speed and torque pass straight through while spin direction reverses.",
  },
  {
    id: "r3",
    labelFa: "کاهنده ۳:۱ (ربات)",
    labelEn: "3:1 Reduction",
    ratioText: "3 : 1",
    r1: 18,
    r2: 38,
    outRpm: "200 RPM",
    outTorque: "2.8 N·m",
    powerW: "59 W (η≈93%)",
    color: "#84cc16",
    noteFa: "چرخ‌دندهٔ کوچک به بزرگ: سرعت یک‌سوم می‌شود و گشتاور نزدیک ۳ برابر برای حرکت پرقدرت!",
    noteEn: "Small driver to larger output gear cuts speed to 1/3 while multiplying torque nearly 3×.",
  },
  {
    id: "r5",
    labelFa: "کاهنده ۵:۱ (بالابر)",
    labelEn: "5:1 Heavy Lift",
    ratioText: "5 : 1",
    r1: 14,
    r2: 44,
    outRpm: "120 RPM",
    outTorque: "4.6 N·m",
    powerW: "58 W (η≈92%)",
    color: "#f59e0b",
    noteFa: "در ۵:۱ سرعت خروجی آهسته است اما گشتاور خروجی ۵× (منهای اصطکاک) برای بلند کردن بار سنگین.",
    noteEn: "5:1 trades RPM down to 120 for 4.6 N·m of lifting torque—power stays conserved minus friction.",
  },
  {
    id: "overdrive",
    labelFa: "افزاینده ۱:۲ (سرعت)",
    labelEn: "1:2 Overdrive",
    ratioText: "1 : 2",
    r1: 38,
    r2: 20,
    outRpm: "1200 RPM",
    outTorque: "0.47 N·m",
    powerW: "59 W (η≈93%)",
    color: "#a855f7",
    noteFa: "چرخ‌دندهٔ بزرگ به کوچک سرعت را ۲ برابر (۱۲۰۰ RPM) می‌کند اما گشتاور را به نصف کاهش می‌دهد.",
    noteEn: "Driving a small gear from a large one doubles speed (1,200 RPM) while cutting torque in half.",
  },
];

/**
 * INTERACTIVE EXPLAINER — Gear Ratio, Torque Multiplication & Mechanical Power Conservation.
 */
export function TorqueGearRatioMechanicsExplainer() {
  const { L } = useExplainerLocale();
  const [preset, setPreset] = useState<GearPreset>("r3");
  const active = RATIOS.find((r) => r.id === preset) ?? RATIOS[1];

  // Center positions so the two meshing gears kiss cleanly at (c1x + r1) == (c2x - r2)
  const midX = 122;
  const c1x = Number((midX - active.r1).toFixed(2));
  const c2x = Number((midX + active.r2).toFixed(2));
  const cy = 104;

  const gearSpokes = (cx: number, r: number, count: number) =>
    Array.from({ length: count }, (_, i) => {
      const a = (i * 2 * Math.PI) / count;
      return {
        x2: Number((cx + Math.cos(a) * r).toFixed(2)),
        y2: Number((cy + Math.sin(a) * r).toFixed(2)),
      };
    });

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {RATIOS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setPreset(r.id)}
            aria-pressed={preset === r.id}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              preset === r.id
                ? "border-lime-400/70 bg-lime-500/20 text-lime-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {L(r.labelFa, r.labelEn)}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("نسبت دنده، تبدیل سرعت به گشتاور و بقای توان مکانیکی", "Gear ratio, torque vs speed trade-off, and mechanical power conservation")}
      >
        <rect x="16" y="10" width="388" height="176" rx="8" fill="#0d1320" stroke="#243047" strokeWidth="1.4" />

        {/* Left: Meshing Gears Visual */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="28" y="22" width="194" height="152" rx="6" fill="#111827" stroke="#243047" strokeWidth="1" />
          <text x="36" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            GEAR MESH
          </text>
          <text x="214" y="36" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="end">
            RATIO {active.ratioText}
          </text>

          {/* Driver gear (left) */}
          <circle cx={c1x} cy={cy} r={active.r1} fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="4 3" />
          {gearSpokes(c1x, active.r1 - 4, 6).map((pt, i) => (
            <line key={`g1-${i}`} x1={c1x} y1={cy} x2={pt.x2} y2={pt.y2} stroke="#475569" strokeWidth="1.2" />
          ))}
          <circle cx={c1x} cy={cy} r="5" fill="#94a3b8" />
          <text x={c1x} y="160" fontSize="6.2" fill="#94a3b8" textAnchor="middle">
            INPUT (600 RPM)
          </text>

          {/* Driven gear (right) */}
          <circle cx={c2x} cy={cy} r={active.r2} fill="#0f172a" stroke={active.color} strokeWidth="2.8" strokeDasharray="5 3" />
          {gearSpokes(c2x, active.r2 - 4, 8).map((pt, i) => (
            <line key={`g2-${i}`} x1={c2x} y1={cy} x2={pt.x2} y2={pt.y2} stroke={active.color} strokeOpacity="0.45" strokeWidth="1.2" />
          ))}
          <circle cx={c2x} cy={cy} r="5.5" fill={active.color} />
          <text x={c2x} y="160" fontSize="6.2" fontWeight="700" fill={active.color} textAnchor="middle">
            OUTPUT
          </text>
        </g>

        {/* Right: Output Torque / RPM / Power */}
        <g direction="ltr" fontFamily="monospace">
          <rect x="232" y="22" width="160" height="152" rx="6" fill="#111827" stroke={active.color} strokeWidth="1.1" strokeOpacity="0.65" />
          <text x="240" y="36" fontSize="6.8" fontWeight="700" fill="#94a3b8">
            OUTPUT SHAFT
          </text>
          <text x="384" y="36" fontSize="6.6" fontWeight="800" fill={active.color} textAnchor="end">
            P = τ × ω
          </text>

          <rect x="242" y="48" width="140" height="34" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="250" y="61" fontSize="6" fill="#94a3b8">
            OUTPUT TORQUE (τ)
          </text>
          <text x="374" y="74" fontSize="9.5" fontWeight="800" fill={active.color} textAnchor="end">
            {active.outTorque}
          </text>

          <rect x="242" y="90" width="140" height="34" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="250" y="103" fontSize="6" fill="#94a3b8">
            OUTPUT SPEED (ω)
          </text>
          <text x="374" y="116" fontSize="9.5" fontWeight="800" fill="#f8fafc" textAnchor="end">
            {active.outRpm}
          </text>

          <rect x="242" y="134" width="140" height="28" rx="4" fill={active.color} fillOpacity="0.14" stroke={active.color} strokeWidth="1" />
          <text x="312" y="145" fontSize="5.8" fill="#cbd5e1" textAnchor="middle">
            MECHANICAL POWER
          </text>
          <text x="312" y="156" fontSize="6.8" fontWeight="800" fill={active.color} textAnchor="middle">
            {active.powerW}
          </text>
        </g>

        <text x="210" y="205" fontSize="8.2" fill="#cbd5e1" textAnchor="middle">
          {L(active.noteFa, active.noteEn)}
        </text>
      </svg>
    </div>
  );
}
