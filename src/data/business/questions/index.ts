/**
 * Business Real Questions — Barrel Index (8 tracks · 120 questions)
 * Consumed by: src/data/business/index.ts
 */

import type { InterviewField } from '../../schema';
import { strategyBusinessModelsField } from './strategy-business-models';
import { productDiscoveryPrioritizationField } from './product-discovery-prioritization';
import { metricsRetentionUnitEconomicsField } from './metrics-retention-unit-economics';
import { growthPositioningMarketingField } from './growth-positioning-marketing';
import { pricingB2bSalesNegotiationField } from './pricing-b2b-sales-negotiation';
import { operationsLeanExecutionField } from './operations-lean-execution';
import { fundraisingEquityLeadershipField } from './fundraising-equity-leadership';
import { contractsIpComplianceTradeField } from './contracts-ip-compliance-trade';

export const businessQuestionFields: InterviewField[] = [
  strategyBusinessModelsField,
  productDiscoveryPrioritizationField,
  metricsRetentionUnitEconomicsField,
  growthPositioningMarketingField,
  pricingB2bSalesNegotiationField,
  operationsLeanExecutionField,
  fundraisingEquityLeadershipField,
  contractsIpComplianceTradeField,
];
