import type { LearningPath } from "../../schema";
import { personalFinanceZeroPath } from "./personal-finance-zero";
import { readingFinancialStatementsPath } from "./reading-financial-statements";
import { equitiesFundamentalValuationPath } from "./equities-fundamental-valuation";
import { macroeconomicsCentralBanksPath } from "./macroeconomics-central-banks";
import { fixedIncomePortfolioPath } from "./fixed-income-portfolio";
import { derivativesRiskHedgingPath } from "./derivatives-risk-hedging";
import { corporateFinanceVcPath } from "./corporate-finance-vc";
import { specializedGlobalFinancePath } from "./specialized-global-finance";

/**
 * DATA INDEX — 8 Finance, Markets & Economics Learning Paths (40 total stages).
 * Consumed by: src/data/finance/index.ts & /domains/finance/paths/*.
 */
export const financeLearningPaths: LearningPath[] = [
  personalFinanceZeroPath,
  readingFinancialStatementsPath,
  equitiesFundamentalValuationPath,
  macroeconomicsCentralBanksPath,
  fixedIncomePortfolioPath,
  derivativesRiskHedgingPath,
  corporateFinanceVcPath,
  specializedGlobalFinancePath,
];

export function getFinancePathBySlug(slug: string): LearningPath | undefined {
  return financeLearningPaths.find((p) => p.slug === slug);
}
