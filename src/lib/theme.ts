import type { AccentToken } from "@/data/schema";

/**
 * Static Tailwind class maps per accent token with complete Light & Dark pairs.
 * NOTE: strings must stay literal — Tailwind scans this file.
 * Consumed by: domain cards, sidebar, path cards, interview cards, glossary, explainer frames.
 */
export interface AccentClasses {
  text: string;
  textSoft: string;
  bgSoft: string;
  bgSofter: string;
  border: string;
  solid: string;
  ring: string;
  gradient: string;
  glowShadow: string;
  /** Raw hex for SVG strokes/fills where class strings can't be used. */
  hex: string;
}

export const accents: Record<AccentToken, AccentClasses> = {
  indigo: {
    text: "text-blue-700 dark:text-indigo-400",
    textSoft: "text-blue-600/85 dark:text-indigo-300/85",
    bgSoft: "bg-blue-50 dark:bg-indigo-500/15",
    bgSofter: "bg-blue-50/60 dark:bg-indigo-500/[0.08]",
    border: "border-blue-200/90 dark:border-indigo-500/30",
    solid: "bg-blue-600 dark:bg-indigo-500",
    ring: "ring-blue-500/30 dark:ring-indigo-500/40",
    gradient: "from-blue-600 to-cyan-500 dark:from-indigo-500 dark:to-cyan-400",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(29,78,216,0.35)] dark:shadow-[0_0_50px_-16px_rgba(99,102,241,0.45)]",
    hex: "#4f46e5",
  },
  cyan: {
    text: "text-cyan-800 dark:text-cyan-400",
    textSoft: "text-cyan-700/85 dark:text-cyan-300/85",
    bgSoft: "bg-cyan-50 dark:bg-cyan-500/15",
    bgSofter: "bg-cyan-50/60 dark:bg-cyan-500/[0.08]",
    border: "border-cyan-200/90 dark:border-cyan-500/30",
    solid: "bg-cyan-600 dark:bg-cyan-500",
    ring: "ring-cyan-500/30 dark:ring-cyan-500/40",
    gradient: "from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(8,145,178,0.35)] dark:shadow-[0_0_50px_-16px_rgba(34,211,238,0.45)]",
    hex: "#0891b2",
  },
  emerald: {
    text: "text-emerald-800 dark:text-emerald-400",
    textSoft: "text-emerald-700/85 dark:text-emerald-300/85",
    bgSoft: "bg-emerald-50 dark:bg-emerald-500/15",
    bgSofter: "bg-emerald-50/60 dark:bg-emerald-500/[0.08]",
    border: "border-emerald-200/90 dark:border-emerald-500/30",
    solid: "bg-emerald-600 dark:bg-emerald-500",
    ring: "ring-emerald-500/30 dark:ring-emerald-500/40",
    gradient: "from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(5,150,105,0.35)] dark:shadow-[0_0_50px_-16px_rgba(52,211,153,0.45)]",
    hex: "#059669",
  },
  amber: {
    text: "text-amber-800 dark:text-amber-400",
    textSoft: "text-amber-700/85 dark:text-amber-300/85",
    bgSoft: "bg-amber-50 dark:bg-amber-500/15",
    bgSofter: "bg-amber-50/60 dark:bg-amber-500/[0.08]",
    border: "border-amber-200/90 dark:border-amber-500/30",
    solid: "bg-amber-600 dark:bg-amber-500",
    ring: "ring-amber-500/30 dark:ring-amber-500/40",
    gradient: "from-amber-600 to-orange-600 dark:from-amber-400 dark:to-orange-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(217,119,6,0.35)] dark:shadow-[0_0_50px_-16px_rgba(251,191,36,0.45)]",
    hex: "#d97706",
  },
  rose: {
    text: "text-rose-800 dark:text-rose-400",
    textSoft: "text-rose-700/85 dark:text-rose-300/85",
    bgSoft: "bg-rose-50 dark:bg-rose-500/15",
    bgSofter: "bg-rose-50/60 dark:bg-rose-500/[0.08]",
    border: "border-rose-200/90 dark:border-rose-500/30",
    solid: "bg-rose-600 dark:bg-rose-500",
    ring: "ring-rose-500/30 dark:ring-rose-500/40",
    gradient: "from-rose-600 to-pink-600 dark:from-rose-400 dark:to-pink-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(225,29,72,0.35)] dark:shadow-[0_0_50px_-16px_rgba(251,113,133,0.45)]",
    hex: "#e11d48",
  },
  violet: {
    text: "text-violet-800 dark:text-violet-400",
    textSoft: "text-violet-700/85 dark:text-violet-300/85",
    bgSoft: "bg-violet-50 dark:bg-violet-500/15",
    bgSofter: "bg-violet-50/60 dark:bg-violet-500/[0.08]",
    border: "border-violet-200/90 dark:border-violet-500/30",
    solid: "bg-violet-600 dark:bg-violet-500",
    ring: "ring-violet-500/30 dark:ring-violet-500/40",
    gradient: "from-violet-600 to-indigo-600 dark:from-violet-500 dark:to-fuchsia-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(124,58,237,0.35)] dark:shadow-[0_0_50px_-16px_rgba(139,92,246,0.45)]",
    hex: "#7c3aed",
  },
  sky: {
    text: "text-sky-800 dark:text-sky-400",
    textSoft: "text-sky-700/85 dark:text-sky-300/85",
    bgSoft: "bg-sky-50 dark:bg-sky-500/15",
    bgSofter: "bg-sky-50/60 dark:bg-sky-500/[0.08]",
    border: "border-sky-200/90 dark:border-sky-500/30",
    solid: "bg-sky-600 dark:bg-sky-500",
    ring: "ring-sky-500/30 dark:ring-sky-500/40",
    gradient: "from-sky-600 to-indigo-600 dark:from-sky-400 dark:to-indigo-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(2,132,199,0.35)] dark:shadow-[0_0_50px_-16px_rgba(56,189,248,0.45)]",
    hex: "#0284c7",
  },
  lime: {
    text: "text-lime-800 dark:text-lime-400",
    textSoft: "text-lime-700/85 dark:text-lime-300/85",
    bgSoft: "bg-lime-50 dark:bg-lime-500/15",
    bgSofter: "bg-lime-50/60 dark:bg-lime-500/[0.08]",
    border: "border-lime-200/90 dark:border-lime-500/30",
    solid: "bg-lime-600 dark:bg-lime-500",
    ring: "ring-lime-500/30 dark:ring-lime-500/40",
    gradient: "from-lime-600 to-emerald-600 dark:from-lime-400 dark:to-emerald-500",
    glowShadow: "shadow-[0_12px_36px_-18px_rgba(101,163,13,0.35)] dark:shadow-[0_0_50px_-16px_rgba(163,230,53,0.45)]",
    hex: "#65a30d",
  },
};

/** Document direction per locale. Consumed by: [locale] layout. */
export function dirFor(locale: string): "rtl" | "ltr" {
  return locale === "fa" ? "rtl" : "ltr";
}
