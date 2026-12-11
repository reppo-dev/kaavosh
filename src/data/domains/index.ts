import type { DomainCluster, KnowledgeDomain, Localized } from "../schema";
import { getBundleMetrics, programmingBundle } from "./bundles";
import { sportsBundle } from "../sports";
import { financeBundle } from "../finance";
import { medicineBundle } from "../medicine";
import { designBundle } from "../design";
import { businessBundle } from "../business";
import { culinaryBundle } from "../culinary";
import { musicBundle } from "../music";
import { engineeringBundle } from "../engineering";

/**
 * DATA FILE — Universal Multi-Domain Registry.
 * Single plug-in point for every knowledge domain, career track, and discipline.
 * Adding a new field (e.g. Sports, Finance, Medicine) only requires registering
 * its KnowledgeDomain entry and connecting its data adapter.
 * Consumed by: Landing page, /domains directory, /domains/[domain], WorkspaceSidebar, QuickSearch.
 */

export const domainClusters: { id: DomainCluster | "all"; label: Localized }[] = [
  { id: "all", label: { fa: "همهٔ حوزه‌ها", en: "All domains" } },
  { id: "tech", label: { fa: "فناوری و مهندسی", en: "Technology & Engineering" } },
  { id: "sports", label: { fa: "ورزش و حرکت", en: "Sports & Athletics" } },
  { id: "business", label: { fa: "مالی و کسب‌وکار", en: "Finance & Business" } },
  { id: "science", label: { fa: "پزشکی و علوم", en: "Medicine & Science" } },
  { id: "creative", label: { fa: "طراحی و هنر", en: "Design & Arts" } },
  { id: "lifestyle", label: { fa: "آشپزی و سبک زندگی", en: "Culinary & Craft" } },
];

const programmingMetrics = getBundleMetrics(programmingBundle);
const sportsMetrics = getBundleMetrics(sportsBundle);
const financeMetrics = getBundleMetrics(financeBundle);
const medicineMetrics = getBundleMetrics(medicineBundle);
const designMetrics = getBundleMetrics(designBundle);
const businessMetrics = getBundleMetrics(businessBundle);
const culinaryMetrics = getBundleMetrics(culinaryBundle);
const musicMetrics = getBundleMetrics(musicBundle);
const engineeringMetrics = getBundleMetrics(engineeringBundle);

