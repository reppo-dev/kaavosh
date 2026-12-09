import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — 12 Design, UX, Graphic Arts & Architecture Glossary Categories.
 * Consumed by: src/data/design/glossary/index.ts & /domains/design/glossary.
 */
export const designGlossaryCategories: GlossaryCategory[] = [
  {
    id: "visual-composition-layout",
    title: { fa: "ترکیب‌بندی بصری و چیدمان", en: "Visual Composition & Layout" },
    icon: "grid-3x3",
    accent: "violet",
  },
  {
    id: "typography-type-craft",
    title: { fa: "تایپوگرافی و صنعت فونت", en: "Typography & Type Craft" },
    icon: "type",
    accent: "indigo",
  },
  {
    id: "color-theory-light",
    title: { fa: "نظریهٔ رنگ، نور و فضاهای رنگی", en: "Color Theory & Color Spaces" },
    icon: "palette",
    accent: "rose",
  },
  {
    id: "ux-research-ia",
    title: { fa: "تحقیق کاربری و معماری اطلاعات", en: "UX Research & Info Architecture" },
    icon: "compass",
    accent: "cyan",
  },
  {
    id: "interaction-ui-patterns",
    title: { fa: "طراحی تعاملی و قوانین UX", en: "Interaction Design & UX Laws" },
    icon: "mouse-pointer-click",
    accent: "sky",
  },
  {
    id: "design-systems-tokens",
    title: { fa: "سیستم‌های طراحی و توکن‌ها", en: "Design Systems & Tokens" },
    icon: "component",
    accent: "emerald",
  },
  {
    id: "accessibility-inclusive",
    title: { fa: "دسترس‌پذیری و طراحی فراگیر", en: "Accessibility & Inclusive Design" },
    icon: "eye",
    accent: "lime",
  },
  {
    id: "brand-graphic-print",
    title: { fa: "برندینگ، گرافیک و چاپ تخصصی", en: "Branding, Graphics & Print Craft" },
    icon: "printer",
    accent: "amber",
  },
  {
    id: "motion-prototyping",
    title: { fa: "موشن دیزاین و نمونه‌سازی", en: "Motion Design & Prototyping" },
    icon: "wand-2",
    accent: "violet",
  },
  {
    id: "architecture-spatial",
    title: { fa: "معماری، فضا و اقلیم", en: "Architecture & Spatial Design" },
    icon: "ruler",
    accent: "emerald",
  },
  {
    id: "industrial-3d-materials",
    title: { fa: "طراحی صنعتی، ارگونومی و سه‌بعدی", en: "Industrial Design, CMF & 3D" },
    icon: "box",
    accent: "sky",
  },
  {
    id: "movements-niche-craft",
    title: { fa: "مکاتب، معماری بومی و هنرهای خاص", en: "Movements, Vernacular & Niche Craft" },
    icon: "sparkles",
    accent: "rose",
  },
];
