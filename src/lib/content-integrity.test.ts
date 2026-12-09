import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeKey,
  tokenJaccard,
  findQuestionDuplicates,
  validateGlossaryIntegrity,
  validateInterviewIntegrity,
  validatePathsIntegrity,
} from "./content-integrity";
import { interviewFields } from "../data/interview";
import { glossaryTerms, glossaryCategories } from "../data/glossary";
import { learningPaths } from "../data/paths";
import { explainerMeta } from "../data/explainers";
import { knowledgeDomains } from "../data/domains";
import { accents } from "./theme";

const validVisuals = new Set(Object.keys(explainerMeta));
const glossaryTermSet = new Set(glossaryTerms.map((t) => t.term));

test("normalizeKey and tokenJaccard catch paraphrased duplicates", () => {
  assert.equal(normalizeKey("What is `XSS` vs CSRF?"), "what is xss vs csrf");
  const sim = tokenJaccard(
    "What is the difference between SQL injection and XSS?",
    "Explain the difference between XSS and SQL injection",
  );
  assert.ok(sim >= 0.85, `Expected high Jaccard similarity, got ${sim}`);
});

test("interview bank has zero exact normalized duplicates across all fields", () => {
  const hits = findQuestionDuplicates(interviewFields, 1);
  assert.equal(
    hits.length,
    0,
    `Found exact duplicate questions:\n${hits
      .slice(0, 10)
      .map((h) => `${h.fieldA}:${h.idA} <-> ${h.fieldB}:${h.idB} (${h.questionA})`)
      .join("\n")}`,
  );
});

test("interview fields have unique slugs, unique IDs, bilingual text, valid visuals and valid vocab", () => {
  const res = validateInterviewIntegrity(
    interviewFields,
    glossaryTermSet,
    validVisuals,
  );
  assert.deepEqual(res.duplicateFieldSlugs, []);
  assert.deepEqual(res.duplicateQuestionIds, []);
  assert.deepEqual(res.missingLocalization, []);
  assert.deepEqual(res.invalidVisuals, []);
  assert.deepEqual(
    res.brokenVocabRefs.slice(0, 10),
    [],
    `Found broken vocab refs: ${JSON.stringify(res.brokenVocabRefs.slice(0, 10))}`,
  );
});

test("glossary has zero duplicates, valid categories, valid related links and bilingual definitions", () => {
  const res = validateGlossaryIntegrity(glossaryTerms, glossaryCategories);
  assert.deepEqual(res.duplicateTerms, []);
  assert.deepEqual(res.invalidCategories, []);
  assert.deepEqual(res.missingLocalization, []);
  assert.deepEqual(
    res.brokenRelatedLinks.slice(0, 10),
    [],
    `Found broken related links: ${JSON.stringify(res.brokenRelatedLinks.slice(0, 10))}`,
  );
});

test("learning paths have unique slugs, 5 valid stages each, valid visuals and HTTPS resource URLs", () => {
  const res = validatePathsIntegrity(learningPaths, validVisuals);
  assert.deepEqual(res.duplicateSlugs, []);
  assert.deepEqual(res.invalidStageCount, []);
  assert.deepEqual(res.invalidVisuals, []);
  assert.deepEqual(res.invalidUrls, []);
  assert.deepEqual(res.missingLocalization, []);
});

test("multi-domain registry has unique slugs, valid accents, complete bilingual copy, 3+ insider phrases, and 4 universal pillars", () => {
  assert.ok(knowledgeDomains.length >= 9, "Expected at least 9 registered knowledge domains");

  const slugs = new Set<string>();
  const validAccents = new Set(Object.keys(accents));
  const expectedPillarKeys = ["glossary", "paths", "questions", "explainers"];

  for (const d of knowledgeDomains) {
    assert.ok(!slugs.has(d.slug), `Duplicate domain slug: ${d.slug}`);
    slugs.add(d.slug);

    assert.ok(validAccents.has(d.accent), `Invalid accent ${d.accent} on ${d.slug}`);
    assert.ok(d.title.fa.trim() && d.title.en.trim(), `Missing title on ${d.slug}`);
    assert.ok(d.shortTitle.fa.trim() && d.shortTitle.en.trim(), `Missing shortTitle on ${d.slug}`);
    assert.ok(d.tagline.fa.trim() && d.tagline.en.trim(), `Missing tagline on ${d.slug}`);
    assert.ok(d.description.fa.trim() && d.description.en.trim(), `Missing description on ${d.slug}`);
    assert.ok(d.audience.fa.trim() && d.audience.en.trim(), `Missing audience on ${d.slug}`);
    assert.ok(d.subDisciplines.length >= 4, `Expected >=4 subDisciplines on ${d.slug}`);
    assert.ok(d.samplePhrases.length >= 3, `Expected >=3 samplePhrases on ${d.slug}`);

    for (const p of d.samplePhrases) {
      assert.ok(p.term.trim() && p.faTerm.trim(), `Missing term/faTerm in ${d.slug}`);
      assert.ok(p.plainMeaning.fa.trim() && p.plainMeaning.en.trim(), `Missing plainMeaning in ${d.slug}:${p.term}`);
      assert.ok(p.analogy.fa.trim() && p.analogy.en.trim(), `Missing analogy in ${d.slug}:${p.term}`);
      assert.ok(p.inConversation.fa.trim() && p.inConversation.en.trim(), `Missing inConversation in ${d.slug}:${p.term}`);
    }

    assert.equal(d.plannedPillars.length, 4, `Expected exactly 4 plannedPillars on ${d.slug}`);
    assert.deepEqual(
      d.plannedPillars.map((p) => p.key),
      expectedPillarKeys,
      `Planned pillars order/keys mismatch on ${d.slug}`,
    );
  }

  const prog = knowledgeDomains.find((d) => d.slug === "programming");
  assert.ok(prog && prog.status === "live", "Expected programming domain to be live");
  assert.equal(prog.metrics.glossaryCount, glossaryTerms.length);
  assert.equal(prog.metrics.pathsCount, learningPaths.length);
  assert.equal(
    prog.metrics.questionsCount,
    interviewFields.reduce((n, f) => n + f.questions.length, 0),
  );
  assert.equal(
    prog.metrics.explainersCount,
    Object.values(explainerMeta).filter((e) => e.id !== "none").length,
  );
});
