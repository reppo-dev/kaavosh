/**
 * DATA FILE — Business, Product, Operations & Core Legal Glossary Categories (12 categories).
 * Consumed by: src/data/business/glossary/index.ts and /domains/business/glossary
 */
import type { GlossaryCategory } from "../../schema";

export const businessGlossaryCategories: GlossaryCategory[] = [
  {
    id: "strategy-models",
    title: { fa: "استراتژی و مدل کسب‌وکار", en: "Strategy & Business Models" },
    icon: "compass",
    accent: "sky",
  },
  {
    id: "product-discovery",
    title: { fa: "مدیریت محصول و کشف نیاز", en: "Product Management & Discovery" },
    icon: "lightbulb",
    accent: "indigo",
  },
  {
    id: "saas-metrics",
    title: { fa: "شاخص‌های محصول و SaaS", en: "Product & SaaS Metrics" },
    icon: "bar-chart-3",
    accent: "emerald",
  },
  {
    id: "growth-marketing",
    title: { fa: "بازاریابی، جایگاه‌یابی و رشد", en: "Marketing, Positioning & Growth" },
    icon: "megaphone",
    accent: "amber",
  },
  {
    id: "sales-b2b",
    title: { fa: "فروش B2B، قیمت‌گذاری و درآمد", en: "B2B Sales & Pricing Strategy" },
    icon: "handshake",
    accent: "cyan",
  },
  {
    id: "operations-supply",
    title: { fa: "عملیات، زنجیرهٔ تأمین و ناب", en: "Operations, Lean & Supply Chain" },
    icon: "truck",
    accent: "lime",
  },
  {
    id: "agile-execution",
    title: { fa: "اجرا، اسکرام و مدیریت پروژه", en: "Agile Execution & Project Mgmt" },
    icon: "kanban",
    accent: "violet",
  },
  {
    id: "org-leadership",
    title: { fa: "سازمان، رهبری و فرهنگ تیم", en: "Organization & Leadership" },
    icon: "users",
    accent: "rose",
  },
  {
    id: "fundraising-equity",
    title: { fa: "جذب سرمایه، سهام و حکمرانی", en: "Fundraising, Equity & Cap Table" },
    icon: "pie-chart",
    accent: "amber",
  },
  {
    id: "contracts-law",
    title: { fa: "قراردادها و حقوق کسب‌وکار", en: "Contracts & Business Law" },
    icon: "file-text",
    accent: "sky",
  },
  {
    id: "ip-compliance",
    title: { fa: "مالکیت فکری، حریم خصوصی و انطباق", en: "IP, Privacy & Compliance" },
    icon: "shield-check",
    accent: "emerald",
  },
  {
    id: "negotiation-niche",
    title: { fa: "مذاکره، تجارت بین‌الملل و تخصصی", en: "Negotiation, Trade & Specialized" },
    icon: "gavel",
    accent: "rose",
  },
];
