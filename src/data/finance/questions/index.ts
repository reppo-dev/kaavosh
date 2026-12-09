import type { InterviewField } from "../../schema";
import { personalFinanceInvestingTrack } from "./personal-finance-investing";
import { accountingFinancialStatementsTrack } from "./accounting-financial-statements";
import { valuationEquityAnalysisTrack } from "./valuation-equity-analysis";
import { macroInflationMonetaryTrack } from "./macro-inflation-monetary";
import { bondsYieldCreditTrack } from "./bonds-yield-credit";
import { derivativesOptionsHedgingTrack } from "./derivatives-options-hedging";
import { corporateVcMaTrack } from "./corporate-vc-ma";
import { behavioralQuantNicheFinanceTrack } from "./behavioral-quant-niche-finance";

/**
 * DATA INDEX — 8 Finance, Markets & Economics Real Question Tracks (120 Qs total; 15 each, 5/5/5 split).
 * Consumed by: src/data/finance/index.ts & /domains/finance/questions/*.
 */
export const financeQuestionFields: InterviewField[] = [
  personalFinanceInvestingTrack,
  accountingFinancialStatementsTrack,
  valuationEquityAnalysisTrack,
  macroInflationMonetaryTrack,
  bondsYieldCreditTrack,
  derivativesOptionsHedgingTrack,
  corporateVcMaTrack,
  behavioralQuantNicheFinanceTrack,
];

export function getFinanceQuestionField(slug: string): InterviewField | undefined {
  return financeQuestionFields.find((f) => f.slug === slug);
}
