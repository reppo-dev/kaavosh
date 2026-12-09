/**
 * Business Learning Paths — Barrel Index (8 paths · 40 stages)
 * Consumed by: src/data/business/index.ts
 */

import type { LearningPath } from '../../schema';
import { businessModelsStrategyPath } from './business-models-strategy';
import { productManagementZeroToOnePath } from './product-management-zero-to-one';
import { saasMetricsUnitEconomicsPath } from './saas-metrics-unit-economics';
import { marketingPositioningGrowthPath } from './marketing-positioning-growth';
import { b2bSalesPricingNegotiationPath } from './b2b-sales-pricing-negotiation';
import { operationsLeanSupplyChainPath } from './operations-lean-supply-chain';
import { startupFundraisingCapTablePath } from './startup-fundraising-cap-table';
import { businessLawContractsIpTradePath } from './business-law-contracts-ip-trade';

export const businessLearningPaths: LearningPath[] = [
  businessModelsStrategyPath,
  productManagementZeroToOnePath,
  saasMetricsUnitEconomicsPath,
  marketingPositioningGrowthPath,
  b2bSalesPricingNegotiationPath,
  operationsLeanSupplyChainPath,
  startupFundraisingCapTablePath,
  businessLawContractsIpTradePath,
];
