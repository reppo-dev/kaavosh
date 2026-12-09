"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Clock, CheckCircle2, Lightbulb } from "lucide-react";
import { useLocale } from "next-intl";
import { Explainer } from "@/components/explainers/registry";
import { ExplainerFrame } from "@/components/ui/ExplainerFrame";
import { ResourceChip } from "@/components/ui/ResourceChip";
import { Chip } from "@/components/ui/Badge";
import { iconRegistry } from "@/components/icons/registry";
import { accents } from "@/lib/theme";
import { pick, stageNumber, type Locale } from "@/lib/i18n-helpers";
import type { LearningPath } from "@/data/schema";

/**
 * ROADMAP TIMELINE — vertical scroll-drawn track with alternating stage cards
 * adapted for Light & Dark editorial themes.
 * Consumed by: /paths/[slug] page.
 */
export function RoadmapTimeline({
  path,
  labels,
}: {
  path: LearningPath;
  labels: {
    stageLabel: string;
    ofLabel: string;
    duration: string;
    skills: string;
    resources: string;
    topics: string;
    typeDocs: string;
    typeVideo: string;
    typeCourse: string;
    typeBook: string;
    typeInteractive: string;
    typeRoadmap: string;
  };
}) {
  const locale = useLocale() as Locale;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.75"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const a = accents[path.accent];
  const Icon = iconRegistry[path.icon];

  const typeLabels: Record<string, string> = {
    docs: labels.typeDocs,
    video: labels.typeVideo,
    course: labels.typeCourse,
    book: labels.typeBook,
    interactive: labels.typeInteractive,
    roadmap: labels.typeRoadmap,
  };

  return (
    <div ref={ref} className="relative mt-10 sm:mt-12">
      {/* the road */}
      <div
        aria-hidden
        className="absolute top-0 bottom-0 start-[17px] w-1 rounded-full bg-line sm:start-[22px] md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: lineScale }}
        className={`absolute top-0 bottom-0 start-[17px] w-1 origin-top rounded-full bg-gradient-to-b ${a.gradient} sm:start-[22px] md:start-1/2 md:-translate-x-1/2 rtl:md:translate-x-1/2`}
      />

      <div className="grid gap-8 sm:gap-10 md:gap-14">
        {path.stages.map((stage, i) => {
          const firstSide = i % 2 === 0;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative min-w-0 ps-12 sm:ps-14 md:w-1/2 ${
                firstSide
                  ? "md:justify-self-start md:ps-0 md:pe-12"
                  : "md:justify-self-end md:ps-12 md:pe-0"
              }`}
            >
              {/* node on the line */}
              <span
                className={`absolute start-0 top-2 flex size-9 items-center justify-center rounded-xl border bg-card font-mono text-xs font-bold shadow-sm sm:size-11 sm:text-sm md:start-auto ${a.border} ${a.text} ${
                  firstSide ? "md:-end-[22px]" : "md:-start-[22px]"
                }`}
              >
                {stageNumber(i + 1, locale)}
              </span>

              <div className="min-w-0 rounded-2xl border border-line bg-card p-5 shadow-sm transition-colors hover:border-line-strong sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="break-words text-base font-bold text-ink-main sm:text-xl">
                    {pick(stage.title, locale)}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                    <Clock className="size-3.5 shrink-0" />
                    {pick(stage.duration, locale)}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-body">
                  {pick(stage.summary, locale)}
                </p>

                {/* topics */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stage.topics.map((topic) => (
                    <Chip key={topic}>
                      <span className="font-mono text-[11px]">{topic}</span>
                    </Chip>
                  ))}
                </div>

                {/* skills */}
                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink-muted">
                    <CheckCircle2 className={`size-3.5 shrink-0 ${a.text}`} />
                    {labels.skills}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {stage.skills.map((skill, si) => (
                      <li key={si} className="flex items-start gap-2 text-sm text-ink-body">
                        <span className={`mt-2 size-1.5 shrink-0 rounded-full ${a.solid}`} />
                        <span className="min-w-0 flex-1">{pick(skill, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* explainer */}
                {stage.visual !== "none" && (
                  <ExplainerFrame
                    className="mt-5"
                    title={labels.stageLabel + " " + stageNumber(i + 1, locale)}
                    caption={pick(stage.title, locale)}
                    accent={path.accent}
                  >
                    <Explainer kind={stage.visual} />
                  </ExplainerFrame>
                )}

                {/* resources */}
                <div className="mt-5">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink-muted">
                    <Lightbulb className={`size-3.5 shrink-0 ${a.text}`} />
                    {labels.resources}
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {stage.resources.map((r, ri) => (
                      <ResourceChip
                        key={ri}
                        title={r.title}
                        url={r.url}
                        type={r.type}
                        locale={locale}
                        typeLabel={typeLabels[r.type] ?? r.type}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* finish node */}
      <div className="relative mt-10 flex ps-12 sm:mt-12 sm:ps-14 md:justify-center md:ps-0">
        <span
          className={`inline-flex max-w-full items-center gap-2.5 rounded-xl border ${a.border} bg-card px-5 py-3 text-sm font-bold shadow-sm ${a.text}`}
        >
          <Icon className="size-5 shrink-0" />
          <span className="truncate">{pick(path.title, locale)} ✓</span>
        </span>
      </div>
    </div>
  );
}
