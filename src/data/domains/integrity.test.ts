import test from "node:test";
import assert from "node:assert/strict";
import {
  domainBundles,
  getAggregatedLiveMetrics,
  getAllLiveBundles,
  getBundleMetrics,
  getDomainBundle,
  getGlobalTermIndex,
} from "./bundles";
import { knowledgeDomains } from "./index";
import { explainerMeta } from "../explainers";

test("live domains and bundles stay in exact sync", () => {
  const liveDomains = knowledgeDomains.filter((d) => d.status === "live");
  assert.equal(liveDomains.length, 9, "Expected all 9 domains (programming through engineering) to be live");

  for (const domain of liveDomains) {
    const bundle = getDomainBundle(domain.slug);
    assert.ok(bundle, `Missing bundle for live domain: ${domain.slug}`);
    assert.deepEqual(domain.metrics, getBundleMetrics(bundle));
  }

  const agg = getAggregatedLiveMetrics();
  const manualSum = getAllLiveBundles().reduce(
    (acc, b) => {
      const m = getBundleMetrics(b);
      return {
        glossaryCount: acc.glossaryCount + m.glossaryCount,
        pathsCount: acc.pathsCount + m.pathsCount,
        questionsCount: acc.questionsCount + m.questionsCount,
        explainersCount: acc.explainersCount + m.explainersCount,
      };
    },
    { glossaryCount: 0, pathsCount: 0, questionsCount: 0, explainersCount: 0 },
  );
  assert.deepEqual(agg, manualSum);
});

