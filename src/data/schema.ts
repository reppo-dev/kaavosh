/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KAAVOSH — DATA SCHEMA (Single source of truth for all data files)
 * ─────────────────────────────────────────────────────────────────────────────
 *  This file defines EVERY type used by the data layer.
 *
 *  ⚠️  RULES for anyone adding/editing data files:
 *   1. Every user-visible string MUST be bilingual: { fa: "...", en: "..." }
 *      → fa uses proper Persian typography (ZWNJ "‌" where needed, Persian digits).
 *   2. Only link to reputable sources (MDN, official docs, roadmap.sh,
 *      freeCodeCamp, The Odin Project, …). Never invent URLs.
 *   3. Never copy paragraphs from other sites — write original text.
 *   4. Keep `id` / `slug` stable ASCII kebab-case — they become URL parts.
 *   5. Every data file must start with a header comment saying:
 *      → which page/component consumes it (see DATA-GUIDE.md).
 *
 *  WHO CONSUMES THIS FILE:
 *   - src/data/paths/*.ts        → LearningPath
 *   - src/data/interview/*.ts    → InterviewField
 *   - src/data/glossary/terms.ts → GlossaryTerm
 *   - src/data/explainers.ts     → ExplainerMeta
 *   - src/data/site.ts           → SiteConfig
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** A string localized in Persian (fa) and English (en). */
export type Localized = { fa: string; en: string };

/** Tailwind-safe accent tokens. Class maps live in src/lib/theme.ts. */
export type AccentToken =
  | 'indigo'
  | 'cyan'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'sky'
  | 'lime';

/** Lucide icon names allowed by the registry (src/components/icons/registry.tsx). */
export type IconName =
  | 'layout-template'
  | 'server'
  | 'cloud'
  | 'smartphone'
  | 'brain-circuit'
  | 'shield'
  | 'database'
  | 'terminal'
  | 'globe'
  | 'book-open'
  | 'messages-square'
  | 'route'
  | 'sparkles'
  | 'code-2'
  | 'flask-conical'
  | 'bar-chart-3'
  | 'cpu'
  | 'gamepad-2'
  | 'layers'
  | 'circuit-board'
  | 'blocks'
  | 'trophy'
  | 'landmark'
  | 'stethoscope'
  | 'palette'
  | 'briefcase'
  | 'utensils'
  | 'music'
  | 'wrench'
  | 'compass'
  | 'dumbbell'
  | 'activity'
  | 'flame'
  | 'snowflake'
  | 'swords'
  | 'target'
  | 'waves'
  | 'gauge'
  | 'mountain'
  | 'medal'
  | 'heart-pulse'
  | 'flag'
  | 'trending-up'
  | 'piggy-bank'
  | 'receipt'
  | 'scale'
  | 'coins'
  | 'building-2'
  | 'percent'
  | 'wallet'
  | 'pie-chart'
  | 'shield-alert'
  | 'file-spreadsheet'
  | 'line-chart'
  | 'pill'
  | 'microscope'
  | 'dna'
  | 'brain'
  | 'syringe'
  | 'scan-line'
  | 'shield-plus'
  | 'clipboard-check'
  | 'thermometer'
  | 'apple'
  | 'pen-tool'
  | 'type'
  | 'grid-3x3'
  | 'eye'
  | 'component'
  | 'mouse-pointer-click'
  | 'ruler'
  | 'box'
  | 'printer'
  | 'wand-2'
  | 'kanban'
  | 'megaphone'
  | 'handshake'
  | 'gavel'
  | 'file-text'
  | 'users'
  | 'truck'
  | 'git-branch'
  | 'lightbulb'
  | 'shield-check'
  | 'coffee'
  | 'chef-hat'
  | 'soup'
  | 'wheat'
  | 'droplets'
  | 'clock'
  | 'bean'
  | 'leaf'
  | 'egg'
  | 'wine'
  | 'mic'
  | 'headphones'
  | 'sliders-horizontal'
  | 'audio-waveform'
  | 'radio'
  | 'disc-3'
  | 'volume-2'
  | 'guitar'
  | 'drum'
  | 'speaker'
  | 'zap'
  | 'cog'
  | 'battery-charging'
  | 'factory'
  | 'bot'
  | 'microchip'
  | 'magnet'
  | 'fan';

