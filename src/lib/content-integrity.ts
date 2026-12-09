import type {
  GlossaryCategory,
  GlossaryTerm,
  InterviewField,
  LearningPath,
} from "../data/schema";

/**
 * PURE LOGIC — Content deduplication & schema integrity validator.
 * Used by unit tests (node:test) to guarantee zero duplicate questions,
 * zero broken glossary/vocab links, and complete bilingual (fa/en) coverage.
 */

export function normalizeKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "in",
  "of",
  "to",
  "for",
  "and",
  "or",
  "on",
  "with",
  "by",
  "how",
  "what",
  "why",
  "when",
  "where",
  "do",
  "does",
  "can",
  "you",
  "your",
  "explain",
  "describe",
  "difference",
  "between",
]);

export function significantTokens(text: string): Set<string> {
  const words = normalizeKey(text).split(" ").filter(Boolean);
  const filtered = words.filter((w) => w.length > 1 && !STOP_WORDS.has(w));
  return new Set(filtered.length >= 2 ? filtered : words);
}

export function tokenJaccard(a: string, b: string): number {
  const A = significantTokens(a);
  const B = significantTokens(b);
  if (A.size === 0 && B.size === 0) return 1;
  if (A.size === 0 || B.size === 0) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}

export interface DuplicateHit {
  type: "exact" | "near";
  fieldA: string;
  idA: string;
  questionA: string;
  fieldB: string;
  idB: string;
  questionB: string;
  score: number;
}

/**
 * Checks all interview questions across all fields for exact normalized key duplicates
 * and high-similarity near-duplicates (default threshold 0.85 within the same field).
 */
export function findQuestionDuplicates(
  fields: InterviewField[],
  sameFieldNearThreshold = 0.85,
): DuplicateHit[] {
  const hits: DuplicateHit[] = [];
  const exactMap = new Map<string, { field: string; id: string; q: string }>();

  for (const field of fields) {
    const fieldItems: { id: string; q: string; norm: string }[] = [];
    for (const q of field.questions) {
      const k = normalizeKey(q.question.en);
      const prev = exactMap.get(k);
      if (prev) {
        hits.push({
          type: "exact",
          fieldA: prev.field,
          idA: prev.id,
          questionA: prev.q,
          fieldB: field.slug,
          idB: q.id,
          questionB: q.question.en,
          score: 1,
        });
      } else {
        exactMap.set(k, { field: field.slug, id: q.id, q: q.question.en });
      }

      if (sameFieldNearThreshold < 1 && k.split(" ").length >= 4) {
        for (const item of fieldItems) {
          if (item.norm === k) continue;
          const score = tokenJaccard(q.question.en, item.q);
          if (score >= sameFieldNearThreshold) {
            hits.push({
              type: "near",
              fieldA: field.slug,
              idA: item.id,
              questionA: item.q,
              fieldB: field.slug,
              idB: q.id,
              questionB: q.question.en,
              score,
            });
          }
        }
      }
      fieldItems.push({ id: q.id, q: q.question.en, norm: k });
    }
  }
  return hits;
}

export interface GlossaryValidationResult {
  duplicateTerms: string[];
  invalidCategories: { term: string; category: string }[];
  brokenRelatedLinks: { term: string; target: string }[];
  missingLocalization: string[];
}

export function validateGlossaryIntegrity(
  terms: GlossaryTerm[],
  categories: GlossaryCategory[],
): GlossaryValidationResult {
  const catIds = new Set(categories.map((c) => c.id));
  const seen = new Set<string>();
  const duplicateTerms: string[] = [];
  const invalidCategories: { term: string; category: string }[] = [];
  const brokenRelatedLinks: { term: string; target: string }[] = [];
  const missingLocalization: string[] = [];

  for (const t of terms) {
    if (seen.has(t.term)) duplicateTerms.push(t.term);
    seen.add(t.term);

    if (!catIds.has(t.category)) {
      invalidCategories.push({ term: t.term, category: t.category });
    }
    if (
      !t.term.trim() ||
      !t.fa.trim() ||
      !t.definition.fa.trim() ||
      !t.definition.en.trim()
    ) {
      missingLocalization.push(t.term || "(empty)");
    }
  }

  for (const t of terms) {
    for (const rel of t.related) {
      if (!seen.has(rel)) {
        brokenRelatedLinks.push({ term: t.term, target: rel });
      }
    }
  }

  return {
    duplicateTerms,
    invalidCategories,
    brokenRelatedLinks,
    missingLocalization,
  };
}

