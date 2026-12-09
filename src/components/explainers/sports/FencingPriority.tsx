"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useExplainerLocale } from "../useExplainerLocale";

type WeaponKey = "foil" | "epee" | "sabre";

/**
 * INTERACTIVE ANIMATED EXPLAINER — Fencing 3 Weapons (Foil, Épée, Sabre), Target Zones & Right of Way.
 */
export function FencingPriorityExplainer() {
  const { L } = useExplainerLocale();
  const [weapon, setWeapon] = useState<WeaponKey>("foil");

  const data: Record<
    WeaponKey,
    {
      label: string;
      priority: string;
      strokeType: string;
      doubleTouch: string;
      color: string;
      note: string;
      validMask: boolean;
      validTorso: boolean;
      validArms: boolean;
      validLegs: boolean;
    }
  > = {
    foil: {
      label: L("فلوره (Foil)", "Foil"),
      priority: L("دارای حق تقدم", "Right of Way: YES"),
      strokeType: L("فقط با نوک شمشیر", "Point Thrust Only"),
      doubleTouch: L("چراغ سفید = خارج از هدف", "White Light = Off-Target"),
      color: "#818cf8",
      note: L(
        "در فلوره فقط جلیقهٔ بالاتنه هدف مجاز است و در برخورد هم‌زمان، صاحب حق تقدم امتیاز می‌گیرد.",
        "Foil targets torso only with the tip; simultaneous lights go to the fencer holding Right of Way."
      ),
      validMask: false,
      validTorso: true,
      validArms: false,
      validLegs: false,
    },
    epee: {
      label: L("اپه (Épée)", "Épée"),
      priority: L("بدون حق تقدم", "Right of Way: NO"),
      strokeType: L("فقط با نوک شمشیر", "Point Thrust Only"),
      doubleTouch: L("امتیاز هم‌زمان مجاز (≤40ms)", "Double Touch Allowed"),
      color: "#34d399",
      note: L(
        "در اپه کل بدن از کلاه تا نوک کفش هدف مجاز است و هر دو می‌توانند هم‌زمان امتیاز بگیرند.",
        "Épée models a real duel: the entire body is valid target and both can score within 40ms."
      ),
      validMask: true,
      validTorso: true,
      validArms: true,
      validLegs: true,
    },
    sabre: {
      label: L("سابر (Sabre)", "Sabre"),
      priority: L("دارای حق تقدم (برق‌آسا)", "Right of Way: YES"),
      strokeType: L("لبهٔ تیغه + نوک", "Cut & Thrust"),
      doubleTouch: L("سرعت بالا، بدون فلش", "Fastest, No Crossover"),
      color: "#fbbf24",
      note: L(
        "در سابر تمام بالاتنه از کمر به بالا (شامل سر و دست‌ها) هدف است و ضربه با لبهٔ تیغه هم امتیاز دارد.",
        "Sabre targets everything from the waist up (including mask & arms) using cuts or thrusts."
      ),
      validMask: true,
      validTorso: true,
      validArms: true,
      validLegs: false,
    },
  };

  const active = data[weapon];
  const offFill = "#1e2436";
  const onFill = active.color;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {(["foil", "epee", "sabre"] as WeaponKey[]).map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWeapon(w)}
            aria-pressed={weapon === w}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              weapon === w
                ? "border-indigo-400/70 bg-indigo-500/20 text-indigo-200"
                : "border-white/10 bg-[#12141f] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            {data[w].label}
          </button>
        ))}
      </div>

      <svg
        direction="ltr"
        viewBox="0 0 420 220"
        className="w-full"
        role="img"
        aria-label={L("مقایسه هدف مجاز و حق تقدم در فلوره، اپه و سابر", "Fencing valid target zones for Foil, Epee, and Sabre")}
      >
        {/* Left: Fencer silhouette highlighting valid metallic target */}
        <rect x="24" y="16" width="150" height="162" rx="8" fill="#10131e" stroke="#252c40" />
        <text x="99" y="33" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
          {L("منطقهٔ هدف مجاز", "VALID TARGET")}
        </text>

        <g transform="translate(99, 54)">
          {/* Mask / Head */}
          <motion.circle
            cx="0"
            cy="8"
            r="12"
            animate={{ fill: active.validMask ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
          {/* Torso */}
          <motion.rect
            x="-15"
            y="24"
            width="30"
            height="42"
            rx="7"
            animate={{ fill: active.validTorso ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
          {/* Left & Right Arms */}
          <motion.rect
            x="-28"
            y="26"
            width="10"
            height="34"
            rx="5"
            animate={{ fill: active.validArms ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.1"
          />
          <motion.rect
            x="18"
            y="26"
            width="10"
            height="34"
            rx="5"
            animate={{ fill: active.validArms ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.1"
          />
          {/* Legs */}
          <motion.rect
            x="-13"
            y="69"
            width="11"
            height="42"
            rx="5"
            animate={{ fill: active.validLegs ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.1"
          />
          <motion.rect
            x="2"
            y="69"
            width="11"
            height="42"
            rx="5"
            animate={{ fill: active.validLegs ? onFill : offFill }}
            stroke="#cbd5e1"
            strokeWidth="1.1"
          />
        </g>

        {/* Right: Scoring machine & rules box */}
        <rect x="188" y="16" width="208" height="162" rx="8" fill="#12141f" stroke={active.color} strokeWidth="1.2" />

        {/* Dual scoring lights */}
        <g transform="translate(212, 32)">
          <motion.rect
            x="0"
            y="0"
            width="72"
            height="26"
            rx="5"
            fill="#16a34a"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <text x="36" y="16" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="monospace">
            {weapon === "epee" ? "+1 LEFT" : "PRIORITY →"}
          </text>

          <motion.rect
            x="88"
            y="0"
            width="72"
            height="26"
            rx="5"
            fill="#dc2626"
            animate={{ opacity: weapon === "epee" ? [0.35, 1, 0.35] : [0.25, 0.55, 0.25] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <text x="124" y="16" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="monospace">
            {weapon === "epee" ? "+1 RIGHT" : "COUNTER"}
          </text>
        </g>

        {/* Rules readout rows */}
        <g transform="translate(204, 78)">
          <rect x="0" y="0" width="176" height="24" rx="5" fill="#191d2d" />
          <text x="88" y="15" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">
            {active.priority}
          </text>

          <rect x="0" y="32" width="176" height="24" rx="5" fill="#191d2d" />
          <text x="88" y="47" textAnchor="middle" fill="#cbd5e1" fontSize="9">
            {active.strokeType}
          </text>

          <rect x="0" y="64" width="176" height="24" rx="5" fill="#191d2d" />
          <text x="88" y="79" textAnchor="middle" fill={active.color} fontSize="8.5" fontWeight="600">
            {active.doubleTouch}
          </text>
        </g>

        <text x="210" y="203" textAnchor="middle" fill="#9ca3bc" fontSize="8.7">
          {active.note}
        </text>
      </svg>
    </div>
  );
}