/** Which built-in animated explainer (pure SVG/CSS, no video files) a stage/question uses. */
export type VisualKind =
  | 'http-request'
  | 'react-render'
  | 'event-loop'
  | 'git-flow'
  | 'docker-containers'
  | 'auth-jwt'
  | 'sql-join'
  | 'dom-render'
  | 'ml-training'
  | 'ci-cd-pipeline'
  | 'encryption'
  | 'mobile-lifecycle'
  | 'binary-search'
  | 'sorting'
  | 'stack-queue'
  | 'hash-table'
  | 'linked-list'
  | 'graph-traversal'
  | 'memoization-dp'
  | 'trie'
  | 'star-method'
  | 'jsx-flow'
  | 'hooks-flow'
  | 'redux-flow'
  | 'promise-async'
  | 'scope-closure'
  | 'css-cascade'
  | 'cache-flow'
  | 'load-balance'
  | 'k8s-cluster'
  | 'llm-flow'
  | 'widget-tree'
  | 'sql-query'
  | 'heap-sift'
  | 'array-ops'
  | 'test-pyramid'
  | 'etl-pipeline'
  | 'os-memory'
  | 'game-loop'
  | 'message-queue'
  | 'rag-pipeline'
  | 'embedded-io'
  | 'blockchain-consensus'
  | 'football-half-space'
  | 'training-zones'
  | 'progressive-overload'
  | 'basketball-pick-roll'
  | 'curling-house-hammer'
  | 'fencing-priority'
  | 'f1-undercut-drs'
  | 'climbing-grades-energy'
  | 'compound-interest'
  | 'three-statements'
  | 'yield-curve'
  | 'bond-price-yield'
  | 'risk-return-frontier'
  | 'option-payoff'
  | 'central-bank-transmission'
  | 'valuation-multiples'
  | 'drug-half-life'
  | 'immune-response'
  | 'diagnostic-matrix'
  | 'cardiac-cycle'
  | 'glucose-insulin-curve'
  | 'sleep-architecture'
  | 'clinical-trial-funnel'
  | 'oxygen-hemoglobin'
  | 'visual-hierarchy'
  | 'grid-spacing-system'
  | 'typography-anatomy'
  | 'color-contrast-wcag'
  | 'gestalt-principles'
  | 'ux-laws-fitts-hick'
  | 'motion-easing-curves'
  | 'architectural-section-light'
  | 'unit-economics-ltv-cac'
  | 'funnel-vs-growth-loop'
  | 'retention-cohort-curve'
  | 'rice-prioritization'
  | 'okr-cascade-alignment'
  | 'cap-table-vesting-cliff'
  | 'supply-chain-bullwhip'
  | 'negotiation-zopa-batna'
  | 'maillard-heat-zones'
  | 'emulsion-stability'
  | 'salt-fat-acid-heat'
  | 'gluten-hydration-fermentation'
  | 'coffee-extraction-chart'
  | 'espresso-dial-in'
  | 'coffee-roast-curve'
  | 'food-safety-danger-zone'
  | 'circle-of-fifths-harmony'
  | 'intervals-scales-modes'
  | 'rhythm-meter-polyrhythm'
  | 'harmonic-overtones-timbre'
  | 'adsr-envelope-synthesis'
  | 'eq-frequency-spectrum'
  | 'audio-compression-dynamics'
  | 'stereo-field-lufs-mastering'
  | 'ohms-law-power-circuit'
  | 'pwm-duty-cycle-signals'
  | 'stress-strain-materials'
  | 'torque-gear-ratio-mechanics'
  | 'pid-control-loop-response'
  | 'heat-transfer-thermal-stack'
  | 'gdt-tolerance-fit-stackup'
  | 'hardware-evt-dvt-pvt-pipeline'
  | 'none';