export interface InterviewValidationResult {
  duplicateFieldSlugs: string[];
  duplicateQuestionIds: { field: string; id: string }[];
  missingLocalization: { field: string; id: string }[];
  brokenVocabRefs: { field: string; id: string; vocab: string }[];
  invalidVisuals: { field: string; id: string; visual: string }[];
}

export function validateInterviewIntegrity(
  fields: InterviewField[],
  glossaryTermSet: Set<string>,
  validVisuals: Set<string>,
): InterviewValidationResult {
  const fieldSlugs = new Set<string>();
  const duplicateFieldSlugs: string[] = [];
  const duplicateQuestionIds: { field: string; id: string }[] = [];
  const missingLocalization: { field: string; id: string }[] = [];
  const brokenVocabRefs: { field: string; id: string; vocab: string }[] = [];
  const invalidVisuals: { field: string; id: string; visual: string }[] = [];

  for (const f of fields) {
    if (fieldSlugs.has(f.slug)) duplicateFieldSlugs.push(f.slug);
    fieldSlugs.add(f.slug);

    const qIds = new Set<string>();
    for (const q of f.questions) {
      if (qIds.has(q.id)) duplicateQuestionIds.push({ field: f.slug, id: q.id });
      qIds.add(q.id);

      if (
        !q.question.fa.trim() ||
        !q.question.en.trim() ||
        !q.quickAnswer.fa.trim() ||
        !q.quickAnswer.en.trim()
      ) {
        missingLocalization.push({ field: f.slug, id: q.id });
      }

      if (q.visual && !validVisuals.has(q.visual)) {
        invalidVisuals.push({ field: f.slug, id: q.id, visual: q.visual });
      }

      for (const v of q.vocab ?? []) {
        if (!glossaryTermSet.has(v)) {
          brokenVocabRefs.push({ field: f.slug, id: q.id, vocab: v });
        }
      }
    }
  }

  return {
    duplicateFieldSlugs,
    duplicateQuestionIds,
    missingLocalization,
    brokenVocabRefs,
    invalidVisuals,
  };
}

export interface PathValidationResult {
  duplicateSlugs: string[];
  invalidStageCount: { slug: string; count: number }[];
  invalidVisuals: { slug: string; stageId: string; visual: string }[];
  invalidUrls: { slug: string; stageId: string; url: string }[];
  missingLocalization: { slug: string; stageId?: string }[];
}

export function validatePathsIntegrity(
  paths: LearningPath[],
  validVisuals: Set<string>,
): PathValidationResult {
  const slugs = new Set<string>();
  const duplicateSlugs: string[] = [];
  const invalidStageCount: { slug: string; count: number }[] = [];
  const invalidVisuals: { slug: string; stageId: string; visual: string }[] = [];
  const invalidUrls: { slug: string; stageId: string; url: string }[] = [];
  const missingLocalization: { slug: string; stageId?: string }[] = [];

  for (const p of paths) {
    if (slugs.has(p.slug)) duplicateSlugs.push(p.slug);
    slugs.add(p.slug);

    if (!p.title.fa.trim() || !p.title.en.trim() || !p.description.fa.trim() || !p.description.en.trim()) {
      missingLocalization.push({ slug: p.slug });
    }
    if (p.stages.length !== 5) {
      invalidStageCount.push({ slug: p.slug, count: p.stages.length });
    }

    for (const s of p.stages) {
      if (!s.title.fa.trim() || !s.title.en.trim() || !s.summary.fa.trim() || !s.summary.en.trim()) {
        missingLocalization.push({ slug: p.slug, stageId: s.id });
      }
      if (!validVisuals.has(s.visual)) {
        invalidVisuals.push({ slug: p.slug, stageId: s.id, visual: s.visual });
      }
      for (const r of s.resources) {
        if (!/^https:\/\/[^\s]+$/.test(r.url)) {
          invalidUrls.push({ slug: p.slug, stageId: s.id, url: r.url });
        }
      }
    }
  }

  return {
    duplicateSlugs,
    invalidStageCount,
    invalidVisuals,
    invalidUrls,
    missingLocalization,
  };
}
