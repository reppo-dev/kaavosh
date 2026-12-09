import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 6/8: Accessibility, Inclusive Design & RTL Craft (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/accessibility-rtl-inclusive.
 */
export const accessibilityRtlInclusiveTrack: InterviewField = {
  slug: "accessibility-rtl-inclusive",
  title: {
    fa: "دسترس‌پذیری (WCAG)، طراحی فراگیر و تخصص RTL",
    en: "Accessibility (WCAG), Inclusive Design & RTL Craft",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ کنتراست WCAG، رنگ‌کوری، کیبورد و صفحه‌خوان، کاهش حرکت، زبان ساده و آینه‌سازی بی‌نقص فارسی.",
    en: "15 practical questions on WCAG contrast, color blindness, keyboard & screen readers, reduced motion, UX writing, and RTL.",
  },
  icon: "eye",
  accent: "lime",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-a11y-01",
      difficulty: "junior",
      tags: ["WCAG", "Contrast"],
      question: {
        fa: "نسبت کنتراست استاندارد WCAG AA برای متن عادی، متن درشت و اجزای رابط کاربری چقدر است؟",
        en: "What are the required WCAG AA contrast ratios for body text, large text, and UI icons/borders?",
      },
      quickAnswer: {
        fa: "برای متن عادی حداقل `4.5:1`، برای متن درشت (۱۸pt به بالا یا ۱۴pt Bold) حداقل `3:1` و برای اجزای گرافیکی و کادر فیلدهای تعاملی نیز حداقل `3:1`؛ هدف سطح AAA برای متن عادی `7:1` است.",
        en: "Normal text requires at least 4.5:1, large text (>= 18pt or 14pt bold) requires 3:1, and essential UI controls/icons/input borders require 3:1 (AAA normal text targets 7:1).",
      },
      steps: [
        {
          title: { fa: "مراقب متن‌های Placeholder و دکمه‌های خاکستری باشید", en: "Watch out for faint placeholder text" },
          detail: {
            fa: "رایج‌ترین خطای کنتراست در محصولات مدرن، نوشتن متن راهنما و برچسب با خاکستری خیلی روشن روی پس‌زمینهٔ سفید است.",
            en: "Ultra-light gray helper text and placeholders are the #1 real-world WCAG contrast violation.",
          },
        },
        {
          title: { fa: "روی صفحهٔ موبایل زیر آفتاب هم تست کنید", en: "Remember situational low contrast in sunlight" },
          detail: {
            fa: "کنتراست ۴.۵:۱ فقط برای کم‌بینایان نیست؛ باعث می‌شود همهٔ کاربران در فضای باز و زیر نور خورشید متن را راحت بخوانند.",
            en: "Passing 4.5:1 doesn't only aid low vision—it makes your app readable outdoors in bright daylight.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["WCAG (A / AA / AAA)", "Color Contrast Ratio", "Inclusive Design"],
    },
    {
      id: "des-a11y-02",
      difficulty: "junior",
      tags: ["Color Blindness", "Charts", "Forms"],
      question: {
        fa: "چرا هرگز نباید وضعیت خطا، موفقیت یا سری‌های نمودار را «فقط با رنگ قرمز و سبز» متمایز کرد؟",
        en: "Why should form errors, status pills, and charts never rely on red vs green color alone?",
      },
      quickAnswer: {
        fa: "حدود ۸٪ مردان (۱ از هر ۱۲ نفر) دارای نوعی اختلال تشخیص رنگ (به‌ویژه قرمز-سبز) هستند؛ اگر فقط رنگ فیلد قرمز شود بدون آیکون هشدار، برچسب متنی یا الگوی بافتی، کاربر اصلاً متوجه خطا یا تفاوت دو خط نمودار نمی‌شود.",
        en: "Roughly 1 in 12 men experience color vision deficiency (mostly red-green). Always pair color with redundant cues—icons, clear text labels, underlines, or distinct chart line styles/patterns.",
      },
      steps: [
        {
          title: { fa: "همیشه دو کانال بصری هم‌زمان به کار ببرید", en: "Pair hue with shape, icon, or text" },
          detail: {
            fa: "در فرم خطا: کادر قرمز + آیکون تعجب + پیام متنی واضح زیر فیلد. در نمودار خطی: رنگ + خط‌چین/نقطه‌چین + برچسب مستقیم.",
            en: "Errors: red border + alert icon + plain text message. Charts: distinct hues + dashed/dotted strokes + direct labels.",
          },
        },
        {
          title: { fa: "طرح را با فیلتر سیاه‌وسفید (Grayscale) بررسی کنید", en: "Run a quick grayscale check" },
          detail: {
            fa: "اگر وقتی کل رنگ‌های صفحه را برمی‌دارید هنوز همه‌چیز خوانا و قابل تفکیک است، طراحی شما برای رنگ‌کورها ایمن است.",
            en: "If your UI still communicates hierarchy and state clearly in pure grayscale, it is resilient to CVD.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Color Blindness (CVD)", "Data Visualization Grammar", "WCAG (A / AA / AAA)"],
    },
    {
      id: "des-a11y-03",
      difficulty: "junior",
      tags: ["Focus Ring", "Keyboard"],
      question: {
        fa: "چرا نوشتن `outline: none` بدون جایگزین یکی از خطرناک‌ترین اشتباهات CSS در دسترس‌پذیری است؟",
        en: "Why is writing outline: none without a clear replacement one of the worst accessibility bugs on the web?",
      },
      quickAnswer: {
        fa: "کاربران نابینا، افراد با محدودیت حرکتی و کاربران حرفه‌ای صفحه‌کلید تنها با کلید Tab در صفحه حرکت می‌کنند؛ حذف حلقهٔ فوکوس مثل ناپدید کردن نشانگر ماوس است—کاربر هیچ ایده‌ای ندارد الان روی کدام لینک یا دکمه ایستاده است!",
        en: "Keyboard-only and switch-device users rely completely on the focus indicator to navigate. Removing it is equivalent to turning the mouse cursor invisible.",
      },
      steps: [
        {
          title: { fa: "از `:focus-visible` استفاده کنید", en: "Style :focus-visible cleanly" },
          detail: {
            fa: "این انتخابگر حلقهٔ فوکوس را فقط هنگام پیمایش با کیبورد (و نه کلیک ماوس) نشان می‌دهد و هم زیبایی و هم دسترس‌پذیری را کامل حفظ می‌کند.",
            en: ":focus-visible shows a bold high-contrast ring for keyboard navigation while staying clean on mouse clicks.",
          },
        },
        {
          title: { fa: "حلقهٔ فوکوس باید کنتراست حداقل ۳:۱ با پس‌زمینه داشته باشد", en: "Ensure >= 3:1 contrast on the focus ring" },
          detail: {
            fa: "استفاده از `ring-2 ring-offset-2` باعث می‌شود حلقه حتی روی دکمه‌های پررنگ هم کاملاً برجسته بماند.",
            en: "Adding a 2px offset ring keeps focus unmistakable even on saturated primary buttons.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Focus Ring (Keyboard Nav)", "Skip Navigation Link", "WCAG (A / AA / AAA)"],
    },
    {
      id: "des-a11y-04",
      difficulty: "junior",
      tags: ["Alt Text", "Screen Reader"],
      question: {
        fa: "چگونه یک «متن جایگزین» (Alt Text) خوب بنویسیم و چه زمانی باید `alt=\"\"` را خالی بگذاریم؟",
        en: "How do you write effective Alt Text—and when should you intentionally leave alt=\"\" empty?",
      },
      quickAnswer: {
        fa: "متن جایگزین باید معنای تصویر در بستر همان صفحه را کوتاه و مستقیم توضیح دهد (بدون نوشتن «تصویرِ ...»)؛ اما برای آیکون‌های کنار متن یا اشکال صرفاً تزئینی، باید حتماً `alt=\"\"` خالی بگذارید تا صفحه‌خوان از روی آن‌ها بپرد و کاربر را با تکرار کلافه نکند.",
        en: "Describe the image's specific meaning in context concisely (skip ‘Image of...’). For purely decorative graphics or icons beside text labels, always set alt=\"\" so screen readers skip noise cleanly.",
      },
      steps: [
        {
          title: { fa: "حذف صفت `alt` با `alt=\"\"` یکسان نیست!", en: "Never omit the alt attribute entirely" },
          detail: {
            fa: "اگر صفت `alt` را کلاً حذف کنید، صفحه‌خوان نام فایل زشت (مثل `IMG_4821_final.webp`) را با صدای بلند می‌خواند!",
            en: "Omitting alt causes screen readers to read raw filenames like IMG_4821.jpg aloud.",
          },
        },
        {
          title: { fa: "برای دکمه‌های آیکونی بدون متن، کارکرد دکمه را بنویسید", en: "For icon buttons, describe the action, not the icon shape" },
          detail: {
            fa: "به‌جای «ذربین» بنویسید «جست‌وجو» و به جای «ضربدر» بنویسید «بستن پنجره».",
            en: "Label a magnifying glass button ‘Search’ and an X button ‘Close dialog’, not ‘X icon’.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Alt Text", "Screen Reader", "Plain Language (UX Writing)"],
    },
    {
      id: "des-a11y-05",
      difficulty: "junior",
      tags: ["Inclusive", "Universal"],
      question: {
        fa: "تفاوت مفهومی «طراحی فراگیر» (Inclusive Design) و «طراحی همگانی» (Universal Design) چیست؟",
        en: "What is the subtle philosophical difference between Inclusive Design and Universal Design?",
      },
      quickAnswer: {
        fa: "طراحی همگانی می‌کوشد یک راه‌حل واحد بسازد که بدون تغییر برای همه کار کند (مثل رمپ پیاده‌رو یا درِ خودکار)؛ طراحی فراگیر می‌پذیرد تنوع انسانی گسترده است و با ارائهٔ مسیرهای منعطف و تطبیق‌پذیر (مثل تم تاریک، زیرنویس، کاهش حرکت، تغییر سایز فونت) تجربهٔ عادلانه برای هر فرد می‌سازد.",
        en: "Universal Design aims for one single solution usable by all (curb cuts, automatic doors); Inclusive Design embraces human diversity by offering adaptable ways to participate (themes, captions, reduced motion, font scaling).",
      },
      steps: [
        {
          title: { fa: "ناتوانی‌های موقت و موقعیتی را در طیف ببینید", en: "Map permanent, temporary, and situational constraints" },
          detail: {
            fa: "فردی که نوزاد بغل کرده (موقعیتی)، فردی با دست گچ‌گرفته (موقت) و فرد دارای یک دست (دائمی) همگی از ناوبری یک‌دسته سود می‌برند.",
            en: "A parent holding a baby, someone with a fractured wrist, and a one-armed user all benefit from one-handed ergonomics.",
          },
        },
        {
          title: { fa: "افراد متنوع را در تست کاربردپذیری بیاورید", en: "Test directly with diverse users" },
          detail: {
            fa: "شعار جامعهٔ دسترس‌پذیری: «هیچ‌چیز دربارهٔ ما، بدون حضور ما» (Nothing about us without us).",
            en: "‘Nothing about us without us’—involve assistive-tech users early instead of guessing their needs.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Inclusive Design", "Universal Design", "Captions & Transcripts"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-a11y-06",
      difficulty: "mid",
      tags: ["RTL", "BiDi", "Mirroring"],
      question: {
        fa: "در طراحی یک اپلیکیشن دوزبانه (فارسی RTL و انگلیسی LTR)، کدام عناصر باید آینه‌سازی شوند و کدام عناصر هرگز نباید برعکس شوند؟",
        en: "When mirroring an interface for Persian/Arabic RTL, which icons and elements must flip—and which must NEVER flip?",
      },
      quickAnswer: {
        fa: "جهت چیدمان، سایدبار، تراز متن، نوار پیشرفت و فلش‌های جهت‌دار (بازگشت/بعدی، خروج) باید آینه شوند؛ اما نمادهای جهانی و فیزیکی—دکمهٔ Play ویدیو، ساعت، علامت تیک، ذره‌بین، اعداد، فرمول‌های ریاضی، شماره تلفن و کد—باید چپ‌به‌راست و بدون برعکس شدن باقی بمانند.",
        en: "Mirror layout flow, sidebars, progress tracks, and directional arrows (back/next, breadcrumbs). Never flip universal media controls (Play/Rewind), clocks, checkmarks, phone numbers, math formulas, or code snippets.",
      },
      steps: [
        {
          title: { fa: "از ویژگی‌های منطقی CSS استفاده کنید", en: "Always write CSS Logical Properties" },
          detail: {
            fa: "به‌جای `ml-4` و `text-left`، از `ms-4` (`margin-inline-start`) و `text-start` استفاده کنید تا تغییر `dir=\"rtl\"` همه‌چیز را بی‌باگ بچرخاند.",
            en: "Use ms-*, pe-*, start-*, and text-start so toggling dir='rtl' mirrors spacing cleanly without override hacks.",
          },
        },
        {
          title: { fa: "مراقب ترکیب متن فارسی و عبارات انگلیسی (BiDi) باشید", en: "Protect mixed LTR tokens inside RTL text" },
          detail: {
            fa: "شماره تلفن، کدهای خطا و ایمیل داخل جملهٔ فارسی باید در عنصر با `dir=\"ltr\"` قرار گیرند تا علامت `+` یا پرانتز جابه‌جا نشود.",
            en: "Wrap phone numbers, emails, and code tokens inside dir='ltr' spans so punctuation never scrambles.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["RTL / BiDi Mirroring", "Spatial Continuity", "Inclusive Design"],
    },
    {
      id: "des-a11y-07",
      difficulty: "mid",
      tags: ["Reduced Motion", "Vestibular"],
      question: {
        fa: "چگونه بدون نابود کردن بازخورد بصری، از تنظیم «کاهش حرکت» (`prefers-reduced-motion`) پشتیبانی کنیم؟",
        en: "How do you honor prefers-reduced-motion without stripping away helpful visual feedback?",
      },
      quickAnswer: {
        fa: "کاهش حرکت به معنی «صفر کردن هرگونه تغییر» نیست؛ بلکه حذف حرکت‌های وسیع، زوم، چرخش و پارالاکس (که گوش میانی را تحریک و باعث سرگیجه می‌شوند) و جایگزینی آن‌ها با تغییر ملایم شفافیت (Opacity Crossfade) یا تغییر رنگ آرام است.",
        en: "Reduced motion doesn't mean removing all feedback—it means replacing large spatial translations, zooming, spinning, and parallax (which trigger vestibular nausea) with calm opacity crossfades and instant layout updates.",
      },
      steps: [
        {
          title: { fa: "پارالاکس و ویدیوهای پس‌زمینهٔ خودکار را متوقف کنید", en: "Disable parallax and auto-playing motion loops" },
          detail: {
            fa: "بزرگ‌ترین محرک سرگیجهٔ دهلیزی، حرکت هم‌زمان دو لایه با سرعت متفاوت (Parallax) هنگام اسکرول کاربر است.",
            en: "Parallax scrolling and looping background video are the top triggers of vestibular discomfort.",
          },
        },
        {
          title: { fa: "در کتابخانهٔ Motion از `<MotionConfig reducedMotion=\"user\">` استفاده کنید", en: "Wire global reduced-motion hooks once" },
          detail: {
            fa: "با یک تنظیم سراسری در ریشهٔ اپ، تمام انیمیشن‌های جابه‌جایی به صورت خودکار به فید آرام تبدیل می‌شوند.",
            en: "Global reduced-motion configuration ensures every component respects OS preferences automatically.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Reduced Motion", "Parallax Scrolling", "Feedback & System Status"],
    },
    {
      id: "des-a11y-08",
      difficulty: "mid",
      tags: ["ARIA", "Semantics", "Landmarks"],
      question: {
        fa: "«قانون اول ARIA» چیست و چرا تگ‌های معنایی HTML (`<button>`، `<nav>`، `<main>`) از `div` با نقش ARIA بهترند؟",
        en: "What is the First Rule of ARIA, and why do native HTML landmarks and controls beat clickable <div> elements?",
      },
      quickAnswer: {
        fa: "قانون اول ARIA: «اگر تگ بومی HTML همان کار را انجام می‌دهد، از ARIA استفاده نکن!» یک `<button>` بومی به‌صورت رایگان فوکوس کیبورد، فعال‌سازی با Enter و Space و اعلان درست در صفحه‌خوان دارد، در حالی که یک `<div onClick>` هیچ‌کدام را ندارد و باید ده‌ها خط کد برای شبیه‌سازی‌اش نوشت.",
        en: "First Rule of ARIA: never use ARIA when native HTML exists. A real <button> gives keyboard focus, Enter/Space activation, disabled semantics, and screen-reader roles for free—whereas a clickable <div> breaks all of them.",
      },
      steps: [
        {
          title: { fa: "ساختار صفحه را با تگ‌های Landmark بسازید", en: "Frame every page with native HTML landmarks" },
          detail: {
            fa: "استفادهٔ درست از `<header>`، `<nav>`، `<main>`، `<aside>` و `<footer>` به کاربر صفحه‌خوان امکان پرش یک‌کلیکی بین نواحی را می‌دهد.",
            en: "Proper <header>, <nav>, <main>, and <footer> landmarks let assistive tech jump directly to content.",
          },
        },
        {
          title: { fa: "سلسله‌مراتب تیترها (`h1` تا `h6`) را نشکنید", en: "Maintain a strict logical heading outline" },
          detail: {
            fa: "کاربران صفحه‌خوان صفحه را از روی لیست تیترها اسکن می‌کنند؛ هر صفحه یک `<h1>` روشن و زیرمجموعه‌های منظم `<h2>` و `<h3>` می‌خواهد.",
            en: "Screen-reader users navigate primarily by headings—never pick heading levels solely for font size.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["ARIA Landmark", "Screen Reader", "Skip Navigation Link"],
    },
    {
      id: "des-a11y-09",
      difficulty: "mid",
      tags: ["Reflow", "Zoom", "Responsive"],
      question: {
        fa: "معیار «بازچینش و بزرگ‌نمایی» (Reflow 400%) در WCAG چیست و چرا واحد `px` برای سایز فونت گاهی مشکل می‌سازد؟",
        en: "What does WCAG 2.1 Reflow (400% zoom) require, and why do relative rem units matter so much?",
      },
      quickAnswer: {
        fa: "اگر کاربر مرورگر دسکتاپ ۱۲۸۰px را تا ۴۰۰٪ بزرگ‌نمایی کند (معادل عرض مؤثر ۳۲۰px)، کل صفحه باید بدون نیاز به اسکرول افقی، بدون بریده شدن متن و بدون روی‌هم افتادن دکمه‌ها در یک ستون مرتب چیده شود؛ استفاده از `rem` به جای `px` به تنظیم فونت پیش‌فرض مرورگر کاربر احترام می‌گذارد.",
        en: "Zooming a 1280px screen to 400% (320 CSS px wide) must reflow content into a single clean column with zero horizontal scroll or clipped text. Using rem respects users who raise their OS/browser default font size.",
      },
      steps: [
        {
          title: { fa: "از ارتفاع ثابت (`h-[120px]`) روی کارت‌های متنی پرهیز کنید", en: "Avoid fixed pixel heights on text containers" },
          detail: {
            fa: "به‌جای ارتفاع ثابت که در بزرگ‌نمایی باعث سرریز متن می‌شود، از `min-h` و پدینگ منعطف استفاده کنید.",
            en: "Use min-height and flexible padding so enlarged text grows gracefully instead of clipping.",
          },
        },
        {
          title: { fa: "هدرهای چسبنده (Sticky) را در زوم بالا بررسی کنید", en: "Check sticky headers at 400% zoom" },
          detail: {
            fa: "یک نوار بالایی بلند ممکن است در بزرگ‌نمایی ۴۰۰٪ نیمی از کل صفحه را ببلعد و جایی برای خواندن محتوا نگذارد.",
            en: "Oversized sticky headers can consume half the viewport at 400% zoom—unstick or compact them on small widths.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Reflow & Zoom (200–400%)", "Breakpoints (Responsive)", "WCAG (A / AA / AAA)"],
    },
    {
      id: "des-a11y-10",
      difficulty: "mid",
      tags: ["UX Writing", "Plain Language", "Microcopy"],
      question: {
        fa: "اصول نوشتن «زبان ساده» (Plain Language) و میکروکپی دسترس‌پذیر برای پیام‌های خطا چیست؟",
        en: "What makes plain-language microcopy truly accessible when writing form error messages?",
      },
      quickAnswer: {
        fa: "یک پیام خطای عالی هرگز کاربر را سرزنش نمی‌کند و کد فنی نمی‌دهد؛ در یک جملهٔ کوتاه سه چیز را روشن می‌کند: ۱) دقیقاً چه اتفاقی افتاد، ۲) چرا، و ۳) کاربر همین الان چه کار ساده‌ای انجام دهد تا حل شود.",
        en: "Great error copy never blames the user or dumps raw error codes—in one calm sentence it states what happened, why, and the exact next step to fix it.",
      },
      steps: [
        {
          title: { fa: "از لحن مقصرکردن («ورودی نامعتبر است») بپرهیزید", en: "Drop robotic blame like ‘Invalid input’" },
          detail: {
            fa: "به‌جای «فرمت تاریخ نامعتبر است»، بنویسید «تاریخ را به شکل ۱۴۰۴/۰۲/۱۵ وارد کنید».",
            en: "Replace ‘Invalid date format’ with ‘Enter the date as YYYY/MM/DD (e.g. 2026/05/12).’",
          },
        },
        {
          title: { fa: "پیام خطا را با `aria-describedby` به فیلد متصل کنید", en: "Bind inline errors to inputs with aria-describedby" },
          detail: {
            fa: "این کار باعث می‌شود وقتی فوکوس روی فیلد رفت، صفحه‌خوان خودکار پیام خطا را هم بخواند.",
            en: "Programmatically linking errors ensures screen readers announce the exact fix when the field receives focus.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Plain Language (UX Writing)", "Microcopy", "Cognitive Load"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-a11y-11",
      difficulty: "senior",
      tags: ["Pointer Parity", "Hover", "Touch"],
      question: {
        fa: "«برابری لمس، ماوس و کیبورد» (Touch vs Pointer Parity) چگونه طراحی Tooltipها، Drag-and-Drop و منوهای شناور را تغییر می‌دهد؟",
        en: "How does Touch vs Pointer Parity reshape tooltips, hover-only menus, and drag-and-drop interactions?",
      },
      quickAnswer: {
        fa: "کاربران موبایل Hover ندارند و بسیاری از کاربران با اختلال حرکتی یا کیبورد نمی‌توانند حرکت Drag-and-Drop بکشند؛ بنابراین هر اطلاعات حیاتی یا جابه‌جایی آیتم باید هم با کلیک/لمس ساده و هم با دکمه‌های جایگزین (مثل «بالا بردن / پایین بردن») قابل انجام باشد.",
        en: "Touchscreens lack hover and many motor-impaired or keyboard users cannot drag-and-drop. Never trap critical info in hover-only tooltips, and always pair drag handles with single-click/keyboard reorder controls.",
      },
      steps: [
        {
          title: { fa: "Tooltip را فقط برای توضیح کوتاه تکمیلی نگه دارید", en: "Keep tooltips strictly supplementary" },
          detail: {
            fa: "اگر اطلاعات داخل Tooltip برای تصمیم کاربر حیاتی است (مثل قیمت یا شرط لغو)، باید مستقیم روی صفحه یا در Popover کلیکی باشد.",
            en: "Move essential info out of hover tooltips into visible inline text or click-to-toggle popovers.",
          },
        },
        {
          title: { fa: "معیار جدید WCAG 2.2 Dragging Movements را رعایت کنید", en: "Honor WCAG 2.2 Dragging Movements (2.5.7)" },
          detail: {
            fa: "در اسلایدرها، نقشه‌ها و لیست‌های قابل جابه‌جایی، همیشه امکان کلیک مستقیم یا دکمهٔ +/− و ↑/↓ را فراهم کنید.",
            en: "Provide single-pointer alternatives (+/− buttons, move up/down actions) alongside every drag gesture.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Touch vs Pointer Parity", "Target Size (WCAG)", "Focus Ring (Keyboard Nav)"],
    },
    {
      id: "des-a11y-12",
      difficulty: "senior",
      tags: ["Target Size", "WCAG 2.2"],
      question: {
        fa: "تفاوت معیار جدید WCAG 2.2 Target Size (۲۴×۲۴px) با استانداردهای لمسی Apple/Google (۴۴–۴۸px) چیست و چگونه در دکمه‌های کوچک رعایت می‌شود؟",
        en: "How does WCAG 2.2's 24×24px Target Size compare with 44–48px mobile guidelines, and how do you hit it without bloating compact UI?",
      },
      quickAnswer: {
        fa: "۲۴×۲۴ CSS px حداقل قانونی سطح AA است (یا داشتن فاصلهٔ کافی تا هدف‌های مجاور) تا کاربران با لرزش دست اشتباه کلیک نکنند، اما برای لمس راحت انگشت روی موبایل همچنان ۴۴×۴۴ تا ۴۸×۴۸px هدف طلایی است؛ با افزودن ناحیهٔ لمس نامرئی (Negative margin + padding یا pseudo-element) می‌توان ظاهر آیکون را ۱۶px ظریف نگه داشت در حالی که ناحیهٔ کلیک ۴۴px است.",
        en: "24×24 CSS px is WCAG 2.2 AA's floor (unless offset by 24px spacing), while 44–48px remains the ergonomic touch target standard. You can keep icons visually crisp at 16–20px while expanding their invisible hit area to 44×44px.",
      },
      steps: [
        {
          title: { fa: "ظاهر بصری را از جعبهٔ لمس جدا کنید", en: "Decouple visual icon size from hit-box size" },
          detail: {
            fa: "یک دکمهٔ آیکون ۲۰px داخل یک `<button class=\"p-3\">` دقیقاً ۴۴×۴۴px ناحیهٔ کلیک دارد بدون اینکه ظاهرش زمخت شود.",
            en: "Wrapping a 20px icon in a 44×44px transparent button preserves delicate aesthetics with effortless tapping.",
          },
        },
        {
          title: { fa: "بین دو دکمهٔ مجاور حداقل ۸px فاصله بگذارید", en: "Keep at least 8px clearance between adjacent targets" },
          detail: {
            fa: "چسباندن دو دکمهٔ کوچک کنار هم (مثل تأیید و رد در نوار ابزار) نرخ خطای لمس را چند برابر می‌کند.",
            en: "Buffer adjacent controls with >= 8px gaps so slightly off-center taps never trigger the wrong action.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Target Size (WCAG)", "Touch Target Size", "Fitts's Law"],
    },
    {
      id: "des-a11y-13",
      difficulty: "senior",
      tags: ["Modal Accessibility", "Focus Trap", "Keyboard"],
      question: {
        fa: "برای اینکه یک «مودال» (Modal Dialog) واقعاً دسترس‌پذیر باشد، کدام ۴ رفتار مدیریت فوکوس باید دقیقاً پیاده‌سازی شود؟",
        en: "Which four focus-management behaviors are mandatory for a truly accessible Modal Dialog?",
      },
      quickAnswer: {
        fa: "۱) هنگام باز شدن، فوکوس خودکار به داخل مودال منتقل شود، ۲) کلید Tab داخل مودال محبوس بماند (Focus Trap) و به صفحهٔ تار پشت نرود، ۳) کلید Escape مودال را ببندد، و ۴) پس از بسته شدن، فوکوس دقیقاً به همان دکمه‌ای که مودال را باز کرده بود برگردد!",
        en: "(1) Move focus inside the dialog on open, (2) trap Tab cycling inside the modal so it never leaks to the dimmed backdrop, (3) dismiss on Escape, and (4) restore focus to the exact trigger button upon close.",
      },
      steps: [
        {
          title: { fa: "از تگ بومی `<dialog>` یا کتابخانه‌های Headless استاندارد استفاده کنید", en: "Leverage native <dialog> or audited headless primitives" },
          detail: {
            fa: "پیاده‌سازی دستی Focus Trap و `inert` روی پس‌زمینه مستعد باگ است؛ استفاده از `<dialog>` یا Radix/Aria-kit استانداردهای W3C را تضمین می‌کند.",
            en: "Native <dialog> with showModal() or audited headless libraries handle inert backdrops and focus restoration reliably.",
          },
        },
        {
          title: { fa: "عنوان مودال را با `aria-labelledby` معرفی کنید", en: "Connect dialog titles via aria-labelledby" },
          detail: {
            fa: "به محض باز شدن، صفحه‌خوان نام دقیق پنجره (مثلاً «تنظیمات زبان») را به کاربر اعلام می‌کند.",
            en: "Connecting the heading announces the dialog's purpose immediately to screen-reader users.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["Modal vs Drawer", "Focus Ring (Keyboard Nav)", "ARIA Landmark"],
    },
    {
      id: "des-a11y-14",
      difficulty: "senior",
      tags: ["APCA", "WCAG 3", "Contrast"],
      question: {
        fa: "چرا الگوریتم کنتراست قدیمی WCAG 2 گاهی روی دکمه‌های نارنجی یا تم تاریک نتایج غیرمنطقی می‌دهد و راه‌حل نوین APCA چیست؟",
        en: "Why does WCAG 2's contrast formula sometimes contradict human eyesight on orange buttons or dark mode, and how does APCA improve it?",
      },
      quickAnswer: {
        fa: "فرمول WCAG 2 صرفاً نسبت ریاضی درخشندگی را می‌سنجد و به قطبیت (متن روشن روی تیره در برابر تیره روی روشن) و ضخامت فونت بی‌توجه است—مثلاً متن مشکی روی نارنجی را نسبت به سفید برتر می‌داند در حالی که چشم انسان سفید را خواناتر می‌بیند! الگوریتم نوین APCA (کاندیدای WCAG 3) ادراک واقعی چشم، اندازه و وزن فونت را هم‌زمان لحاظ می‌کند.",
        en: "WCAG 2 uses simple symmetric luminance ratios ignoring polarity and stroke weight (often scoring black-on-orange higher even when white looks crisper). APCA—developed for WCAG 3—models real human perception including polarity, font size, and weight.",
      },
      steps: [
        {
          title: { fa: "امروز همچنان WCAG 2.1 AA را به‌عنوان کف قانونی پاس کنید", en: "Still meet WCAG 2.2 AA as today's compliance baseline" },
          detail: {
            fa: "چون استاندارد رسمی فعلی WCAG 2.2 است، کنتراست ۴.۵:۱ را رعایت کنید و هم‌زمان با APCA و چشم خودتان در تم تاریک خوانایی را ارتقا دهید.",
            en: "Treat WCAG 2.2 AA as your legal floor while using APCA to fine-tune dark mode and colorful badges.",
          },
        },
        {
          title: { fa: "برای دکمه‌های رنگی روشن، کمی تیره‌تر کردن پس‌زمینه مشکل هر دو را حل می‌کند", en: "Darken saturated accent fills slightly to pass both" },
          detail: {
            fa: "مثلاً انتخاب نارنجی عمیق‌تر `#C2410C` به جای `#F97316` متن سفید را هم در WCAG 2 و هم در APCA کاملاً خوانا و شیک می‌کند.",
            en: "Shifting bright orange or emerald accents one step darker makes white button text crisp under both formulas.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Color Contrast Ratio", "WCAG (A / AA / AAA)", "OKLCH Color Space"],
    },
    {
      id: "des-a11y-15",
      difficulty: "senior",
      tags: ["RTL SVG", "BiDi", "Multilingual"],
      question: {
        fa: "در طراحی نمودارها، خط زمان (Timeline) و SVGهای آموزشی در سایت‌های راست‌به‌چپ (فارسی)، جهت خواندن زمان و اعداد چگونه باید مدیریت شود؟",
        en: "In Persian/Arabic RTL interfaces, how should you design timelines, SVG diagrams, and numeric charts without layout collisions?",
      },
      quickAnswer: {
        fa: "فرآیندهای مرحله‌ای و خط زمان متنی فارسی به‌طور طبیعی از راست به چپ خوانده می‌شوند، اما نمودارهای ریاضی/مالی با محور X افزایشی (زمان یا مقیاس عددی) طبق قرارداد علمی جهانی معمولاً چپ‌به‌راست می‌مانند—و داخل `<svg>` هرگز نباید به تراز `text-anchor=\"end\"` در محیط RTL تکیه کرد چون مرورگر جهتش را برعکس می‌کند و متن از کادر بیرون می‌زند!",
        en: "Editorial step flows read naturally right-to-left in Persian, while mathematical/financial X-Y plots conventionally stay left-to-right. Inside SVG, avoid RTL-sensitive text-anchor='end' on Persian labels and explicitly set direction='ltr' only on numeric/English spans.",
      },
      steps: [
        {
          title: { fa: "از `textAnchor=\"middle\"` و عرض کافی در برچسب‌های فارسی SVG استفاده کنید", en: "Center Persian SVG labels cleanly within safe bounds" },
          detail: {
            fa: "مرکزچین کردن متن‌های فارسی درون SVG و دادن `direction=\"ltr\"` صرفاً روی اعداد و واحدها (`4.5:1`, `16px`) از سرریز و وارونگی جلوگیری می‌کند.",
            en: "Using textAnchor='middle' for Persian captions and isolating numeric units in dir='ltr' prevents RTL clipping.",
          },
        },
        {
          title: { fa: "روی هر دو زبان (فارسی و انگلیسی) تست بصری واقعی بگیرید", en: "Visually test every diagram in both RTL and LTR" },
          detail: {
            fa: "جملات فارسی گاهی ساختار و کشیدگی متفاوتی نسبت به انگلیسی دارند؛ بررسی هر دو نسخه در مرورگر واقعی خطاهای بریدگی را فوراً شکار می‌کند.",
            en: "Always inspect both locales in a live browser to catch string expansion or directional alignment glitches.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["RTL / BiDi Mirroring", "SVG (Scalable Vector Graphics)", "Data Visualization Grammar"],
    },
  ],
};
