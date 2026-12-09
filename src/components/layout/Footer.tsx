import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { site } from "@/data/site";

/**
 * EDITORIAL FOOTER — quiet, dual-theme footer with section mirror,
 * theme/language controls, and transparent licensing attribution.
 */
export function Footer({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("footer");
  const locale = useLocale();

  const links = [
    { href: "/domains", label: t("domains") },
    { href: "/glossary", label: t("glossary") },
    { href: "/paths", label: t("paths") },
    { href: "/interview", label: t("interview") },
    { href: "/explainers", label: t("explainers") },
  ];

  return (
    <footer className="border-t border-line bg-card">
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          compact ? "py-8" : "py-14"
        }`}
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <LogoMark className="size-7 shrink-0" />
              <span className="font-editorial text-base font-extrabold text-ink-main">
                {locale === "fa"
                  ? `${site.name.fa} / ${site.name.en}`
                  : site.name.en}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {t("tagline")}
            </p>
            {!compact && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <ThemeToggle />
                <LocaleSwitcher />
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wide text-ink-main">
              {t("sections")}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 md:flex-col md:gap-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-muted transition hover:text-ink-main"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-xs">
            <p className="text-xs leading-relaxed text-ink-muted">
              {t("disclaimer")}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-center text-xs text-ink-muted sm:flex-row sm:text-start">
          <span>
            {locale === "fa"
              ? `© ۲۰۲۶ ${site.name.fa} · ${site.name.en}`
              : `© 2026 ${site.name.en}`}
          </span>
          <span>{t("copyright")}</span>
        </div>
      </div>
    </footer>
  );
}