export const knowledgeDomains: KnowledgeDomain[] = [
  {
    slug: "programming",
    status: "live",
    cluster: "tech",
    icon: "code-2",
    accent: "indigo",
    title: {
      fa: "برنامه‌نویسی و مهندسی نرم‌افزار",
      en: "Programming & Software Engineering",
    },
    shortTitle: { fa: "برنامه‌نویسی", en: "Programming" },
    tagline: {
      fa: "از اولین خط کد تا معماری سیستم، مصاحبهٔ فنی و زبان واقعی تیم‌های مهندسی",
      en: "From your first line of code to system architecture, technical interviews, and engineering fluency",
    },
    description: {
      fa: "کامل‌ترین حوزهٔ فعال کاوش: ۱۵ مسیر شغلی از صفر، ۲۱ شاخهٔ مصاحبه با ۱۹۰۸ سوال مرحله‌به‌مرحله، ۷۱۰ واژهٔ تخصصی با تمثیل روزمره و ۴۳ انیمیشن مفهومی زنده.",
      en: "Kaavosh's flagship live domain: 15 zero-to-hired career paths, 21 interview tracks with 1,908 step-by-step questions, 710 plain-language glossary terms, and 43 interactive visual explainers.",
    },
    audience: {
      fa: "مبتدیان مطلق، دانشجویان، برنامه‌نویسان جویای کار و مدیران محصولی که می‌خواهند زبان فنی تیم را روان بفهمند.",
      en: "Absolute beginners, career switchers, interview candidates, and product collaborators learning to speak fluent engineering.",
    },
    subDisciplines: [
      { fa: "فرانت‌اند و وب", en: "Frontend & Web" },
      { fa: "بک‌اند و دیتابیس", en: "Backend & Databases" },
      { fa: "دواپس و ابر", en: "DevOps & Cloud" },
      { fa: "هوش مصنوعی و داده", en: "AI, ML & Data" },
      { fa: "امنیت سایبری", en: "Cybersecurity" },
      { fa: "موبایل، نهفته و بازی‌سازی", en: "Mobile, Embedded & Game Dev" },
    ],
    samplePhrases: [
      {
        term: "Idempotency",
        faTerm: "توان‌همسانی",
        plainMeaning: {
          fa: "عملیاتی که اگر به اشتباه دو یا ده بار پشت سر هم اجرا شود، دقیقاً همان نتیجهٔ یک‌بار اجرا را دارد — مثلاً دوبار زدن دکمهٔ پرداخت نباید دوبار از حساب کم کند.",
          en: "An operation that produces the exact same result whether triggered once or ten times — so clicking Pay twice never charges a customer twice.",
        },
        analogy: {
          fa: "مثل دکمهٔ آسانسور: هرچقدر هم فشارش بدهی، فقط یک آسانسور برای همان طبقه می‌آید.",
          en: "Like an elevator call button: pressing it five times still summons the elevator once.",
        },
        inConversation: {
          fa: "«برای API پرداخت حتماً Idempotency Key بگذاریم تا در قطع‌ووصل اینترنت تراکنش تکراری ثبت نشود.»",
          en: "“Let's require an idempotency key on the checkout endpoint so network retries never double-charge.”",
        },
      },
      {
        term: "Rate Limiting",
        faTerm: "محدودسازی نرخ درخواست",
        plainMeaning: {
          fa: "تعیین سقف مجاز تعداد درخواست برای هر کاربر در یک بازهٔ زمانی (مثلاً ۱۰۰ درخواست در دقیقه) تا سرور زیر فشار ربات‌ها یا خطا از کار نیفتد.",
          en: "Capping how many requests one user or client can send in a time window (e.g. 100/min) so traffic spikes or bots never take the service down.",
        },
        analogy: {
          fa: "مثل سهمیهٔ ورودی شهربازی در ساعت شلوغی تا صف‌ها قفل نشوند و همه بتوانند سوار شوند.",
          en: "Like a bouncer pacing entry into a venue so the floor stays safe and usable for everyone inside.",
        },
        inConversation: {
          fa: "«روی اندپوینت ورود، Rate Limiting بر اساس IP و شناسهٔ کاربر گذاشتیم تا جلوی حملهٔ حدس رمز گرفته شود.»",
          en: "“We added per-IP rate limiting on login to block credential-stuffing bots.”",
        },
      },
      {
        term: "Technical Debt",
        faTerm: "بدهی فنی",
        plainMeaning: {
          fa: "هزینهٔ آینده‌ای که وقتی برای رسیدن سریع به ددلاین، راه‌حل سریع اما شلخته‌تری انتخاب می‌کنیم روی دوش تیم می‌ماند و بعداً توسعه را کند می‌کند.",
          en: "The future maintenance cost incurred when a team ships a quick workaround today instead of a cleaner design — accruing interest on every later feature.",
        },
        analogy: {
          fa: "مثل تمیز نکردن آشپزخانه بعد از شام برای صرفه‌جویی ۱۰ دقیقه‌ای؛ فردا صبح آشپزی نیم ساعت بیشتر طول می‌کشد.",
          en: "Like skipping the dishes tonight to save ten minutes, then paying half an hour tomorrow before you can cook again.",
        },
        inConversation: {
          fa: "«این اسپرینت ۲۰ درصد ظرفیت را برای پرداخت بدهی فنی سرویس سفارش کنار بگذاریم.»",
          en: "“Let's budget 20% of this sprint to pay down technical debt in the billing service.”",
        },
      },
    ],
    metrics: programmingMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات", en: "Speak the Language" },
        description: {
          fa: "۷۱۰ واژه در ۱۶ دسته با تعریف ساده و تمثیل روزمره.",
          en: "710 terms across 16 categories with plain definitions and analogies.",
        },
        highlights: [
          { fa: "جست‌وجوی زنده دوزبانه", en: "Live bilingual search" },
          { fa: "پیوند متقابل واژه‌های مرتبط", en: "Cross-linked related terms" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری", en: "Learning Paths" },
        description: {
          fa: "۱۵ نقشهٔ راه ۵ مرحله‌ای از صفر تا آمادهٔ استخدام.",
          en: "15 five-stage roadmaps from zero to job-ready.",
        },
        highlights: [
          { fa: "منابع معتبر و مدت‌زمان واقعی", en: "Curated sources & realistic timelines" },
          { fa: "فهرست مهارت‌های قابل‌سنجش هر مرحله", en: "Concrete outcomes per stage" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی و مصاحبه", en: "Real Questions" },
        description: {
          fa: "۱۹۰۸ سوال در ۲۱ شاخه با پاسخ ۳۰ ثانیه‌ای و گام‌به‌گام.",
          en: "1,908 questions across 21 tracks with 30-second and step-by-step answers.",
        },
        highlights: [
          { fa: "فیلتر سطح جونیور تا سنیور", en: "Junior to senior filtering" },
          { fa: "اتصال خودکار به کارت واژه‌نامه", en: "Auto-linked vocabulary cards" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی مفهومی", en: "Visual Explainers" },
        description: {
          fa: "۴۳ انیمیشن زنده ساخته‌شده با کد برای مفاهیم کلیدی.",
          en: "43 live code-drawn concept animations.",
        },
        highlights: [
          { fa: "بارگذاری فوری بدون ویدیو", en: "Instant load with zero video files" },
          { fa: "پشتیبانی کامل فارسی و انگلیسی", en: "Bilingual labels & captions" },
        ],
      },
    ],
  },
  {
    slug: "sports",
    status: "live",
    cluster: "sports",
    icon: "trophy",
    accent: "emerald",
    title: {
      fa: "ورزش، تاکتیک و فیزیولوژی تمرین",
      en: "Sports, Tactics & Exercise Science",
    },
    shortTitle: { fa: "ورزش و تمرین", en: "Sports" },
    tagline: {
      fa: "از تاکتیک فوتبال، بسکتبال و علم تمرین تا المپیک زمستانی، شمشیربازی، فرمول ۱ و رشته‌های خاص جهان",
      en: "From football tactics, strength science & F1 to Winter Olympics, fencing & lesser-known world sports",
    },
    description: {
      fa: "دانشنامهٔ جامع دنیای ورزش در کاوش: ۲۲۴ واژهٔ دوزبانه در ۱۲ شاخه (از فوتبال و بدنسازی تا کرلینگ، بیاتلون، سنگ‌نوردی، جهت‌یابی، کبدی و هاکی زیر آب)، ۸ مسیر یادگیری ۵ مرحله‌ای، ۱۲۰ سوال واقعی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's complete live sports atlas: 224 bilingual terms across 12 categories (from football and strength science to curling, biathlon, climbing, orienteering, kabaddi & underwater hockey), 8 five-stage learning paths, 120 real questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "علاقه‌مندان ورزش، تازه‌واردان به باشگاه، مربیان جوان، گزارشگران و کاوشگران رشته‌های المپیکی و خاص.",
      en: "Sports fans, gym beginners, aspiring coaches, commentators, and explorers of Olympic & niche sports.",
    },
    subDisciplines: [
      { fa: "فوتبال، بسکتبال، والیبال و راکتی", en: "Football, Court & Racquet Sports" },
      { fa: "بدنسازی، استقامت و فیزیولوژی", en: "Strength, Endurance & Physiology" },
      { fa: "شنا، آبی و المپیک زمستانی", en: "Aquatics & Winter Olympics" },
      { fa: "رزمی، شمشیربازی و دقتی", en: "Combat, Fencing & Precision" },
      { fa: "فرمول ۱، موتور اسپرت و دوچرخه‌سواری", en: "Formula 1, Motorsport & Cycling" },
      { fa: "رشته‌های خاص و جهانی (ARISF)", en: "Lesser-Known & ARISF Sports" },
    ],
    samplePhrases: [
      {
        term: "xG (Expected Goals)",
        faTerm: "گل مورد انتظار",
        plainMeaning: {
          fa: "عددی بین ۰ تا ۱ برای هر شوت که نشان می‌دهد بر اساس زاویه، فاصله و موقعیت مدافعان، به‌طور تاریخی چند درصد از شوت‌های مشابه گل شده‌اند.",
          en: "A 0-to-1 probability assigned to every shot measuring how often historically similar chances from that angle, distance, and pressure become goals.",
        },
        analogy: {
          fa: "مثل کیفیت موقعیت‌ها در شطرنج: ممکن است بازی ۱-۰ تمام شود اما xG نشان دهد تیم بازنده سه موقعیت عالی ساخته بوده است.",
          en: "Like measuring the quality of chances rather than lucky bounces — showing who truly controlled danger even in a 1–0 match.",
        },
        inConversation: {
          fa: "«تیم فقط یک گل زد اما xG آن‌ها ۲.۶ بود؛ یعنی مشکل در خلق موقعیت نیست، در تمام‌کنندگی است.»",
          en: "“They only scored once, but generated 2.6 xG — the issue is finishing, not chance creation.”",
        },
      },
      {
        term: "Hammer (Curling)",
        faTerm: "همر (آخرین سنگ کرلینگ)",
        plainMeaning: {
          fa: "امتیاز پرتاب آخرین سنگ در هر راند (End) کرلینگ که به تیم اجازه می‌دهد با دیدن تمام سنگ‌های روی یخ تصمیم نهایی را بگیرد.",
          en: "The advantage of throwing the final stone of a curling end — letting a team react to every stone already on the ice.",
        },
        analogy: {
          fa: "مثل داشتن نوبت آخر در شطرنج وقتی حریف دیگر مهره‌ای برای حرکت دادن ندارد.",
          en: "Like taking the final shot when your opponent has no stones left to answer.",
        },
        inConversation: {
          fa: "«به جای گرفتن ۱ امتیاز، خانه را پاک کردند تا همر را برای راند بعدی نگه دارند.»",
          en: "“They blanked the end on purpose to keep the Hammer for the next end.”",
        },
      },
      {
        term: "Progressive Overload",
        faTerm: "اضافه‌بار تدریجی",
        plainMeaning: {
          fa: "اصل بنیادین رشد عضله و قدرت: باید به‌تدریج فشار تمرین (وزنه، تکرار یا کنترل حرکت) را کمی بالاتر از عادت فعلی بدن ببرید تا بدن مجبور به سازگاری شود.",
          en: "The foundational rule of strength adaptation: gradually increasing training demand (load, reps, or volume) so muscles and connective tissue grow stronger.",
        },
        analogy: {
          fa: "اگر هر روز همان کتاب ۵ صفحه‌ای را بخوانی سرعت خواندنت تغییر نمی‌کند؛ بدن هم فقط با چالش کوچک اما مستمر قوی‌تر می‌شود.",
          en: "Like leveling up in a game: repeating level 1 forever keeps you comfortable, while nudging difficulty up builds real capacity.",
        },
        inConversation: {
          fa: "«به‌جای عوض‌کردن هرهفته‌ای برنامه، روی اضافه‌بار تدریجی در حرکات پایه تمرکز کن.»",
          en: "“Stop switching routines every week — track progressive overload on your core lifts.”",
        },
      },
    ],
    metrics: sportsMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات ورزش", en: "Speak Sports Fluently" },
        description: {
          fa: "۲۲۴ واژهٔ دوزبانه در ۱۲ شاخه با فیلتر رشته‌های خاص، تمثیل روزمره و مثال در مکالمه.",
          en: "224 bilingual terms across 12 categories with niche/Olympic spotlight filter, analogies, and real usage.",
        },
        highlights: [
          { fa: "فوتبال، بسکتبال، بدنسازی، فرمول ۱ و شنا", en: "Football, basketball, strength, F1 & aquatics" },
          { fa: "کرلینگ، بیاتلون، شمشیربازی، جهت‌یابی، کبدی و هاکی زیر آب", en: "Curling, biathlon, fencing, orienteering, kabaddi & underwater hockey" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری ورزش", en: "Sports Learning Paths" },
        description: {
          fa: "۸ نقشهٔ راه ۵ مرحله‌ای (۴۰ مرحله) از صفر تا تحلیلگر، ورزشکار آگاه و کاوشگر رشته‌های جهانی.",
          en: "8 five-stage roadmaps (40 stages) from beginner to tactical reader, informed athlete, and world-sports explorer.",
        },
        highlights: [
          { fa: "منابع معتبر فدراسیون‌های جهانی (FIFA، FIE، World Curling، IFSC، FIA)", en: "Authoritative federation guides (FIFA, FIE, World Curling, IFSC, FIA)" },
          { fa: "مسیر اختصاصی رشته‌های خاص و المپیکی کمترشناخته‌شده", en: "Dedicated Explorer's Guide to Lesser-Known & ARISF sports" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی و باورهای غلط", en: "Real Questions & Myths" },
        description: {
          fa: "۱۲۰ سوال در ۸ شاخه با پاسخ کوتاه، مراحل گام‌به‌گام و اتصال مستقیم به واژه‌نامه.",
          en: "120 questions across 8 tracks with concise answers, step-by-step breakdowns, and linked glossary cards.",
        },
        highlights: [
          { fa: "فیلتر سطح پایه، کاربردی و تخصصی", en: "Foundations, Practical, and Advanced filters" },
          { fa: "رفع باورهای غلط باشگاه، قوانین داوری و فیزیک رشته‌های المپیکی", en: "Gym myth-busting, officiating rules & Olympic physics" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی تعاملی ورزش", en: "Interactive Sports Visuals" },
        description: {
          fa: "۸ انیمیشن تعاملی ساخته‌شده با کد با کنترل زنده برای تاکتیک، فیزیولوژی، کرلینگ، شمشیربازی و فرمول ۱.",
          en: "8 interactive code-drawn diagrams with live toggles for tactics, physiology, curling, fencing, and F1.",
        },
        highlights: [
          { fa: "نیم‌فضای فوتبال، پیک‌اند‌رول، نواحی ضربان و موج دیلود", en: "Half-space xG, Pick & Roll, HR zones & Deload wave" },
          { fa: "جاروکشیدن کرلینگ، حق تقدم شمشیربازی، آندرکات F1 و سنگ‌نوردی", en: "Curling sweeping, Fencing priority, F1 undercut & Climbing energy" },
        ],
      },
    ],
  },
  {
    slug: "finance",
    status: "live",
    disclaimerKind: "financial",
    cluster: "business",
    icon: "landmark",
    accent: "amber",
    title: {
      fa: "مالی، سرمایه‌گذاری و اقتصاد",
      en: "Finance, Markets & Economics",
    },
    shortTitle: { fa: "مالی و اقتصاد", en: "Finance" },
    tagline: {
      fa: "از مدیریت مالی شخصی و خواندن ترازنامه تا اقتصاد کلان، اوراق، مشتقات، کوانت و مالی اسلامی",
      en: "From personal wealth & reading balance sheets to macroeconomics, bonds, derivatives, quant & Islamic finance",
    },
    description: {
      fa: "دانشنامهٔ جامع مالی و اقتصاد در کاوش: ۲۱۶ واژهٔ دوزبانه در ۱۲ شاخه (از مالی شخصی و حسابداری تا اوراق قرضه، اختیار معامله، مالی رفتاری، کوانت، ریزساختار بازار و صکوک)، ۸ مسیر یادگیری ۵ مرحله‌ای، ۱۲۰ سوال واقعی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's complete live finance & economics atlas: 216 bilingual terms across 12 categories (from personal finance & accounting to fixed income, options, behavioral finance, quant microstructure & Sukuk), 8 five-stage learning paths, 120 real questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "افراد علاقه‌مند به سواد مالی، سرمایه‌گذاران تازه‌کار، بنیان‌گذاران استارتاپ، دانشجویان مالی و تحلیلگران جوان.",
      en: "Everyday learners, new investors, founders, finance students, and aspiring analysts seeking fluency without jargon.",
    },
    subDisciplines: [
      { fa: "مالی شخصی و بودجه‌بندی", en: "Personal Finance & Wealth" },
      { fa: "حسابداری و صورت‌های مالی", en: "Accounting & Statements" },
      { fa: "بورس و ارزش‌گذاری بنیادی", en: "Equities & Valuation" },
      { fa: "اقتصاد کلان، تورم و اوراق قرضه", en: "Macro, Inflation & Bonds" },
      { fa: "مشتقات، پورتفو و مالی شرکتی/VC", en: "Derivatives, Portfolio & VC/M&A" },
      { fa: "مالی رفتاری، کوانت، FX و مالی اسلامی", en: "Behavioral, Quant, FX & Islamic Finance" },
    ],
    samplePhrases: [
      {
        term: "Liquidity",
        faTerm: "نقدشوندگی",
        plainMeaning: {
          fa: "سرعت و سهولت تبدیل یک دارایی به پول نقد بدون آنکه مجبور شوید قیمتش را به‌شدت کاهش دهید.",
          en: "How quickly and easily an asset can be converted into cash without forcing a steep price discount.",
        },
        analogy: {
          fa: "سکه یا سهام پرمعامله مثل پول خرد در جیب است که فوری خرج می‌شود؛ اما ملک تجاری ممکن است ماه‌ها برای فروش با قیمت واقعی زمان ببرد.",
          en: "Cash and major ETFs sell in seconds; selling a rare house at fair price can take months.",
        },
        inConversation: {
          fa: "«شرکت سودده است اما چون تمام دارایی‌اش در موجودی انبار قفل شده، مشکل نقدشوندگی دارد.»",
          en: "“The company is profitable on paper, but faces a liquidity crunch because cash is tied up in inventory.”",
        },
      },
      {
        term: "P/E Ratio",
        faTerm: "نسبت قیمت به درآمد",
        plainMeaning: {
          fa: "نسبت قیمت فعلی هر سهم به سود سالانهٔ آن سهم؛ نشان می‌دهد بازار حاضر است چند سال سود فعلی را برای مالکیت آن شرکت بپردازد.",
          en: "Share price divided by annual earnings per share — showing how many years of current profit investors are paying upfront.",
        },
        analogy: {
          fa: "اگر مغازه‌ای سالی ۱۰۰ میلیون سود خالص بدهد و به قیمت ۸۰۰ میلیون فروخته شود، P/E آن ۸ است.",
          en: "Paying $800k for a shop earning $100k a year means buying it at a P/E of 8.",
        },
        inConversation: {
          fa: "«P/E بالاتر الزاماً به معنی گران بودن نیست؛ باید آن را کنار نرخ رشد درآمد شرکت بررسی کرد.»",
          en: "“A higher P/E isn't automatically expensive — compare it against the company's earnings growth rate.”",
        },
      },
      {
        term: "Basis Point (bps)",
        faTerm: "واحد پایه (یک‌صدم درصد)",
        plainMeaning: {
          fa: "معادل ۰.۰۱ درصد (یک‌صدم یک درصد) که برای جلوگیری از ابهام هنگام بیان تغییر نرخ‌های بهره و کارمزد استفاده می‌شود — مثلاً ۵۰ bps یعنی ۰.۵٪.",
          en: "One hundredth of one percentage point (0.01%), used in finance to express rate and fee changes unambiguously — 50 bps equals 0.50%.",
        },
        analogy: {
          fa: "مثل گفتن «۵۰ سانتی‌متر» به‌جای «نصف متر» تا هیچ‌کس دچار خطای نسبی در عدد نشود.",
          en: "Like measuring in millimeters instead of vague fractions so nobody confuses 'up 1%' with 'up 1 percentage point'.",
        },
        inConversation: {
          fa: "«بانک مرکزی نرخ بهره را ۲۵ واحد پایه کاهش داد که دقیقاً مطابق انتظار بازار بود.»",
          en: "“The central bank cut rates by 25 basis points, matching market consensus.”",
        },
      },
    ],
    metrics: financeMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات مالی", en: "Speak Finance Fluently" },
        description: {
          fa: "۲۱۶ واژهٔ دوزبانه در ۱۲ شاخه با فیلتر حوزه‌های تخصصی، تمثیل روزمره و کاربرد واقعی.",
          en: "216 bilingual terms across 12 categories with specialized-finance filter, analogies, and real usage.",
        },
        highlights: [
          { fa: "مالی شخصی، صورت‌های مالی، ارزش‌گذاری، اقتصاد کلان و اوراق", en: "Personal finance, statements, valuation, macro & bonds" },
          { fa: "مشتقات، VC/M&A، مالی رفتاری، کوانت، FX و مالی اسلامی (صکوک)", en: "Derivatives, VC/M&A, behavioral, quant, FX & Islamic finance" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری مالی", en: "Finance Learning Paths" },
        description: {
          fa: "۸ نقشهٔ راه ۵ مرحله‌ای (۴۰ مرحله) از صفر مطلق تا تحلیلگر بنیادی، اقتصاد کلان و مالی تخصصی.",
          en: "8 five-stage roadmaps (40 stages) from zero to fundamental analysis, macro literacy, and specialized markets.",
        },
        highlights: [
          { fa: "منابع معتبر جهانی (Damodaran، CFA، FRED، BIS، Investopedia، IFSB)", en: "Authoritative sources (Damodaran, CFA, FRED, BIS, IFSB)" },
          { fa: "مسیرهای مجزا برای مالی شخصی، اوراق، مشتقات، VC و مالی تخصصی", en: "Dedicated paths for personal wealth, bonds, options, VC & niche finance" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی مالی و مصاحبه", en: "Real Financial Questions" },
        description: {
          fa: "۱۲۰ سوال در ۸ شاخه با پاسخ ۳۰ ثانیه‌ای، تحلیل گام‌به‌گام و پیوند زنده به واژه‌نامه.",
          en: "120 questions across 8 tracks with 30-second answers, step-by-step math, and linked glossary cards.",
        },
        highlights: [
          { fa: "فیلتر سطح پایه، کاربردی و تخصصی با تقسیم متعادل ۵/۵/۵", en: "Foundations, Practical, and Advanced levels (5/5/5 split)" },
          { fa: "سوالات کلاسیک مصاحبه مالی، رفع باورهای غلط و سوگیری‌های رفتاری", en: "Classic analyst questions, investing myths & behavioral biases" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی تعاملی مالی", en: "Interactive Finance Visuals" },
        description: {
          fa: "۸ انیمیشن تعاملی ساخته‌شده با کد با کنترل زنده برای سود مرکب، ترازنامه، منحنی بازده و اختیار معامله.",
          en: "8 interactive code-drawn diagrams with live controls for compounding, statements, yield curve, and options.",
        },
        highlights: [
          { fa: "سود مرکب، پیوند ۳ صورت مالی، پل EV/DCF و مرز کارا", en: "Compounding, 3-statement flow, EV/DCF & efficient frontier" },
          { fa: "منحنی بازده معکوس، الاکلنگ اوراق، بانک مرکزی و نمودار آپشن", en: "Inverted yield curve, bond seesaw, central bank & option payoff" },
        ],
      },
    ],
  },
  {
    slug: "medicine",
    status: "live",
    disclaimerKind: "medical",
    cluster: "science",
    icon: "stethoscope",
    accent: "rose",
    title: {
      fa: "پزشکی، سلامت و علوم زیستی",
      en: "Medicine, Health & Life Sciences",
    },
    shortTitle: { fa: "پزشکی و سلامت", en: "Medicine" },
    tagline: {
      fa: "از خواندن برگهٔ آزمایش، قلب، خواب و داروشناسی تا ایمنی، ژنتیک، شواهد علمی (EBM) و طب فضایی",
      en: "From lab reports, cardiology, sleep & pharmacology to immunology, CRISPR genetics, EBM & aerospace medicine",
    },
    description: {
      fa: "دانشنامهٔ جامع سواد سلامت و علوم پزشکی در کاوش: ۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه (از آزمایش خون و داروشناسی تا ایمنی، علوم اعصاب، MRI/PET، CRISPR، بیماری‌های نادر و طب ارتفاع و فضا)، ۸ مسیر یادگیری ۵ مرحله‌ای، ۱۲۰ سوال واقعی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's complete live health & life sciences atlas: 218 bilingual terms across 12 categories (from blood panels & pharmacology to immunology, sleep neuroscience, imaging, CRISPR, orphan diseases & extreme-environment medicine), 8 five-stage learning paths, 120 real questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "افراد علاقه‌مند به سواد سلامت، بیماران و خانواده‌های آگاه، دانشجویان علوم پزشکی و هرکسی که می‌خواهد گزارش‌های آزمایش و پژوهش‌های پزشکی را بدون ابهام بخواند.",
      en: "Health-literate readers, curious patients, pre-med students, and anyone wanting to read lab reports and medical studies with clarity.",
    },
    subDisciplines: [
      { fa: "آناتومی و برگهٔ آزمایش خون", en: "Anatomy & Lab Panels" },
      { fa: "داروشناسی و تداخلات دارویی", en: "Pharmacology & Interactions" },
      { fa: "قلب، ریه و گردش اکسیژن", en: "Cardiology & Respiratory" },
      { fa: "ایمنی، عفونت، واکسن و خواب", en: "Immunology, Sleep & Brain" },
      { fa: "متابولیسم، تغذیه و شواهد بالینی (EBM)", en: "Metabolism, Nutrition & EBM" },
      { fa: "ژنتیک، تصویربرداری و پزشکی تخصصی/نادر", en: "Genetics, Imaging & Specialized Medicine" },
    ],
    samplePhrases: [
      {
        term: "Half-Life",
        faTerm: "نیمه‌عمر دارو",
        plainMeaning: {
          fa: "مدت‌زمانی که طول می‌کشد تا غلظت یک ماده یا دارو در خون به نصف مقدار اولیه برسد؛ این عدد تعیین می‌کند دارو هر چند ساعت یک‌بار باید مصرف شود.",
          en: "The time required for half of a drug or substance (like caffeine) to be cleared from your bloodstream — explaining dosing schedules.",
        },
        analogy: {
          fa: "اگر نیمه‌عمر کافئین ۵ ساعت باشد، قهوهٔ ساعت ۴ عصر باعث می‌شود ساعت ۹ شب هنوز نصف آن کافئین در بدنت بیدار باشد.",
          en: "With a 5-hour half-life, an afternoon coffee at 4 PM still leaves half its caffeine active at 9 PM.",
        },
        inConversation: {
          fa: "«این دارو نیمه‌عمر طولانی دارد؛ به همین دلیل روزی یک نوبت برای ثابت ماندن اثرش کافی است.»",
          en: "“Because this medication has a long half-life, a single daily dose maintains steady levels.”",
        },
      },
      {
        term: "Biomarker",
        faTerm: "نشانگر زیستی",
        plainMeaning: {
          fa: "یک شاخص قابل‌اندازه‌گیری در خون، بافت یا تصویربرداری (مثل HbA1c یا CRP) که وضعیت واقعی یک فرایند در بدن را بدون حدس نشان می‌دهد.",
          en: "An objectively measurable biological signal (like HbA1c or resting blood pressure) that reflects an underlying physiological state or disease risk.",
        },
        analogy: {
          fa: "مثل چراغ فشار روغن و دمای موتور در داشبورد خودرو که قبل از خرابی جدی هشدار می‌دهند.",
          en: "Like engine temperature and oil-pressure gauges revealing what's happening under the hood.",
        },
        inConversation: {
          fa: "«به جای اتکا به قند یک لحظه، پزشک HbA1c را به‌عنوان نشانگر زیستی میانگین سه‌ماهه چک می‌کند.»",
          en: "“Rather than a single glucose snapshot, clinicians track HbA1c as a three-month biomarker.”",
        },
      },
      {
        term: "Double-Blind Trial",
        faTerm: "کارآزمایی دوسوکور",
        plainMeaning: {
          fa: "روش طلایی پژوهش پزشکی که در آن نه بیمار و نه پزشک ارزیاب تا پایان مطالعه نمی‌دانند چه کسی داروی واقعی و چه کسی دارونما دریافت کرده تا سوگیری ذهنی حذف شود.",
          en: "The gold-standard study design where neither participants nor researchers know who receives the active treatment versus placebo, removing bias.",
        },
        analogy: {
          fa: "مثل تست کور قهوه که نه داور و نه سروکننده نمی‌دانند کدام فنجان متعلق به کدام برند است.",
          en: "Like a blind taste test where neither judge nor server knows which cup holds which brew.",
        },
        inConversation: {
          fa: "«این ادعای مکمل فقط زمانی معتبر است که نتیجهٔ کارآزمایی تصادفی دوسوکور منتشر شده باشد.»",
          en: "“That supplement claim only carries weight once backed by a randomized double-blind trial.”",
        },
      },
    ],
    metrics: medicineMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات پزشکی", en: "Speak Health & Medicine Fluently" },
        description: {
          fa: "۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه با فیلتر پزشکی تخصصی و نادر، تمثیل روزمره و مثال واقعی در مطب.",
          en: "218 bilingual terms across 12 categories with rare/precision spotlight filter, analogies, and clinical usage.",
        },
        highlights: [
          { fa: "برگهٔ آزمایش، داروشناسی، قلب، ایمنی، خواب و متابولیسم", en: "Lab panels, pharmacology, cardiology, immunity, sleep & metabolism" },
          { fa: "پزشکی مبتنی بر شواهد، MRI/PET، CRISPR، پریون، فاژتراپی و طب فضایی", en: "EBM, MRI/PET, CRISPR, prions, phage therapy & aerospace medicine" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری علوم سلامت", en: "Medicine & Health Paths" },
        description: {
          fa: "۸ نقشهٔ راه ۵ مرحله‌ای (۴۰ مرحله) از صفر مطلق تا خواندن برگهٔ آزمایش، داروشناسی و نقد پژوهش‌های بالینی.",
          en: "8 five-stage roadmaps (40 stages) from zero to lab-report literacy, pharmacology, and clinical study appraisal.",
        },
        highlights: [
          { fa: "منابع معتبر جهانی (NIH/MedlinePlus، WHO، Cochrane، NCI، NASA، Oxford CEBM)", en: "Authoritative sources (NIH/MedlinePlus, WHO, Cochrane, NCI, NASA, Oxford CEBM)" },
          { fa: "مرزبندی شفاف آموزشی بدون نسخه یا تشخیص شخصی", en: "Clear educational scope without personal diagnosis or prescribing" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی و تفکیک علم از شایعه", en: "Real Questions & Evidence vs Myths" },
        description: {
          fa: "۱۲۰ سوال در ۸ شاخه با پاسخ کوتاه، مراحل گام‌به‌گام و پیوند زنده به واژه‌نامهٔ پزشکی.",
          en: "120 questions across 8 tracks with concise answers, step-by-step explanations, and linked glossary cards.",
        },
        highlights: [
          { fa: "فیلتر سطح پایه، کاربردی و تخصصی با تقسیم متعادل ۵/۵/۵", en: "Foundations, Practical, and Advanced levels (5/5/5 split)" },
          { fa: "پاسخ به پرسش‌های آزمایش، واکسن، خواب، تغذیه، آمار پزشکی و ژنتیک", en: "Labs, vaccines, sleep, nutrition, medical statistics & genetics" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی تعاملی فرایندهای زیستی", en: "Interactive Biomedical Visuals" },
        description: {
          fa: "۸ انیمیشن تعاملی ساخته‌شده با کد با کنترل زنده برای چرخهٔ قلب، نیمه‌عمر دارو، ایمنی، خواب و ماتریس PPV.",
          en: "8 interactive code-drawn diagrams with live toggles for cardiac cycle, half-life, immunity, sleep & PPV.",
        },
        highlights: [
          { fa: "فشار خون، منحنی اکسیژن-هموگلوبین (اثر بور)، قند-انسولین و خواب REM", en: "Blood pressure, O2-Hb Bohr shift, glucose-insulin & REM hypnogram" },
          { fa: "نیمه‌عمر دارو، پاسخ خاطره‌ای واکسن، ماتریس ۲×۲ تست و قیف کارآزمایی", en: "Drug half-life, immune memory, 2×2 test matrix & trial phases funnel" },
        ],
      },
    ],
  },
  {
    slug: "design",
    status: "live",
    cluster: "creative",
    icon: "palette",
    accent: "violet",
    title: {
      fa: "طراحی، تجربهٔ کاربری، گرافیک و معماری",
      en: "Design, UX, Graphic Arts & Architecture",
    },
    shortTitle: { fa: "طراحی و UX", en: "Design" },
    tagline: {
      fa: "از سلسله‌مراتب بصری، تایپوگرافی، OKLCH و سیستم دیزاین تا چاپ ریزوگراف، طراحی صنعتی و معماری اقلیمی",
      en: "From visual hierarchy, typography, OKLCH & design systems to Risograph print, industrial CMF & passive architecture",
    },
    description: {
      fa: "دانشنامهٔ جامع دنیای طراحی در کاوش: ۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه (از ترکیب‌بندی، تایپوگرافی، UX، دسترس‌پذیری WCAG و سیستم دیزاین تا چاپ لترپرس/ریزوگراف، CMF، بادگیر، مقرنس، کیگومی و Spatial XR)، ۸ مسیر یادگیری ۵ مرحله‌ای، ۱۲۰ سوال واقعی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's complete live design & architecture atlas: 218 bilingual terms across 12 categories (from visual composition, type craft, UX research, WCAG & design systems to Risograph/letterpress print, CMF, Persian windcatchers, Kigumi & Spatial XR), 8 five-stage learning paths, 120 real questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "تازه‌واردان طراحی محصول و UI/UX، گرافیست‌ها، توسعه‌دهندگان فرانت‌اند، دانشجویان معماری و طراحی صنعتی، و علاقه‌مندان به سواد بصری.",
      en: "Aspiring UI/UX & graphic designers, design-minded developers, architecture & industrial design learners, and visual thinkers.",
    },
    subDisciplines: [
      { fa: "ترکیب‌بندی، شبکه و رنگ OKLCH", en: "Composition, Grids & OKLCH Color" },
      { fa: "تایپوگرافی و هنر حروف‌چینی", en: "Typography & Type Foundry Craft" },
      { fa: "پژوهش UX، تعامل و موشن", en: "UX Research, Interaction & Motion" },
      { fa: "سیستم دیزاین و دسترس‌پذیری WCAG/RTL", en: "Design Systems, WCAG & RTL Craft" },
      { fa: "هویت برند، چاپ ریزوگراف و بسته‌بندی", en: "Branding, Risograph & Packaging" },
      { fa: "معماری، طراحی صنعتی و خرد بومی", en: "Architecture, Industrial CMF & Vernacular" },
    ],
    samplePhrases: [
      {
        term: "Visual Hierarchy",
        faTerm: "سلسله‌مراتب بصری",
        plainMeaning: {
          fa: "چیدمان آگاهانهٔ اندازه، کنتراست، فاصله و رنگ تا چشم کاربر بدون فکرکردن دقیقاً به ترتیب اولویت (تیتر، پیام، دکمه) روی صفحه حرکت کند.",
          en: "Deliberately controlling scale, contrast, spacing, and alignment so the eye reads elements in exact order of importance without effort.",
        },
        analogy: {
          fa: "مثل تیتر درشت صفحهٔ اول روزنامه، زیرتیتر متوسط و متن اصلی — اگر همه یک اندازه باشند، هیچ‌چیز خوانده نمی‌شود.",
          en: "Like a newspaper front page: when everything shouts at the same volume, nothing gets heard.",
        },
        inConversation: {
          fa: "«این صفحه شلوغ نیست، فقط سلسله‌مراتب بصری ندارد؛ دکمهٔ اصلی و فرعی وزن یکسان دارند.»",
          en: "“The screen isn't overcrowded — its visual hierarchy is flat because primary and secondary actions have equal weight.”",
        },
      },
      {
        term: "Affordance",
        faTerm: "نشانهٔ کاربری (افوردنس)",
        plainMeaning: {
          fa: "ویژگی ظاهری یک شیء یا المان رابط کاربری که بدون نیاز به توضیح متنی، فوری به کاربر می‌فهماند با آن چه کاری می‌توان کرد (کلیک، کشیدن، باز کردن).",
          en: "Visual and structural cues that immediately signal how an object or UI control can be interacted with — no manual required.",
        },
        analogy: {
          fa: "دستهٔ در می‌گوید «بکش»، صفحهٔ فلزی تخت روی در می‌گوید «هل بده».",
          en: "A vertical handle signals 'pull'; a flat metal plate signals 'push'.",
        },
        inConversation: {
          fa: "«کارت‌ها شبیه متن ساده‌اند و Affordance کلیک‌پذیری ندارند؛ باید حالت هاور و فلش هدایت اضافه کنیم.»",
          en: "“Users aren't clicking those rows because they lack clickable affordance.”",
        },
      },
      {
        term: "Kerning",
        faTerm: "فاصله‌گذاری اختصاصی میان دو حرف",
        plainMeaning: {
          fa: "تنظیم دقیق فضای خالی میان یک جفت حرف خاص (مثل A و V) تا فاصلهٔ حروف از نظر چشمی یکنواخت دیده شود، نه فقط از نظر ریاضی.",
          en: "Adjusting the visual spacing between a specific pair of characters (such as A and V) so words look optically even.",
        },
        analogy: {
          fa: "مثل چیدن قاب‌عکس‌های با اندازه‌های متفاوت روی دیوار طوری که چشم آن‌ها را متعادل ببیند.",
          en: "Like spacing oddly shaped furniture by eye rather than a rigid ruler so the room feels balanced.",
        },
        inConversation: {
          fa: "«لوگوتایپ آماده است، فقط قبل از خروجی نهایی Kerning بین حروف درشت را دستی اصلاح کن.»",
          en: "“Before exporting the wordmark, tighten the kerning between those two display letters.”",
        },
      },
    ],
    metrics: designMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات طراحی", en: "Speak Design Fluently" },
        description: {
          fa: "۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه با فیلتر طراحی تخصصی (چاپ، تایپ‌فاندری، CMF، معماری بومی و XR).",
          en: "218 bilingual terms across 12 categories with specialized-craft filter (print, type foundry, CMF, vernacular & XR).",
        },
        highlights: [
          { fa: "ترکیب‌بندی، تایپوگرافی، OKLCH، پژوهش UX، سیستم دیزاین و WCAG/RTL", en: "Composition, typography, OKLCH, UX research, design systems & WCAG/RTL" },
          { fa: "ریزوگراف، لترپرس، دای‌لاین، تلهٔ مرکب، CMF، بادگیر، مقرنس و کیگومی", en: "Risograph, letterpress, dielines, ink traps, CMF, Badgir, Muqarnas & Kigumi" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری طراحی و معماری", en: "Design & Spatial Paths" },
        description: {
          fa: "۸ نقشهٔ راه ۵ مرحله‌ای (۴۰ مرحله) از مبانی بصری و تایپوگرافی تا سیستم دیزاین، چاپ و معماری اقلیمی.",
          en: "8 five-stage roadmaps (40 stages) from visual foundations and typography to design systems, print, and architecture.",
        },
        highlights: [
          { fa: "منابع معتبر جهانی (W3C WCAG، NN/g، Material، Apple HIG، Thinking with Type، Vitsoe)", en: "Authoritative sources (W3C WCAG, NN/g, Material, Apple HIG, Thinking with Type, Vitsoe)" },
          { fa: "مسیرهای اختصاصی برای دسترس‌پذیری RTL، چاپ هنری و طراحی صنعتی/معماری", en: "Dedicated paths for RTL accessibility, tactile print & industrial/spatial craft" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی، نقد طراحی و مصاحبه", en: "Real Questions & Design Critique" },
        description: {
          fa: "۱۲۰ سوال در ۸ شاخه با پاسخ ۳۰ ثانیه‌ای، مراحل اجرایی و اتصال زنده به واژه‌نامهٔ طراحی.",
          en: "120 questions across 8 tracks with 30-second answers, actionable steps, and linked glossary cards.",
        },
        highlights: [
          { fa: "فیلتر سطح پایه، کاربردی و تخصصی با تقسیم متعادل ۵/۵/۵", en: "Foundations, Practical, and Advanced levels (5/5/5 split)" },
          { fa: "از کرنینگ و OKLCH و Dark Patterns تا Overprint، Draft Angle و Spatial XR", en: "From kerning, OKLCH & dark patterns to overprint, draft angles & Spatial XR" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی تعاملی قوانین طراحی", en: "Interactive Design Visuals" },
        description: {
          fa: "۸ انیمیشن تعاملی ساخته‌شده با کد با کنترل زنده برای سلسله‌مراتب، شبکه، تایپوگرافی، WCAG، گشتالت، UX، موشن و معماری.",
          en: "8 interactive code-drawn diagrams with live controls for hierarchy, grids, type, WCAG, Gestalt, UX laws, motion & solar sections.",
        },
        highlights: [
          { fa: "سلسله‌مراتب بصری، شبکه ۱۲/۸/۴ ستونه، آناتومی حروف/Overshoot و کنتراست WCAG", en: "Visual hierarchy, 12/8/4 grids, type overshoot & WCAG contrast" },
          { fa: "اصول گشتالت، قانون فیتس و هیک، فیزیک فنر و مقطع خورشیدی-بادگیر", en: "Gestalt laws, Fitts & Hick, spring physics & passive solar Badgir section" },
        ],
      },
    ],
  },
  {
    slug: "business",
    status: "live",
    disclaimerKind: "legal",
    cluster: "business",
    icon: "briefcase",
    accent: "sky",
    title: {
      fa: "کسب‌وکار، محصول و حقوق پایه",
      en: "Business, Product & Everyday Law",
    },
    shortTitle: { fa: "کسب‌وکار و محصول", en: "Business" },
    tagline: {
      fa: "از استراتژی، مدیریت محصول، اقتصاد واحد SaaS و فروش B2B تا عملیات ناب، جدول سهام، قراردادها و اینکوترمز",
      en: "From strategy, product discovery, SaaS unit economics & B2B sales to Lean ops, cap tables, contracts & Incoterms",
    },
    description: {
      fa: "دانشنامهٔ جامع دنیای کسب‌وکار، محصول، عملیات و حقوق پایه در کاوش: ۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه (از بوم کسب‌وکار، RICE، LTV:CAC، MEDDPICC، اثر شلاقی و OKR تا SAFE، ترجیح نقدینگی، NDA/MSA، لایسنس متن‌باز، GDPR، اینکوترمز و ZOPA/BATNA)، ۸ مسیر یادگیری ۵ مرحله‌ای، ۱۲۰ سوال واقعی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's complete live business, product & commercial law atlas: 218 bilingual terms across 12 categories (from strategy moats, RICE, LTV:CAC, MEDDPICC, Bullwhip & OKRs to SAFEs, liquidation preferences, NDA/MSA, open-source licenses, GDPR, Incoterms & ZOPA/BATNA), 8 five-stage learning paths, 120 real questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "بنیان‌گذاران استارتاپ، مدیران محصول و عملیات، متخصصان فنی در مسیر رهبری، تیم‌های فروش و بازاریابی B2B، بازرگانان و فریلنسرها.",
      en: "Startup founders, product & operations managers, engineers stepping into leadership, B2B sales/growth teams, international traders, and freelancers.",
    },
    subDisciplines: [
      { fa: "استراتژی، خندق رقابتی و پلتفرم‌ها", en: "Strategy, Moats & Platforms" },
      { fa: "مدیریت محصول، کشف و اولویت‌بندی", en: "Product Management & Discovery" },
      { fa: "معیارهای SaaS، ماندگاری و اقتصاد واحد", en: "SaaS Metrics & Unit Economics" },
      { fa: "بازاریابی، فروش B2B، قیمت‌گذاری و مذاکره", en: "Marketing, B2B Sales & Negotiation" },
      { fa: "عملیات ناب، اجایل، زنجیرهٔ تأمین و OKR", en: "Lean Ops, Agile, Supply Chain & OKRs" },
      { fa: "جذب سرمایه، جدول سهام، قراردادها و تجارت بین‌الملل", en: "Fundraising, Cap Tables, Law & Trade" },
    ],
    samplePhrases: [
      {
        term: "Unit Economics",
        faTerm: "اقتصاد واحد",
        plainMeaning: {
          fa: "بررسی اینکه روی هر «یک مشتری» یا «یک سفارش» به‌تنهایی سود می‌کنیم یا ضرر — با مقایسهٔ درآمد طول عمر مشتری (LTV) با هزینهٔ جذب او (CAC).",
          en: "Measuring whether you make or lose money on a single customer or order by comparing Customer Lifetime Value (LTV) against Acquisition Cost (CAC).",
        },
        analogy: {
          fa: "اگر هر لیوان لیموناد ۱۰ هزار تومان هزینه دارد و ۹ هزار تومان می‌فروشی، با فروختن یک میلیون لیوان فقط سریع‌تر ورشکست می‌شوی.",
          en: "Selling lemonade for $1 when each cup costs $1.20 means scale only accelerates losses.",
        },
        inConversation: {
          fa: "«قبل از افزایش بودجهٔ تبلیغات باید مطمئن شویم اقتصاد واحد روی اولین سفارش مثبت یا نزدیک سر‌به‌سر است.»",
          en: "“Before scaling paid acquisition, let's verify our unit economics work at the single-customer level.”",
        },
      },
      {
        term: "Churn Rate",
        faTerm: "نرخ ریزش مشتری",
        plainMeaning: {
          fa: "درصد مشتریان یا مشترکانی که در یک بازهٔ مشخص (مثلاً هر ماه) اشتراک خود را لغو می‌کنند یا دیگر برنمی‌گردند.",
          en: "The percentage of subscribers or customers who cancel or stop using a product during a given period.",
        },
        analogy: {
          fa: "مثل سوراخ کف سطل آب: اگر سرعت خالی شدن سطل زیاد باشد، ریختن آب جدید (تبلیغات) هرگز سطل را پر نمی‌کند.",
          en: "Like a leak in a bucket: high churn drains growth no matter how fast you pour new sign-ups in.",
        },
        inConversation: {
          fa: "«کاهش ۲ درصدی Churn ماهانه اثر بلندمدت بیشتری از دوبرابر کردن بودجهٔ جذب دارد.»",
          en: "“Cutting monthly churn by 2% compounds faster than doubling top-of-funnel ad spend.”",
        },
      },
      {
        term: "Vesting & Cliff",
        faTerm: "آزادسازی تدریجی سهام و دورهٔ انتظار",
        plainMeaning: {
          fa: "در قرارداد سهام استارتاپ، سهم شما به‌جای روز اول، در طول چند سال (مثلاً ۴ سال) به‌تدریج مالکیت قطعی می‌یابد و در سال اول (Cliff) تا پایان ماه دوازدهم هیچ بخشی آزاد نمی‌شود.",
          en: "Earned equity unlocks gradually over years (commonly 4-year vesting) after an initial waiting threshold (1-year cliff) before the first slice vests.",
        },
        analogy: {
          fa: "مثل قفل زمانی روی پاداش همکاری بلندمدت تا اگر کسی بعد از دو ماه رفت، بخشی از شرکت را با خود نبرد.",
          en: "Like a time-locked vault ensuring founders and early teammates stay committed before keeping ownership.",
        },
        inConversation: {
          fa: "«پیشنهاد شامل ۱ درصد سهام با Vesting چهارساله و Cliff یک‌ساله است.»",
          en: "“The offer includes 1% equity on a standard four-year vesting schedule with a one-year cliff.”",
        },
      },
    ],
    metrics: businessMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "زبان و اصطلاحات کسب‌وکار و حقوق پایه", en: "Speak Business & Contracts Fluently" },
        description: {
          fa: "۲۱۸ واژهٔ دوزبانه در ۱۲ شاخه با فیلتر مفاهیم تخصصی (قراردادها، جدول سهام، اینکوترمز، عملیات و مذاکره).",
          en: "218 bilingual terms across 12 categories with specialized filter for contracts, cap tables, Incoterms & ops.",
        },
        highlights: [
          { fa: "استراتژی، مدیریت محصول، معیارهای SaaS، بازاریابی، فروش B2B و قیمت‌گذاری", en: "Strategy, PM, SaaS metrics, growth loops, B2B sales & pricing" },
          { fa: "SAFE، ترجیح نقدینگی، MSA/SOW، سقف مسئولیت، GPL/MIT، GDPR، اینکوترمز و BATNA", en: "SAFE, liquidation preference, MSA/SOW, indemnity, GPL/MIT, GDPR, Incoterms & BATNA" },
        ],
      },
      {
        key: "paths",
        title: { fa: "مسیرهای یادگیری محصول، عملیات و حقوق", en: "Business, Product & Law Paths" },
        description: {
          fa: "۸ نقشهٔ راه ۵ مرحله‌ای (۴۰ مرحله) از بوم کسب‌وکار و مدیریت محصول تا جذب سرمایه، زنجیرهٔ تأمین و تجارت بین‌الملل.",
          en: "8 five-stage roadmaps (40 stages) from business models and PM to fundraising, supply chains, and commercial law.",
        },
        highlights: [
          { fa: "منابع معتبر جهانی (Y Combinator، SVPG، Reforge، HBR، Lean.org، WIPO، Cornell LII، ICC)", en: "Authoritative sources (YC, SVPG, Reforge, HBR, Lean.org, WIPO, Cornell LII, ICC)" },
          { fa: "مسیرهای اختصاصی برای اقتصاد واحد SaaS، مذاکرهٔ هاروارد و سواد قراردادی", en: "Dedicated tracks for SaaS unit economics, Harvard negotiation & contract literacy" },
        ],
      },
      {
        key: "questions",
        title: { fa: "سوالات واقعی، کیس‌استادی و مذاکره", en: "Real Questions & Business Cases" },
        description: {
          fa: "۱۲۰ سوال در ۸ شاخه با پاسخ ۳۰ ثانیه‌ای، مراحل گام‌به‌گام و پیوند زنده به واژه‌نامهٔ کسب‌وکار.",
          en: "120 questions across 8 tracks with 30-second answers, actionable breakdowns, and linked glossary cards.",
        },
        highlights: [
          { fa: "فیلتر سطح پایه، کاربردی و تخصصی با تقسیم متعادل ۵/۵/۵", en: "Foundations, Practical, and Advanced levels (5/5/5 split)" },
          { fa: "از LTV:CAC و RICE و MEDDPICC تا ترجیح نقدینگی، AGPL، اینکوترمز CIF و داوری", en: "From LTV:CAC, RICE & MEDDPICC to liquidation preferences, AGPL, CIF Incoterms & arbitration" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "تصویرسازی تعاملی مدل‌های کسب‌وکار", en: "Interactive Business Models" },
        description: {
          fa: "۸ انیمیشن تعاملی کدنویسی‌شده برای اقتصاد واحد، حلقه‌های رشد، کوهورت، RICE، OKR، جدول سهام، اثر شلاقی و ZOPA.",
          en: "8 interactive code-drawn diagrams for LTV:CAC, growth loops, retention, RICE, OKRs, cap tables, bullwhip & ZOPA.",
        },
        highlights: [
          { fa: "اقتصاد واحد LTV:CAC، قیف خطی در برابر حلقهٔ رشد، منحنی خندان NRR و امتیازدهی RICE", en: "LTV:CAC payback, growth loops, smiling NRR curves & RICE scoring" },
          { fa: "OKR نتیجه‌محور، وستینگ ۴ساله و رقیق‌شدن، اثر شلاقی زنجیرهٔ تأمین و ZOPA/BATNA", en: "Outcome OKRs, 4-year cliff dilution, supply-chain bullwhip & ZOPA/BATNA" },
        ],
      },
    ],
  },
  {
    slug: "culinary",
    status: "live",
    cluster: "lifestyle",
    icon: "utensils",
    accent: "amber",
    title: {
      fa: "آشپزی، علم غذا و قهوهٔ تخصصی",
      en: "Culinary Arts, Food Science & Coffee",
    },
    shortTitle: { fa: "آشپزی و قهوه", en: "Culinary" },
    tagline: {
      fa: "بفهمید سرآشپزها، نانواها و باریستاها پشت اصطلاحات حرارت، تخمیر و عصاره‌گیری دقیقاً از چه صحبت می‌کنند",
      en: "Understand the food science, kitchen craft, and specialty coffee language behind great cooking and brewing",
    },
    description: {
      fa: "به‌جای حفظ‌کردن طوطی‌وار دستورها، زبان تکنیک‌ها را یاد بگیرید: ۲۱۸ واژهٔ آشپزی، نانوایی، تخمیر و قهوهٔ تخصصی، ۸ مسیر یادگیری مرحله‌به‌مرحله، ۱۲۰ سوال عیب‌یابی واقعی و ۸ تصویرسازی تعاملی.",
      en: "Move beyond memorizing recipes: 218 culinary, baking, fermentation, and specialty coffee terms, 8 step-by-step learning paths, 120 real troubleshooting questions, and 8 interactive visual explainers.",
    },
    audience: {
      fa: "آشپزان خانگی، باریستاها و علاقه‌مندان قهوهٔ تخصصی، نانواهای خمیرترش و هرکسی که می‌خواهد «چرایی» طعم و بافت را بفهمد.",
      en: "Home cooks, aspiring baristas, sourdough bakers, and anyone curious about why heat, flavor, and extraction work.",
    },
    subDisciplines: [
      { fa: "کنترل حرارت و مهارت چاقو", en: "Heat Control & Knife Craft" },
      { fa: "توازن طعم، سس‌ها و امولسیون", en: "Flavor Balance, Sauces & Emulsions" },
      { fa: "نانوایی، خمیرترش و شیرینی‌پزی", en: "Artisan Baking, Sourdough & Pastry" },
      { fa: "تخمیر، کوجی و آشپزی ایرانی", en: "Fermentation, Koji & Persian Cuisine" },
      { fa: "قهوهٔ تخصصی، برشته‌کاری و اسپرسو", en: "Specialty Coffee, Roasting & Espresso" },
      { fa: "آشپزی مدرن و ایمنی غذایی", en: "Modernist Technique & Food Safety" },
    ],
    samplePhrases: [
      {
        term: "Maillard Reaction",
        faTerm: "واکنش مایارد (طلایی‌شدن طعمی)",
        plainMeaning: {
          fa: "واکنش شیمیایی بین پروتئین‌ها و قندها در دمای حدود ۱۴۰ تا ۱۶۵ درجه که سطح نان، گوشت یا سیب‌زمینی را طلایی و سرشار از عطر پیچیده می‌کند — متفاوت از کاراملی‌شدن شکر.",
          en: "The chemical reaction between amino acids and sugars around 140–165°C that creates deeply flavorful golden-brown crusts on seared food and baked bread.",
        },
        analogy: {
          fa: "دلیل اینکه نان تست‌شده یا پیاز تفت‌داده ده‌ها برابر خوش‌عطرتر از نسخهٔ آب‌پز آن است (چون آب جلوی رسیدن دما به بالای ۱۰۰ درجه را می‌گیرد).",
          en: "Why toasted bread and seared steak taste dramatically richer than steamed versions — surface moisture blocks browning.",
        },
        inConversation: {
          fa: "«قبل از تفت‌دادن قارچ، ماهیتابه را شلوغ نکن و رویش را خشک کن تا واکنش مایارد اتفاق بیفتد، نه آب‌پز شدن.»",
          en: "“Pat the surface dry and don't crowd the pan so you get the Maillard reaction instead of steaming.”",
        },
      },
      {
        term: "Mise en Place",
        faTerm: "چیدمان و آماده‌سازی پیش از پخت",
        plainMeaning: {
          fa: "قانون طلایی آشپزخانه‌های حرفه‌ای: تمام مواد را قبل از روشن‌کردن شعله بشویید، خرد کنید، وزن کنید و مرتب کنار دست بگذارید.",
          en: "Literally 'everything in its place' — washing, chopping, measuring, and organizing every ingredient before turning on the heat.",
        },
        analogy: {
          fa: "مثل چیدن ابزار جراحی قبل از شروع عمل تا وسط کار با تابهٔ داغ دنبال چاقو یا ادویه نگردی.",
          en: "Like laying out tools before assembling furniture so nothing burns while you hunt for salt.",
        },
        inConversation: {
          fa: "«راز آرامش در آشپزی سریع، ۱۰ دقیقه Mise en Place قبل از داغ‌کردن تابه است.»",
          en: "“Calm cooking starts with ten minutes of mise en place before lighting the stove.”",
        },
      },
      {
        term: "Emulsion",
        faTerm: "امولسیون (پیوند آب و روغن)",
        plainMeaning: {
          fa: "مخلوط پایدار دو مایع که به‌طور طبیعی با هم ترکیب نمی‌شوند (مثل آب و روغن) با کمک هم‌زدن و یک عامل پیونددهنده مثل زردهٔ تخم‌مرغ یا خردل.",
          en: "A smooth, stable suspension of two liquids that normally repel each other (oil and water), bound through agitation and an emulsifier like mustard or egg yolk.",
        },
        analogy: {
          fa: "مثل میانجی‌ای که دست روغن را با یک دست و دست آب را با دست دیگر می‌گیرد تا سس مایونز یا سس پاستا یکدست و مخملی بماند.",
          en: "Like a diplomatic bridge holding oil with one hand and water with the other so sauces stay glossy instead of splitting.",
        },
        inConversation: {
          fa: "«کمی از آب نشاسته‌ای پاستا اضافه کن و تند هم بزن تا کره و پنیر تبدیل به امولسیون براق شوند.»",
          en: "“Splash in starchy pasta water and toss vigorously to form a glossy emulsion.”",
        },
      },
    ],
    metrics: culinaryMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "واژه‌نامهٔ آشپزی، علم غذا و قهوه (۲۱۸ واژه)", en: "Culinary & Coffee Glossary (218 terms)" },
        description: {
          fa: "۱۲ دسته از حرارت و چاقو تا سس‌های مادر، نانوایی خمیرترش، تخمیر، آشپزی ایرانی، برشته‌کاری و اسپرسو.",
          en: "12 categories spanning heat & knife skills, sauces, sourdough baking, fermentation, Persian craft, roasting & espresso.",
        },
        highlights: [
          { fa: "واکنش مایارد، امولسیون، ژلاتینه‌شدن، درصد نانوا و تخمیر لاکتو", en: "Maillard, emulsions, gelatinization, baker's % & lacto-fermentation" },
          { fa: "فراوری طبیعی و شسته، کراک اول، TDS، درصد عصاره‌گیری و چنلینگ", en: "Washed vs natural process, first crack, TDS, EY% & channeling" },
        ],
      },
      {
        key: "paths",
        title: { fa: "۸ مسیر یادگیری (۴۰ مرحلهٔ عملی)", en: "8 Learning Paths (40 practical stages)" },
        description: {
          fa: "از پایهٔ آشپزخانه و کنترل حرارت تا سس‌سازی، شیمی غذا، نان خمیرترش، تخمیر، برشته‌کاری و اسپرسوی دقیق.",
          en: "From kitchen fundamentals and heat control to sauces, food chemistry, sourdough, fermentation, roasting, and espresso.",
        },
        highlights: [
          { fa: "مسیرهای آشپزی اصولی، نانوایی خمیرترش، تخمیر و آشپزی ایرانی", en: "Core cooking, sourdough baking, fermentation & Persian cuisine paths" },
          { fa: "مسیرهای مبدأ و برشته‌کاری قهوه، اسپرسو و دم‌آوری دمی", en: "Specialty coffee origins, roasting, espresso & pour-over paths" },
        ],
      },
      {
        key: "questions",
        title: { fa: "۱۲۰ سوال عیب‌یابی واقعی در ۸ شاخه", en: "120 Real Troubleshooting Q&As (8 tracks)" },
        description: {
          fa: "پاسخ‌های علمی و کاربردی به خطاهای رایج آشپزخانه، تنور نانوایی و بار قهوه در سه سطح پایه، کاربردی و تخصصی.",
          en: "Science-backed fixes for everyday kitchen, bakery, and coffee bar issues across foundational, practical, and advanced levels.",
        },
        highlights: [
          { fa: "چرا سس برید؟ چرا استیک سفت شد؟ چرا نان خمیرترش تخت درآمد؟", en: "Why sauces split, steaks toughen, and sourdough flattens" },
          { fa: "چرا اسپرسو ترش یا گس شد؟ شیمی آب قهوه و ته‍دیگ طلایی", en: "Sour vs bitter espresso dial-in, brewing water & crisp tahdig" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "۸ تصویرسازی تعاملی علم غذا و قهوه", en: "8 Interactive Food & Coffee Visuals" },
        description: {
          fa: "آزمایشگاه‌های زنده برای دیدن اثر دما، هیدراتاسیون، درجهٔ آسیاب، پروفیل رُست و ایمنی غذایی.",
          en: "Interactive visual labs for heat zones, emulsions, flavor balance, dough hydration, extraction, roast curves & food safety.",
        },
        highlights: [
          { fa: "مناطق دمایی مایارد، پایداری امولسیون، ماتریس طعم و هیدراتاسیون خمیرترش", en: "Maillard heat zones, emulsion stability, flavor balance & dough hydration" },
          { fa: "نمودار عصاره‌گیری SCA، تنظیم اسپرسو، منحنی برشته‌کاری و منطقهٔ خطر دما", en: "SCA extraction chart, espresso dial-in, roast curve & danger zone" },
        ],
      },
    ],
  },
  {
    slug: "music",
    status: "live",
    cluster: "creative",
    icon: "music",
    accent: "cyan",
    title: {
      fa: "موسیقی، تئوری و تولید صوت",
      en: "Music Theory & Audio Production",
    },
    shortTitle: { fa: "موسیقی و صدا", en: "Music" },
    tagline: {
      fa: "دایرةالمعارف جامع تئوری موسیقی، ردیف ایرانی، ضبط خانگی، سینتی‌سایزر، میکس و مسترینگ",
      en: "Complete encyclopedia of music theory, Persian Radif, recording, synthesis, mixing & mastering",
    },
    description: {
      fa: "از دایرهٔ پنجم‌ها، گام‌ها، پلی‌ریتم و ردیف و دستگاه‌های موسیقی ایرانی تا آکوستیک اتاق، میکروفن، DAW و MIDI، سنتز ADSR، اکولایزر، کمپرسور، مسترینگ LUFS و حقوق نشر موسیقی — به زبان ساده و کاربردی.",
      en: "From the Circle of Fifths, modes, polyrhythms, and Persian Radif microtones to room acoustics, microphones, DAW/MIDI, ADSR synthesis, EQ, compression, LUFS mastering, and music rights—decoded without jargon.",
    },
    audience: {
      fa: "نوازندگان و آهنگسازان، صدابرداران و میکس‌من‌های خانگی، سازندگان پادکست و علاقه‌مندان به درک ساختار موسیقی.",
      en: "Musicians, songwriters, home studio producers, podcasters, audio engineers, and curious listeners.",
    },
    subDisciplines: [
      { fa: "تئوری موسیقی و هارمونی", en: "Music Theory & Harmony" },
      { fa: "ریتم، مدها و ردیف ایرانی", en: "Rhythm, Modes & Persian Radif" },
      { fa: "ضبط، میکروفن و DAW", en: "Recording, Mics & DAW" },
      { fa: "سینتی‌سایزر، میکس و مسترینگ", en: "Synthesis, Mixing & Mastering" },
    ],
    samplePhrases: [
      {
        term: "Dynamic Range",
        faTerm: "دامنهٔ پویایی صدا",
        plainMeaning: {
          fa: "فاصلهٔ بین آرام‌ترین صدای قابل‌شنیدن و بلندترین قلهٔ صدا در یک قطعه یا ضبط؛ اگر بیش از حد فشرده شود صدا خسته‌کننده می‌شود و اگر زیادی باز باشد بخش‌های آرام گم می‌شوند.",
          en: "The loudness gap between the quietest and loudest moments in a recording — balancing emotional punch with clear intelligibility.",
        },
        analogy: {
          fa: "مثل کنتراست در عکاسی: بدون تفاوت سایه و نور، تصویر تخت و بی‌روح می‌شود.",
          en: "Like contrast in photography: squash it completely and everything turns flat gray.",
        },
        inConversation: {
          fa: "«روی صدای پادکست کمپرسور ملایم بگذار تا دامنهٔ پویایی کنترل شود و نجواها واضح بمانند.»",
          en: "“Add gentle compression to tame the podcast's dynamic range without squashing natural speech.”",
        },
      },
      {
        term: "Syncopation",
        faTerm: "سنکوپ (تأکید خارج از ضرب اصلی)",
        plainMeaning: {
          fa: "قرار دادن ضربه یا تأکید ملودی روی بخش‌های ضعیف یا بین ضرب‌های اصلی ریتم؛ همان چیزی که به موسیقی حس حرکت، شگفتی و گروو می‌دهد.",
          en: "Placing rhythmic accents on weak beats or between steady pulses — creating surprise, bounce, and groove.",
        },
        analogy: {
          fa: "مثل راه رفتن منظم یک-دو-یک-دو و ناگهان یک نیم‌قدم غافلگیرکننده که رقص را جذاب می‌کند.",
          en: "Like expecting a steady tap on 1-2-3-4 and getting a crisp accent right on the 'and' of 2.",
        },
        inConversation: {
          fa: "«بیس‌لاین خیلی رباتیک است؛ با کمی سنکوپ قبل از ضرب اول، قطعه جان می‌گیرد.»",
          en: "“The bassline feels stiff — add light syncopation ahead of the downbeat to give it groove.”",
        },
      },
      {
        term: "EQ (Equalization)",
        faTerm: "اکولایزر (تنظیم طیف فرکانس)",
        plainMeaning: {
          fa: "ابزار کم‌وزیاد کردن بلندی بخش‌های مختلف فرکانس صدا (بم، میانی و زیر) تا هر ساز یا صدای گوینده فضای واضح خودش را در میکس داشته باشد.",
          en: "Shaping the balance of low, mid, and high frequency bands so vocals and instruments sit cleanly together without muddiness.",
        },
        analogy: {
          fa: "مثل چیدن صندلی‌های کلاس طوری که قدبلندها جلوی دید بقیه را نگیرند.",
          en: "Like carving separate lanes on a highway so bass and vocals stop colliding.",
        },
        inConversation: {
          fa: "«فرکانس‌های زیر ۸۰ هرتز صدای میکروفون را با EQ ببُر تا صدای خش‌خش میز حذف شود.»",
          en: "“Apply a high-pass EQ cut below 80 Hz on the vocal track to remove desk rumble.”",
        },
      },
    ],
    metrics: musicMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "واژه‌نامهٔ جامع موسیقی و تولید صوت", en: "Music & Audio Glossary" },
        description: {
          fa: "۲۱۸ اصطلاح دقیق در ۱۲ شاخه از تئوری، ردیف ایرانی و سازشناسی تا آکوستیک، سینتی‌سایزر، میکس، مسترینگ و حقوق نشر.",
          en: "218 terms across 12 categories from music theory and Persian Radif to microphones, DAWs, synthesis, mixing, mastering, and music rights.",
        },
        highlights: [
          { fa: "فواصل، مدها، دستگاه‌های ایرانی (کرن/سری) و سازشناسی", en: "Intervals, modes, Persian Radif microtones & instruments" },
          { fa: "زنجیرهٔ پردازش صدا: EQ، کمپرسور، ریورب، ADSR و LUFS", en: "Audio signal chain: EQ, compression, reverb, ADSR & LUFS" },
        ],
      },
      {
        key: "paths",
        title: { fa: "۸ مسیر یادگیری از صفر تا استودیو", en: "8 Music & Audio Paths" },
        description: {
          fa: "مسیرهای گام‌به‌گام ۵ مرحله‌ای برای تئوری، ریتم، ردیف ایرانی، ضبط خانگی، بیت‌سازی DAW، طراحی صدا، میکس و مسترینگ.",
          en: "Structured 5-stage paths spanning harmony, ear training, Persian Radif, home recording, DAW production, synthesis, mixing, and mastering.",
        },
        highlights: [
          { fa: "تئوری موسیقی و هارمونی از صفر تا آهنگسازی", en: "Practical music theory & songwriting from scratch" },
          { fa: "ضبط تمیز، میکس شفاف و مسترینگ آمادهٔ استریمینگ", en: "Clean home recording, punchy mixing & streaming masters" },
        ],
      },
      {
        key: "questions",
        title: { fa: "۱۲۰ سوال کاربردی موسیقی و استودیو", en: "120 Music & Studio Q&As" },
        description: {
          fa: "۸ محور تخصصی با پاسخ ۳۰ ثانیه‌ای، گام‌های عملی، واژه‌های کلیدی و تصویرسازی تعاملی برای حل چالش‌های واقعی.",
          en: "8 focused tracks with 30-second answers, actionable steps, linked vocabulary, and interactive visual diagrams.",
        },
        highlights: [
          { fa: "تفکیک کیک و بیس، تنظیم Attack کمپرسور و مهار فیدبک زنده", en: "Kick/bass clarity, compressor attack & live feedback control" },
          { fa: "دایرهٔ پنجم‌ها، پلی‌ریتم، کوک ربع‌پرده و حقوق مستر و پابلیشینگ", en: "Circle of Fifths, polyrhythms, microtones & music royalties" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "۸ تصویرسازی تعاملی موسیقی و صوت", en: "8 Interactive Audio Visuals" },
        description: {
          fa: "شبیه‌ساز زندهٔ دایرهٔ پنجم‌ها، کیبورد مدها و کرن، شبکهٔ پلی‌ریتم، طیف هارمونیک، ADSR، EQ، کمپرسور و وکتوراسکوپ LUFS.",
          en: "Interactive Circle of Fifths, scales & Koron keyboard, rhythm sequencer, overtone spectrum, ADSR, 7-band EQ, compressor & LUFS scope.",
        },
        highlights: [
          { fa: "دایرهٔ پنجم‌ها، کیبورد ربع‌پرده، شبکهٔ ریتم و هارمونیک‌ها", en: "Circle of Fifths, microtonal keyboard, rhythm grid & harmonics" },
          { fa: "انولوپ ADSR، نقشهٔ ۷ باندهٔ EQ، منحنی کمپرسور و فاز استریو", en: "ADSR contour, 7-band EQ, transfer curve & Mid/Side LUFS meter" },
        ],
      },
    ],
  },
  {
    slug: "engineering",
    status: "live",
    cluster: "tech",
    icon: "wrench",
    accent: "lime",
    title: {
      fa: "مهندسی مکانیک، برق و سخت‌افزار",
      en: "Mechanical, Electrical & Hardware",
    },
    shortTitle: { fa: "مهندسی و سخت‌افزار", en: "Engineering" },
    tagline: {
      fa: "زبان مدارهای الکتریکی، PCB، مکانیک، مواد، رباتیک، CNC و ساخت محصول سخت‌افزاری از صفر",
      en: "Circuits, PCB design, mechanics, materials, robotics, CNC tolerances, and hardware manufacturing in plain terms",
    },
    description: {
      fa: "حوزهٔ فعال مهندسی و سخت‌افزار کاوش: ۲۱۸ واژهٔ کاربردی در ۱۲ شاخه (برق، PCB، قدرت و باتری، مکانیک، علم مواد، حرارت و سیالات، CAD/GD&T، ساخت CNC و چاپ سه‌بعدی، نهفته، رباتیک، تست و چرخهٔ EVT/DVT/PVT)، ۸ مسیر یادگیری ۴۰ مرحله‌ای، ۱۲۰ سوال مهندسی و ۸ تصویرسازی تعاملی.",
      en: "Kaavosh's live Engineering & Hardware domain: 218 plain-language terms across 12 categories (circuits, PCBs, power & batteries, mechanics, materials, thermal/fluids, CAD/GD&T, CNC & 3D printing, embedded, robotics, testing, and EVT/DVT/PVT), 8 paths (40 stages), 120 questions, and 8 interactive explainers.",
    },
    audience: {
      fa: "دانشجویان مهندسی برق و مکانیک، سازندگان (Makers)، برنامه‌نویسان علاقه‌مند به رباتیک و سخت‌افزار و تیم‌های محصول فیزیکی.",
      en: "Electrical and mechanical engineering students, makers, software engineers entering robotics/hardware, and physical product teams.",
    },
    subDisciplines: [
      { fa: "برق، الکترونیک و PCB", en: "Circuits & PCB Design" },
      { fa: "قدرت، موتور و باتری", en: "Power, Motors & Batteries" },
      { fa: "مکانیک، مواد و حرارت", en: "Mechanics, Materials & Thermal" },
      { fa: "CAD، تلرانس GD&T و CNC", en: "CAD, GD&T & Manufacturing" },
      { fa: "سیستم نهفته و رباتیک", en: "Embedded & Robotics" },
      { fa: "تست EMC و تولید EVT/PVT", en: "EMC Testing & EVT/DVT/PVT" },
    ],
    samplePhrases: [
      {
        term: "Torque vs Power",
        faTerm: "گشتاور در برابر توان",
        plainMeaning: {
          fa: "گشتاور یعنی قدرت چرخاندن یا کندن از جا در یک لحظه (مثل بازکردن پیچ سفت)، اما توان یعنی چقدر سریع می‌توانی این کار را تکرار کنی (گشتاور × سرعت چرخش).",
          en: "Torque is rotational twisting force (getting a heavy load moving), while power is how fast you deliver that force (torque multiplied by speed).",
        },
        analogy: {
          fa: "تراکتور گشتاور عظیمی دارد تا بار سنگین را بکشد، اما ماشین مسابقه‌ای توان بالا دارد تا با سرعت بسیار زیاد برود.",
          en: "A tractor has massive torque to pull boulders; a race car has high power to sustain top speed.",
        },
        inConversation: {
          fa: "«برای بازوی رباتیک در سرعت پایین، موتور با گشتاور بالا مهم‌تر از دور موتور زیاد است.»",
          en: "“For this slow robotic joint, high holding torque matters much more than peak RPM.”",
        },
      },
      {
        term: "Tolerance",
        faTerm: "تلرانس ساخت (بازهٔ مجاز خطا)",
        plainMeaning: {
          fa: "بازهٔ اختلاف ابعادی مجاز در ساخت یک قطعه (مثلاً ۱۰ میلی‌متر ± ۰.۰۵)؛ هیچ دستگاهی قطعه را تا بی‌نهایت رقم اعشار دقیق نمی‌سازد و تلرانس بیش‌ازحد سخت هزینه را چندبرابر می‌کند.",
          en: "The acceptable dimensional variation in manufacturing (e.g. 10.00 ± 0.05 mm) — tighter tolerances guarantee precise fit but multiply production cost.",
        },
        analogy: {
          fa: "اگر دو قطعه لگو فقط یک‌دهم میلی‌متر زیادی تنگ یا گشاد باشند، یا اصلاً جا نمی‌روند یا از هم می‌افتند.",
          en: "If Lego studs miss their tolerance by a fraction of a millimeter, bricks either refuse to snap or fall apart.",
        },
        inConversation: {
          fa: "«روی سوراخ‌های پیچ معمولی تلرانس را بازتر بگذار تا هزینهٔ CNC نصف شود.»",
          en: "“Loosen the tolerance on non-critical mounting holes to cut CNC machining cost in half.”",
        },
      },
      {
        term: "PID Controller",
        faTerm: "کنترل‌کنندهٔ PID",
        plainMeaning: {
          fa: "الگوریتم کلاسیک کنترل خودکار (در پهپاد، ترموستات و کروز کنترل) که هم‌زمان بر اساس خطای فعلی (P)، مجموع خطای گذشته (I) و سرعت تغییر خطا (D) خروجی را تنظیم می‌کند.",
          en: "A classic feedback loop (in drones, ovens, and cruise control) adjusting output using present error (P), accumulated past error (I), and rate of change (D).",
        },
        analogy: {
          fa: "مثل راننده‌ای که وقتی از خط فاصله می‌گیرد فرمان می‌دهد (P)، اگر باد جانبی مداوم باشد فرمان را کمی کج نگه می‌دارد (I) و وقتی سریع به خط نزدیک شد فرمان را آرام می‌کند تا از آن رد نشود (D).",
          en: "Like steering back to center (P), correcting for steady crosswind (I), and easing off before overshooting (D).",
        },
        inConversation: {
          fa: "«پهپاد هنگام توقف نوسان می‌کند؛ باید ضریب D کنترل‌کنندهٔ PID را کمی افزایش دهیم.»",
          en: "“The drone oscillates when hovering — increase the D gain in the PID loop to damp the overshoot.”",
        },
      },
    ],
    metrics: engineeringMetrics,
    plannedPillars: [
      {
        key: "glossary",
        title: { fa: "واژه‌نامهٔ مهندسی و سخت‌افزار (۲۱۸ واژه)", en: "Engineering & Hardware Glossary (218 terms)" },
        description: {
          fa: "۱۲ شاخهٔ تخصصی از قانون اهم، ماسفت و PCB تا علم مواد، حرارت، GD&T، CNC، نهفته، PID و تولید انبوه.",
          en: "12 categories spanning Ohm's Law, MOSFETs, PCBs, materials, thermal stacks, GD&T, CNC, embedded buses, PID, and DFM.",
        },
        highlights: [
          { fa: "۶۴ واژهٔ تخصصی PCB، الکترونیک قدرت، GD&T و تولید محصول", en: "64 spotlight terms for PCB, power, GD&T & hardware DFM" },
          { fa: "تمثیل روزمره + گفت‌وگوی واقعی آزمایشگاه و کارخانه برای هر واژه", en: "Everyday analogies and lab/factory usage on every entry" },
        ],
      },
      {
        key: "paths",
        title: { fa: "۸ مسیر یادگیری عملی (۴۰ مرحله)", en: "8 Practical Learning Paths (40 stages)" },
        description: {
          fa: "از خواندن شماتیک و KiCad تا طراحی CAD و GD&T، فرز CNC و چاپ سه‌بعدی، میکروکنترلر، رباتیک و عرضهٔ محصول.",
          en: "From schematics and KiCad to CAD/GD&T, CNC & 3D printing, embedded MCUs, PID robotics, and EVT/DVT/PVT launch.",
        },
        highlights: [
          { fa: "الکترونیک، PCB، طراحی مکانیکی، مواد و حرارت و ساخت CNC", en: "Electronics, PCB, CAD/GD&T, thermal/materials & CNC/DFM" },
          { fa: "سیستم‌های نهفته، کنترل PID رباتیک و چرخهٔ تولید سخت‌افزار", en: "Embedded MCUs, PID robotics & hardware product launch" },
        ],
      },
      {
        key: "questions",
        title: { fa: "۱۲۰ سوال واقعی و مصاحبهٔ سخت‌افزار", en: "120 Hardware & Engineering Q&As" },
        description: {
          fa: "۸ شاخهٔ متعادل (پایه، کاربردی و تخصصی) دربارهٔ مدار، ماسفت، باتری، تنش، خنک‌کاری، تلرانس، باس‌ها و تست EMC.",
          en: "8 balanced tracks covering circuits, MOSFETs, batteries, stress, cooling, GD&T, embedded buses, PID, and EMC/HALT.",
        },
        highlights: [
          { fa: "پاسخ ۳۰ ثانیه‌ای + گام‌به‌گام + سوالات پیگیری مصاحبه", en: "30-second answers, step-by-step breakdowns & follow-ups" },
          { fa: "اتصال مستقیم به کارت واژه‌نامه و نمودارهای تعاملی", en: "Cross-linked to glossary cards and interactive diagrams" },
        ],
      },
      {
        key: "explainers",
        title: { fa: "۸ تصویرسازی تعاملی مهندسی", en: "8 Interactive Engineering Visuals" },
        description: {
          fa: "قانون اهم، شکل موج PWM، منحنی تنش-کرنش، نسبت دنده، پاسخ PID، پشتهٔ حرارتی، انطباق GD&T و خط لولهٔ EVT/DVT/PVT.",
          en: "Interactive Ohm's Law, PWM duty cycle, Stress-Strain, Gear ratios, PID response, Thermal stack, GD&T fits & EVT/PVT.",
        },
        highlights: [
          { fa: "آزمایشگاه زندهٔ مدار DC، موج PWM، منحنی مواد و چرخ‌دنده", en: "Live DC circuit, PWM scope, stress-strain & gear ratio labs" },
          { fa: "پاسخ پلهٔ PID، مقاومت حرارتی، انطباق‌های ISO و مراحل تولید", en: "PID step tuning, thermal stack, ISO fits & EVT/DVT/PVT gates" },
        ],
      },
    ],
  },
];

export function getDomainBySlug(slug: string): KnowledgeDomain | undefined {
  return knowledgeDomains.find((d) => d.slug === slug);
}

export function getLiveDomains(): KnowledgeDomain[] {
  return knowledgeDomains.filter((d) => d.status === "live");
}

export function getUpcomingDomains(): KnowledgeDomain[] {
  return knowledgeDomains.filter((d) => d.status === "upcoming");
}
