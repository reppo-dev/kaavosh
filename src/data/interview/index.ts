import type { InterviewField, InterviewQuestion } from "../schema";
import { glossaryTerms } from "../glossary";
import { frontendInterview } from "./frontend";
import { backendInterview } from "./backend";
import { devopsInterview } from "./devops-cloud";
import { aiMlInterview } from "./ai-ml";
import { cybersecurityInterview } from "./cybersecurity";
import { qaTestingInterview } from "./qa-testing";
import { dataEngineeringInterview } from "./data-engineering";
import { systemsOsInterview } from "./systems-os";
import { gameDevInterview } from "./game-dev";
import { embeddedIotInterview } from "./embedded-iot";
import { blockchainWeb3Interview } from "./blockchain-web3";
import { pythonInterview } from "./python";
import { golangInterview } from "./golang";
import { javaSpringInterview } from "./java-spring";
import { csharpDotnetInterview } from "./csharp-dotnet";
import {
  extraCybersecurityQuestions,
  extraFrontendQuestions,
  extraDevopsQuestions,
} from "./extra-existing-1";
import {
  extraBackendQuestions,
  extraAiMlQuestions,
  extraSystemDesignQuestions,
  extraMobileQuestions,
} from "./extra-existing-2";
import {
  extraQaTestingQuestions,
  extraDataEngineeringQuestions,
} from "./deepen-new-1";
import {
  extraSystemsOsQuestions,
  extraGameDevQuestions,
} from "./deepen-new-2";

/**
 * DATA FILE — Interview fields registry. Consumed by: /interview hub page,
 * /interview/[field] pages (generateStaticParams), landing page stats.
 *
 * Two layers:
 *  1. Curated bilingual fields — hand-written questions with step-by-step fa/en answers,
 *     follow-ups, and verified sources (plus dedicated expansions filling topical gaps).
 *  2. The import bank (src/data/interview-bank/*.json): questions extracted,
 *     deduped, categorized and difficulty-sorted from open-source repos
 *     (greatfrontend, sudheerj, Devinterview-io, system-design-primer,
 *     tech-interview-handbook). Persian translations live in fa-bank/<slug>.json.
 */
import bankJsJson from "../interview-bank/javascript.json";
import bankReactJson from "../interview-bank/react.json";
import bankFrontendJson from "../interview-bank/frontend.json";
import bankBackendJson from "../interview-bank/backend.json";
import bankDevopsJson from "../interview-bank/devops-cloud.json";
import bankCyberJson from "../interview-bank/cybersecurity.json";
import bankAiMlJson from "../interview-bank/ai-ml.json";
import bankSdJson from "../interview-bank/system-design.json";
import bankBhJson from "../interview-bank/behavioral.json";
import bankAlgoJson from "../interview-bank/algorithms.json";
import bankMobileJson from "../interview-bank/mobile.json";

import faJsJson from "../interview-bank/fa-bank/javascript.json";
import faReactJson from "../interview-bank/fa-bank/react.json";
import faFrontendJson from "../interview-bank/fa-bank/frontend.json";
import faBackendJson from "../interview-bank/fa-bank/backend.json";
import faDevopsJson from "../interview-bank/fa-bank/devops-cloud.json";
import faCyberJson from "../interview-bank/fa-bank/cybersecurity.json";
import faAiMlJson from "../interview-bank/fa-bank/ai-ml.json";
import faSdJson from "../interview-bank/fa-bank/system-design.json";
import faBhJson from "../interview-bank/fa-bank/behavioral.json";
import faAlgoJson from "../interview-bank/fa-bank/algorithms.json";
import faMobileJson from "../interview-bank/fa-bank/mobile.json";

type BankFile = { meta: Omit<InterviewField, "questions">; questions: InterviewQuestion[] };

const bankBySlug: Record<string, BankFile> = {
  javascript: bankJsJson as unknown as BankFile,
  react: bankReactJson as unknown as BankFile,
  frontend: bankFrontendJson as unknown as BankFile,
  backend: bankBackendJson as unknown as BankFile,
  "devops-cloud": bankDevopsJson as unknown as BankFile,
  cybersecurity: bankCyberJson as unknown as BankFile,
  "ai-ml": bankAiMlJson as unknown as BankFile,
  "system-design": bankSdJson as unknown as BankFile,
  behavioral: bankBhJson as unknown as BankFile,
  algorithms: bankAlgoJson as unknown as BankFile,
  mobile: bankMobileJson as unknown as BankFile,
};

const curatedBySlug: Record<string, InterviewField> = {
  frontend: frontendInterview,
  backend: backendInterview,
  "devops-cloud": devopsInterview,
  "ai-ml": aiMlInterview,
  cybersecurity: cybersecurityInterview,
  "qa-testing": qaTestingInterview,
  "data-engineering": dataEngineeringInterview,
  "systems-os": systemsOsInterview,
  "game-dev": gameDevInterview,
  "embedded-iot": embeddedIotInterview,
  "blockchain-web3": blockchainWeb3Interview,
  python: pythonInterview,
  golang: golangInterview,
  "java-spring": javaSpringInterview,
  "csharp-dotnet": csharpDotnetInterview,
};