test("sports domain meets full encyclopedic targets", () => {
  const sports = domainBundles.sports;
  assert.ok(sports, "sports bundle must exist");
  const metrics = getBundleMetrics(sports);

  assert.ok(
    metrics.glossaryCount >= 220,
    `Expected >= 220 sports terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 sports learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 sports real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 sports interactive explainers");
  assert.equal(sports.enableSpotlightFilter, true);

  for (const path of sports.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("finance domain meets full encyclopedic targets and educational disclaimer", () => {
  const financeDomain = knowledgeDomains.find((d) => d.slug === "finance");
  assert.ok(financeDomain, "finance domain entry must exist");
  assert.equal(financeDomain.status, "live");
  assert.equal(financeDomain.disclaimerKind, "financial");

  const finance = domainBundles.finance;
  assert.ok(finance, "finance bundle must exist");
  const metrics = getBundleMetrics(finance);

  assert.ok(
    metrics.glossaryCount >= 210,
    `Expected >= 210 finance terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 finance learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 finance real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 finance interactive explainers");
  assert.equal(finance.enableSpotlightFilter, true);
  assert.ok(finance.spotlightFilterLabel?.fa && finance.spotlightFilterLabel?.en);
  assert.ok(finance.spotlightBadgeLabel?.fa && finance.spotlightBadgeLabel?.en);

  for (const path of finance.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("medicine domain meets full encyclopedic targets and medical disclaimer", () => {
  const medicineDomain = knowledgeDomains.find((d) => d.slug === "medicine");
  assert.ok(medicineDomain, "medicine domain entry must exist");
  assert.equal(medicineDomain.status, "live");
  assert.equal(medicineDomain.disclaimerKind, "medical");

  const medicine = domainBundles.medicine;
  assert.ok(medicine, "medicine bundle must exist");
  const metrics = getBundleMetrics(medicine);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 medicine terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 medicine learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 medicine real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 medicine interactive explainers");
  assert.equal(medicine.enableSpotlightFilter, true);
  assert.ok(medicine.spotlightFilterLabel?.fa && medicine.spotlightFilterLabel?.en);
  assert.ok(medicine.spotlightBadgeLabel?.fa && medicine.spotlightBadgeLabel?.en);

  for (const path of medicine.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("design domain meets full encyclopedic targets", () => {
  const designDomain = knowledgeDomains.find((d) => d.slug === "design");
  assert.ok(designDomain, "design domain entry must exist");
  assert.equal(designDomain.status, "live");

  const design = domainBundles.design;
  assert.ok(design, "design bundle must exist");
  const metrics = getBundleMetrics(design);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 design terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 design learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 design real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 design interactive explainers");
  assert.equal(design.enableSpotlightFilter, true);
  assert.ok(design.spotlightFilterLabel?.fa && design.spotlightFilterLabel?.en);
  assert.ok(design.spotlightBadgeLabel?.fa && design.spotlightBadgeLabel?.en);

  for (const path of design.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("business domain meets full encyclopedic targets and legal disclaimer", () => {
  const businessDomain = knowledgeDomains.find((d) => d.slug === "business");
  assert.ok(businessDomain, "business domain entry must exist");
  assert.equal(businessDomain.status, "live");
  assert.equal(businessDomain.disclaimerKind, "legal");

  const business = domainBundles.business;
  assert.ok(business, "business bundle must exist");
  const metrics = getBundleMetrics(business);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 business terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 business learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 business real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 business interactive explainers");
  assert.equal(business.enableSpotlightFilter, true);
  assert.ok(business.spotlightFilterLabel?.fa && business.spotlightFilterLabel?.en);
  assert.ok(business.spotlightBadgeLabel?.fa && business.spotlightBadgeLabel?.en);

  for (const path of business.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("culinary domain meets full encyclopedic targets", () => {
  const culinaryDomain = knowledgeDomains.find((d) => d.slug === "culinary");
  assert.ok(culinaryDomain, "culinary domain entry must exist");
  assert.equal(culinaryDomain.status, "live");
  assert.equal(culinaryDomain.disclaimerKind, undefined);

  const culinary = domainBundles.culinary;
  assert.ok(culinary, "culinary bundle must exist");
  const metrics = getBundleMetrics(culinary);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 culinary terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 culinary learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 culinary real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 culinary interactive explainers");
  assert.equal(culinary.enableSpotlightFilter, true);
  assert.ok(culinary.spotlightFilterLabel?.fa && culinary.spotlightFilterLabel?.en);
  assert.ok(culinary.spotlightBadgeLabel?.fa && culinary.spotlightBadgeLabel?.en);

  for (const path of culinary.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("music domain meets full encyclopedic targets", () => {
  const musicDomain = knowledgeDomains.find((d) => d.slug === "music");
  assert.ok(musicDomain, "music domain entry must exist");
  assert.equal(musicDomain.status, "live");
  assert.equal(musicDomain.disclaimerKind, undefined);

  const music = domainBundles.music;
  assert.ok(music, "music bundle must exist");
  const metrics = getBundleMetrics(music);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 music terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 music learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 music real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 music interactive explainers");
  assert.equal(music.enableSpotlightFilter, true);
  assert.ok(music.spotlightFilterLabel?.fa && music.spotlightFilterLabel?.en);
  assert.ok(music.spotlightBadgeLabel?.fa && music.spotlightBadgeLabel?.en);

  for (const path of music.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("engineering domain meets full encyclopedic targets", () => {
  const engineeringDomain = knowledgeDomains.find((d) => d.slug === "engineering");
  assert.ok(engineeringDomain, "engineering domain entry must exist");
  assert.equal(engineeringDomain.status, "live");
  assert.equal(engineeringDomain.disclaimerKind, undefined);

  const engineering = domainBundles.engineering;
  assert.ok(engineering, "engineering bundle must exist");
  const metrics = getBundleMetrics(engineering);

  assert.ok(
    metrics.glossaryCount >= 215,
    `Expected >= 215 engineering terms, got ${metrics.glossaryCount}`,
  );
  assert.equal(metrics.pathsCount, 8, "Expected 8 engineering learning paths");
  assert.equal(metrics.questionsCount, 120, "Expected 120 engineering real questions");
  assert.equal(metrics.explainersCount, 8, "Expected 8 engineering interactive explainers");
  assert.equal(engineering.enableSpotlightFilter, true);
  assert.ok(engineering.spotlightFilterLabel?.fa && engineering.spotlightFilterLabel?.en);
  assert.ok(engineering.spotlightBadgeLabel?.fa && engineering.spotlightBadgeLabel?.en);

  for (const path of engineering.learningPaths) {
    assert.equal(
      path.stages.length,
      5,
      `Path ${path.slug} should have 5 stages, got ${path.stages.length}`,
    );
    for (const stage of path.stages) {
      assert.ok(
        stage.visual in explainerMeta,
        `Invalid visual "${stage.visual}" on stage ${stage.id}`,
      );
      for (const res of stage.resources) {
        assert.ok(
          res.url.startsWith("https://"),
          `Resource URL must be https on stage ${stage.id}: ${res.url}`,
        );
      }
    }
  }
});

test("glossary integrity: unique terms, valid categories, and valid related keys", () => {
  for (const bundle of getAllLiveBundles()) {
    const categoryIds = new Set(bundle.glossaryCategories.map((c) => c.id));
    const termSet = new Set<string>();

    for (const entry of bundle.glossaryTerms) {
      assert.ok(
        !termSet.has(entry.term),
        `Duplicate glossary term "${entry.term}" in domain "${bundle.domainSlug}"`,
      );
      termSet.add(entry.term);
      assert.ok(
        categoryIds.has(entry.category),
        `Unknown category "${entry.category}" on term "${entry.term}" in "${bundle.domainSlug}"`,
      );
      assert.ok(entry.fa.trim().length > 0, `Missing Persian title on "${entry.term}"`);
      assert.ok(entry.definition.fa.trim().length > 0, `Missing fa definition on "${entry.term}"`);
      assert.ok(entry.definition.en.trim().length > 0, `Missing en definition on "${entry.term}"`);
    }

    if (
      bundle.domainSlug === "sports" ||
      bundle.domainSlug === "finance" ||
      bundle.domainSlug === "medicine" ||
      bundle.domainSlug === "design" ||
      bundle.domainSlug === "business" ||
      bundle.domainSlug === "culinary" ||
      bundle.domainSlug === "music" ||
      bundle.domainSlug === "engineering"
    ) {
      const brokenRelated: string[] = [];
      for (const entry of bundle.glossaryTerms) {
        for (const rel of entry.related) {
          if (!termSet.has(rel)) {
            brokenRelated.push(`${entry.term} -> ${rel}`);
          }
        }
      }
      assert.deepEqual(
        brokenRelated,
        [],
        `Broken related term links in ${bundle.domainSlug} glossary: ${brokenRelated.join(", ")}`,
      );
    }
  }
});

test("sports questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const sports = domainBundles.sports;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(sports.questionFields.length, 8);

  for (const field of sports.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in sports questions: ${missingVocab.join(", ")}`,
  );
});

test("finance questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const finance = domainBundles.finance;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(finance.questionFields.length, 8);

  for (const field of finance.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in finance questions: ${missingVocab.join(", ")}`,
  );
});

test("medicine questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const medicine = domainBundles.medicine;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(medicine.questionFields.length, 8);

  for (const field of medicine.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in medicine questions: ${missingVocab.join(", ")}`,
  );
});

test("design questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const design = domainBundles.design;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(design.questionFields.length, 8);

  for (const field of design.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in design questions: ${missingVocab.join(", ")}`,
  );
});

test("business questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const business = domainBundles.business;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(business.questionFields.length, 8);

  for (const field of business.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in business questions: ${missingVocab.join(", ")}`,
  );
});

test("culinary questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const culinary = domainBundles.culinary;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(culinary.questionFields.length, 8);

  for (const field of culinary.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in culinary questions: ${missingVocab.join(", ")}`,
  );
});

test("music questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const music = domainBundles.music;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(music.questionFields.length, 8);

  for (const field of music.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in music questions: ${missingVocab.join(", ")}`,
  );
});

test("engineering questions integrity: 8 tracks x 15 Qs, balanced difficulty, and 100% resolvable vocab", () => {
  const engineering = domainBundles.engineering;
  const globalIndex = getGlobalTermIndex();
  const seenIds = new Set<string>();
  const missingVocab: string[] = [];

  assert.equal(engineering.questionFields.length, 8);

  for (const field of engineering.questionFields) {
    assert.equal(
      field.questions.length,
      15,
      `Track ${field.slug} expected 15 questions, got ${field.questions.length}`,
    );

    const counts = { junior: 0, mid: 0, senior: 0 };
    for (const q of field.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenIds.add(q.id);
      counts[q.difficulty] += 1;

      if (q.visual) {
        assert.ok(
          q.visual in explainerMeta,
          `Invalid visual "${q.visual}" on question ${q.id}`,
        );
      }

      for (const v of q.vocab ?? []) {
        if (!globalIndex.has(v)) {
          missingVocab.push(`${q.id}: "${v}"`);
        }
      }
    }

    assert.deepEqual(
      counts,
      { junior: 5, mid: 5, senior: 5 },
      `Track ${field.slug} difficulty split should be 5/5/5`,
    );
  }

  assert.deepEqual(
    missingVocab,
    [],
    `Unresolved vocab keys in engineering questions: ${missingVocab.join(", ")}`,
  );
});

test("all explainer ids across bundles exist in explainerMeta", () => {
  for (const bundle of getAllLiveBundles()) {
    for (const id of bundle.explainerIds) {
      assert.ok(
        id in explainerMeta,
        `Explainer "${id}" in bundle "${bundle.domainSlug}" missing from explainerMeta`,
      );
    }
  }
});

test("stageNumber formats clean two-digit numbers in fa and en", async () => {
  const { stageNumber } = await import("../../lib/i18n-helpers");
  assert.equal(stageNumber(1, "fa"), "۰۱");
  assert.equal(stageNumber(5, "fa"), "۰۵");
  assert.equal(stageNumber(1, "en"), "01");
  assert.equal(stageNumber(10, "en"), "10");
});
