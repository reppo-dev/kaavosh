"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  GitBranch,
  Quote,
  ListOrdered,
  BookMarked,
  Telescope,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
} from "lucide-react";
import { Explainer } from "@/components/explainers/registry";
import { ExplainerFrame } from "@/components/ui/ExplainerFrame";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Chip } from "@/components/ui/Badge";
import { accents } from "@/lib/theme";
import { pick, toLocaleNumber, type Locale } from "@/lib/i18n-helpers";
import { getGlobalTermIndex } from "@/data/domains/bundles";
import { deepDiveIndex } from "@/data/deep-dives";
import type { DeepDive, InterviewQuestion } from "@/data/schema";

function resolveDive(d: DeepDive | string): DeepDive | undefined {
  return typeof d === "string" ? deepDiveIndex[d] : d;
}

/** strips md links/bold/code ticks to plain text */
function plain(s: string) {
  return s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

/** minimal markdown renderer for imported answers: paragraphs, code, tables, lists, headings */
function Md({ md }: { md: string }) {
  const lines = md.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  const codeCls =
    "max-w-full whitespace-pre overflow-x-auto rounded-lg border border-line bg-[#0c1018] px-3 py-2 text-start font-mono text-[12px] text-slate-200";
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      blocks.push(
        <pre key={key++} dir="ltr" className={codeCls}>
          {buf.join("\n")}
        </pre>,
      );
      continue;
    }
    if (line.startsWith("|")) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) buf.push(lines[i++]);
      blocks.push(
        <pre key={key++} className={codeCls}>
          {buf.join("\n")}
        </pre>,
      );
      continue;
    }
    if (/^#{1,6} /.test(line)) {
      blocks.push(
        <p key={key++} className="mt-1 break-words text-sm font-bold text-ink-main">
          {plain(line.replace(/^#+ /, ""))}
        </p>,
      );
      i++;
      continue;
    }
    if (/^[-*+] /.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^[-*+] /.test(lines[i]))
        buf.push(lines[i++].replace(/^[-*+] /, ""));
      blocks.push(
        <ul key={key++} className="ms-4 list-disc space-y-1">
          {buf.map((b, bi) => (
            <li key={bi} className="break-words text-[13px] leading-relaxed text-ink-body">
              {plain(b)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i]))
        buf.push(lines[i++].replace(/^\d+\. /, ""));
      blocks.push(
        <ol key={key++} className="ms-4 list-decimal space-y-1">
          {buf.map((b, bi) => (
            <li key={bi} className="break-words text-[13px] leading-relaxed text-ink-body">
              {plain(b)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }
    if (!line.trim()) {
      i++;
      continue;
    }
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("|") &&
      !/^#{1,6} /.test(lines[i]) &&
      !/^[-*+] /.test(lines[i]) &&
      !/^\d+\. /.test(lines[i])
    ) {
      buf.push(lines[i++]);
    }
    blocks.push(
      <p key={key++} className="break-words text-[13px] leading-relaxed text-ink-body">
        {plain(buf.join(" "))}
      </p>,
    );
  }
  return <div className="min-w-0 space-y-2.5">{blocks}</div>;
}

const uiLabels = {
  fa: {
    vocab: "واژه‌های این سوال",
    dive: "توضیح عمیق‌تر",
    noVocab: "برای این سوال کارت واژه‌ای ثبت نشده.",
  },
  en: {
    vocab: "Vocabulary in this question",
    dive: "Go deeper",
    noVocab: "No vocabulary cards registered for this question.",
  },
} as const;

/**
 * QUESTION CARD — expandable Q&A adapted for dual Light/Dark editorial theme.
 * Consumed by: /interview/[field] page.
 */
export function QuestionCard({
  q,
  index,
  locale,
  accent,
  labels: fieldLabels,
}: {
  q: InterviewQuestion;
  index: number;
  locale: Locale;
  accent: "indigo" | "cyan" | "emerald" | "amber" | "rose" | "violet" | "sky" | "lime";
  labels: {
    quickAnswer: string;
    stepByStep: string;
    followUps: string;
    codeExample: string;
    visualExplainer: string;
  };
}) {
  const [open, setOpen] = useState(false);
  const [openVocab, setOpenVocab] = useState<string | null>(null);
  const [openDives, setOpenDives] = useState<Set<string>>(new Set());
  const a = accents[accent];
  const num = toLocaleNumber(index + 1, locale);
  const ui = uiLabels[locale];

  function toggleDive(id: string) {
    setOpenDives((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function DiveMarker({ diveId, compact }: { diveId: string; compact?: boolean }) {
    const isOpen = openDives.has(diveId);
    return (
      <span className="inline-flex w-full flex-col">
        <button
          type="button"
          onClick={() => toggleDive(diveId)}
          aria-expanded={isOpen}
          className={`inline-flex w-fit items-center gap-1.5 rounded-md px-2.5 py-0.5 text-[11px] font-bold transition ${a.bgSoft} ${a.text} ring-1 ${a.border} hover:opacity-90`}
        >
          <Telescope className="size-3" />
          {compact ? (locale === "fa" ? "؟" : "?") : ui.dive}
          <ChevronDown className={`size-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.span
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="block overflow-hidden"
            >
              <span className="mt-2 block rounded-xl border border-line bg-subtle p-4">
                {(() => {
                  const dive = resolveDive(diveId);
                  if (!dive) return null;
                  return (
                    <span className="block">
                      <span className="block text-sm font-bold text-ink-main">
                        {pick(dive.title, locale)}
                      </span>
                      <span className="mt-1.5 block whitespace-pre-line text-[13px] leading-relaxed text-ink-body">
                        {pick(dive.detail, locale)}
                      </span>
                      {dive.sourceUrl && (
                        <a
                          href={dive.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-block text-[11px] font-medium text-brand underline underline-offset-2"
                        >
                          {locale === "fa" ? "منبع ↗" : "source ↗"}
                        </a>
                      )}
                    </span>
                  );
                })()}
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    );
  }

  const termIndex = getGlobalTermIndex();
  const vocabList = (q.vocab ?? []).map((t) => termIndex.get(t)).filter(Boolean);
  const diveIds = (q.deepDives ?? []).map((d) => (typeof d === "string" ? d : d.id));

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
        open ? "border-line-strong shadow-sm" : "border-line"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-4 py-4 text-start transition hover:bg-subtle/50 sm:gap-4 sm:px-6 sm:py-5"
      >
        <span
          className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl sm:size-9 ${a.bgSoft} font-mono text-xs font-bold ring-1 sm:text-sm ${a.border} ${a.text}`}
        >
          {num}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block break-words text-[15px] font-bold leading-relaxed text-ink-main sm:text-lg">
            {pick(q.question, locale)}
          </span>
          <span className="mt-2 flex flex-wrap gap-1.5">
            {q.tags.map((tag) => (
              <Chip key={tag}>
                <span className="font-mono text-[11px]">{tag}</span>
              </Chip>
            ))}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg border ${
            open
              ? `${a.bgSoft} ${a.border} ${a.text}`
              : "border-line bg-subtle text-ink-muted"
          }`}
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="min-w-0 space-y-5 border-t border-line px-4 pt-5 pb-5 sm:px-6 sm:pb-6">
              {/* 30-second answer */}
              <div className={`rounded-xl border ${a.border} ${a.bgSofter} p-4`}>
                <p className={`flex items-center gap-2 text-xs font-bold ${a.text}`}>
                  <Quote className="size-3.5" />
                  {fieldLabels.quickAnswer}
                </p>
                <p
                  dir={q.hasFa ? undefined : q.lang === "en" ? "ltr" : undefined}
                  className="mt-2 text-start text-sm leading-relaxed text-ink-main"
                >
                  {pick(q.quickAnswer, locale)}
                </p>
              </div>

              {/* imported question code */}
              {q.questionCode && (
                <pre
                  dir="ltr"
                  className="max-w-full overflow-x-auto rounded-xl border border-line bg-[#0c1018] px-3.5 py-3 text-start font-mono text-[12px] leading-relaxed text-slate-200 sm:px-4"
                >
                  {q.questionCode}
                </pre>
              )}

              {/* imported full answer */}
              {q.answerMd &&
                (() => {
                  const faBody = locale === "fa" && q.answerMdFa;
                  const body = faBody ? q.answerMdFa! : q.answerMd!;
                  return (
                    <div className="min-w-0 rounded-xl border border-line bg-subtle/50 p-3.5 sm:p-4">
                      <p className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                        <ListOrdered className="size-3.5 shrink-0" />
                        {locale === "fa" ? "پاسخ کامل" : "Full answer"}
                        <span className="rounded border border-line bg-card px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                          {faBody ? "FA" : "EN"}
                        </span>
                      </p>
                      <div className="mt-2.5 min-w-0" dir={faBody ? "rtl" : "ltr"}>
                        <Md md={body} />
                      </div>
                    </div>
                  );
                })()}

              {/* step-by-step */}
              {q.steps.length > 0 && (
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                    <ListOrdered className="size-3.5 shrink-0" />
                    {fieldLabels.stepByStep}
                  </p>
                  <ol className="relative mt-3 space-y-4 ps-6">
                    <span aria-hidden className="absolute inset-y-2 start-[10px] w-px bg-line" />
                    {q.steps.map((step, si) => (
                      <li key={si} className="relative min-w-0">
                        <span
                          className={`absolute -start-6 top-1 flex size-5 items-center justify-center rounded-full border border-line-strong bg-card font-mono text-[10px] font-bold ${a.text}`}
                        >
                          {toLocaleNumber(si + 1, locale)}
                        </span>
                        <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-ink-main">
                          {pick(step.title, locale)}
                          {step.deepDive && <DiveMarker diveId={step.deepDive} compact />}
                        </p>
                        <p className="mt-1 break-words text-sm leading-relaxed text-ink-body">
                          {pick(step.detail, locale)}
                        </p>
                        {step.deepDive && <DiveMarker diveId={step.deepDive} />}
                        {step.code && (
                          <pre
                            dir="ltr"
                            className="mt-2 max-w-full overflow-x-auto rounded-lg border border-line bg-[#0c1018] px-3 py-2 text-start font-mono text-xs text-slate-200"
                          >
                            {step.code}
                          </pre>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* vocabulary cards */}
              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                  <BookMarked className="size-3.5" />
                  {ui.vocab}
                </p>
                {vocabList.length === 0 ? (
                  <p className="mt-2 text-xs text-ink-muted">{ui.noVocab}</p>
                ) : (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {vocabList.map((t) => (
                        <button
                          key={t!.term}
                          type="button"
                          onClick={() => setOpenVocab(openVocab === t!.term ? null : t!.term)}
                          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                            openVocab === t!.term
                              ? `${a.bgSoft} ${a.text} ${a.border}`
                              : "border-line bg-subtle text-ink-body hover:border-line-strong hover:text-ink-main"
                          }`}
                        >
                          {t!.term}
                        </button>
                      ))}
                    </div>
                    <AnimatePresence initial={false}>
                      {openVocab &&
                        (() => {
                          const t = termIndex.get(openVocab);
                          if (!t) return null;
                          return (
                            <motion.div
                              key={t.term}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className={`rounded-xl border ${a.border} bg-subtle/70 p-4`}>
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <span
                                    dir="ltr"
                                    className="min-w-0 break-words text-start font-mono text-sm font-bold text-ink-main"
                                  >
                                    {t.term}
                                  </span>
                                  {locale === "fa" && (
                                    <span className={`text-sm font-bold ${a.text}`}>{t.fa}</span>
                                  )}
                                </div>
                                <p className="mt-2 text-[13px] leading-relaxed text-ink-body">
                                  {pick(t.definition, locale)}
                                </p>
                                {t.analogy && (
                                  <p className="mt-2 flex items-start gap-2 border-s-2 border-line-strong ps-3 text-xs leading-relaxed text-ink-muted">
                                    <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                    <span>{pick(t.analogy, locale)}</span>
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          );
                        })()}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* standalone deep-dives */}
              {diveIds.filter((id) => !q.steps.some((s) => s.deepDive === id)).length > 0 && (
                <div>
                  <p className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                    <Telescope className="size-3.5" />
                    {ui.dive}
                  </p>
                  <div className="mt-2 space-y-2">
                    {diveIds
                      .filter((id) => !q.steps.some((s) => s.deepDive === id))
                      .map((id) => (
                        <div key={id}>
                          <DiveMarker diveId={id} />
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* explainer */}
              {q.visual && q.visual !== "none" && (
                <ExplainerFrame title={fieldLabels.visualExplainer} accent={accent}>
                  <Explainer kind={q.visual} />
                </ExplainerFrame>
              )}

              {/* code */}
              {q.codeExample && (
                <div>
                  <p className="mb-2 text-xs font-bold text-ink-muted">
                    {fieldLabels.codeExample}
                  </p>
                  <CodeBlock
                    code={q.codeExample.code}
                    language={q.codeExample.language}
                    caption={pick(q.codeExample.caption, locale)}
                  />
                </div>
              )}

              {/* follow-ups */}
              {q.followUps && q.followUps.length > 0 && (
                <div className="rounded-xl border border-line bg-subtle/60 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                    <GitBranch className="size-3.5" />
                    {fieldLabels.followUps}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {q.followUps.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-sm text-ink-body">
                        <span className={`mt-2 size-1.5 shrink-0 rounded-full ${a.solid}`} />
                        <span>{pick(f, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* provenance + verification sources */}
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                {q.source && (
                  <span className="text-[11px] text-ink-muted">
                    {locale === "fa" ? "منبع سوال:" : "question source:"} {q.source}
                  </span>
                )}
                {(q.sources ?? []).length > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="size-3.5" />
                    {locale === "fa" ? "بررسی با منبع رسمی:" : "verify with official source:"}
                  </span>
                )}
                {(q.sources ?? []).map((u) => (
                  <a
                    key={u}
                    href={u}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-line bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-body transition hover:border-line-strong hover:text-brand"
                  >
                    {new URL(u).hostname.replace("www.", "")}
                    <ExternalLink className="size-3" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
