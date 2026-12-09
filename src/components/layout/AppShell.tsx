"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, Search } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WorkspaceSidebar } from "./WorkspaceSidebar";
import { QuickSearchDialog } from "./QuickSearchDialog";
import { LogoMark } from "./LogoMark";
import { getDomainBySlug } from "@/data/domains";
import { pick, type Locale } from "@/lib/i18n-helpers";

/**
 * APP SHELL — dual-mode layout orchestrator:
 *  - Landing page (/): full-width editorial layout with 3-zone Top Bar + Footer.
 *  - Inner domain & tool routes (/domains, /glossary, /paths, /interview, /explainers):
 *    persistent collapsible WorkspaceSidebar + slim utility top bar + content canvas.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const nav = useTranslations("nav");
  const ws = useTranslations("workspace");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isLanding = pathname === "/" || pathname === "";

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Derive concise breadcrumb trail for the workspace utility bar
  const isDomainsRoot = pathname === "/domains";
  const domainMatch = pathname.match(/^\/domains\/([^/]+)(?:\/([^/]+))?/);
  const matchedDomain = domainMatch ? getDomainBySlug(domainMatch[1]) : undefined;
  const subPillar = domainMatch?.[2];

  const subPillarLabel = (() => {
    if (subPillar === "glossary") return nav("glossary");
    if (subPillar === "paths") return nav("paths");
    if (subPillar === "questions") return nav("interview");
    if (subPillar === "explainers") return nav("explainers");
    return null;
  })();

  const sectionTitle = (() => {
    if (matchedDomain) return pick(matchedDomain.shortTitle, locale);
    if (isDomainsRoot) return ws("allDomains");
    if (pathname.startsWith("/glossary")) return nav("glossary");
    if (pathname.startsWith("/paths")) return nav("paths");
    if (pathname.startsWith("/interview")) return nav("interview");
    if (pathname.startsWith("/explainers")) return nav("explainers");
    if (pathname.startsWith("/domains")) return nav("domains");
    return nav("home");
  })();

  if (isLanding) {
    return (
      <>
        <Header />
        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <QuickSearchDialog open={searchOpen} onClose={closeSearch} />
      </>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink-main">
      <WorkspaceSidebar
        mobileOpen={mobileOpen}
        onCloseMobile={closeMobile}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Slim workspace utility bar (<= 56px tall to keep mobile sticky <= 15%) */}
        <div className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b border-line bg-canvas/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={nav("openSidebar")}
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-ink-main transition hover:border-line-strong lg:hidden"
            >
              <Menu className="size-4" />
            </button>

            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 lg:hidden"
            >
              <LogoMark className="size-6" />
            </Link>

            <div className="flex min-w-0 items-center gap-2 text-xs text-ink-muted sm:text-sm">
              {!isDomainsRoot && (
                <>
                  <Link
                    href="/domains"
                    className="hidden whitespace-nowrap transition hover:text-ink-main sm:inline"
                  >
                    {nav("domains")}
                  </Link>
                  <span aria-hidden className="hidden sm:inline">
                    /
                  </span>
                </>
              )}
              {matchedDomain && subPillarLabel ? (
                <>
                  <Link
                    href={`/domains/${matchedDomain.slug}`}
                    className="truncate whitespace-nowrap transition hover:text-ink-main"
                  >
                    {sectionTitle}
                  </Link>
                  <span aria-hidden>/</span>
                  <span className="truncate font-semibold text-ink-main">
                    {subPillarLabel}
                  </span>
                </>
              ) : (
                <span className="truncate font-semibold text-ink-main">
                  {sectionTitle}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-9 items-center gap-2.5 rounded-lg border border-line bg-card px-3 text-xs text-ink-muted transition hover:border-line-strong hover:text-ink-main whitespace-nowrap shrink-0"
          >
            <Search className="size-3.5 shrink-0" />
            <span className="hidden sm:inline">{nav("quickSearch")}</span>
            <span
              dir="ltr"
              className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] md:inline"
            >
              {locale === "fa" ? "Ctrl+K" : "⌘K"}
            </span>
          </button>
        </div>

        <main className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer compact />
      </div>

      <QuickSearchDialog open={searchOpen} onClose={closeSearch} />
    </div>
  );
}
