import type { SiteConfig } from "./schema";

/**
 * DATA FILE — Site identity. Consumed by: header, sidebar, footer, page metadata.
 */
export const site: SiteConfig = {
  name: { fa: "کاوش", en: "Kaavosh" },
  tagline: {
    fa: "اطلس زبان، اصطلاحات و مسیر یادگیری هر رشته و شغل — از صفرِ مطلق",
    en: "An atlas to speak, understand, and learn any field from absolute zero",
  },
  description: {
    fa: "دانشنامهٔ دوزبانهٔ یادگیری و فهم زبان تخصصی رشته‌ها و مشاغل مختلف: واژه‌نامه با تمثیل روزمره، مسیرهای گام‌به‌گام، سوالات واقعی و تصویرسازی‌های مفهومی.",
    en: "A bilingual knowledge atlas for beginners entering any discipline: plain-language glossaries with everyday analogies, step-by-step roadmaps, real-world Q&A, and visual explainers.",
  },
};