/* ───────────────────────────── Learning Paths ───────────────────────────── */

export type ResourceType = 'docs' | 'video' | 'course' | 'book' | 'interactive' | 'roadmap';

export interface Resource {
  title: Localized;
  /** Reputable source only (MDN, official docs, roadmap.sh, …). */
  url: string;
  type: ResourceType;
}

export interface Stage {
  /** Stable kebab-case id, unique inside its path. */
  id: string;
  title: Localized;
  /** Rough duration, e.g. { fa: "۴ تا ۶ هفته", en: "4–6 weeks" } */
  duration: Localized;
  /** One-paragraph summary of what this stage is about. */
  summary: Localized;
  /** Short tech keywords rendered as chips. */
  topics: string[];
  /** "After this stage you can…" bullet points. */
  skills: Localized[];
  resources: Resource[];
  /** Animated explainer shown with this stage (pure-code SVG animation). */
  visual: VisualKind;
}

export interface LearningPath {
  /** URL slug, e.g. "frontend" → /paths/frontend */
  slug: string;
  icon: IconName;
  accent: AccentToken;
  title: Localized;
  tagline: Localized;
  description: Localized;
  level: 'beginner' | 'intermediate' | 'all';
  totalDuration: Localized;
  /** Job titles this path can lead to. */
  roles: Localized[];
  stages: Stage[];
}

/* ────────────────────────── Interview Questions ─────────────────────────── */

export type Difficulty = 'junior' | 'mid' | 'senior';

/**
 * A click-to-open "deeper explanation" card attached to an answer.
 * The marker appears next to the answer/step it explains.
 */
export interface DeepDive {
  /** Stable kebab-case id, unique across the whole interview section. */
  id: string;
  title: Localized;
  /** Thorough, verified explanation (this site may become a learning reference). */
  detail: Localized;
  /** Reputable source the explanation was checked against (optional). */
  sourceUrl?: string;
}

export interface AnswerStep {
  title: Localized;
  /** Plain-language explanation, everyday analogy first, jargon second. */
  detail: Localized;
  /** Optional tiny snippet for this step. */
  code?: string;
  /** Optional deep-dive card id shown as a clickable marker next to this step. */
  deepDive?: string;
}

export interface InterviewQuestion {
  /** Stable kebab-case id, unique inside its field. */
  id: string;
  question: Localized;
  difficulty: Difficulty;
  tags: string[];
  /** The 2–3 sentence "elevator" answer said first in a real interview. */
  quickAnswer: Localized;
  /** The answer broken into small steps a beginner can follow. */
  steps: AnswerStep[];
  codeExample?: { language: string; code: string; caption: Localized };
  /** What interviewers typically ask next. */
  followUps?: Localized[];
  visual?: VisualKind;
  /** Glossary term keys attached as vocabulary cards (term strings from glossaryTerms). */
  vocab?: string[];
  /** Deep-dive cards: full objects for curated questions, ids resolved via deep-dives.ts for bank questions. */
  deepDives?: (DeepDive | string)[];
  /** Provenance: which source the question was imported/curated from. */
  source?: string;
  /** Imported questions: full original answer (English markdown, sanitized). */
  answerMd?: string;
  /** Persian translation of the full answer body (bank questions; set by applyFa). */
  answerMdFa?: string;
  /** Imported code-output questions: the snippet the question refers to. */
  questionCode?: string;
  /** Imported questions are English originals — shown with an EN badge. */
  lang?: 'en';
  /** Persian title/quickAnswer override has been applied (bank question). */
  hasFa?: boolean;
  /** Reputable official sources to verify this answer against (MDN, official docs, …). */
  sources?: string[];
}

