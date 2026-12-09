import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — Finance, Markets & Economics glossary categories (12 categories).
 * Consumed by: src/data/finance/glossary/index.ts & /domains/finance/glossary.
 */
export const financeGlossaryCategories: GlossaryCategory[] = [
  {
    id: "personal-wealth",
    title: {
      fa: "مالی شخصی، بودجه‌بندی و ساخت ثروت",
      en: "Personal Finance & Wealth",
    },
    icon: "piggy-bank",
    accent: "emerald",
  },
  {
    id: "accounting-statements",
    title: {
      fa: "حسابداری و صورت‌های مالی",
      en: "Accounting & Financial Statements",
    },
    icon: "file-spreadsheet",
    accent: "indigo",
  },
  {
    id: "equities-valuation",
    title: {
      fa: "بورس، سهام و ارزش‌گذاری بنیادی",
      en: "Equities & Fundamental Valuation",
    },
    icon: "trending-up",
    accent: "amber",
  },
  {
    id: "macro-monetary",
    title: {
      fa: "اقتصاد کلان، تورم و بانک مرکزی",
      en: "Macroeconomics & Central Banks",
    },
    icon: "landmark",
    accent: "sky",
  },
  {
    id: "fixed-income-bonds",
    title: {
      fa: "اوراق بدهی، سود ثابت و اعتبار",
      en: "Fixed Income, Bonds & Credit",
    },
    icon: "percent",
    accent: "cyan",
  },
  {
    id: "derivatives-hedging",
    title: {
      fa: "ابزارهای مشتقه، آپشن و پوشش ریسک",
      en: "Derivatives, Options & Hedging",
    },
    icon: "scale",
    accent: "rose",
  },
  {
    id: "portfolio-risk",
    title: {
      fa: "مدیریت سبد، صندوق‌ها و ریسک",
      en: "Portfolio Theory, ETFs & Risk",
    },
    icon: "pie-chart",
    accent: "violet",
  },
  {
    id: "corporate-ma-vc",
    title: {
      fa: "مالی شرکتی، ادغام و سرمایه‌گذاری جسورانه",
      en: "Corporate Finance, M&A & VC/PE",
    },
    icon: "building-2",
    accent: "lime",
  },
  {
    id: "behavioral-finance",
    title: {
      fa: "مالی رفتاری و خطاهای شناختی بازار",
      en: "Behavioral Finance & Biases",
    },
    icon: "brain-circuit",
    accent: "rose",
  },
  {
    id: "fx-commodities-trade",
    title: {
      fa: "ارز، کالاهای پایه و تجارت جهانی",
      en: "FX, Commodities & Global Trade",
    },
    icon: "globe",
    accent: "amber",
  },
  {
    id: "quant-microstructure",
    title: {
      fa: "مالی کمی، الگوریتمی و ریزساختار بازار",
      en: "Quant Finance & Microstructure",
    },
    icon: "line-chart",
    accent: "cyan",
  },
  {
    id: "islamic-alternative-niche",
    title: {
      fa: "مالی اسلامی، بیمه، املاک و ابزارهای خاص",
      en: "Islamic Finance, Alternatives & Niche",
    },
    icon: "coins",
    accent: "emerald",
  },
];