const extraCuratedBySlug: Record<string, InterviewQuestion[]> = {
  cybersecurity: extraCybersecurityQuestions,
  frontend: extraFrontendQuestions,
  "devops-cloud": extraDevopsQuestions,
  backend: extraBackendQuestions,
  "ai-ml": extraAiMlQuestions,
  "system-design": extraSystemDesignQuestions,
  mobile: extraMobileQuestions,
  "qa-testing": extraQaTestingQuestions,
  "data-engineering": extraDataEngineeringQuestions,
  "systems-os": extraSystemsOsQuestions,
  "game-dev": extraGameDevQuestions,
};

const RANK = { junior: 0, mid: 1, senior: 2 } as const;
const byDifficulty = (qs: InterviewQuestion[]) =>
  [...qs].sort((a, b) => RANK[a.difficulty] - RANK[b.difficulty]);

/** Persian overrides for bank questions: fa-bank/<slug>.json = [{en, q, qa, am}] */
const normKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
type FaEntry = { en: string; q: string; qa?: string; am?: string };

const faBySlug: Record<string, FaEntry[]> = {
  javascript: faJsJson as FaEntry[],
  react: faReactJson as FaEntry[],
  frontend: faFrontendJson as FaEntry[],
  backend: faBackendJson as FaEntry[],
  "devops-cloud": faDevopsJson as FaEntry[],
  cybersecurity: faCyberJson as FaEntry[],
  "ai-ml": faAiMlJson as FaEntry[],
  "system-design": faSdJson as FaEntry[],
  behavioral: faBhJson as FaEntry[],
  algorithms: faAlgoJson as FaEntry[],
  mobile: faMobileJson as FaEntry[],
};

function loadFaBank(slug: string): Record<string, FaEntry> {
  const map: Record<string, FaEntry> = {};
  const arr = faBySlug[slug];
  if (!arr) return map;
  for (const e of arr) map[normKey(e.en)] = e;
  return map;
}

function applyFa(slug: string, qs: InterviewQuestion[]): InterviewQuestion[] {
  const fa = loadFaBank(slug);
  if (!Object.keys(fa).length) return qs;
  return qs.map((q) => {
    const o = fa[normKey(q.question.en)];
    if (!o) return q;
    return {
      ...q,
      question: { fa: o.q, en: q.question.en },
      quickAnswer: o.qa ? { fa: o.qa, en: q.quickAnswer.en } : q.quickAnswer,
      answerMdFa: o.am || undefined,
      hasFa: true,
    };
  });
}

function dedupeQuestions(qs: InterviewQuestion[]): InterviewQuestion[] {
  const seen = new Set<string>();
  const out: InterviewQuestion[] = [];
  for (const q of qs) {
    const k = normKey(q.question.en);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(q);
  }
  return out;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const vocabMatchers = glossaryTerms
  .map((g) => {
    const candidates = new Set<string>();
    const main = g.term.replace(/\s*\([^)]*\)/g, "").trim();
    if (main.length >= 3) candidates.add(main);
    const paren = g.term.match(/\(([^)]+)\)/)?.[1]?.trim();
    if (paren && paren.length >= 3) candidates.add(paren);
    for (const part of main.split(/\s+(?:vs|&)\s+/i)) {
      if (part.trim().length >= 4) candidates.add(part.trim());
    }
    const regexes = [...candidates].map(
      (c) => new RegExp(`(?<![a-z0-9])${escapeRegex(c)}(?![a-z0-9])`, "i"),
    );
    return { term: g.term, weight: main.length, regexes };
  })
  .sort((a, b) => b.weight - a.weight);

function enrichVocab(qs: InterviewQuestion[]): InterviewQuestion[] {
  return qs.map((q) => {
    if (q.vocab && q.vocab.length > 0) return q;
    const haystack = `${q.question.en} ${q.quickAnswer.en} ${q.tags.join(" ")}`;
    const matched: string[] = [];
    for (const m of vocabMatchers) {
      if (m.regexes.some((rx) => rx.test(haystack))) {
        matched.push(m.term);
        if (matched.length >= 4) break;
      }
    }
    return matched.length > 0 ? { ...q, vocab: matched } : q;
  });
}

const SLUG_ORDER = [
  "frontend",
  "backend",
  "javascript",
  "react",
  "python",
  "golang",
  "java-spring",
  "csharp-dotnet",
  "devops-cloud",
  "cybersecurity",
  "ai-ml",
  "data-engineering",
  "qa-testing",
  "systems-os",
  "embedded-iot",
  "blockchain-web3",
  "game-dev",
  "system-design",
  "algorithms",
  "mobile",
  "behavioral",
];

export const interviewFields: InterviewField[] = SLUG_ORDER.map((slug) => {
  const curated = curatedBySlug[slug];
  const extra = extraCuratedBySlug[slug] ?? [];
  const bank = bankBySlug[slug];
  const meta = (curated ?? bank.meta) as Omit<InterviewField, "questions">;
  return {
    ...meta,
    slug,
    questions: enrichVocab(
      byDifficulty(
        dedupeQuestions([
          ...(curated?.questions ?? []),
          ...extra,
          ...applyFa(slug, bank?.questions ?? []),
        ]),
      ),
    ),
  };
});

export function getFieldBySlug(slug: string): InterviewField | undefined {
  return interviewFields.find((f) => f.slug === slug);
}
