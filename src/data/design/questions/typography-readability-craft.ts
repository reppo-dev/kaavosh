import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 2/8: Typography, Readability & Type Craft (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/typography-readability-craft.
 */
export const typographyReadabilityCraftTrack: InterviewField = {
  slug: "typography-readability-craft",
  title: {
    fa: "تایپوگرافی، خوانایی و هنر حروف‌چینی",
    en: "Typography, Readability & Type Foundry Craft",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ تفاوت تایپ‌فیس و فونت، کرنینگ، طول سطر، مقیاس ماژولار، فونت متغیر، Overshoot و تلهٔ مرکب.",
    en: "15 practical questions on typeface vs font, kerning, measure, modular scales, variable fonts, overshoot, and ink traps.",
  },
  icon: "type",
  accent: "indigo",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-typ-01",
      difficulty: "junior",
      tags: ["Typeface", "Font"],
      question: {
        fa: "تفاوت دقیق «تایپ‌فیس» (Typeface) و «فونت» (Font) چیست؟",
        en: "What is the exact difference between a Typeface and a Font?",
      },
      quickAnswer: {
        fa: "تایپ‌فیس کل خانوادهٔ طراحی حروف است (مثلاً «وزیرمتن» یا «Inter»)، اما فونت یک فایل یا نسخهٔ مشخص از آن خانواده با وزن و سبک معین است (مثلاً وزیرمتن Bold سایز ۱۶).",
        en: "A typeface is the complete design family (e.g., Inter or Vazirmatn), whereas a font is one specific delivery file or style/weight instance within that family (e.g., Inter Bold 16px).",
      },
      steps: [
        {
          title: { fa: "قیاس موسیقی را به خاطر بسپارید", en: "Remember the music analogy" },
          detail: {
            fa: "تایپ‌فیس مثل خودِ آهنگ است و فونت مثل فایل MP3 آن؛ به همین دلیل می‌گوییم «چه تایپ‌فیس زیبایی» و «فایل فونت را نصب کن».",
            en: "The typeface is the song; the font is the MP3 file you load onto your device or web server.",
          },
        },
        {
          title: { fa: "در تیم محصول انتخاب خانواده را محدود نگه دارید", en: "Limit families, leverage weights" },
          detail: {
            fa: "یک تایپ‌فیس قدرتمند با چند وزن منظم، معمولاً از سه تایپ‌فیس ناهماهنگ بسیار حرفه‌ای‌تر و سریع‌تر است.",
            en: "One versatile typeface across 3–4 weights loads faster and looks cleaner than three competing families.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Typeface vs Font", "Serif vs Sans-Serif", "Display vs Body Type"],
    },
    {
      id: "des-typ-02",
      difficulty: "junior",
      tags: ["Kerning", "Tracking"],
      question: {
        fa: "تفاوت «کرنینگ» (Kerning) و «ترکینگ» (Tracking) چیست و چرا نباید روی متن فارسی Tracking اضافه کرد؟",
        en: "How does Kerning differ from Tracking, and why does adding positive letter-spacing break Persian/Arabic script?",
      },
      quickAnswer: {
        fa: "کرنینگ تنظیم فاصلهٔ ظریف میان فقط دو حرف خاص (مثل A و V) است؛ ترکینگ فاصلهٔ همهٔ حروف یک کلمه را یکجا تغییر می‌دهد—که در خط پیوستهٔ فارسی اتصالات حروف را از هم می‌شکند و کلمات را ناخوانا می‌کند!",
        en: "Kerning adjusts space between one specific letter pair (like AV), while tracking spaces every character uniformly—which tears apart cursive connections in Persian/Arabic scripts.",
      },
      steps: [
        {
          title: { fa: "در CSS برای زبان فارسی `letter-spacing: 0` بگذارید", en: "Keep letter-spacing strictly at 0 for Persian/Arabic" },
          detail: {
            fa: "حتی `tracking-wide` روی تیترهای فارسی باعث گسستن حروف متصل می‌شود؛ فقط در تیترهای انگلیسی تمام‌حروف‌بزرگ از ترکینگ استفاده کنید.",
            en: "Never apply Tailwind tracking classes to RTL cursive text; reserve positive tracking for uppercase Latin labels.",
          },
        },
        {
          title: { fa: "کرنینگ دستی را برای لوگو و تیترهای غول‌پیکر نگه دارید", en: "Apply manual kerning on logos and hero headlines" },
          detail: {
            fa: "در سایزهای بالای ۴۸px، فاصله‌های نوری میان جفت حروفی مثل `To` یا `Wa` به‌چشم می‌آیند و با کرنینگ نوری اصلاح می‌شوند.",
            en: "At display sizes above 48px, optical gaps in pairs like To or AV stand out and need subtle manual kerning.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Kerning", "Tracking (Letter-Spacing)", "RTL / BiDi Mirroring"],
    },
    {
      id: "des-typ-03",
      difficulty: "junior",
      tags: ["Leading", "Readability"],
      question: {
        fa: "فاصلهٔ خطوط (Leading / Line-Height) استاندارد برای متن بدنه و تیترها چقدر باید باشد؟",
        en: "What line-height (leading) works best for body paragraphs versus large display headings?",
      },
      quickAnswer: {
        fa: "متن بدنه به فاصلهٔ خط سخاوتمندانه (۱.۵ در انگلیسی و ۱.۷ تا ۱.۹ در فارسی به‌خاطر نقطه‌ها و اعراب) نیاز دارد؛ برعکس، تیترهای درشت باید فاصلهٔ خط جمع‌تر (۱.۱ تا ۱.۲۵) داشته باشند تا از هم وا نروند.",
        en: "Body text needs generous leading (1.5 in English, 1.7–1.9 in Persian to clear dots and diacritics), whereas large headlines need tight leading (1.1–1.25) so lines stay visually unified.",
      },
      steps: [
        {
          title: { fa: "نسبت معکوس اندازهٔ فونت و Line-Height", en: "Invert line-height as font size grows" },
          detail: {
            fa: "هرچه فونت بزرگ‌تر شود، نسبت فاصلهٔ خط باید کوچک‌تر شود؛ `line-height: 1.8` روی تیتر ۵۶ پیکسلی آن را به دو جملهٔ بی‌ربط تبدیل می‌کند.",
            en: "As type scales up, tighten the multiplier—1.8 leading on a 56px hero splits one headline into disconnected strips.",
          },
        },
        {
          title: { fa: "عرض سطر را هم در نظر بگیرید", en: "Add slightly more leading on wider lines" },
          detail: {
            fa: "سطرهای بلندتر نیاز به کمی فاصلهٔ خط بیشتر دارند تا چشم در برگشت به سر خط بعدی سطر را گم نکند.",
            en: "Wider paragraphs require slightly more vertical air so the eye finds the next line effortlessly.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Leading (Line Height)", "Measure (Line Length)", "Display vs Body Type"],
    },
    {
      id: "des-typ-04",
      difficulty: "junior",
      tags: ["Measure", "Editorial"],
      question: {
        fa: "چرا نباید پاراگراف مقاله را در مانیتور عریض از لبهٔ چپ تا لبهٔ راست صفحه کشید؟",
        en: "Why shouldn't longform article text stretch full-width across a wide desktop monitor?",
      },
      quickAnswer: {
        fa: "طول سطر ایده‌آل (Measure) بین ۴۵ تا ۷۵ کاراکتر (حدود ۶۰–۶۵ch) است؛ اگر سطر خیلی بلند باشد چشم هنگام برگشت به خط بعد سطر را گم می‌کند و ذهن سریع خسته می‌شود.",
        en: "Optimal reading measure is 45–75 characters (~65ch); overly wide lines force tiring eye travel and make readers lose their place when jumping to the next line.",
      },
      steps: [
        {
          title: { fa: "در CSS از `max-w-prose` یا `65ch` استفاده کنید", en: "Cap prose containers around 65ch" },
          detail: {
            fa: "محدود کردن عرض ستون متن اصلی به حدود ۶۰۰ تا ۷۰۰ پیکسل، حس خواندن یک کتاب خوش‌ساخت را در وب زنده می‌کند.",
            en: "Constraining article columns to ~600–700px recreates the effortless rhythm of a well-set book.",
          },
        },
        {
          title: { fa: "از ستون خیلی باریک هم پرهیز کنید", en: "Avoid ultra-narrow columns too" },
          detail: {
            fa: "سطرهای کوتاه‌تر از ۳۵ کاراکتر ریتم خواندن را تکه‌تکه و پرپرش می‌کنند.",
            en: "Lines shorter than ~35 characters create choppy eye zig-zags and broken phrasing.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Measure (Line Length)", "Leading (Line Height)", "Grid-Based Editorial Design"],
    },
    {
      id: "des-typ-05",
      difficulty: "junior",
      tags: ["x-Height", "Legibility"],
      question: {
        fa: "«ارتفاع x» (x-Height) در یک تایپ‌فیس چیست و چرا در خوانایی موبایل بسیار مهم است؟",
        en: "What is x-Height in typography, and why does a taller x-height make UI fonts easier to read on phones?",
      },
      quickAnswer: {
        fa: "x-Height ارتفاع حروف کوچک بدون ساقه (مثل x، a، e) است؛ تایپ‌فیس‌هایی با x-Height بزرگ‌تر در سایزهای کوچک ۱۲ تا ۱۴ پیکسل بسیار بازتر، درشت‌تر و خواناتر دیده می‌شوند.",
        en: "x-Height is the height of lowercase letters without ascenders (x, a, e). Typefaces with taller x-heights look larger and stay far crisper at small 12–14px UI sizes.",
      },
      steps: [
        {
          title: { fa: "دو فونت با سایز برابر ۱۶px می‌توانند اندازهٔ ظاهری کاملاً متفاوتی داشته باشند", en: "Identical 16px sizes can look totally different" },
          detail: {
            fa: "به همین دلیل هنگام جفت کردن فونت فارسی و انگلیسی باید x-Height ظاهری آن‌ها را چشمی هم‌تراز کرد.",
            en: "Always visually match x-heights when pairing two scripts or fonts—numerical pixel size alone can mislead.",
          },
        },
        {
          title: { fa: "فضای داخلی باز (Open Counters) را بررسی کنید", en: "Check for open counters" },
          detail: {
            fa: "اگر حفرهٔ داخلی حروفی مثل e، c، ه و م بسته باشد، در رزولوشن پایین به هم می‌چسبند.",
            en: "Open counters keep glyphs like e, c, and a distinct at tiny mobile badge sizes.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["x-Height", "Baseline", "Ascender & Descender"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-typ-06",
      difficulty: "mid",
      tags: ["Modular Scale", "Hierarchy"],
      question: {
        fa: "«مقیاس تایپ ماژولار» (Modular Type Scale) چیست و چگونه سایز تیترها را از تصادفی بودن نجات می‌دهد؟",
        en: "What is a Modular Type Scale, and how does it create harmonious heading sizes?",
      },
      quickAnswer: {
        fa: "ضرب پیوستهٔ سایز پایه (مثلاً ۱۶px) در یک نسبت ثابت موسیقایی (مثل ۱.۲۵ Major Third) برای تولید پله‌های دقیق و موزون (۱۶، ۲۰، ۲۵، ۳۱، ۳۹px) که سلسله‌مراتب را هماهنگ و پیش‌بینی‌پذیر می‌کند.",
        en: "Multiplying a base body size (e.g. 16px) repeatedly by a chosen ratio (like 1.25 Major Third) produces mathematically harmonious steps (16, 20, 25, 31, 39px) instead of arbitrary guesses.",
      },
      steps: [
        {
          title: { fa: "نسبت را بر اساس نوع محصول انتخاب کنید", en: "Pick a ratio matching your product density" },
          detail: {
            fa: "داشبوردهای پرتراکم از نسبت‌های فشرده (۱.۱۲۵ تا ۱.۲) و صفحات لندینگ تحریریه‌ای از نسبت‌های دراماتیک (۱.۲۵ تا ۱.۴۱۴) سود می‌برند.",
            en: "Dense dashboards suit tight ratios (1.125–1.2); editorial marketing pages thrive with bolder jumps (1.25–1.414).",
          },
        },
        {
          title: { fa: "در موبایل نسبت را کمی آرام‌تر کنید", en: "Use a gentler ratio on mobile" },
          detail: {
            fa: "با `clamp()` می‌توان تیترها را در موبایل جمع‌تر و در دسکتاپ باشکوه‌تر نگه داشت بدون شکستن کلمات.",
            en: "Fluid CSS clamp() scales display headings gracefully between narrow phones and wide desktops.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Modular Type Scale", "Visual Hierarchy", "Display vs Body Type"],
    },
    {
      id: "des-typ-07",
      difficulty: "mid",
      tags: ["Tabular Numerals", "Dashboards"],
      question: {
        fa: "چرا در جداول مالی، ساعت دیجیتال و شمارنده‌های زنده باید از «اعداد جدولی» (Tabular Numerals) استفاده کرد؟",
        en: "Why are Tabular Numerals essential in financial tables, timers, and live dashboard counters?",
      },
      quickAnswer: {
        fa: "در اعداد متناسب عادی، عدد `1` باریک‌تر از `8` است؛ پس در جدول ستون قیمت‌ها کج می‌شوند و تایمر هنگام تغییر ثانیه مدام به چپ و راست می‌لرزد! با فعال کردن `font-variant-numeric: tabular-nums` همهٔ ارقام عرض دقیقاً برابر می‌گیرند.",
        en: "Proportional figures give '1' less width than '8', misaligning currency columns and making live timers jitter horizontally. Enabling tabular-nums locks every digit into an identical width box.",
      },
      steps: [
        {
          title: { fa: "یک کلاس ساده CSS معجزه می‌کند", en: "Apply tabular-nums across all numeric UI" },
          detail: {
            fa: "در Tailwind کافی است کلاس `tabular-nums` را روی قیمت‌ها، امتیازها، ساعت‌ها و سلول‌های جدول بگذارید.",
            en: "Add Tailwind's tabular-nums utility to price cards, data tables, countdowns, and KPI counters.",
          },
        },
        {
          title: { fa: "مقایسهٔ چشمی ستون‌ها را سریع‌تر می‌کند", en: "Accelerate vertical number scanning" },
          detail: {
            fa: "وقتی یکان، دهگان و اعشار دقیقاً زیر هم بنشینند، چشم اختلاف هزار و ده هزار را در یک دهم ثانیه می‌فهمد.",
            en: "Aligned decimals and thousands columns let analysts compare rows instantaneously.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Tabular Numerals", "Monospace Font", "Data Visualization Grammar"],
    },
    {
      id: "des-typ-08",
      difficulty: "mid",
      tags: ["Orphan", "Widow", "Editorial"],
      question: {
        fa: "«یتیم و بیوه» (Orphan & Widow) در صفحه‌آرایی چیست و چگونه در وب مدرن بدون دستکاری دستی رفع می‌شود؟",
        en: "What are Orphans and Widows in typography, and how does modern CSS tame awkward lone words in headings?",
      },
      quickAnswer: {
        fa: "افتادن یک تک‌کلمهٔ تنها در خط آخر پاراگراف یا تیتر، یا ماندن یک خط تنها در بالا/پایین ستون بعدی، ریتم صفحه را زشت و شکسته می‌کند؛ در وب مدرن ویژگی‌های CSS `text-wrap: balance` برای تیترها و `text-wrap: pretty` برای پاراگراف‌ها این مشکل را خودکار حل می‌کنند.",
        en: "Stranded single words on the final line of a headline or paragraph break visual flow; modern CSS text-wrap: balance (for headings) and text-wrap: pretty (for body text) fix them automatically.",
      },
      steps: [
        {
          title: { fa: "`text-wrap: balance` را روی تیترهای ۲ تا ۴ خطی بگذارید", en: "Apply text-wrap: balance on short headings" },
          detail: {
            fa: "مرورگر کلمات را طوری بین خطوط تقسیم می‌کند که طول خطوط تیتر متعادل و خوش‌فرم شود.",
            en: "Browsers automatically distribute line breaks evenly across multi-line hero titles and card headings.",
          },
        },
        {
          title: { fa: "در چاپ از تنظیم ظریف ترکینگ یا بازنویسی کوتاه کمک بگیرید", en: "In print, nudge wording or micro-tracking" },
          detail: {
            fa: "در صفحه‌آرایی کتاب هرگز متن را به‌طرز محسوس فشرده نکنید؛ بازنویسی یک کلمه یا تنظیم نرم شکست سطر تمیزتر است.",
            en: "In editorial print, subtle copy edits or gentle hyphenation rules beat visibly squashed lines.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Orphan & Widow", "Grid-Based Editorial Design", "Measure (Line Length)"],
    },
    {
      id: "des-typ-09",
      difficulty: "mid",
      tags: ["Variable Font", "Performance"],
      question: {
        fa: "«فونت متغیر» (Variable Font) چه مزیتی برای طراحی و سرعت وب‌سایت دارد؟",
        en: "What design and performance advantages do Variable Fonts bring to modern web products?",
      },
      quickAnswer: {
        fa: "به‌جای دانلود ۶ فایل جداگانه (Light، Regular، Medium، SemiBold، Bold، Black)، یک فایل واحد تمام محورهای پیوسته مثل وزن (`wght`)، عرض (`wdth`) و اندازهٔ نوری (`opsz`) را در خود دارد—هم حجم شبکه کمتر می‌شود و هم تنظیم دقیق وزن (مثلاً ۵۵۰) و انیمیشن نرم وزن ممکن می‌شود.",
        en: "Instead of downloading six separate font files, one single variable file encodes continuous axes (weight, width, optical size)—slashing HTTP payloads while unlocking fine weights (e.g., 550) and smooth weight animations.",
      },
      steps: [
        {
          title: { fa: "وزن را در تم تاریک ۵۰ واحد سبک‌تر کنید", en: "Nudge font weight slightly lighter in Dark Mode" },
          detail: {
            fa: "متن سفید روی پس‌زمینهٔ تاریک ضخیم‌تر به نظر می‌رسد؛ با فونت متغیر می‌توانید وزن متن را از ۴۰۰ به ۳۷۵ کم کنید تا کاملاً یکسان دیده شود.",
            en: "White text on dark backgrounds blooms thicker—variable fonts let you dial weight from 400 to 375 for optical parity.",
          },
        },
        {
          title: { fa: "زیرمجموعه‌سازی (Subsetting) را فراموش نکنید", en: "Subset character sets for speed" },
          detail: {
            fa: "فایل WOFF2 متغیر زیرمجموعه‌شده برای فارسی/لاتین در یک درخواست سریع بارگذاری می‌شود.",
            en: "Serving a WOFF2 unicode-range subset keeps first paint lightning-fast.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Variable Font", "Optical Size", "Kinetic Typography"],
    },
    {
      id: "des-typ-10",
      difficulty: "mid",
      tags: ["Dyslexia", "Accessibility", "Typography"],
      question: {
        fa: "چرا متن «هم‌تراز از دو طرف» (Justified Text) در وب اغلب به خوانایی و کاربران دارای خوانش‌پریشی آسیب می‌زند؟",
        en: "Why does fully justified text on the web frequently harm readability, especially for dyslexic readers?",
      },
      quickAnswer: {
        fa: "مرورگرها برای پر کردن عرض ستون، فاصلهٔ بین کلمات را به‌طور نامنظم کش می‌آورند و «رودخانه‌های سفید» عمودی وسط پاراگراف می‌سازند که چشم را منحرف می‌کند؛ تراز از سمت شروع (راست در فارسی، چپ در انگلیسی) بسیار خواناتر است.",
        en: "Without advanced print hyphenation, justified web text stretches uneven gaps between words, creating distracting vertical 'rivers' of whitespace; flush-start ragged-end alignment reads far more smoothly.",
      },
      steps: [
        {
          title: { fa: "همیشه تراز طبیعی سمت شروع را انتخاب کنید", en: "Prefer flush-start alignment for web prose" },
          detail: {
            fa: "لبهٔ نامنظم انتهای سطر به چشم کمک می‌کند هر خط را مثل یک نشانهٔ منحصر‌به‌فرد به خاطر بسپارد و خط را گم نکند.",
            en: "A gently ragged ending edge gives the eye distinct line shapes so it never re-reads the same row.",
          },
        },
        {
          title: { fa: "فونت‌های با حروف متمایز انتخاب کنید", en: "Choose unambiguous glyph shapes" },
          detail: {
            fa: "تمایز روشن بین `I`، `l` و `1` (و نقطه‌های واضح در فارسی) همراه با فاصلهٔ خط ۱.۵ تا ۱.۸ خواندن را برای همه آسان‌تر می‌کند.",
            en: "Clear separation between I/l/1 and generous line spacing boost legibility for every reader.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Dyslexia-Friendly Typography", "Leading (Line Height)", "Alignment"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-typ-11",
      difficulty: "senior",
      tags: ["Overshoot", "Type Design", "Optical"],
      question: {
        fa: "«بیش‌جهش» (Overshoot) در طراحی حروف چیست و چرا حرف O و A کمی از خط ارتفاع حرف H بیرون می‌زنند؟",
        en: "What is Typographic Overshoot, and why must round and pointed letters like O and A extend slightly past H's cap line?",
      },
      quickAnswer: {
        fa: "یک قوس گرد یا نوک تیز تنها در یک نقطهٔ کوچک خط ارتفاع را لمس می‌کند، در حالی که حرف تخت مثل H تمام طول خط را پر می‌کند؛ اگر ارتفاع ریاضی آن‌ها یکسان باشد حرف O کوچک‌تر به نظر می‌رسد، پس طراحان حروف حدود ۲ تا ۴٪ Overshoot اضافه می‌کنند تا در چشم برابر دیده شوند.",
        en: "Curved (O) and pointed (A) glyphs touch the cap line at a single tangent point rather than a flat edge like H—so type designers extend them 2–4% beyond the baseline and cap line to appear optically equal.",
      },
      steps: [
        {
          title: { fa: "این قانون در طراحی لوگو و آیکون هم حیاتی است", en: "Apply overshoot to logos and icon sets too" },
          detail: {
            fa: "در یک مجموعه آیکون ۲۴ پیکسلی، آیکون دایره‌ای باید حدود ۲۲px و آیکون مربعی ۲۰px رسم شود تا هم‌وزن دیده شوند.",
            en: "In a 24px icon grid, circles and triangles extend slightly further toward the trim edge than solid squares.",
          },
        },
        {
          title: { fa: "معماری حروف یعنی مهندسی فریبِ دقیق چشم", en: "Optics always override raw geometry" },
          detail: {
            fa: "به‌طور مشابه، خطوط افقی حرف H اندکی نازک‌تر از ساقه‌های عمودی آن کشیده می‌شوند چون چشم خطوط افقی را ضخیم‌تر درک می‌کند.",
            en: "Similarly, horizontal strokes like H's crossbar are drawn slightly thinner than verticals to feel visually even.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Overshoot (Typography)", "Optical Alignment", "Baseline"],
    },
    {
      id: "des-typ-12",
      difficulty: "senior",
      tags: ["Ink Trap", "Print", "Type Craft"],
      question: {
        fa: "«تلهٔ مرکب» (Ink Trap) چیست و چرا این ویژگی فنی چاپ روزنامه‌های قدیمی امروز دوباره در برندینگ مدرن محبوب شده است؟",
        en: "What is an Ink Trap in type design, and why has this vintage newsprint engineering trick resurfaced in contemporary branding?",
      },
      quickAnswer: {
        fa: "بریدگی‌های گُوه‌ای‌شکل در گوشه‌های تنگ تلاقی ساقه‌های حروف (مثل وسط M، W، V یا قوس‌های تند) که در چاپ ریز روی کاغذ روزنامه مرکب اضافی را می‌بلعیدند تا حرف لکه‌دار نشود؛ امروز در سایزهای درشت به یک امضای بصری تیز، مهندسی و بسیار شاخص تبدیل شده است.",
        en: "Deep notched cutouts tucked inside tight letter junctions (M, W, A) originally engineered to absorb spreading ink on cheap newsprint; blown up to display scale, ink traps create a sharp, iconic contemporary personality.",
      },
      steps: [
        {
          title: { fa: "در سایز کوچک نامرئی و در سایز بزرگ شخصیت‌ساز است", en: "Invisible at 8pt, unmistakable at 80pt" },
          detail: {
            fa: "در چاپ ریز یا نمایشگر کم‌تراکم، تلهٔ مرکب مانع سیاه‌شدن گرهٔ حروف می‌شود و خوانایی را حفظ می‌کند.",
            en: "At micro print sizes it prevents dark ink blobs; at poster scale it signals precision craft.",
          },
        },
        {
          title: { fa: "زیاده‌روی در متن بلند خوانایی را کم می‌کند", en: "Keep dramatic ink traps for display use" },
          detail: {
            fa: "تله‌های مرکب عمیق و تزئینی را برای تیتر و لوگو نگه دارید و برای متن بلند از نسخه‌های متعادل استفاده کنید.",
            en: "Reserve exaggerated display ink traps for headlines and wordmarks, using subtle cuts for body copy.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Ink Trap", "Display vs Body Type", "Letterpress"],
    },
    {
      id: "des-typ-13",
      difficulty: "senior",
      tags: ["Optical Size", "Variable Font"],
      question: {
        fa: "محور «اندازهٔ نوری» (Optical Size / `opsz`) در تایپوگرافی پیشرفته چه تفاوتی با صرفاً بزرگ یا کوچک کردن یک فونت دارد؟",
        en: "How does Optical Size (opsz) differ from simply scaling the same font outlines up or down?",
      },
      quickAnswer: {
        fa: "بزرگ کردن خطی یک فونت متنی آن را زمخت می‌کند و کوچک کردن یک فونت نمایشی خطوط ظریفش را محو می‌کند؛ تایپ‌فیس دارای Optical Size به‌صورت خودکار در سایزهای ریز کنتراست کمتر، ساقه‌های محکم‌تر و فاصلهٔ بیشتر، و در سایزهای درشت جزئیات ظریف و فاصلهٔ جمع‌تر ارائه می‌دهد.",
        en: "Linearly shrinking a display font makes hairlines vanish, while enlarging a body font looks clunky; Optical Size dynamically strengthens strokes and widens spacing at tiny sizes while sharpening refined contrast at large sizes.",
      },
      steps: [
        {
          title: { fa: "در CSS از `font-optical-sizing: auto` بهره ببرید", en: "Enable font-optical-sizing: auto" },
          detail: {
            fa: "فونت‌های مدرن مثل Fraunces، Newsreader و Inter (نسخه ۴) محور `opsz` دارند که خودکار با `font-size` هماهنگ می‌شود.",
            en: "Modern variable fonts like Fraunces, Newsreader, and Inter v4 automatically tune geometry via the opsz axis.",
          },
        },
        {
          title: { fa: "یک خانواده برای هر دو نقش متن و تیتر", en: "Unify body and display seamlessly" },
          detail: {
            fa: "این تکنیک ریشه در چاپ سربی قرن شانزدهم دارد که حروف‌ریزان برای هر اندازه، قالب جداگانه می‌تراشیدند.",
            en: "It revives 16th-century punchcutting wisdom where every point size was hand-cut with distinct proportions.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Optical Size", "Variable Font", "Display vs Body Type"],
    },
    {
      id: "des-typ-14",
      difficulty: "senior",
      tags: ["Ligature", "OpenType", "Arabic/Persian"],
      question: {
        fa: "«لیگاتور» (Ligature) در تایپوگرافی لاتین و فارسی چه نقشی دارد و چه زمانی باید لیگاتورهای تزئینی را کنترل کرد؟",
        en: "What role do Ligatures play in Latin and Persian/Arabic typography, and when should stylistic ligatures be controlled?",
      },
      quickAnswer: {
        fa: "لیگاتور ترکیب دو یا چند حرف در یک گلیف واحد است تا از برخورد زشت جلوگیری شود (مثل `fi` و `fl` در انگلیسی و ترکیب حیاتی `لا` در فارسی)؛ لیگاتورهای استاندارد خوانایی را افزایش می‌دهند، اما لیگاتورهای تزئینی یا برنامه‌نویسی باید هدفمند فعال شوند تا جست‌وجو و فهم کد مختل نشود.",
        en: "Ligatures fuse adjacent characters into one harmonious glyph to avoid collisions (fi, fl in Latin; mandatory لا in Persian/Arabic). Standard ligatures boost flow, whereas discretionary or code ligatures should be used judiciously.",
      },
      steps: [
        {
          title: { fa: "لیگاتورهای ضروری خط فارسی را هرگز غیرفعال نکنید", en: "Never disable required contextual ligatures in RTL scripts" },
          detail: {
            fa: "خاموش کردن اشتباهی OpenType features روی متن فارسی/عربی شکل‌دهی صحیح `لا` و اتصالات حروف را خراب می‌کند.",
            en: "Stripping OpenType shaping breaks mandatory Arabic/Persian forms like Lam-Alef and contextual joins.",
          },
        },
        {
          title: { fa: "در فونت مونو کدنویسی، وضوح نمادها را بسنجید", en: "Test coding ligatures for teaching clarity" },
          detail: {
            fa: "برای تازه‌کاران، تبدیل `!==` به یک علامت واحد ممکن است گیج‌کننده باشد؛ در آموزش کد بهتر است کاراکترهای واقعی واضح بمانند.",
            en: "In beginner tutorials, keeping raw characters like !== visible prevents confusion about what to type.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Ligature", "Monospace Font", "Typeface vs Font"],
    },
    {
      id: "des-typ-15",
      difficulty: "senior",
      tags: ["Font Hinting", "Rendering", "Screens"],
      question: {
        fa: "«فونت هینتینگ» (Font Hinting) چیست و آیا در عصر نمایشگرهای Retina و 4K هنوز اهمیت دارد؟",
        en: "What is Font Hinting, and does it still matter in the era of Retina and 4K displays?",
      },
      quickAnswer: {
        fa: "دستورالعمل‌های ریاضی درون فایل فونت که منحنی‌های برداری حروف را روی نمایشگرهای کم‌تراکم (مثل مانیتورهای 1080p ویندوز با مقیاس ۱۰۰٪) دقیقاً روی شبکهٔ پیکسل‌ها قفل می‌کند تا حروف تار یا نامتقارن نشوند؛ چون میلیون‌ها کاربر اداری هنوز از نمایشگرهای غیررتینا استفاده می‌کنند، هینتینگ خوب هنوز حیاتی است.",
        en: "Mathematical instructions embedded inside a font snapping vector outlines cleanly onto coarse pixel grids so small text stays crisp on non-Retina 1080p Windows monitors—still vital because millions work on standard-DPI screens daily.",
      },
      steps: [
        {
          title: { fa: "تایپ‌فیس‌های جدید را روی ویندوز غیررتینا هم تست کنید", en: "Always QA custom fonts on 1x Windows displays" },
          detail: {
            fa: "بسیاری از فونت‌های نمایشی زیبا روی مک‌بوک رتینا بی‌نقص‌اند اما روی مانیتور اداری عادی ساقه‌های ناهموار و تار پیدا می‌کنند.",
            en: "Fonts that sparkle on Retina MacBooks can look jagged or fuzzy on 1x office monitors without proper hinting.",
          },
        },
        {
          title: { fa: "از `-webkit-font-smoothing: antialiased` با احتیاط استفاده کنید", en: "Be careful overriding native subpixel smoothing" },
          detail: {
            fa: "نازک کردن مصنوعی متن روشن روی پس‌زمینهٔ سفید در مانیتورهای کم‌تراکم خوانایی را کاهش می‌دهد.",
            en: "Artificially thinning light body weights on 1x displays can erode contrast and legibility.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Font Hinting", "DPI vs PPI", "Vector vs Raster"],
    },
  ],
};
