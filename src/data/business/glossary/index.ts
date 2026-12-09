/**
 * DATA BARREL — Business, Product, Operations & Core Legal Glossary (218 terms, 12 categories).
 * Consumed by: src/data/business/index.ts
 */
import type { GlossaryTerm } from "../../schema";
import { businessGlossaryCategories } from "./categories";
import { strategyProductTerms } from "./terms-strategy-product";
import { metricsGrowthTerms } from "./terms-metrics-growth";
import { salesPricingTerms } from "./terms-sales-pricing";
import { opsAgileTerms } from "./terms-ops-agile";
import { orgFundraisingTerms } from "./terms-org-fundraising";
import { legalNicheTerms } from "./terms-legal-niche";

export { businessGlossaryCategories };

export const businessGlossaryTerms: GlossaryTerm[] = [
  ...strategyProductTerms,
  ...metricsGrowthTerms,
  ...salesPricingTerms,
  ...opsAgileTerms,
  ...orgFundraisingTerms,
  ...legalNicheTerms,
];
