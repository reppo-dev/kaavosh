"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * STATS SECTION — real numbers pulled from the live data registry,
 * presented in an editorial hairline strip with tabular numerals.
 */
export function StatsSection({
  stats,
}: {
  stats: { value: number; label: string }[];
}) {
  const t = useTranslations("landing.stats");
  const locale = useLocale();

  return (
    <section className="relative border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-10 grid grid-cols-2 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card sm:mt-14 lg:grid-cols-4 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-w-0 flex-col items-center justify-center px-4 py-7 text-center sm:px-6 sm:py-9"
            >
              <p className="font-editorial text-3xl font-bold tracking-tight text-ink-main tabular-nums sm:text-5xl">
                <NumberTicker value={s.value} locale={locale} />
              </p>
              <p className="mt-2.5 text-xs font-medium text-ink-muted sm:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
