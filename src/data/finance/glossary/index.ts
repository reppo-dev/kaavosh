import type { GlossaryCategory, GlossaryTerm } from "../../schema";
import { financeGlossaryCategories } from "./categories";
import { financeTermsPersonalAccounting } from "./terms-personal-accounting";
import { financeTermsEquitiesMacro } from "./terms-equities-macro";
import { financeTermsBondsDerivatives } from "./terms-bonds-derivatives";
import { financeTermsPortfolioCorporate } from "./terms-portfolio-corporate";
import { financeTermsBehavioralFx } from "./terms-behavioral-fx";
import { financeTermsQuantNiche } from "./terms-quant-niche";

/**
 * DATA INDEX — Finance, Markets & Economics Glossary (216 bilingual terms across 12 categories).
 * Consumed by: src/data/finance/index.ts & /domains/finance/glossary.
 */
export { financeGlossaryCategories };

export const financeGlossaryTerms: GlossaryTerm[] = [
  ...financeTermsPersonalAccounting,
  ...financeTermsEquitiesMacro,
  ...financeTermsBondsDerivatives,
  ...financeTermsPortfolioCorporate,
  ...financeTermsBehavioralFx,
  ...financeTermsQuantNiche,
];

export const financeTermByName: Map<string, GlossaryTerm> = new Map(
  financeGlossaryTerms.map((t) => [t.term, t]),
);

export const financeCategoryById: Map<string, GlossaryCategory> = new Map(
  financeGlossaryCategories.map((c) => [c.id, c]),
);
