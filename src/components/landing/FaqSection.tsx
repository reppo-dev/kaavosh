"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/data/faq";
import { pick, type Locale } from "@/lib/i18n-helpers";

/**
 * FAQ SECTION — clean dual-theme editorial accordion.
 */
export function FaqSection() {
  const t = useTranslations("landing.faq");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState<string | null>(faqItems[0].id);

  return (
    <section className="relative border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-card sm:mt-12">
          {faqItems.map((item) => {
            const isOpen = open === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition hover:bg-subtle/60 sm:px-6 sm:py-5"
                >
                  <span className="min-w-0 flex-1 text-sm font-bold text-ink-main sm:text-base">
                    {pick(item.question, locale)}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? "border-brand/30 bg-brand/10 text-brand"
                        : "border-line bg-subtle text-ink-muted"
                    }`}
                  >
                    <Plus className="size-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-body sm:px-6 sm:pb-6">
                        {pick(item.answer, locale)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
