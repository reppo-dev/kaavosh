"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { QuestionCard } from "./QuestionCard";
import { pick, type Locale } from "@/lib/i18n-helpers";
import type { Difficulty, InterviewQuestion, Localized } from "@/data/schema";

/**
 * INTERVIEW LIST — client wrapper adding a difficulty filter on top
 * of the question cards. Consumed by: /interview/[field] and /domains/[domain]/questions/[field].
 */
export function InterviewList({
  questions,
  accent,
  labels,
  levelLabels,
}: {
  questions: InterviewQuestion[];
  accent: "indigo" | "cyan" | "emerald" | "amber" | "rose" | "violet" | "sky" | "lime";
  labels: {
    quickAnswer: string;
    stepByStep: string;
    followUps: string;
    codeExample: string;
    visualExplainer: string;
  };
  levelLabels?: {
    junior: Localized;
    mid: Localized;
    senior: Localized;
  };
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("difficulty");
  const it = useTranslations("interviewPage");
  const ct = useTranslations("common");
  const [filter, setFilter] = useState<Difficulty | "all">("all");

  const shown = useMemo(
    () => (filter === "all" ? questions : questions.filter((q) => q.difficulty === filter)),
    [filter, questions],
  );

  const filters: { id: Difficulty | "all"; label: string }[] = [
    { id: "all", label: it("filterAll") },
    { id: "junior", label: levelLabels ? pick(levelLabels.junior, locale) : t("junior") },
    { id: "mid", label: levelLabels ? pick(levelLabels.mid, locale) : t("mid") },
    { id: "senior", label: levelLabels ? pick(levelLabels.senior, locale) : t("senior") },
  ];

  return (
    <div>
      {/* Segmented difficulty filter */}
      <div className="mb-6 flex flex-wrap items-center gap-1.5 sm:mb-8">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-card text-ink-body hover:border-line-strong hover:text-ink-main"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Question cards */}
      <div className="space-y-4">
        {shown.map((q, i) => (
          <QuestionCard key={q.id} q={q} index={i} locale={locale} accent={accent} labels={labels} />
        ))}
        {shown.length === 0 && (
          <p className="rounded-2xl border border-dashed border-line-strong bg-card p-10 text-center text-sm text-ink-muted">
            {ct("noResults")}
          </p>
        )}
      </div>
    </div>
  );
}
