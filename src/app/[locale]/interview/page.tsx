import { getTranslations, setRequestLocale } from "next-intl/server";
import { iconRegistry } from "@/components/icons/registry";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";
import { interviewFields } from "@/data/interview";
import { interviewSources } from "@/data/interview/sources";
import { Link } from "@/i18n/navigation";
import { PillarDomainBar } from "@/components/domains/PillarDomainBar";
import { ArrowLeft, ArrowRight, ExternalLink, MessagesSquare, Star } from "lucide-react";

/**
 * /interview — Pillar 03: hub of all interview & real-question fields.
 * Consumes: src/data/interview/*.
 */
export default async function InterviewHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const rawLocale = (await params).locale;
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;
  setRequestLocale(rawLocale);
  const t = await getTranslations({ locale: rawLocale, namespace: "interviewPage" });
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <PillarDomainBar pillar="questions" activeDomainSlug="programming" locale={locale} />

      <header className="mb-8 border-b border-line pb-6 sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-brand">{t("eyebrow")}</p>
        <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-ink-main sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
          {t("subtitle")}
        </p>
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <MessagesSquare className="size-3.5 shrink-0" />
          <span>{t("updated")}</span>
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {interviewFields.map((f) => {
          const a = accents[f.accent];
          const Icon = iconRegistry[f.icon];
          return (
            <Link
              key={f.slug}
              href={`/interview/${f.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:border-line-strong hover:shadow-md sm:p-6"
            >
              <div
                className={`mb-4 flex size-11 items-center justify-center rounded-xl ${a.bgSoft} ring-1 ${a.border}`}
              >
                <Icon className={`size-5 ${a.text}`} />
              </div>
              <h2 className="font-editorial text-lg font-bold text-ink-main transition group-hover:text-brand sm:text-xl">
                {pick(f.title, locale)}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-body">
                {pick(f.description, locale)}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                <span className={`text-xs font-bold tabular-nums ${a.text}`}>
                  {toLocaleNumber(f.questions.length, locale)} {t("questionsIn")}
                </span>
                <Arrow
                  className={`size-4 ${a.text} transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5`}
                />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Verified GitHub reference repositories */}
      <section className="mt-16 border-t border-line pt-12">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wide text-brand">{t("sourcesEyebrow")}</p>
          <h2 className="font-editorial mt-1.5 text-2xl font-bold text-ink-main sm:text-3xl">
            {t("sourcesTitle")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-body">{t("sourcesSubtitle")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {interviewSources.map((s) => (
            <a
              key={s.repo}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-w-0 flex-col rounded-2xl border border-line bg-card p-5 transition hover:border-line-strong hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 flex-1 break-words text-sm font-bold leading-snug text-ink-main group-hover:text-brand">
                  {pick(s.title, locale)}
                </h3>
                <ExternalLink className="mt-0.5 size-4 shrink-0 text-ink-muted transition group-hover:text-brand" />
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-body">
                {pick(s.note, locale)}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                  <Star className="size-3" />
                  {s.stars} {t("sourcesStars")}
                </span>
                <span aria-hidden>·</span>
                <span>
                  {t("sourcesUpdated")}: {s.pushed}
                </span>
              </div>
              <span dir="ltr" className="mt-2.5 block max-w-full truncate font-mono text-[11px] text-ink-muted">
                {s.repo}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
