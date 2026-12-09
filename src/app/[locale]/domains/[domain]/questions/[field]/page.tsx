import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { InterviewList } from "@/components/interview/InterviewList";
import { iconRegistry } from "@/components/icons/registry";
import { getDomainBySlug } from "@/data/domains";
import { getAllLiveBundles, getDomainBundle } from "@/data/domains/bundles";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";

export function generateStaticParams() {
  return ["fa", "en"].flatMap((locale) =>
    getAllLiveBundles().flatMap((b) =>
      b.questionFields.map((f) => ({ locale, domain: b.domainSlug, field: f.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; domain: string; field: string }>;
}): Promise<Metadata> {
  const { locale, domain: domainSlug, field } = await params;
  const bundle = getDomainBundle(domainSlug);
  const f = bundle?.questionFields.find((item) => item.slug === field);
  if (!f) return {};
  const loc = (locale === "en" ? "en" : "fa") as Locale;
  return { title: pick(f.title, loc), description: pick(f.description, loc) };
}

/**
 * DOMAIN-SCOPED QUESTION TRACK DETAIL — /[locale]/domains/[domain]/questions/[field]
 */
export default function DomainQuestionFieldPage({
  params,
}: {
  params: Promise<{ locale: string; domain: string; field: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
          <div className="h-44 animate-pulse rounded-2xl border border-line bg-card" />
        </div>
      }
    >
      <DomainQuestionFieldContent params={params} />
    </Suspense>
  );
}

async function DomainQuestionFieldContent({
  params,
}: {
  params: Promise<{ locale: string; domain: string; field: string }>;
}) {
  const { locale: rawLocale, domain: domainSlug, field } = await params;
  setRequestLocale(rawLocale);
  const locale = (rawLocale === "en" ? "en" : "fa") as Locale;

  const domain = getDomainBySlug(domainSlug);
  const bundle = getDomainBundle(domainSlug);
  const f = bundle?.questionFields.find((item) => item.slug === field);
  if (!domain || !bundle || !f) notFound();

  const t = await getTranslations({ locale: rawLocale, namespace: "interviewPage" });
  const c = await getTranslations({ locale: rawLocale, namespace: "common" });
  const a = accents[f.accent];
  const Icon = iconRegistry[f.icon];

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24">
      <Link
        href={`/domains/${domain.slug}/questions`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition hover:text-ink-main"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" />
        {t("backToFields")} · {pick(domain.shortTitle, locale)}
      </Link>

      <header className="mt-5 rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-7">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
          <span
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl sm:size-14 ${a.bgSoft} ring-1 ${a.border}`}
          >
            <Icon className={`size-6 sm:size-7 ${a.text}`} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-editorial break-words text-2xl font-bold tracking-tight text-ink-main sm:text-3xl">
              {pick(f.title, locale)}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-body">
              {pick(f.description, locale)}
            </p>
            <p className={`mt-2.5 text-xs font-bold tabular-nums ${a.text}`}>
              {toLocaleNumber(f.questions.length, locale)} {t("questionsIn")}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-8">
        <InterviewList
          questions={f.questions}
          accent={f.accent}
          levelLabels={bundle.questionLevelLabels}
          labels={{
            quickAnswer: c("quickAnswer"),
            stepByStep: c("stepByStep"),
            followUps: c("followUps"),
            codeExample: c("codeExample"),
            visualExplainer: c("visualExplainer"),
          }}
        />
      </div>
    </div>
  );
}
