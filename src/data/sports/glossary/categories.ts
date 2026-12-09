import type { GlossaryCategory } from "../../schema";

/**
 * DATA FILE — Sports & Exercise Science Glossary Categories (12 categories).
 * Covers mainstream, Summer Olympic (ASOIF), Winter Olympic (WOF),
 * ARISF lesser-known world sports, motorsport, physiology, and officiating.
 * Consumed by: /domains/sports/glossary and sportsBundle.
 */
export const sportsGlossaryCategories: GlossaryCategory[] = [
  {
    id: "football-tactics",
    title: { fa: "تاکتیک و تحلیل فوتبال", en: "Football Tactics & Analytics" },
    icon: "trophy",
    accent: "emerald",
  },
  {
    id: "team-ball",
    title: { fa: "بسکتبال، والیبال، هندبال و راگبی", en: "Basketball, Volleyball & Team Ball" },
    icon: "activity",
    accent: "amber",
  },
  {
    id: "racquet-net",
    title: { fa: "ورزش‌های راکتی و توری", en: "Racquet & Net Sports" },
    icon: "target",
    accent: "cyan",
  },
  {
    id: "aquatics-water",
    title: { fa: "آبزیان، قایقرانی و غواصی آزاد", en: "Aquatics, Rowing & Freediving" },
    icon: "waves",
    accent: "sky",
  },
  {
    id: "winter-ice",
    title: { fa: "ورزش‌های زمستانی و یخی", en: "Winter & Ice Olympic Sports" },
    icon: "snowflake",
    accent: "indigo",
  },
  {
    id: "combat-grappling",
    title: { fa: "ورزش‌های رزمی و گلاویزشدنی", en: "Combat & Grappling" },
    icon: "swords",
    accent: "rose",
  },
  {
    id: "precision-fencing",
    title: { fa: "شمشیربازی، کمانداری و دقت", en: "Fencing, Archery & Precision" },
    icon: "medal",
    accent: "violet",
  },
  {
    id: "track-strength-cycling",
    title: { fa: "دوومیدانی، وزنه‌برداری و دوچرخه‌سواری", en: "Track, Weightlifting & Cycling" },
    icon: "flame",
    accent: "lime",
  },
  {
    id: "niche-arisf",
    title: { fa: "ورزش‌های خاص و کمترشناخته‌شدهٔ جهان", en: "Lesser-Known & ARISF World Sports" },
    icon: "compass",
    accent: "violet",
  },
  {
    id: "motorsport-f1",
    title: { fa: "فرمول ۱ و موتوراسپرت", en: "Formula 1 & Motorsport" },
    icon: "gauge",
    accent: "rose",
  },
  {
    id: "physiology-training",
    title: { fa: "فیزیولوژی تمرین، بدنسازی و بیومکانیک", en: "Exercise Physiology & Training" },
    icon: "dumbbell",
    accent: "emerald",
  },
  {
    id: "nutrition-officiating",
    title: { fa: "تغذیه، دوپینگ، داوری و قوانین", en: "Nutrition, Anti-Doping & Officiating" },
    icon: "heart-pulse",
    accent: "amber",
  },
];
