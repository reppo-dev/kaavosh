/**
 * DATA FILE — Culinary Arts, Food Science & Specialty Coffee Glossary Categories (12 categories).
 * Consumed by: src/data/culinary/glossary/index.ts and /domains/culinary/glossary
 */
import type { GlossaryCategory } from "../../schema";

export const culinaryGlossaryCategories: GlossaryCategory[] = [
  {
    id: "heat-methods",
    title: { fa: "حرارت و روش‌های پخت", en: "Heat & Cooking Methods" },
    icon: "flame",
    accent: "amber",
  },
  {
    id: "knife-prep",
    title: { fa: "مهارت چاقو و آماده‌سازی", en: "Knife Skills & Prep" },
    icon: "utensils",
    accent: "sky",
  },
  {
    id: "flavor-seasoning",
    title: { fa: "علم طعم، ادویه و توازن", en: "Flavor, Seasoning & Spices" },
    icon: "sparkles",
    accent: "rose",
  },
  {
    id: "sauces-stocks",
    title: { fa: "عصاره‌ها، سس‌ها و امولسیون", en: "Stocks, Sauces & Emulsions" },
    icon: "soup",
    accent: "amber",
  },
  {
    id: "food-chemistry",
    title: { fa: "شیمی غذا و پروتئین", en: "Food Chemistry & Proteins" },
    icon: "flask-conical",
    accent: "violet",
  },
  {
    id: "baking-pastry",
    title: { fa: "نانوایی، خمیرترش و قنادی", en: "Baking, Sourdough & Pastry" },
    icon: "wheat",
    accent: "amber",
  },
  {
    id: "fermentation-preservation",
    title: { fa: "تخمیر، کوجی و نگهداری", en: "Fermentation & Preservation" },
    icon: "clock",
    accent: "emerald",
  },
  {
    id: "world-persian-cuisine",
    title: { fa: "آشپزی ایرانی و مکاتب جهان", en: "Persian & World Cuisines" },
    icon: "chef-hat",
    accent: "rose",
  },
  {
    id: "coffee-origins-roasting",
    title: { fa: "قهوه: زراعت، فرآوری و رُست", en: "Coffee Origins, Processing & Roasting" },
    icon: "bean",
    accent: "amber",
  },
  {
    id: "coffee-brewing-espresso",
    title: { fa: "دم‌آوری، اسپرسو و عصاره‌گیری", en: "Brewing, Espresso & Extraction" },
    icon: "coffee",
    accent: "cyan",
  },
  {
    id: "sensory-water-tea",
    title: { fa: "حسی، شیمی آب و چای", en: "Sensory Science, Water & Tea" },
    icon: "droplets",
    accent: "sky",
  },
  {
    id: "modernist-food-safety",
    title: { fa: "آشپزی مدرن و ایمنی غذا", en: "Modernist Techniques & Food Safety" },
    icon: "thermometer",
    accent: "emerald",
  },
];
