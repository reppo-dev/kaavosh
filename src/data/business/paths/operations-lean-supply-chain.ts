/**
 * Business Learning Path 6: Operations, Lean, Agile & Supply Chain
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/operations-lean-supply-chain
 */

import type { LearningPath } from '../../schema';

export const operationsLeanSupplyChainPath: LearningPath = {
  slug: 'operations-lean-supply-chain',
  icon: 'truck',
  accent: 'cyan',
  title: {
    fa: 'عملیات، مدیریت ناب، اجایل و زنجیرهٔ تأمین',
    en: 'Operations, Lean, Agile & Supply Chain',
  },
  tagline: {
    fa: 'حذف اتلاف، کشف گلوگاه، مهار اثر شلاقی و هم‌راستایی اجرا با OKR',
    en: 'Eliminate waste, break bottlenecks, tame the bullwhip effect, and align execution with OKRs',
  },
  description: {
    fa: 'استراتژی بدون اجرای دقیق صرفاً آرزوست. این مسیر اصول مدیریت ناب (Lean)، نظریهٔ محدودیت‌ها (TOC)، قانون لیتل، اثر شلاقی زنجیرهٔ تأمین، اسکرام و کانبان، ماتریس RACI و هم‌راستایی سازمانی با OKR را به‌صورت کاربردی آموزش می‌دهد.',
    en: 'Strategy without execution is a wish. Master Lean management, Theory of Constraints, Little’s Law, the supply-chain Bullwhip Effect, Scrum and Kanban flow, RACI governance, and outcome-driven OKR alignment.',
  },
  level: 'intermediate',
  totalDuration: { fa: '۵ تا ۷ هفته', en: '5–7 weeks' },
  roles: [
    { fa: 'مدیر عملیات (Operations Manager)', en: 'Operations Manager' },
    { fa: 'مدیر برنامه و پروژه (TPM / PM)', en: 'Program / Project Manager' },
    { fa: 'مدیر زنجیرهٔ تأمین و لجستیک', en: 'Supply Chain Manager' },
  ],
  stages: [
    {
      id: 'lean-kaizen-vsm',
      title: {
        fa: 'تفکر ناب (Lean)، کایزن، نقشه‌کشی جریان ارزش و پوکا-یوکه',
        en: 'Lean Thinking, Kaizen, Value Stream Mapping & Poka-Yoke',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'هفت نوع اتلاف (موجودی اضافه، انتظار، دوباره‌کاری، حرکت غیرضروری…) را در فرآیندهای خدماتی و تولیدی تشخیص می‌دهید، جریان ارزش را ترسیم می‌کنید و با خطاناپذیرسازی (Poka-Yoke) و بهبود مستمر (Kaizen) کیفیت را درون فرآیند می‌سازید.',
        en: 'Spot hidden operational wastes across factories and software teams, draw a Value Stream Map, and build quality into workflows through Poka-Yoke mistake-proofing and daily Kaizen.',
      },
      topics: ['Lean Management', 'Kaizen', 'Value Stream Mapping', 'Poka-Yoke'],
      skills: [
        {
          fa: 'ترسیم نقشهٔ جریان ارزش و تفکیک زمان ارزش‌آفرین از زمان صف و انتظار',
          en: 'Map a Value Stream to separate actual processing time from hidden queue wait time',
        },
        {
          fa: 'طراحی مکانیزم‌های خطاناپذیرسازی (Poka-Yoke) و SOPهای کوتاه و قابل‌اجرا',
          en: 'Design simple Poka-Yoke safeguards and crisp Standard Operating Procedures (SOPs)',
        },
      ],
      resources: [
        {
          title: { fa: 'مؤسسهٔ مدیریت ناب (Lean Enterprise Institute)', en: 'Lean Enterprise Institute — What Is Lean?' },
          url: 'https://www.lean.org/explore-lean/what-is-lean/',
          type: 'docs',
        },
        {
          title: { fa: 'مبانی شش سیگما و مدیریت کیفیت (ASQ)', en: 'ASQ — Quality & Six Sigma Resources' },
          url: 'https://asq.org/quality-resources/six-sigma',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'toc-littles-law-flow',
      title: {
        fa: 'نظریهٔ محدودیت‌ها (TOC)، قانون لیتل و مدیریت کار در جریان (WIP)',
        en: 'Theory of Constraints, Little’s Law & WIP Limits',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'می‌بینید چرا بهینه‌کردن هر بخشی جز گلوگاهِ اصلی، فقط صف و موجودی میانی می‌سازد! با قانون لیتل (Lead Time = WIP / Throughput) یاد می‌گیرید چگونه با محدودکردن کارهای هم‌زمان، سرعت تحویل را دو برابر کنید.',
        en: 'Understand why optimizing any step other than the primary bottleneck merely piles up inventory. Apply Little’s Law (Lead Time = WIP / Throughput) to double delivery speed by capping concurrent work.',
      },
      topics: ['Theory of Constraints (TOC)', "Little's Law", 'Work in Progress (WIP) Limit', 'Cycle Time'],
      skills: [
        {
          fa: 'اجرای پنج گام نظریهٔ محدودیت‌ها (شناسایی، بهره‌برداری، تبعیت، ارتقا و تکرار)',
          en: 'Apply the Five Focusing Steps of TOC to relieve system-wide bottlenecks',
        },
        {
          fa: 'تنظیم سقف WIP روی تابلوی تیم برای کاهش زمان تحویل (Lead Time) بدون اضافه‌کاری',
          en: 'Set practical WIP limits to slash lead time without burning out the team',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای کانبان و قانون لیتل از Atlassian', en: 'Atlassian — Kanban, WIP Limits & Flow Metrics' },
          url: 'https://www.atlassian.com/agile/kanban',
          type: 'docs',
        },
        {
          title: { fa: 'مروری بر نظریهٔ محدودیت‌ها (TOC Institute)', en: 'TOC Institute — Theory of Constraints Overview' },
          url: 'https://www.tocinstitute.org/theory-of-constraints.html',
          type: 'docs',
        },
      ],
      visual: 'supply-chain-bullwhip',
    },
    {
      id: 'supply-chain-bullwhip-jit',
      title: {
        fa: 'زنجیرهٔ تأمین، اثر شلاقی (Bullwhip)، JIT و موجودی اطمینان',
        en: 'Supply Chain, Bullwhip Effect, JIT & Safety Stock',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'چگونه یک نوسان ۵ درصدی در تقاضای فروشگاه به بحران ۵۵ درصدی در کارخانه تبدیل می‌شود؟ عوامل اثر شلاقی، تعادل میان «به‌موقع» (JIT) و «ذخیرهٔ اطمینان» (Safety Stock) و تراز تولید (Heijunka) را بررسی می‌کنید.',
        en: 'See how a 5% retail wobble snowballs into a 55% factory swing. Diagnose the four drivers of the Bullwhip Effect and balance Just-in-Time efficiency against Safety Stock resilience.',
      },
      topics: ['Bullwhip Effect', 'Just-in-Time (JIT)', 'Safety Stock', 'Heijunka'],
      skills: [
        {
          fa: 'کاهش اثر شلاقی با اشتراک‌گذاری داده‌های واقعی فروش (POS) و سفارش‌گذاری در دسته‌های کوچک‌تر',
          en: 'Dampen bullwhip oscillations via shared point-of-sale data and smaller replenishment batches',
        },
        {
          fa: 'محاسبهٔ منطقی موجودی اطمینان بر اساس نوسان تقاضا و نوسان زمان تحویل تأمین‌کننده',
          en: 'Size safety stock from demand variability and supplier lead-time uncertainty',
        },
      ],
      resources: [
        {
          title: { fa: 'مرکز حمل‌ونقل و لجستیک MIT — منابع زنجیرهٔ تأمین', en: 'MIT Center for Transportation & Logistics' },
          url: 'https://ctl.mit.edu/',
          type: 'docs',
        },
        {
          title: { fa: 'تحلیل اثر شلاقی در زنجیرهٔ تأمین (HBR)', en: 'Harvard Business Review — Supply Chain Resilience' },
          url: 'https://hbr.org/topic/subject/supply-chain-management',
          type: 'docs',
        },
      ],
      visual: 'supply-chain-bullwhip',
    },
    {
      id: 'agile-scrum-kanban-cpm',
      title: {
        fa: 'اجرای پروژه: اسکرام، کانبان، مسیر بحرانی (CPM) و ماتریس RACI',
        en: 'Project Execution: Scrum, Kanban, Critical Path & RACI',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'یاد می‌گیرید چه پروژه‌ای مناسب اسکرام یا کانبان است و کجا (مثل ساخت‌وساز یا استقرار سخت‌افزار) روش مسیر بحرانی (CPM) و نمودار گانت ضروری‌اند؛ همچنین با RACI و ثبت ریسک، شفافیت مسئولیت ایجاد می‌کنید.',
        en: 'Know when Scrum or Kanban shines and when Critical Path Method (CPM) and Gantt charts fit hard-dependency projects, while clarifying ownership with RACI matrices and risk registers.',
      },
      topics: ['Scrum', 'Kanban', 'Critical Path Method (CPM)', 'RACI Matrix'],
      skills: [
        {
          fa: 'تدوین ماتریس RACI با دقیقاً یک نفر پاسخ‌گو (Accountable) برای هر خروجی کلیدی',
          en: 'Assign a single Accountable owner per deliverable in a RACI matrix to prevent diffusion',
        },
        {
          fa: 'هدایت جلسات بازنگری (Retrospective) و کالبدشکافی بدون سرزنش (Blameless Postmortem)',
          en: 'Facilitate blameless incident postmortems and Root Cause Analysis (5 Whys)',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای رسمی اسکرام (Scrum Guides)', en: 'The Official Scrum Guide' },
          url: 'https://scrumguides.org/',
          type: 'docs',
        },
        {
          title: { fa: 'کتاب مهندسی قابلیت اطمینان گوگل — کالبدشکافی بدون سرزنش', en: 'Google SRE Book — Postmortem Culture' },
          url: 'https://sre.google/sre-book/postmortem-culture/',
          type: 'book',
        },
      ],
      visual: 'none',
    },
    {
      id: 'okr-kpi-governance',
      title: {
        fa: 'هم‌راستایی سازمانی با OKR، شاخص‌های KPI و کارت امتیازی متوازن',
        en: 'Organizational Alignment with OKRs, KPIs & Balanced Scorecard',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'تفاوت کلیدی OKR (جهت‌گیری جاه‌طلبانه و نتیجه‌محور) با KPI (داشبورد سلامت جاری) و «لیست کارها» را می‌آموزید تا تیم‌ها به‌جای تحویل صرفِ خروجی، روی اثر واقعی متمرکز شوند.',
        en: 'Separate OKRs (directional, outcome-focused bets) from health-monitoring KPIs and mere task checklists so cross-functional teams align on measurable impact rather than busywork.',
      },
      topics: ['OKR (Objectives & Key Results)', 'KPI (Key Performance Indicator)', 'Balanced Scorecard', 'Service Level Agreement (SLA)'],
      skills: [
        {
          fa: 'نگارش نتایج کلیدی (Key Results) مبتنی بر تغییر رفتار مشتری یا شاخص کسب‌وکار نه صرفاً «انجام پروژه»',
          en: 'Write outcome-based Key Results measuring customer behavior change rather than shipped tasks',
        },
        {
          fa: 'هم‌راستاسازی OKRهای تیمی با هدف شرکت بدون تبدیل‌کردن آن به بوروکراسی دستوری از بالا به پایین',
          en: 'Align team OKRs bi-directionally with company goals without rigid top-down micromanagement',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای رسمی OKR از What Matters', en: 'What Matters — OKR Guide & Examples' },
          url: 'https://www.whatmatters.com/faqs/okr-meaning-definition-example',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای Google re:Work برای هدف‌گذاری با OKR', en: 'Google re:Work — Set Goals with OKRs' },
          url: 'https://rework.withgoogle.com/en/guides/set-goals-with-okrs',
          type: 'docs',
        },
      ],
      visual: 'okr-cascade-alignment',
    },
  ],
};
