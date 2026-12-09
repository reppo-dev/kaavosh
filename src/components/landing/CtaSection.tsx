"use client";

import { useTranslations, useLocale } from "next-intl";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * CTA SECTION — clean dual-theme editorial callout before the footer.
 */
export function CtaSection() {
  const t = useTranslations("landing.cta");
  const td = useTranslations("landing.domains");
  const locale = useLocale();
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative border-t border-line px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-line bg-card p-8 shadow-sm sm:p-12 lg:p-16">
        <div className="flex flex-col items-center text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
            <Compass className="size-6" />
          </span>
          <h2 className="font-editorial mt-5 max-w-2xl text-2xl font-bold tracking-tight text-ink-main sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-body sm:text-base">
            {t("subtitle")}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/domains/programming"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
            >
              {t("button")}
              <Arrow className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>
            <Link
              href="/domains"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-subtle px-5 py-3 text-sm font-semibold text-ink-main transition hover:border-line-strong hover:bg-canvas"
            >
              {td("viewDirectory")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
