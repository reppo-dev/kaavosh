"use client";

import { Moon, Sun } from "lucide-react";
import { useLocale } from "next-intl";
import { useTheme } from "./ThemeProvider";

/**
 * THEME TOGGLE — switches between archival paper Light mode and obsidian Dark mode.
 * Consumed by: WorkspaceSidebar dock, Editorial Footer.
 */
export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const locale = useLocale();
  const isDark = theme === "dark";

  const label =
    locale === "fa"
      ? isDark
        ? "تم روشن"
        : "تم تاریک"
      : isDark
        ? "Light mode"
        : "Dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-card text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand whitespace-nowrap shrink-0 ${
        compact ? "size-9" : "h-9 px-3"
      }`}
    >
      {isDark ? (
        <Sun className="size-4 shrink-0 text-amber-400" />
      ) : (
        <Moon className="size-4 shrink-0 text-blue-700" />
      )}
      {!compact && <span>{label}</span>}
    </button>
  );
}