export interface InterviewField {
  /** URL slug, e.g. "frontend" → /interview/frontend */
  slug: string;
  title: Localized;
  description: Localized;
  icon: IconName;
  accent: AccentToken;
  questions: InterviewQuestion[];
}

/* ─────────────────────────────── Glossary ───────────────────────────────── */

export type GlossarySpotlight = 'niche' | 'olympic-winter' | 'olympic-summer' | 'arisf';

export interface GlossaryTerm {
  /** English term, e.g. "State". Doubles as the lookup key. */
  term: string;
  /** Persian equivalent, e.g. "وضعیت". */
  fa: string;
  /** Category id — must exist in the domain's glossary categories. */
  category: string;
  definition: Localized;
  /** Everyday analogy (their favorite teaching pattern). */
  analogy?: Localized;
  /** Real-world sentence showing how insiders use the term. */
  inConversation?: Localized;
  /** Optional editorial tag for lesser-known / Olympic / ARISF disciplines. */
  spotlight?: GlossarySpotlight;
  /** Related term keys. */
  related: string[];
}

export interface GlossaryCategory {
  id: string;
  title: Localized;
  icon: IconName;
  accent: AccentToken;
}

/* ─────────────────────── Animated Explainers (meta) ─────────────────────── */

export interface ExplainerMeta {
  id: VisualKind;
  title: Localized;
  /** One sentence: what the animation shows. */
  caption: Localized;
  /** Which section typically displays it. */
  usedIn: Localized;
}

/* ───────────────────────────── Site config ──────────────────────────────── */

export interface SiteConfig {
  name: Localized;
  tagline: Localized;
  description: Localized;
}

/* ──────────────────────── Multi-Domain Architecture ─────────────────────── */

export type DomainStatus = 'live' | 'upcoming';

export type DomainCluster =
  | 'tech'
  | 'sports'
  | 'business'
  | 'science'
  | 'creative'
  | 'lifestyle';

export interface InsiderPhrase {
  term: string;
  faTerm: string;
  plainMeaning: Localized;
  analogy: Localized;
  inConversation: Localized;
}

export interface DomainPillarSummary {
  glossaryCount: number;
  pathsCount: number;
  questionsCount: number;
  explainersCount: number;
}

export interface DomainPlannedPillar {
  key: 'glossary' | 'paths' | 'questions' | 'explainers';
  title: Localized;
  description: Localized;
  highlights: Localized[];
}

export type DomainDisclaimerKind = 'medical' | 'financial' | 'legal';

export interface KnowledgeDomain {
  slug: string;
  status: DomainStatus;
  cluster: DomainCluster;
  icon: IconName;
  accent: AccentToken;
  title: Localized;
  shortTitle: Localized;
  tagline: Localized;
  description: Localized;
  audience: Localized;
  subDisciplines: Localized[];
  samplePhrases: InsiderPhrase[];
  /** Live counts when status === 'live'; zeroed for upcoming domains. */
  metrics: DomainPillarSummary;
  /** Structured preview of the 4 universal pillars for this domain. */
  plannedPillars: DomainPlannedPillar[];
  /** Optional educational disclaimer banner shown on high-stakes domains (Medicine/Finance/Law). */
  disclaimerKind?: DomainDisclaimerKind;
}

export interface ExplainerGroupConfig {
  id: string;
  label: Localized;
  accent: AccentToken;
  ids: Exclude<VisualKind, 'none'>[];
}

export interface DomainContentBundle {
  domainSlug: string;
  glossaryTerms: GlossaryTerm[];
  glossaryCategories: GlossaryCategory[];
  learningPaths: LearningPath[];
  questionFields: InterviewField[];
  explainerIds: Exclude<VisualKind, 'none'>[];
  explainerGroups: ExplainerGroupConfig[];
  questionLevelLabels?: {
    junior: Localized;
    mid: Localized;
    senior: Localized;
  };
  enableSpotlightFilter?: boolean;
  spotlightFilterLabel?: Localized;
  spotlightBadgeLabel?: Localized;
}
