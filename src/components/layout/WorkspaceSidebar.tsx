"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  BookOpen,
  ChevronDown,
  Compass,
  LayoutGrid,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Route,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { iconRegistry } from "@/components/icons/registry";
import { knowledgeDomains } from "@/data/domains";
import { getDomainBundle } from "@/data/domains/bundles";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

const COLLAPSE_KEY = "kaavosh-sidebar-collapsed";
const COLLAPSE_EVENT = "kaavosh-sidebar-collapse-change";

function subscribeCollapsed(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COLLAPSE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COLLAPSE_EVENT, callback);
  };
}

function getCollapsedSnapshot(): boolean {
  try {
    return window.localStorage.getItem(COLLAPSE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerCollapsedSnapshot(): boolean {
  return false;
}

interface WorkspaceSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
}

/**
 * WORKSPACE SIDEBAR — persistent collapsible sidebar across all domain pages
 * and learning tools (/domains/[domain]/* and legacy Programming routes).
 * Automatically scopes the 4 universal pillars, live counts, and contextual
 * quick-jump links to whichever domain is active!
 */
export function WorkspaceSidebar({
  mobileOpen,
  onCloseMobile,
  onOpenSearch,
}: WorkspaceSidebarProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const nav = useTranslations("nav");
  const ws = useTranslations("workspace");

  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    getServerCollapsedSnapshot,
  );
  const [switcherPath, setSwitcherPath] = useState<string | null>(null);
  const switcherOpen = switcherPath === pathname;

  // Close mobile drawer whenever route changes
  useEffect(() => {
    onCloseMobile();
  }, [pathname, onCloseMobile]);

  function setCollapsedState(next: boolean) {
    try {
      window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(COLLAPSE_EVENT));
    if (next) setSwitcherPath(null);
  }

  function toggleCollapsed() {
    setCollapsedState(!collapsed);
  }

  // Detect active domain from URL (/domains/<slug>); default to Programming on legacy routes
  const domainMatch = pathname.match(/^\/domains\/([^/]+)/);
  const activeDomain =
    (domainMatch
      ? knowledgeDomains.find((d) => d.slug === domainMatch[1])
      : undefined) ?? knowledgeDomains[0];

  const activeBundle = getDomainBundle(activeDomain.slug);
  const isDomainLive = activeDomain.status === "live" && Boolean(activeBundle);

  const ActiveIcon = iconRegistry[activeDomain.icon];
  const activeAccent = accents[activeDomain.accent];

  // Point pillar links directly to active live domain's scoped routes (or Programming fallback for upcoming preview)
  const navDomainSlug = isDomainLive ? activeDomain.slug : "programming";
  const navBundle = isDomainLive ? activeBundle! : getDomainBundle("programming")!;
  const isProgrammingNav = navDomainSlug === "programming";

  const pillarItems = [
    {
      href: `/domains/${activeDomain.slug}`,
      label: ws("overview"),
      icon: LayoutGrid,
      count: null as number | null,
      active: pathname === `/domains/${activeDomain.slug}`,
    },
    {
      href: `/domains/${navDomainSlug}/glossary`,
      label: nav("glossary"),
      icon: BookOpen,
      count: navBundle.glossaryTerms.length,
      active:
        pathname.startsWith(`/domains/${navDomainSlug}/glossary`) ||
        (isProgrammingNav && pathname.startsWith("/glossary")),
    },
    {
      href: `/domains/${navDomainSlug}/paths`,
      label: nav("paths"),
      icon: Route,
      count: navBundle.learningPaths.length,
      active:
        pathname.startsWith(`/domains/${navDomainSlug}/paths`) ||
        (isProgrammingNav && pathname.startsWith("/paths")),
    },
    {
      href: `/domains/${navDomainSlug}/questions`,
      label: nav("interview"),
      icon: MessagesSquare,
      count: navBundle.questionFields.reduce((sum, f) => sum + f.questions.length, 0),
      active:
        pathname.startsWith(`/domains/${navDomainSlug}/questions`) ||
        (isProgrammingNav && pathname.startsWith("/interview")),
    },
    {
      href: `/domains/${navDomainSlug}/explainers`,
      label: nav("explainers"),
      icon: Sparkles,
      count: navBundle.explainerIds.length,
      active:
        pathname.startsWith(`/domains/${navDomainSlug}/explainers`) ||
        (isProgrammingNav && pathname.startsWith("/explainers")),
    },
  ];

  // Contextual sub-navigation based on active domain & current tool
  const contextualLinks: { href: string; label: string; active: boolean }[] = (() => {
    if (
      pathname.startsWith(`/domains/${navDomainSlug}/paths`) ||
      (isProgrammingNav && pathname.startsWith("/paths"))
    ) {
      return navBundle.learningPaths.slice(0, 8).map((p) => ({
        href: `/domains/${navDomainSlug}/paths/${p.slug}`,
        label: pick(p.title, locale),
        active:
          pathname === `/domains/${navDomainSlug}/paths/${p.slug}` ||
          (isProgrammingNav && pathname === `/paths/${p.slug}`),
      }));
    }
    if (
      pathname.startsWith(`/domains/${navDomainSlug}/questions`) ||
      (isProgrammingNav && pathname.startsWith("/interview"))
    ) {
      return navBundle.questionFields.slice(0, 8).map((f) => ({
        href: `/domains/${navDomainSlug}/questions/${f.slug}`,
        label: pick(f.title, locale),
        active:
          pathname === `/domains/${navDomainSlug}/questions/${f.slug}` ||
          (isProgrammingNav && pathname === `/interview/${f.slug}`),
      }));
    }
    return knowledgeDomains.slice(0, 9).map((d) => ({
      href: `/domains/${d.slug}`,
      label: pick(d.shortTitle, locale),
      active: pathname === `/domains/${d.slug}`,
    }));
  })();

  const renderSidebarBody = (isDrawer: boolean) => {
    const isCompact = !isDrawer && collapsed;
    return (
      <div className="flex h-full flex-col">
        {/* Top brand + collapse/close */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-line px-3.5 ${
            isCompact ? "justify-center" : "justify-between gap-2"
          }`}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 whitespace-nowrap"
          >
            <LogoMark className="size-8 shrink-0" />
            {!isCompact && (
              <span className="font-editorial truncate text-base font-extrabold tracking-tight text-ink-main">
                {locale === "fa" ? "کاوش" : "Kaavosh"}
              </span>
            )}
          </Link>

          {isDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label={nav("closeMenu")}
              className="inline-flex size-9 items-center justify-center rounded-lg text-ink-muted transition hover:bg-subtle hover:text-ink-main"
            >
              <X className="size-4" />
            </button>
          ) : (
            !isCompact && (
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-label={nav("collapseSidebar")}
                title={nav("collapseSidebar")}
                className="inline-flex size-8 items-center justify-center rounded-lg text-ink-muted transition hover:bg-subtle hover:text-ink-main"
              >
                <PanelLeftClose className="size-4 rtl:rotate-180" />
              </button>
            )
          )}
        </div>

        {/* Scrollable nav region */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          {isCompact && !isDrawer && (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={nav("expandSidebar")}
              title={nav("expandSidebar")}
              className="mb-3 flex size-10 w-full items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted transition hover:border-line-strong hover:text-ink-main"
            >
              <PanelLeftOpen className="size-4 rtl:rotate-180" />
            </button>
          )}

          {/* Domain Switcher */}
          <div className="relative">
            {!isCompact && (
              <p className="mb-1.5 px-2 text-[11px] font-medium text-ink-muted">
                {ws("activeDomain")}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                if (isCompact) {
                  setCollapsedState(false);
                  setSwitcherPath(pathname);
                } else {
                  setSwitcherPath((prev) => (prev === pathname ? null : pathname));
                }
              }}
              aria-expanded={switcherOpen}
              aria-label={ws("switchDomain")}
              title={pick(activeDomain.title, locale)}
              className={`flex w-full items-center rounded-xl border border-line bg-canvas transition hover:border-line-strong ${
                isCompact
                  ? "justify-center p-2"
                  : "justify-between gap-2.5 px-3 py-2.5 text-start"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg border ${activeAccent.bgSoft} ${activeAccent.border}`}
                >
                  <ActiveIcon className={`size-4 ${activeAccent.text}`} />
                </span>
                {!isCompact && (
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold text-ink-main">
                      {pick(activeDomain.shortTitle, locale)}
                    </span>
                    <span className="block truncate text-[11px] text-ink-muted">
                      {activeDomain.status === "live"
                        ? ws("liveBadge")
                        : ws("upcomingBadge")}
                    </span>
                  </span>
                )}
              </span>
              {!isCompact && (
                <ChevronDown
                  className={`size-4 shrink-0 text-ink-muted transition-transform ${
                    switcherOpen ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>

            {switcherOpen && !isCompact && (
              <div className="mt-1.5 rounded-xl border border-line bg-card p-1.5 shadow-lg">
                <Link
                  href="/domains"
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-brand transition hover:bg-subtle"
                >
                  <Compass className="size-3.5 shrink-0" />
                  <span className="truncate">{ws("allDomains")}</span>
                </Link>
                <div className="my-1.5 h-px bg-line" />
                <div className="max-h-56 space-y-0.5 overflow-y-auto">
                  {knowledgeDomains.map((d) => {
                    const DIcon = iconRegistry[d.icon];
                    const da = accents[d.accent];
                    const isCurrent = d.slug === activeDomain.slug;
                    return (
                      <Link
                        key={d.slug}
                        href={`/domains/${d.slug}`}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition ${
                          isCurrent
                            ? "bg-subtle font-semibold text-ink-main"
                            : "text-ink-body hover:bg-subtle/70 hover:text-ink-main"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <DIcon className={`size-3.5 shrink-0 ${da.text}`} />
                          <span className="truncate">
                            {pick(d.shortTitle, locale)}
                          </span>
                        </span>
                        <span className="shrink-0 text-[10px] text-ink-muted">
                          {d.status === "live"
                            ? ws("liveBadge")
                            : ws("upcomingBadge")}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Quick Search button inside sidebar */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={nav("quickSearch")}
            title={nav("quickSearch")}
            className={`mt-3 flex w-full items-center rounded-lg border border-line bg-subtle/60 text-xs text-ink-muted transition hover:border-line-strong hover:text-ink-main ${
              isCompact
                ? "justify-center p-2.5"
                : "justify-between gap-2 px-3 py-2"
            }`}
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="size-3.5 shrink-0" />
              {!isCompact && <span className="truncate">{nav("quickSearch")}</span>}
            </span>
            {!isCompact && (
              <span dir="ltr" className="font-mono text-[10px] text-ink-muted">
                ⌘K
              </span>
            )}
          </button>

          {/* 4 Universal Pillars Navigation */}
          <div className="mt-6">
            {!isCompact && (
              <p className="mb-1.5 px-2 text-[11px] font-medium text-ink-muted">
                {ws("pillarsTitle")}
              </p>
            )}
            <nav aria-label={ws("pillarsTitle")} className="space-y-0.5">
              {pillarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    className={`flex items-center rounded-lg text-sm transition ${
                      isCompact
                        ? "justify-center p-2.5"
                        : "justify-between gap-2.5 px-3 py-2"
                    } ${
                      item.active
                        ? "bg-subtle font-semibold text-ink-main"
                        : "text-ink-body hover:bg-subtle/60 hover:text-ink-main"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`size-4 shrink-0 ${
                          item.active ? "text-brand" : "text-ink-muted"
                        }`}
                      />
                      {!isCompact && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </span>
                    {!isCompact && item.count !== null && (
                      <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                        {toLocaleNumber(item.count, locale)}
                      </span>
                    )}
                  </Link>
                );
              })}

              <Link
                href="/domains"
                title={ws("allDomains")}
                className={`mt-1 flex items-center rounded-lg text-sm transition ${
                  isCompact
                    ? "justify-center p-2.5"
                    : "gap-2.5 px-3 py-2"
                } ${
                  pathname === "/domains"
                    ? "bg-subtle font-semibold text-ink-main"
                    : "text-ink-body hover:bg-subtle/60 hover:text-ink-main"
                }`}
              >
                <Compass
                  className={`size-4 shrink-0 ${
                    pathname === "/domains" ? "text-brand" : "text-ink-muted"
                  }`}
                />
                {!isCompact && (
                  <span className="truncate">{ws("allDomains")}</span>
                )}
              </Link>
            </nav>
          </div>

          {/* Contextual Quick Jump */}
          {!isCompact && contextualLinks.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <p className="mb-2 px-2 text-[11px] font-medium text-ink-muted">
                {ws("quickJump")}
              </p>
              <div className="space-y-0.5">
                {contextualLinks.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className={`block truncate rounded-lg px-3 py-1.5 text-xs transition ${
                      c.active
                        ? "bg-subtle font-semibold text-brand"
                        : "text-ink-muted hover:bg-subtle/60 hover:text-ink-main"
                    }`}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Preferences Dock (Theme + Language) */}
        <div className="shrink-0 border-t border-line p-3">
          {!isCompact && (
            <p className="mb-2 px-1 text-[11px] font-medium text-ink-muted">
              {ws("preferences")}
            </p>
          )}
          <div
            className={`flex items-center gap-2 ${
              isCompact ? "flex-col" : "flex-wrap"
            }`}
          >
            <ThemeToggle compact={isCompact} />
            <LocaleSwitcher compact={isCompact} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop persistent collapsible sidebar */}
      <aside
        className={`hidden shrink-0 border-e border-line bg-card transition-[width] duration-200 lg:sticky lg:top-0 lg:block lg:h-screen ${
          collapsed ? "w-[74px]" : "w-[272px]"
        }`}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[80] flex bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="h-full w-[288px] max-w-[84vw] border-e border-line bg-card shadow-2xl"
          >
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
