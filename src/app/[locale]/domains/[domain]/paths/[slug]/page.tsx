import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Briefcase, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { RoadmapTimeline } from "@/components/paths/RoadmapTimeline";
import { iconRegistry } from "@/components/icons/registry";
import { getDomainBySlug } from "@/data/domains";
import { getAllLiveBundles, getDomainBundle } from "@/data/domains/bundles";
import { accents } from "@/lib/theme";
import { pick, type Locale } from "@/lib/i18n-helpers";

export function generateStaticParams() {
  return ["fa", "en"].flatMap((locale) =>
    getAllLiveBundles().flatMap((b) =>
      b.learningPaths.map((p) => ({ locale, domain: b.domainSlug, slug: p.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; domain: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, domain: domainSlug, slug } = await params;
  const bundle = getDomainBundle(domainSlug);
  const path = bundle?.learningPaths.find((p) => p.slug === slug);
  if (!path) return {};
  const loc = (locale === "en" ? "en" : "fa") as Locale;
  return { title: pick(path.title, loc), description: pick(path.description, loc) };
}

/**
 * DOMAIN-SCOPED LEARNING PATH DETAIL — /[locale]/domains/[domain]/paths/[slug]
 */
export default function DomainPathDetailPage({
  params,
}: {
  params: Promise<{ locale: string; domain: string; slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
          <div className="h-48 animate-pulse rounded-2xl border border-line bg-card" />
        </div>
      }
    >
      <DomainPathDetailContent params={params} />
    </Suspense>
  );
}

async function DomainPathDetailContent({
  params,
}: {
  params: Promise<{ locale: string; domain: string; slug: string }>;
}) {
  const { locale: rawLocale, domain: domainSlug, slug } = await params;
  setRequestLocale(rawLocale);
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;

  const domain = getDomainBySlug(domainSlug);
  const bundle = getDomainBundle(domainSlug);
  const path = bundle?.learningPaths.find((p) => p.slug === slug);
  if (!domain || !bundle || !path) notFound();

  const t = await getTranslations({ locale: rawLocale, namespace: "pathsPage" });
  const c = await getTranslations({ locale: rawLocale, namespace: "common" });
  const rt = await getTranslations({ locale: rawLocale, namespace: "resourceType" });
  const a = accents[path.accent];
  const Icon = iconRegistry[path.icon];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <Link
        href={`/domains/${domain.slug}/paths`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition hover:text-ink-main"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" />
        {t("backToPaths")} · {pick(domain.shortTitle, locale)}
      </Link>

      <header className="mt-5 rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <span
            className={`flex size-14 shrink-0 items-center justify-center rounded-2xl sm:size-16 ${a.bgSoft} ring-1 ${a.border}`}
          >
            <Icon className={`size-7 sm:size-8 ${a.text}`} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-editorial break-words text-2xl font-bold tracking-tight text-ink-main sm:text-4xl">
              {pick(path.title, locale)}
            </h1>
            <p className={`mt-1.5 text-sm font-semibold sm:text-base ${a.text}`}>
              {pick(path.tagline, locale)}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-body sm:text-base">
              {pick(path.description, locale)}
            </p>
            <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-2 border-t border-line pt-4 text-xs text-ink-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink-body">
                <Clock className={`size-4 shrink-0 ${a.text}`} />
                {pick(path.totalDuration, locale)}
              </span>
              <span className="inline-flex items-start gap-1.5">
                <Briefcase className={`mt-0.5 size-4 shrink-0 ${a.text}`} />
                <span>{path.roles.map((r) => pick(r, locale)).join(" · ")}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="mt-12">
        <h2 className="font-editorial text-2xl font-bold tracking-tight text-ink-main sm:text-3xl">
          {t("roadmapTitle")}
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">{t("roadmapSubtitle")}</p>

        <RoadmapTimeline
          path={path}
          labels={{
            stageLabel: t("stageLabel"),
            ofLabel: t("ofLabel"),
            duration: c("duration"),
            skills: c("skills"),
            resources: c("resources"),
            topics: c("topics"),
            typeDocs: rt("docs"),
            typeVideo: rt("video"),
            typeCourse: rt("course"),
            typeBook: rt("book"),
            typeInteractive: rt("interactive"),
            typeRoadmap: rt("roadmap"),
          }}
        />
      </section>
    </div>
  );
}
