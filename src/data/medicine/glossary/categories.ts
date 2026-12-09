import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — 12 Medicine, Health & Life Sciences Glossary Categories.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineGlossaryCategories: GlossaryCategory[] = [
  {
    id: "anatomy-body-systems",
    title: { fa: "آناتومی و دستگاه‌های بدن", en: "Anatomy & Organ Systems" },
    icon: "stethoscope",
    accent: "rose",
  },
  {
    id: "lab-blood-panels",
    title: { fa: "آزمایش خون و نشانگرهای زیستی", en: "Lab Reports & Biomarkers" },
    icon: "flask-conical",
    accent: "cyan",
  },
  {
    id: "pharmacology-drugs",
    title: { fa: "داروشناسی و اثر داروها", en: "Pharmacology & Medications" },
    icon: "pill",
    accent: "indigo",
  },
  {
    id: "cardiology-respiratory",
    title: { fa: "قلب، عروق و تنفس", en: "Heart, Circulation & Lungs" },
    icon: "heart-pulse",
    accent: "rose",
  },
  {
    id: "immunology-infectious",
    title: { fa: "سیستم ایمنی، واکسن و عفونت", en: "Immunity, Vaccines & Pathogens" },
    icon: "shield-plus",
    accent: "emerald",
  },
  {
    id: "neuroscience-sleep-mental",
    title: { fa: "مغز، خواب و اعصاب", en: "Brain, Sleep & Nervous System" },
    icon: "brain",
    accent: "violet",
  },
  {
    id: "metabolism-nutrition-endocrine",
    title: { fa: "متابولیسم، هورمون و تغذیه", en: "Metabolism, Hormones & Nutrition" },
    icon: "apple",
    accent: "amber",
  },
  {
    id: "clinical-research-ebm",
    title: { fa: "پزشکی مبتنی بر شواهد و مطالعات", en: "Clinical Trials & Evidence (EBM)" },
    icon: "clipboard-check",
    accent: "sky",
  },
  {
    id: "imaging-diagnostics",
    title: { fa: "تصویربرداری، پاتولوژی و غربالگری", en: "Imaging, Pathology & Screening" },
    icon: "scan-line",
    accent: "cyan",
  },
  {
    id: "genetics-molecular-bio",
    title: { fa: "ژنتیک و زیست‌شناسی مولکولی", en: "Genetics & Molecular Biology" },
    icon: "dna",
    accent: "violet",
  },
  {
    id: "emergency-public-health",
    title: { fa: "اورژانس، کمک‌های اولیه و سلامت عمومی", en: "Emergency, First Aid & Public Health" },
    icon: "thermometer",
    accent: "lime",
  },
  {
    id: "niche-rare-subspecialties",
    title: { fa: "پزشکی تخصصی، نادر و محیط‌های خاص", en: "Rare, Precision & Extreme Medicine" },
    icon: "microscope",
    accent: "amber",
  },
];
