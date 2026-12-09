import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 4/6: Accessibility & Inclusive Design (18) + Brand, Graphic & Print Craft (18) = 36 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsA11yBrand: GlossaryTerm[] = [
  /* ── Accessibility & Inclusive Design (18) ── */
  {
    term: "WCAG (A / AA / AAA)",
    fa: "استاندارد دسترس‌پذیری وب (WCAG)",
    category: "accessibility-inclusive",
    definition: {
      fa: "راهنمای بین‌المللی W3C بر پایه چهار اصل POUR (ادراک‌پذیر، کارکردپذیر، فهم‌پذیر، پایدار) که سه سطح دسترس‌پذیری A، AA (معیار استاندارد محصولات) و AAA را تعریف می‌کند.",
      en: "W3C's global accessibility standard built on four POUR principles (Perceivable, Operable, Understandable, Robust), with AA as the standard compliance bar.",
    },
    analogy: {
      fa: "مثل آیین‌نامهٔ ایمنی و رمپ در ساختمان‌سازی؛ بدون آن بسیاری از مردم اصلاً نمی‌توانند وارد بنا شوند.",
      en: "Like building safety codes and wheelchair ramps—without them, entire groups are locked out of the space.",
    },
    inConversation: {
      fa: "«برای رسیدن به سطح WCAG AA، متن عادی باید حداقل نسبت کنتراست ۴.۵:۱ و ناوبری کامل با کیبورد داشته باشد.»",
      en: "“To hit WCAG AA, normal body text needs at least 4.5:1 contrast and every flow must work via keyboard.”",
    },
    related: ["Color Contrast Ratio", "Focus Ring (Keyboard Nav)", "Target Size (WCAG)"],
  },
  {
    term: "Inclusive Design",
    fa: "طراحی فراگیر",
    category: "accessibility-inclusive",
    definition: {
      fa: "روش‌شناسی طراحی که با در نظر گرفتن ناتوانی‌های دائمی، موقت (مثلاً دست شکسته) و موقعیتی (مثلاً کار با موبایل زیر نور آفتاب یا با یک دست)، راه‌حل‌هایی می‌سازد که برای همه بهتر کار می‌کنند.",
      en: "A design methodology accounting for permanent, temporary (broken arm), and situational (bright sunlight, holding a baby) constraints so solutions benefit everyone.",
    },
    analogy: {
      fa: "مثل زیرنویس ویدیو که برای ناشنوایان ساخته شد اما امروز مسافران مترو و زبان‌آموزان هم هر روز از آن سود می‌برند.",
      en: "Like closed captions—built for deaf viewers, now used daily by commuters in noisy trains and language learners.",
    },
    inConversation: {
      fa: "«وقتی برای کاربر یک‌دسته در مترو طراحی فراگیر می‌کنی، تجربهٔ همهٔ کاربران موبایل راحت‌تر می‌شود.»",
      en: "“Solving for a one-handed commuter through inclusive design makes mobile ergonomics better for every user.”",
    },
    related: ["Universal Design", "Captions & Transcripts", "WCAG (A / AA / AAA)"],
  },
  {
    term: "Universal Design",
    fa: "طراحی همگانی (جهان‌شمول)",
    category: "accessibility-inclusive",
    definition: {
      fa: "طراحی محصولات، محیط‌ها و ساختمان‌ها به گونه‌ای که بدون نیاز به تطبیق یا نسخهٔ جداگانه، تا حد ممکن توسط همهٔ افراد با هر سن و توانایی قابل استفاده باشند.",
      en: "Designing physical spaces and products to be usable by all people, regardless of age or ability, without requiring specialized adaptations.",
    },
    analogy: {
      fa: "مثل درِ خودکار یا دستگیرهٔ اهرمی به جای دستگیرهٔ گِرد؛ هم کودک، هم سالمند و هم کسی که دستش پر است به‌راحتی بازش می‌کند.",
      en: "Like a lever door handle instead of a round knob—effortless for children, elders, and anyone carrying groceries.",
    },
    inConversation: {
      fa: "«رمپ هم‌سطح با پیاده‌رو (Curb Cut) کلاسیک‌ترین نمونهٔ طراحی همگانی است که هم ویلچر و هم کالسکه از آن بهره می‌برند.»",
      en: "“The curb cut is the classic triumph of universal design—serving wheelchairs, strollers, and delivery carts alike.”",
    },
    related: ["Inclusive Design", "Ergonomics (Human Factors)", "Wayfinding & Signage"],
  },
  {
    term: "Screen Reader",
    fa: "صفحه‌خوان (اسکرین ریدر)",
    category: "accessibility-inclusive",
    definition: {
      fa: "نرم‌افزار کمکی (مثل VoiceOver، NVDA و JAWS) که ساختار معنایی رابط کاربری (تیترها، دکمه‌ها، لینک‌ها و متن جایگزین) را به گفتار یا خط بریل برای کاربران نابینا و کم‌بینا تبدیل می‌کند.",
      en: "Assistive technology (VoiceOver, NVDA, JAWS) that announces semantic DOM structure, roles, labels, and alt text aloud or via Braille.",
    },
    analogy: {
      fa: "مثل راهنمای صوتی موزه که اگر تابلوها برچسب درست نداشته باشند، فقط می‌گوید «یک شیء بدون نام».",
      en: "Like an audio tour guide that can only describe what you properly labeled in the underlying markup.",
    },
    inConversation: {
      fa: "«اگر دکمهٔ آیکونی بدون برچسب متنی بگذاری، صفحه‌خوان فقط می‌گوید «دکمه» و کاربر نمی‌فهمد چه کاری انجام می‌دهد.»",
      en: "“An icon-only button without an accessible name just announces as ‘button’ to a screen reader.”",
    },
    related: ["ARIA Landmark", "Alt Text", "WCAG (A / AA / AAA)"],
  },
  {
    term: "Focus Ring (Keyboard Nav)",
    fa: "حلقهٔ فوکوس (ناوبری صفحه‌کلید)",
    category: "accessibility-inclusive",
    definition: {
      fa: "نشانگر بصری واضح پیرامون عنصر فعال هنگام پیمایش با کلید Tab که به کاربران کیبورد و ابزارهای کمکی نشان می‌دهد دقیقاً کجای صفحه قرار دارند.",
      en: "A clear visual indicator around the currently focused interactive element so keyboard-only users always know where they are.",
    },
    analogy: {
      fa: "مثل نور نورافکن روی بازیگر فعال در صحنهٔ تاریک؛ حذف کردن `outline: none` بدون جایگزین، چراغ صحنه را خاموش می‌کند.",
      en: "Like a stage spotlight tracking the active performer—stripping outline: none turns off the lights for keyboard users.",
    },
    inConversation: {
      fa: "«به‌جای حذف حلقهٔ فوکوس، از `focus-visible` با کنتراست بالا استفاده کن تا هم برای ماوس تمیز باشد هم برای کیبورد خوانا.»",
      en: "“Never delete the focus ring—style :focus-visible with a high-contrast outline so keyboard nav stays unmistakable.”",
    },
    related: ["Skip Navigation Link", "WCAG (A / AA / AAA)", "Color Contrast Ratio"],
  },
  {
    term: "Skip Navigation Link",
    fa: "لینک پرش به محتوای اصلی",
    category: "accessibility-inclusive",
    definition: {
      fa: "لینک معمولاً پنهان در ابتدای صفحه که با اولین فشار کلید Tab نمایان می‌شود و اجازه می‌دهد کاربر صفحه‌کلید بدون عبور از ده‌ها لینک منو، مستقیماً به محتوای اصلی بپرد.",
      en: "An initially hidden link revealed on first Tab press that lets keyboard and screen-reader users bypass repetitive headers straight to main content.",
    },
    analogy: {
      fa: "مثل آسانسور مستقیم به طبقهٔ اصلی به جای بالا رفتن اجباری از ۳۰ پلهٔ تکراری در هر ورود.",
      en: "Like an express elevator straight to the main floor instead of climbing the same 30 header links on every page.",
    },
    inConversation: {
      fa: "«لینک پرش به محتوای اصلی در پنج خط کد پیاده‌سازی می‌شود اما ساعت‌ها وقت کاربران کیبورد را نجات می‌دهد.»",
      en: "“A skip navigation link takes five lines of code and saves keyboard users dozens of repetitive Tab presses per page.”",
    },
    related: ["Focus Ring (Keyboard Nav)", "ARIA Landmark", "Screen Reader"],
  },
  {
    term: "ARIA Landmark",
    fa: "نشانهٔ معنایی ARIA",
    category: "accessibility-inclusive",
    definition: {
      fa: "نقش‌ها و تگ‌های ساختاری (`<main>`، `<nav>`، `<header>`، `<aside>` و صفات ARIA) که نقشهٔ نواحی صفحه را به صفحه‌خوان‌ها معرفی می‌کنند تا پرش سریع میان بخش‌ها ممکن شود.",
      en: "Semantic regions (<main>, <nav>, <header>, <aside>, or ARIA roles) exposing a page's structural map so assistive tech can jump between zones.",
    },
    analogy: {
      fa: "مثل تابلوهای «ورودی»، «سالن اصلی» و «خروجی» در یک نمایشگاه بزرگ.",
      en: "Like section signs in a library—letting screen-reader users jump directly to search, navigation, or main content.",
    },
    inConversation: {
      fa: "«قانون اول ARIA: هرجا تگ بومی HTML مثل `<button>` یا `<nav>` هست، همان را بنویس و فقط در نیاز واقعی ARIA اضافه کن.»",
      en: "“First rule of ARIA: prefer native HTML landmarks like <nav> and <main> over div soup with redundant roles.”",
    },
    related: ["Screen Reader", "Skip Navigation Link", "Information Architecture (IA)"],
  },
  {
    term: "Alt Text",
    fa: "متن جایگزین تصویر (Alt Text)",
    category: "accessibility-inclusive",
    definition: {
      fa: "توضیح کوتاه و معنادار برای تصاویر که هنگام بارگذاری نشدن تصویر یا برای کاربران صفحه‌خوان خوانده می‌شود؛ تصاویر صرفاً تزئینی باید `alt=\"\"` خالی داشته باشند.",
      en: "Concise textual description conveying an image's purpose for screen readers and failed loads; purely decorative images use empty alt=\"\".",
    },
    analogy: {
      fa: "مثل توصیف یک عکس پشت تلفن برای دوستت: فقط چیزی را می‌گویی که برای فهم داستان مهم است، نه هر پیکسل تزئینی را.",
      en: "Like describing a photo over the phone—explain the meaning in context, and skip purely decorative flourishes.",
    },
    inConversation: {
      fa: "«برای نمودار فروش، متن جایگزین باید روند اصلی را بگوید نه فقط بنویسد «نمودار.png».»",
      en: "“Alt text for a revenue chart should summarize the key trend, not say ‘image of chart’.”",
    },
    related: ["Screen Reader", "Plain Language (UX Writing)", "WCAG (A / AA / AAA)"],
  },
  {
    term: "Reduced Motion",
    fa: "کاهش حرکت (Reduced Motion)",
    category: "accessibility-inclusive",
    definition: {
      fa: "تنظیم سیستم‌عاملی (`prefers-reduced-motion`) برای کاهش یا حذف انیمیشن‌های پارالاکس، زوم شدید و جابه‌جایی‌های ناگهانی که می‌تواند در افراد حساس به اختلال دهلیزی باعث سرگیجه و تهوع شود.",
      en: "Respecting the OS prefers-reduced-motion media query by replacing aggressive parallax, zoom, or flying transitions with gentle fades or instant states.",
    },
    analogy: {
      fa: "مثل انتخاب مسیر آرام‌تر به جای ترن هوایی برای مسافری که در خودرو دچار ماشین‌زدگی می‌شود.",
      en: "Like offering a smooth elevator instead of a spinning ride for people prone to vestibular motion sickness.",
    },
    inConversation: {
      fa: "«کاهش حرکت یعنی حذف کامل بازخورد نیست؛ جابه‌جایی اسلایدی را به تغییر شفافیت کوتاه و آرام تبدیل کن.»",
      en: "“Reduced motion doesn't mean zero feedback—swap swooping parallax slides for subtle opacity crossfades.”",
    },
    related: ["Parallax Scrolling", "Easing Curve (Cubic Bezier)", "Inclusive Design"],
  },
  {
    term: "Target Size (WCAG)",
    fa: "حداقل اندازهٔ هدف کلیک (WCAG)",
    category: "accessibility-inclusive",
    definition: {
      fa: "معیار WCAG 2.2 که حداقل ابعاد ۲۴×۲۴ پیکسل CSS (و در استاندارد AAA و لمس موبایل ۴۴ تا ۴۸ پیکسل) را برای عناصر تعاملی تعیین می‌کند تا افراد دارای لرزش دست یا انگشتان بزرگ دچار خطا نشوند.",
      en: "WCAG 2.2 criterion requiring interactive targets to be at least 24×24 CSS px (and 44–48px for AAA and touch ergonomics) to prevent mis-taps.",
    },
    analogy: {
      fa: "مثل کلیدهای درشت آسانسور به جای سوزن‌های ریز کنار هم.",
      en: "Like generously spaced elevator buttons instead of cramped pinhead switches.",
    },
    inConversation: {
      fa: "«آیکون بستن ممکن است ۱۶ پیکسل به نظر برسد اما با padding نامرئی باید حداقل ۴۴×۴۴ پیکسل ناحیهٔ لمس داشته باشد.»",
      en: "“The close icon can visually look 16px, provided its invisible hit box meets the 44×44px target size.”",
    },
    related: ["Touch Target Size", "Fitts's Law", "WCAG (A / AA / AAA)"],
  },
  {
    term: "Cognitive Load",
    fa: "بار شناختی",
    category: "accessibility-inclusive",
    definition: {
      fa: "میزان تلاش ذهنی و حافظهٔ کاری لازم برای درک یک رابط کاربری و تصمیم‌گیری؛ طراحی خوب بار شناختی اضافی (شلوغی، اصطلاحات مبهم، گزینه‌های انبوه) را حذف می‌کند.",
      en: "The mental effort and working memory required to parse an interface and decide; strong UX eliminates extraneous clutter and jargon.",
    },
    analogy: {
      fa: "مثل رم کامپیوتر: اگر هم‌زمان ده فرم، پاپ‌آپ و هشدار باز کنی، ذهن کاربر هم مثل سیستم کند و قفل می‌شود.",
      en: "Like human RAM—overload the screen with competing popups, jargon, and choices, and the user stalls.",
    },
    inConversation: {
      fa: "«شکستن فرم ۲۰ فیلدی به سه مرحلهٔ منطقی با افشای تدریجی، بار شناختی کاربر را نصف می‌کند.»",
      en: "“Splitting a 20-field form into three clear steps slashes cognitive load and doubles completion.”",
    },
    related: ["Hick's Law", "Miller's Law", "Progressive Disclosure"],
  },
  {
    term: "Plain Language (UX Writing)",
    fa: "زبان ساده (UX Writing)",
    category: "accessibility-inclusive",
    definition: {
      fa: "نوشتن متن‌های رابط کاربری با واژگان روزمره، جملات کوتاه و ساختار شفاف تا کاربر در همان نگاه اول منظور را بفهمد و بدون ابهام اقدام کند.",
      en: "Writing interface copy with clear, everyday words and concise phrasing so users understand and act accurately on the first read.",
    },
    analogy: {
      fa: "مثل تابلوی «هل دهید» به جای «لطفاً نیروی افقی در جهت عمود بر محور لولا اعمال فرمایید».",
      en: "Like writing ‘Push’ instead of ‘Apply horizontal force perpendicular to the hinge plane.’",
    },
    inConversation: {
      fa: "«به جای «خطای احراز هویت کد ۴۰۳»، به زبان ساده بنویس «رمز عبور اشتباه است؛ دوباره تلاش کنید یا بازیابی بزنید».»",
      en: "“Replace ‘Auth error 403’ with plain language: ‘That password didn't match—try again or reset it.’”",
    },
    related: ["Microcopy", "Cognitive Load", "Error Prevention"],
  },
  {
    term: "Microcopy",
    fa: "میکروکپی (ریزمتن رابط)",
    category: "accessibility-inclusive",
    definition: {
      fa: "متن‌های کوتاه اما سرنوشت‌ساز در رابط کاربری مثل برچسب دکمه‌ها، راهنمای زیر فیلد، پیام‌های خطا، متن وضعیت خالی و یادآوری‌های اطمینان‌بخش کنار پرداخت.",
      en: "Small, high-leverage snippets of UI copy—button labels, helper hints, error alerts, empty states, and reassuring checkout notes.",
    },
    analogy: {
      fa: "مثل مهماندار خوش‌برخوردی که درست لحظه‌ای که تردید داری یک جملهٔ کوتاه و دقیق راهنمایت می‌کند.",
      en: "Like a sharp concierge offering a five-word hint at the exact moment you hesitate.",
    },
    inConversation: {
      fa: "«اضافه کردن یک خط میکروکپی «هیچ هزینه‌ای تا پایان دورهٔ آزمایشی کسر نمی‌شود» نرخ ثبت‌نام را ۱۸٪ بالا برد.»",
      en: "“Adding one line of microcopy—‘You won't be charged during the 14-day trial’—lifted signups by 18%.”",
    },
    related: ["Plain Language (UX Writing)", "Empty State", "Onboarding Flow"],
  },
  {
    term: "Dyslexia-Friendly Typography",
    fa: "تایپوگرافی مناسب خوانش‌پریشی",
    category: "accessibility-inclusive",
    definition: {
      fa: "اصول حروف‌چینی که خواندن را برای افراد دارای خوانش‌پریشی (دیسلکسیا) آسان‌تر می‌کند: اشکال حروف متمایز، فاصلهٔ خط ۱.۵، پاراگراف‌های کوتاه، پرهیز از تمام‌حروف‌بزرگ و متن هم‌تراز از دو طرف (Justify).",
      en: "Typographic practices aiding dyslexic readers: open counters, distinct letterforms, generous 1.5 leading, short paragraphs, and ragged edges instead of justified text.",
    },
    analogy: {
      fa: "مثل جاده‌ای با خط‌کشی واضح و تابلوهای فاصله‌دار به جای خیابان شلوغ بدون خط‌کشی.",
      en: "Like clear lane markings that prevent eyes from drifting across lines or forming jarring ‘rivers’ of whitespace.",
    },
    inConversation: {
      fa: "«تراز Justify رودخانه‌های سفیدی میان کلمات می‌سازد که خواندن را برای کاربران دیسلکسیک بسیار دشوار می‌کند.»",
      en: "“Avoid full-justified body text—the uneven word gaps create visual rivers that disrupt dyslexic readers.”",
    },
    related: ["Leading (Line Height)", "Measure (Line Length)", "x-Height"],
  },
  {
    term: "Captions & Transcripts",
    fa: "زیرنویس بسته و متن پیاده‌شده",
    category: "accessibility-inclusive",
    definition: {
      fa: "همراه کردن ویدیوها با زیرنویس همگام (شامل گفتار و صداهای محیطی مهم) و پادکست‌ها با متن کامل قابل جست‌وجو برای دسترس‌پذیری شنوایی، سئو و مصرف در محیط بی‌صدا.",
      en: "Synchronized closed captions (including key sound cues) for video and full searchable transcripts for audio, vital for deaf users and muted viewing.",
    },
    analogy: {
      fa: "مثل نسخهٔ متنی یک سخنرانی که هم ناشنوایان و هم کسانی که هدفون ندارند دقیقاً همان پیام را دریافت می‌کنند.",
      en: "Like handing out printed lyrics at a concert—essential for accessibility and helpful for everyone else.",
    },
    inConversation: {
      fa: "«زیرنویس بسته فقط ترجمه نیست؛ باید نشانه‌های صوتی مهم مثل [زنگ هشدار] یا تغییر گوینده را هم ثبت کند.»",
      en: "“Good closed captions capture speaker changes and meaningful sound cues like [alarm beeps], not just dialogue.”",
    },
    related: ["Inclusive Design", "WCAG (A / AA / AAA)", "Plain Language (UX Writing)"],
  },
  {
    term: "Reflow & Zoom (200–400%)",
    fa: "بازچینش و بزرگ‌نمایی ۲۰۰ تا ۴۰۰٪",
    category: "accessibility-inclusive",
    definition: {
      fa: "توانایی صفحه برای بازچینش روان در یک ستون بدون اسکرول افقی و بدون بریده شدن یا روی‌هم‌افتادن متن، وقتی کاربر مرورگر را تا ۲۰۰٪ یا ۴۰۰٪ بزرگ‌نمایی می‌کند.",
      en: "Ensuring layouts gracefully reflow into a single column with zero horizontal scrolling or clipped text when zoomed to 200–400%.",
    },
    analogy: {
      fa: "مثل آب داخل لیوان‌های با عرض مختلف: شکلش عوض می‌شود اما چیزی بیرون نمی‌ریزد.",
      en: "Like pouring water into a narrower glass—the content stacks vertically without spilling off the right edge.",
    },
    inConversation: {
      fa: "«وقتی اندازهٔ فونت را با واحد نسبی `rem` و ارتفاع کارت را آزاد بگذاری، صفحه در بزرگ‌نمایی ۴۰۰٪ به‌خوبی بازچینش می‌شود.»",
      en: "“Using rem typography and flexible container heights lets the layout reflow cleanly at 400% browser zoom.”",
    },
    related: ["Breakpoints (Responsive)", "WCAG (A / AA / AAA)", "Grid System"],
  },
  {
    term: "Touch vs Pointer Parity",
    fa: "برابری لمس، ماوس و کیبورد",
    category: "accessibility-inclusive",
    definition: {
      fa: "اطمینان از اینکه هیچ قابلیت حیاتی صرفاً پشت هاور ماوس، کشیدن دو‌انگشتی یا ژست‌های پیچیده پنهان نشود و با لمس ساده، ماوس و کیبورد به یک اندازه دسترس‌پذیر باشد.",
      en: "Guaranteeing critical actions are never trapped behind hover-only states or complex multi-finger gestures, remaining reachable via tap, mouse, or keyboard.",
    },
    analogy: {
      fa: "مثل قفلی که هم با کارت، هم با کلید و هم با رمز باز شود نه فقط با یک حرکت آکروباتیک.",
      en: "Like a control panel that works equally well with a finger tap, trackpad click, or Tab key.",
    },
    inConversation: {
      fa: "«دکمهٔ حذف را فقط روی Hover نشان نده؛ کاربر موبایل و کیبورد هیچ‌وقت هاور ندارد.»",
      en: "“Don't hide the delete action solely behind hover—touchscreen and keyboard users can't hover.”",
    },
    related: ["Touch Target Size", "Focus Ring (Keyboard Nav)", "Inclusive Design"],
  },
  {
    term: "RTL / BiDi Mirroring",
    fa: "آینه‌سازی راست‌به‌چپ و دوجهته",
    category: "accessibility-inclusive",
    definition: {
      fa: "تطبیق اصولی رابط کاربری برای زبان‌های راست‌به‌چپ (فارسی، عربی، عبری): آینه کردن جهت چیدمان، فلش‌های ناوبری و اسکرول، در حالی که نمادهای جهانی (ساعت، پخش ویدیو، اعداد و کد) چپ‌به‌راست باقی می‌مانند.",
      en: "Properly adapting layouts for right-to-left scripts (Persian, Arabic, Hebrew): mirroring layout flow and directional arrows while keeping universal symbols (clocks, play icons, code) LTR.",
    },
    analogy: {
      fa: "مثل برعکس کردن جلد و ورق‌زدن کتاب فارسی نسبت به انگلیسی، اما ساعت روی دیوار هنوز عقربه‌ساعت‌گرد می‌چرخد.",
      en: "Like binding a book from the right while keeping clocks clockwise and mathematical equations intact.",
    },
    inConversation: {
      fa: "«با استفاده از ویژگی‌های منطقی CSS مثل `margin-inline-start` و `dir=\"rtl\"`، رابط دوزبانه بدون شکستگی آینه‌سازی می‌شود.»",
      en: "“Using CSS logical properties like margin-inline-start makes RTL/BiDi mirroring automatic while keeping play buttons unflipped.”",
    },
    related: ["Breakpoints (Responsive)", "Grid System", "Inclusive Design"],
  },

  /* ── Brand, Graphic & Print Craft (18) ── */
  {
    term: "Brand Identity",
    fa: "هویت برند (هویت بصری)",
    category: "brand-graphic-print",
    definition: {
      fa: "مجموعهٔ منسجم نشانه‌ها و سیستم‌های بصری و لحنی یک برند—شامل لوگو، پالت رنگ، تایپوگرافی، تصویرسازی، لحن نوشتار و حرکت—که شخصیت برند را در تمام نقاط تماس متمایز و به‌یادماندنی می‌کند.",
      en: "The cohesive visual and verbal system—logo, palette, typography, imagery, motion, and voice—that makes a brand recognizable across every touchpoint.",
    },
    analogy: {
      fa: "لوگو مثل امضای یک شخص است؛ اما هویت برند شامل لحن حرف زدن، پوشش، رفتار و فضای خانه‌اش است.",
      en: "A logo is a person's signature; brand identity is their voice, wardrobe, posture, and entire presence.",
    },
    inConversation: {
      fa: "«لوگو را عوض کردیم اما تا تایپوگرافی، عکاسی و لحن میکروکپی هماهنگ نشوند، هویت برند واقعی شکل نمی‌گیرد.»",
      en: "“A logo refresh alone isn't a brand identity until type, color, imagery, and voice speak the same language.”",
    },
    related: ["Logomark vs Logotype", "Brand Guidelines", "Visual Language"],
  },
  {
    term: "Logomark vs Logotype",
    fa: "لوگومارک در برابر لوگوتایپ",
    category: "brand-graphic-print",
    definition: {
      fa: "لوگومارک نشانهٔ تصویری یا نمادین بدون متن (مثل سیب اپل یا تیک نایکی) است؛ لوگوتایپ (Wordmark) نام برند است که با تایپوگرافی اختصاصی طراحی شده (مثل گوگل یا کوکاکولا).",
      en: "A logomark is a standalone graphic symbol (Apple, Nike), whereas a logotype (wordmark) renders the brand's name in custom letterforms (Google, Coca-Cola).",
    },
    analogy: {
      fa: "لوگومارک مثل مُهر یا نشان خانوادگی است و لوگوتایپ مثل خوشنویسی اختصاصی نام شما.",
      en: "A logomark is a crest or emblem; a logotype is a custom calligraphic signature of the name itself.",
    },
    inConversation: {
      fa: "«برندهای نوپا معمولاً با ترکیب لوگوتایپ و لوگومارک شروع می‌کنند تا اول نامشان در ذهن مخاطب حک شود.»",
      en: "“New brands usually pair a logomark with a clear logotype until the symbol earns standalone recognition.”",
    },
    related: ["Brand Identity", "Typeface vs Font", "Vector vs Raster"],
  },
  {
    term: "Brand Guidelines",
    fa: "کتابچهٔ راهنمای برند",
    category: "brand-graphic-print",
    definition: {
      fa: "سند مرجع قوانین استفاده از هویت برند شامل حریم امن لوگو، کد رنگ‌های RGB/CMYK/Pantone، سلسله‌مراتب فونت‌ها، سبک عکاسی و بایدها و نبایدهای اجرایی.",
      en: "The authoritative manual defining logo clear space, color codes (RGB/CMYK/Pantone), type rules, imagery direction, and dos/don'ts.",
    },
    analogy: {
      fa: "مثل دفترچهٔ قوانین یک ارکستر که تضمین می‌کند هر نوازنده‌ای در هر شهری دقیقاً همان سمفونی را بنوازد.",
      en: "Like sheet music for an orchestra so designers, agencies, and printers worldwide stay in tune.",
    },
    inConversation: {
      fa: "«قبل از تحویل فایل‌های لوگو به تیم مارکتینگ، راهنمای برند با حریم امن و نسخهٔ تک‌رنگ آماده باشد.»",
      en: "“Before handing logos to marketing, lock down brand guidelines with clear-space rules and monochrome variants.”",
    },
    related: ["Brand Identity", "Style Guide", "Pantone / Spot Color"],
  },
  {
    term: "Visual Language",
    fa: "زبان بصری",
    category: "brand-graphic-print",
    definition: {
      fa: "قواعد مشترک شکل، گوشه‌های گرد یا تیز، ضخامت خطوط آیکون، بافت، عکاسی و حرکت که باعث می‌شود کاربران حتی بدون دیدن لوگو، بلافاصله بفهمند یک اثر متعلق به کدام محصول یا برند است.",
      en: "The shared vocabulary of geometry, corner radii, stroke weights, illustration style, and texture that makes a brand unmistakable even without a logo.",
    },
    analogy: {
      fa: "مثل سبک نقاشی یک کارگردان انیمیشن مثل میازاکی: حتی یک فریم بدون عنوان را هم بلافاصله می‌شناسی.",
      en: "Like a director's signature cinematography—you recognize a single frame before the title card appears.",
    },
    inConversation: {
      fa: "«آیکون‌های خطی ۲ پیکسلی و عکس‌های پرنور با گوشه‌های نرم، زبان بصری اصلی محصول ما را می‌سازند.»",
      en: "“Crisp 2px stroke icons, warm daylight photography, and generous radii define our visual language.”",
    },
    related: ["Brand Identity", "Moodboard", "Design System"],
  },
  {
    term: "Vector vs Raster",
    fa: "وکتور (برداری) در برابر رستر (پیکسلی)",
    category: "brand-graphic-print",
    definition: {
      fa: "گرافیک وکتور بر پایهٔ معادلات ریاضی و منحنی‌هاست و تا بی‌نهایت بدون افت کیفیت بزرگ می‌شود (لوگو، آیکون، فونت)؛ گرافیک رستر از شبکهٔ پیکسل‌ها تشکیل شده و برای عکاسی و بافت‌های پیچیده مناسب است.",
      en: "Vector graphics use mathematical paths that scale infinitely without blur (logos, icons, type), while raster images use fixed pixel grids suited for photographs.",
    },
    analogy: {
      fa: "وکتور مثل دستور پختی است که می‌توانی برای یک نفر یا هزار نفر دقیق اجرا کنی؛ رستر مثل موزاییکی است که اگر زیادی نزدیک شوی، کاشی‌هایش دیده می‌شود.",
      en: "Vector is a scalable blueprint; raster is a mosaic whose individual tiles reveal themselves when zoomed too far.",
    },
    inConversation: {
      fa: "«لوگو همیشه باید به‌صورت وکتور (SVG/AI) تحویل داده شود تا روی بیلبورد ده متری هم تیغ‌تیز بماند.»",
      en: "“Always deliver logos as vector artwork so they stay razor-sharp from a 16px favicon to a highway billboard.”",
    },
    related: ["SVG (Scalable Vector Graphics)", "Bezier Curve", "DPI vs PPI"],
  },
  {
    term: "SVG (Scalable Vector Graphics)",
    fa: "فرمت وکتور وب (SVG)",
    category: "brand-graphic-print",
    definition: {
      fa: "فرمت استاندارد گرافیک برداری بر پایهٔ XML که مستقیماً در مرورگر رندر می‌شود، حجم بسیار کمی دارد، در نمایشگرهای رتینا کاملاً شفاف است و با CSS و جاوااسکریپت قابل انیمیشن‌سازی است.",
      en: "An XML-based vector image format rendered natively by browsers—lightweight, retina-crisp at any size, and directly stylable or animatable via CSS/JS.",
    },
    analogy: {
      fa: "مثل نقاشی‌ای که مرورگر هر بار با قلم‌موی ریاضی روی صفحه می‌کشد نه عکس از پیش چاپ‌شده.",
      en: "Like giving the browser crisp mathematical drawing instructions instead of a heavy pre-baked photo.",
    },
    inConversation: {
      fa: "«آیکون‌ها و نمودارهای رابط را به‌جای PNG با SVG بهینه‌شده بگذار تا در نمایشگرهای 4K هم تیز بمانند.»",
      en: "“Export UI icons and crisp diagrams as optimized SVG so they stay sharp on every retina display.”",
    },
    related: ["Vector vs Raster", "Bezier Curve", "Lottie / Vector Motion"],
  },
  {
    term: "Bezier Curve",
    fa: "منحنی بِزیه",
    category: "brand-graphic-print",
    definition: {
      fa: "منحنی پارامتریک ریاضی تعریف‌شده با نقاط لنگر (Anchor) و دسته‌های مماس (Handles) که ستون فقرات طراحی لوگو، حروف تایپوگرافی، ابزار Pen و منحنی‌های سرعت در انیمیشن است.",
      en: "A parametric mathematical curve controlled by anchor points and tangent handles—the foundation of vector illustration, font outlines, and motion easing.",
    },
    analogy: {
      fa: "مثل سیم مفتول منعطفی که دو سرش را ثابت می‌کنی و با کشیدن دو دستهٔ نامرئی، قوسش را دقیقاً شکل می‌دهی.",
      en: "Like bending a flexible wire pinned at two endpoints by pulling invisible tangent handles.",
    },
    inConversation: {
      fa: "«در طراحی لوگو و فونت، گذاشتن نقاط منحنی بزیه دقیقاً در اکسترمم‌های افقی و عمودی، انحنا را بی‌نقص و روان می‌کند.»",
      en: "“Placing Bezier anchors at horizontal and vertical extrema creates smooth, kink-free letterforms.”",
    },
    related: ["Vector vs Raster", "Easing Curve (Cubic Bezier)", "Overshoot (Typography)"],
  },
  {
    term: "DPI vs PPI",
    fa: "تراکم چاپ (DPI) در برابر صفحه (PPI)",
    category: "brand-graphic-print",
    definition: {
      fa: "PPI تعداد پیکسل در هر اینچ یک تصویر دیجیتال یا نمایشگر است؛ DPI تعداد قطرات جوهر چاپگر در هر اینچ کاغذ است (استاندارد چاپ باکیفیت معمولاً ۳۰۰ PPI در ابعاد واقعی است).",
      en: "PPI (Pixels Per Inch) measures digital image or screen pixel density, whereas DPI (Dots Per Inch) measures physical printer ink dots—print artwork typically requires 300 PPI at final size.",
    },
    analogy: {
      fa: "PPI تعداد کاشی در طرح دیجیتال است و DPI تراکم نقاط رنگ افشانه‌شده توسط دستگاه چاپ روی کاغذ.",
      en: "PPI is the grid of pixels in your file; DPI is how densely the printer sprays physical ink droplets onto paper.",
    },
    inConversation: {
      fa: "«عکس ۷۲ PPI وب روی مانیتور عالی است اما اگر در کاتالوگ چاپ شود تار می‌شود؛ برای چاپ ۳۰۰ PPI لازم است.»",
      en: "“A 72 PPI web image looks fine onscreen but prints blurry—export print layouts at 300 PPI in CMYK.”",
    },
    related: ["RGB vs CMYK", "Bleed, Trim & Safe Zone", "Vector vs Raster"],
  },
  {
    term: "Bleed, Trim & Safe Zone",
    fa: "لب‌برش (بلید)، خط برش و حاشیه امن",
    category: "brand-graphic-print",
    definition: {
      fa: "سه محدودهٔ حیاتی فایل چاپ: خط برش (Trim) ابعاد نهایی کار است، بلید (معمولاً ۳ میلی‌متر بیرون‌تر) از باقی‌ماندن حاشیهٔ سفید هنگام تیغ‌خوردن جلوگیری می‌کند و حاشیه امن متن‌ها را از لبه دور نگه می‌دارد.",
      en: "Print prepress boundaries: Trim is the final cut edge, Bleed (typically 3mm extra) extends artwork past the cut to prevent white slivers, and Safe Zone keeps text safely inside.",
    },
    analogy: {
      fa: "مثل رنگ‌آمیزی کمی فراتر از خط برش مقوا تا اگر قیچی یک میلی‌متر لرزید، لبهٔ سفید زشت باقی نماند.",
      en: "Like painting slightly past the scissor line so a tiny guillotine shift never leaves a bare white sliver.",
    },
    inConversation: {
      fa: "«قبل از ارسال بروشور به چاپخانه، حتماً ۳ میلی‌متر بلید با علائم برش (Crop Marks) در PDF خروجی بگذار.»",
      en: "“Always export print PDFs with 3mm bleed and crop marks so full-bleed backgrounds cut cleanly.”",
    },
    related: ["DPI vs PPI", "Packaging Dieline", "RGB vs CMYK"],
  },
  {
    term: "Overprint & Trapping",
    fa: "روچاپ (Overprint) و تله‌گذاری رنگ (Trapping)",
    category: "brand-graphic-print",
    spotlight: "niche",
    definition: {
      fa: "دو تکنیک پیش‌ازچاپ افست: در روچاپ یک مرکب (معمولاً متن سیاه کوچک) مستقیم روی رنگ زیرین چاپ می‌شود؛ در ترپینگ، هم‌پوشانی بسیار ظریفی بین دو رنگ مجاور ایجاد می‌شود تا لرزش جزئی زینک حاشیهٔ سفید نیندازد.",
      en: "Offset prepress craft: overprinting lays ink (often small black type) directly atop background ink, while trapping adds a hairline overlap between adjacent inks to hide plate registration shifts.",
    },
    analogy: {
      fa: "مثل روی‌هم‌انداختن یک میلی‌متر لبهٔ دو تکه پارچه هنگام دوخت تا هیچ درز خالی بینشان باز نشود.",
      en: "Like overlapping two paint edges by a hair so slight mechanical press vibration never exposes a white gap.",
    },
    inConversation: {
      fa: "«اگر متن سیاه ریز را روی پس‌زمینهٔ رنگی Overprint نکنی، کوچک‌ترین جابه‌جایی زینک هالهٔ سفید دور حروف می‌اندازد.»",
      en: "“Set small black body type to overprint—otherwise microscopic plate misregistration leaves white halos.”",
    },
    related: ["Bleed, Trim & Safe Zone", "Pantone / Spot Color", "Risograph Printing"],
  },
  {
    term: "Halftone",
    fa: "ترام (هافتون)",
    category: "brand-graphic-print",
    definition: {
      fa: "تکنیک چاپ و گرافیک که طیف‌های پیوستهٔ سایه‌روشن را با شبکه‌ای از نقطه‌های کوچک با اندازه یا فاصلهٔ متغیر شبیه‌سازی می‌کند؛ امروزه علاوه بر چاپ روزنامه، سبک بصری محبوبی در پوستر و تصویرسازی است.",
      en: "A reprographic technique simulating continuous gradients using patterns of dots varying in size or spacing—foundational to print and beloved in editorial illustration.",
    },
    analogy: {
      fa: "مثل نقاشی نقطه‌چین (پوانتیلیسم) که از دور سایهٔ نرم می‌بینی و از نزدیک هزاران نقطهٔ ریز سیاه.",
      en: "Like pointillism: up close you see pure ink dots, from afar your eye blends them into smooth midtones.",
    },
    inConversation: {
      fa: "«بافت هافتون در پوستر کنسرت حس چاپ آنالوگ و گرمای ریترو می‌دهد بدون اینکه فایل سنگین شود.»",
      en: "“Adding a coarse halftone screen gives the concert poster tactile print grit and retro warmth.”",
    },
    related: ["Risograph Printing", "RGB vs CMYK", "Overprint & Trapping"],
  },
  {
    term: "Risograph Printing",
    fa: "چاپ ریزوگراف",
    category: "brand-graphic-print",
    spotlight: "niche",
    definition: {
      fa: "فرآیند چاپ استنسیل دیجیتال با مرکب‌های گیاهی (معمولاً بر پایهٔ سویا) که هر رنگ را در یک پاس جداگانه چاپ می‌کند و به خاطر رنگ‌های فلورسنت زنده، بافت دانه‌دار و هم‌پوشانی غیرقابل‌پیش‌بینی محبوب طراحان مستقل است.",
      en: "A stencil-based eco-friendly print process using soy inks layered one spot color per pass, prized by indie studios for vivid fluorescent inks, tactile grain, and charming slight misregistration.",
    },
    analogy: {
      fa: "چیزی بین دستگاه فتوکپی و سیلک‌اسکرین دستی؛ سریع اما با شخصیت هنری، بافت زنده و رنگ‌هایی که هیچ چاپگر لیزری نمی‌سازد.",
      en: "Half photocopier, half screen-print—fast, tactile, and famous for neon inks and imperfect human charm.",
    },
    inConversation: {
      fa: "«پوستر نمایشگاه را دو رنگ آبی و صورتی فلورسنت با ریزوگراف چاپ کردیم تا در محل تلاقی، بنفش زنده بسازد.»",
      en: "“We printed the exhibition zine on a Risograph with fluorescent pink and cornflower blue overprinting into rich violet.”",
    },
    related: ["Halftone", "Overprint & Trapping", "Pantone / Spot Color"],
  },
  {
    term: "Letterpress",
    fa: "چاپ لترپرس (برجسته‌چاپ سربی/پلیمری)",
    category: "brand-graphic-print",
    spotlight: "niche",
    definition: {
      fa: "کهن‌ترین روش چاپ مکانیکی که در آن کلیشهٔ برجسته و مرکب‌خورده با فشار فیزیکی روی کاغذ پنبه‌ای ضخیم کوبیده می‌شود و فرورفتگی لمسی بسیار شکیل (Deboss) بر جای می‌گذارد.",
      en: "Relief printing where an inked raised plate presses firmly into thick cotton stock, leaving crisp ink and a signature tactile indentation.",
    },
    analogy: {
      fa: "مثل مهر موم یا سکه‌ضرب‌کردن روی کاغذ پنبه‌ای ضخیم؛ طراحی را قبل از خواندن، با نوک انگشتان حس می‌کنی.",
      en: "Like minting words into thick cotton paper—you feel the typography with your fingertips.",
    },
    inConversation: {
      fa: "«برای کارت دعوت لوکس روی کاغذ پنبه‌ای ۶۰۰ گرم، چاپ لترپرس بدون نیاز به رنگ‌های شلوغ حس اصالت فوق‌العاده‌ای می‌دهد.»",
      en: "“Deep letterpress on 600gsm cotton stock feels unmistakably bespoke without needing flashy graphics.”",
    },
    related: ["Paper Weight (GSM)", "Foil Stamping & Embossing", "Ink Trap"],
  },
  {
    term: "Foil Stamping & Embossing",
    fa: "طلاکوب و برجسته‌سازی (امباس)",
    category: "brand-graphic-print",
    spotlight: "niche",
    definition: {
      fa: "دو تکنیک تکمیلی چاپ لوکس: در طلاکوب (Foil) فویل فلزی یا هولوگرافیک با کلیشهٔ داغ روی کاغذ می‌نشیند و در امباس/دیباس سطح کاغذ بدون یا همراه مرکب برجسته یا فرورفته می‌شود.",
      en: "Luxury print finishes: hot foil stamping transfers metallic foil via heated dies, while embossing/debossing sculpts raised or recessed relief into paper.",
    },
    analogy: {
      fa: "مثل جواهرسازی روی مقوا؛ بازی نور روی سطح برجسته یا طلاکوب بدون یک کلمه اضافه پیام پرمیوم می‌فرستد.",
      en: "Like jewelry work on paper—light catching a blind deboss or gold foil whispers craftsmanship.",
    },
    inConversation: {
      fa: "«روی جعبهٔ مات مشکی، یک امباس بدون رنگ (Blind Emboss) از نشان برند از هر چاپ پررنگی شیک‌تر است.»",
      en: "“A blind deboss on matte black packaging creates quiet luxury far better than loud gradients.”",
    },
    related: ["Letterpress", "Packaging Dieline", "Paper Weight (GSM)"],
  },
  {
    term: "Packaging Dieline",
    fa: "خط تیغ بسته‌بندی (دای‌لاین)",
    category: "brand-graphic-print",
    spotlight: "niche",
    definition: {
      fa: "نقشهٔ دو‌بعدی مسطح وکتور برای ساخت جعبه یا برچسب که با رنگ‌های قراردادی جداگانه خطوط برش (Cut)، خط تا (Crease/Fold)، پرفراژ و زبانهٔ چسب را پیش از تولید مشخص می‌کند.",
      en: "A flat 2D vector structural blueprint for boxes or labels using color-coded spot strokes for cut lines, fold creases, perforations, and glue flaps.",
    },
    analogy: {
      fa: "مثل الگوی خیاطی مقوا: یک ورق تخت که با دقیق‌ترین خطوط برش و تا، به یک جعبهٔ سه‌بعدی بی‌نقص تبدیل می‌شود.",
      en: "Like a sewing pattern for cardboard—turning one flat sheet into a sturdy 3D package.",
    },
    inConversation: {
      fa: "«همیشه قبل از چاپ نهایی، دای‌لاین بسته‌بندی را روی کاغذ واقعی پرینت بگیر و تا بزن تا جهت متن روی درِ جعبه وارونه نباشد.»",
      en: "“Always mock up a physical fold test of the packaging dieline so lid copy doesn't open upside down.”",
    },
    related: ["Bleed, Trim & Safe Zone", "Foil Stamping & Embossing", "Paper Weight (GSM)"],
  },
  {
    term: "Paper Weight (GSM)",
    fa: "گرماژ کاغذ (GSM)",
    category: "brand-graphic-print",
    definition: {
      fa: "وزن یک متر مربع از کاغذ بر حسب گرم (Grams per Square Meter)؛ مثلاً کاغذ تحریر ۸۰ گرم، بروشور ۱۳۵ تا ۱۷۰ گرم و کارت ویزیت یا جلد کتاب ۳۰۰ تا ۴۰۰ گرم است.",
      en: "Paper density measured in Grams per Square Meter—from 80gsm copy paper and 150gsm brochures to sturdy 300–600gsm business cards and packaging.",
    },
    analogy: {
      fa: "مثل ضخامت پارچه در لباس: تی‌شرت تابستانی سبک است و کت پشمی سنگین و ایستاده.",
      en: "Like fabric weight—from crisp linen sheets (80gsm) to structured wool coats (350gsm cardstock).",
    },
    inConversation: {
      fa: "«کارت ویزیت زیر ۳۰۰ گرم خیلی سریع تا می‌خورد و حس ارزانی می‌دهد؛ کاغذ ۳۵۰ گرم بدون لمینت انتخاب بهتری است.»",
      en: "“Anything under 300gsm feels flimsy for a business card—go with uncoated 350gsm stock.”",
    },
    related: ["Letterpress", "Packaging Dieline", "CMF (Color, Material, Finish)"],
  },
  {
    term: "Grid-Based Editorial Design",
    fa: "طراحی صفحه‌آرایی و نشریه بر پایهٔ شبکه",
    category: "brand-graphic-print",
    definition: {
      fa: "سازمان‌دهی صفحات کتاب، مجله و گزارش‌های بلند با شبکهٔ ستونی و ماژولار، سلسله‌مراتب تایپوگرافی، ریتم صفحات خلوت و پر، و پیوستگی صفحات روبه‌رو (Spread).",
      en: "Structuring books, magazines, and longform digital publications with modular column grids, pacing across two-page spreads, and disciplined typographic rhythm.",
    },
    analogy: {
      fa: "مثل کارگردانی یک فیلم مستند: گاهی نمای باز دوصفحه‌ای نفس می‌دهد و گاهی متن متراکم اطلاعات دقیق می‌دهد.",
      en: "Like film pacing—alternating dramatic full-bleed spreads with calm, structured reading columns.",
    },
    inConversation: {
      fa: "«در صفحه‌آرایی مجله، طراحی را همیشه به‌صورت دو صفحهٔ روبه‌رو (Spread) بررسی کن نه تک‌صفحه‌ای.»",
      en: "“In editorial design, judge rhythm across the full two-page spread, never a single isolated page.”",
    },
    related: ["Grid System", "Baseline Grid", "Swiss Style (International Typographic)"],
  },
  {
    term: "Moodboard",
    fa: "مودبورد (تابلوی حس‌وحال)",
    category: "brand-graphic-print",
    definition: {
      fa: "کلاژ هدفمند از رنگ‌ها، فونت‌ها، عکس‌ها، بافت‌ها و مراجع بصری در آغاز پروژه تا کارفرما و تیم طراحی پیش از صرف هزینهٔ اجرای کامل، روی جهت هنری به توافق برسند.",
      en: "A curated visual collage of color palettes, type pairings, textures, and photographic references used early on to align stakeholders on art direction.",
    },
    analogy: {
      fa: "مثل نشان دادن نمونهٔ پارچه و رنگ دیوار قبل از دوخت لباس یا نقاشی کل خانه.",
      en: "Like pinning fabric swatches and paint chips before sewing the garment or painting the house.",
    },
    inConversation: {
      fa: "«دو مودبورد متمایز—یکی گرم و تحریریه‌ای، یکی تند و مینیمال—ساختیم تا قبل از طراحی صفحهٔ اصلی جهت را قفل کنیم.»",
      en: "“We shared two distinct moodboards—warm editorial vs crisp Swiss—to align direction before drawing pixels.”",
    },
    related: ["Visual Language", "Brand Identity", "Design Critique"],
  },
];
