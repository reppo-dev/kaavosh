"use client";

import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * LANGUAGE SWITCHER — swaps fa ↔ en while keeping the current page.
 * Supports compact icon-only mode inside collapsed WorkspaceSidebar.
 */
export function LocaleSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const next = locale === "fa" ? "en" : "fa";

  return (
    <Link
      href={pathname}
      locale={next}
      aria-label={t("switchLocaleAria")}
      title={t("switchLocaleAria")}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-card text-xs font-medium text-ink-body transition hover:border-line-strong hover:text-ink-main focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand whitespace-nowrap shrink-0 ${
        compact ? "size-9" : "h-9 px-3"
      }`}
    >
      <Languages className="size-4 shrink-0" />
      {!compact && <span>{t("switchLocale")}</span>}
    </Link>
  );
}
