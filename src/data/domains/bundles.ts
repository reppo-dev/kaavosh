import type {
  DomainContentBundle,
  DomainPillarSummary,
  ExplainerGroupConfig,
  GlossaryTerm,
  VisualKind,
} from "../schema";
import { glossaryCategories, glossaryTerms } from "../glossary";
import { learningPaths } from "../paths";
import { interviewFields } from "../interview";
import { sportsBundle } from "../sports";
import { financeBundle } from "../finance";
import { medicineBundle } from "../medicine";
import { designBundle } from "../design";
import { businessBundle } from "../business";
import { culinaryBundle } from "../culinary";
import { musicBundle } from "../music";
import { engineeringBundle } from "../engineering";

/**
 * DATA FILE — Domain-Scoped Content Bundle Registry.
 * Maps every live domain slug to its dedicated 4-pillar content bundle:
 *  - Pillar 01: Glossary (terms + categories)
 *  - Pillar 02: Learning Paths (zero-to-ready roadmaps)
 *  - Pillar 03: Real Questions & Scenarios (tracks + Q&A)
 *  - Pillar 04: Visual Explainers (SVG ids + groups)
 *
 * Consumed by: /domains/[domain]/* routes, WorkspaceSidebar, QuickSearchDialog,
 * Landing Hero/Stats, QuestionCard global vocab lookup, and content-integrity tests.
 */

export const PROGRAMMING_EXPLAINER_GROUPS: ExplainerGroupConfig[] = [
  {
    id: "web-frontend",
    label: { fa: "وب و فرانت‌اند", en: "Web & Frontend" },
    accent: "cyan",
    ids: [
      "http-request",
      "react-render",
      "event-loop",
      "dom-render",
      "jsx-flow",
      "hooks-flow",
      "redux-flow",
      "promise-async",
      "scope-closure",
      "css-cascade",
    ],
  },
  {
    id: "backend-data",
    label: { fa: "بک‌اند و داده", en: "Backend & Data" },
    accent: "emerald",
    ids: [
      "auth-jwt",
      "sql-join",
      "sql-query",
      "cache-flow",
      "load-balance",
      "etl-pipeline",
      "message-queue",
    ],
  },
  {
    id: "algorithms",
    label: { fa: "الگوریتم و ساختمان داده", en: "Algorithms & DS" },
    accent: "violet",
    ids: [
      "binary-search",
      "sorting",
      "stack-queue",
      "hash-table",
      "linked-list",
      "graph-traversal",
      "memoization-dp",
      "trie",
      "heap-sift",
      "array-ops",
    ],
  },
  {
    id: "cloud-systems",
    label: { fa: "ابر، امنیت و سیستم", en: "Cloud, Security & OS" },
    accent: "amber",
    ids: [
      "git-flow",
      "docker-containers",
      "ci-cd-pipeline",
      "encryption",
      "k8s-cluster",
      "test-pyramid",
      "os-memory",
      "embedded-io",
      "blockchain-consensus",
    ],
  },
  {
    id: "ai-specialized",
    label: { fa: "هوش مصنوعی، موبایل و تخصصی", en: "AI, Mobile & Specialized" },
    accent: "rose",
    ids: [
      "ml-training",
      "llm-flow",
      "rag-pipeline",
      "mobile-lifecycle",
      "widget-tree",
      "game-loop",
      "star-method",
    ],
  },
];

export const PROGRAMMING_EXPLAINER_IDS: Exclude<VisualKind, "none">[] =
  PROGRAMMING_EXPLAINER_GROUPS.flatMap((g) => g.ids);

export const programmingBundle: DomainContentBundle = {
  domainSlug: "programming",
  glossaryTerms,
  glossaryCategories,
  learningPaths,
  questionFields: interviewFields,
  explainerIds: PROGRAMMING_EXPLAINER_IDS,
  explainerGroups: PROGRAMMING_EXPLAINER_GROUPS,
};

/** Registry of every live domain's 4-pillar content bundle. */
export const domainBundles: Record<string, DomainContentBundle> = {
  programming: programmingBundle,
  sports: sportsBundle,
  finance: financeBundle,
  medicine: medicineBundle,
  design: designBundle,
  business: businessBundle,
  culinary: culinaryBundle,
  music: musicBundle,
  engineering: engineeringBundle,
};

export function getDomainBundle(slug: string): DomainContentBundle | undefined {
  return domainBundles[slug];
}

export function getAllLiveBundles(): DomainContentBundle[] {
  return Object.values(domainBundles);
}

export function getBundleMetrics(bundle: DomainContentBundle): DomainPillarSummary {
  return {
    glossaryCount: bundle.glossaryTerms.length,
    pathsCount: bundle.learningPaths.length,
    questionsCount: bundle.questionFields.reduce(
      (sum, f) => sum + f.questions.length,
      0,
    ),
    explainersCount: bundle.explainerIds.length,
  };
}

export function getAggregatedLiveMetrics(): DomainPillarSummary {
  return getAllLiveBundles().reduce<DomainPillarSummary>(
    (acc, bundle) => {
      const m = getBundleMetrics(bundle);
      return {
        glossaryCount: acc.glossaryCount + m.glossaryCount,
        pathsCount: acc.pathsCount + m.pathsCount,
        questionsCount: acc.questionsCount + m.questionsCount,
        explainersCount: acc.explainersCount + m.explainersCount,
      };
    },
    { glossaryCount: 0, pathsCount: 0, questionsCount: 0, explainersCount: 0 },
  );
}

let cachedTermIndex: Map<string, GlossaryTerm> | null = null;

/** Combined term lookup across all live domains so QuestionCard resolves any vocab key. */
export function getGlobalTermIndex(): Map<string, GlossaryTerm> {
  if (!cachedTermIndex) {
    cachedTermIndex = new Map<string, GlossaryTerm>();
    for (const bundle of getAllLiveBundles()) {
      for (const term of bundle.glossaryTerms) {
        if (!cachedTermIndex.has(term.term)) {
          cachedTermIndex.set(term.term, term);
        }
      }
    }
  }
  return cachedTermIndex;
}
