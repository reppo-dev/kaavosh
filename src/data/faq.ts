import type { Localized } from "./schema";

/**
 * DATA FILE — Landing FAQ. Consumed by: landing page FAQ section (accordion).
 */
export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
}

export const faqItems: FaqItem[] = [
  {
    id: "who-is-it-for",
    question: {
      fa: "کاوش دقیقاً برای چه کسی ساخته شده است؟",
      en: "Who is Kaavosh built for?",
    },
    answer: {
      fa: "برای هر کسی که هیچ سررشته‌ای از یک رشته یا شغل ندارد، اما می‌خواهد زبان واقعی، اصطلاحات، مسیر یادگیری و سوالات رایج اهالی آن حوزه را از صفرِ مطلق بفهمد — از برنامه‌نویسی گرفته تا حوزه‌های بعدی مثل ورزش، مالی، پزشکی و طراحی.",
      en: "For anyone starting from absolute zero in a field or profession who wants to understand how insiders speak, learn step by step, and follow real questions — from programming to upcoming disciplines like sports, finance, medicine, and design.",
    },
  },
  {
    id: "multi-domain-roadmap",
    question: {
      fa: "چرا الان فقط برنامه‌نویسی کامل است و بقیهٔ حوزه‌ها در دایرکتوری آینده هستند؟",
      en: "Why is Programming fully live today while other domains are in the upcoming directory?",
    },
    answer: {
      fa: "برنامه‌نویسی اولین حوزهٔ کامل کاوش است که با ۷۱۰ واژه، ۱۵ مسیر شغلی، ۱۹۰۸ سوال و ۴۳ تصویرسازی آماده شده است. ساختار جدید سایت (دایرکتوری حوزه‌ها، سایدبار فضای کاری و قالب چهار ستونه) طوری طراحی شده که هر حوزهٔ جدید از ورزش تا مالی و پزشکی دقیقاً با همین کیفیت و بدون تغییر در ساختار سایت اضافه شود.",
      en: "Programming is Kaavosh's first complete domain with 710 terms, 15 learning paths, 1,908 questions, and 43 visual explainers. The redesigned architecture (domain directory, workspace sidebar, and four-pillar blueprint) lets every new discipline — from sports to finance and medicine — plug in seamlessly with the exact same structure.",
    },
  },
  {
    id: "four-pillars",
    question: {
      fa: "چهار ستون هر حوزه چطور به یادگیری کمک می‌کنند؟",
      en: "How do the four universal pillars help you learn faster?",
    },
    answer: {
      fa: "هر حوزه از همان چهار دروازه باز می‌شود: اول «واژه‌نامه و زبان تخصصی» با تمثیل‌های روزمره تا اصطلاحات برایت آشنا شوند؛ دوم «مسیر یادگیری» مرحله‌به‌مرحله؛ سوم «سوالات واقعی و مصاحبه» با پاسخ ۳۰ ثانیه‌ای؛ و چهارم «تصویرسازی مفهومی» که سازوکارها را در حال حرکت نشان می‌دهد.",
      en: "Every discipline opens through the same four gates: first, Speak the Language with plain-language analogies; second, a step-by-step Learning Path; third, Real Questions & Interviews with 30-second answers; and fourth, Visual Explainers that show concepts in motion.",
    },
  },
  {
    id: "workspace-navigation",
    question: {
      fa: "چطور بین بخش‌ها و حوزه‌ها سریع جابه‌جا شویم؟",
      en: "How do I navigate quickly across domains and tools?",
    },
    answer: {
      fa: "به‌محض ورود به دایرکتوری حوزه‌ها یا هر بخش آموزشی، سایدبار دائمی فضای کاری باز می‌شود. از آن‌جا می‌توانید حوزه را عوض کنید، بین چهار ستون جابه‌جا شوید، تم روشن یا تاریک و زبان فارسی/انگلیسی را تغییر دهید، یا با کلیدهای Ctrl+K در کل سایت جست‌وجوی فوری انجام دهید.",
      en: "Once you enter the domains directory or any learning pillar, the persistent workspace sidebar stays with you. Switch domains, move across all four pillars, toggle Light/Dark mode or Persian/English, or press Ctrl+K to search everything instantaneously.",
    },
  },
  {
    id: "bilingual-and-visuals",
    question: {
      fa: "چرا دوزبانه است و تصویرسازی‌ها چطور کار می‌کنند؟",
      en: "Why is it bilingual, and how do the visual explainers work?",
    },
    answer: {
      fa: "فهم عمیق به زبان مادری سریع‌تر اتفاق می‌افتد، اما دانستن اصطلاح انگلیسی برای کار حرفه‌ای ضروری است؛ پس هر مفهوم به هر دو زبان فارسی و انگلیسی ارائه شده است. همچنین همهٔ ۴۳ تصویرسازی با کد برداری (SVG) در مرورگر اجرا می‌شوند، نیاز به دانلود ویدیو ندارند و در هر صفحه‌نمایشی شفاف می‌مانند.",
      en: "Deep intuition clicks faster in your native tongue, while professional work demands knowing the international terminology — so every concept is written in both Persian and English. All 43 explainers are vector SVG animations rendered live in your browser with zero video downloads.",
    },
  },
];
