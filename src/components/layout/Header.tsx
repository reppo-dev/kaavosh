"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { LogoMark } from "./LogoMark";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";

/**
 * EDITORIAL TOP BAR — Strict 3-zone contract on the full-width Landing Page:
 *   [Brand wordmark] — [5 single-line nav links] — [1 primary CTA]
 * Consumed by: AppShell when rendering the Landing Page (/[locale]).
 */
export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = open && openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/domains", label: t("domains") },
    { href: "/glossary", label: t("glossary") },
    { href: "/paths", label: t("paths") },
    { href: "/interview", label: t("interview") },
    { href: "/explainers", label: t("explainers") },
  ];

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || isOpen
          ? "glass border-line"
          : "border-transparent bg-canvas/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          <LogoMark className="size-8 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-editorial text-lg font-extrabold tracking-tight text-ink-main">
            {locale === "fa" ? "کاوش" : "Kaavosh"}
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line text nav links (clean typography, hover underline) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "text-ink-main"
                    : "text-ink-muted hover:text-ink-main"
                } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-brand after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                  active ? "after:scale-x-100" : ""
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/domains"
            className="hidden items-center justify-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm md:inline-flex"
          >
            {t("exploreCta")}
          </Link>

          <button
            type="button"
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={isOpen}
            onClick={() => {
              if (isOpen) {
                setOpen(false);
              } else {
                setOpenPath(pathname);
                setOpen(true);
              }
            }}
            className="flex size-10 items-center justify-center rounded-lg border border-line bg-card text-ink-main transition hover:border-line-strong md:hidden"
          >
            {isOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 4h12M2 8h12M2 12h12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-line bg-card md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-body transition hover:bg-subtle hover:text-ink-main"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                <ThemeToggle />
                <LocaleSwitcher />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
