import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 7/8: Branding, Print Craft & Functional Motion (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/branding-print-motion.
 */
export const brandingPrintMotionTrack: InterviewField = {
  slug: "branding-print-motion",
  title: {
    fa: "هویت برند، هنر چاپ و طراحی موشن",
    en: "Branding, Specialized Print & Motion Design",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ لوگو، وکتور و SVG، چاپ CMYK/پنتون، ریزوگراف، لترپرس، دای‌لاین بسته‌بندی، منحنی Easing و فیزیک فنر.",
    en: "15 practical questions on logos, SVG, CMYK/Pantone prepress, Risograph, letterpress, dielines, easing curves, and springs.",
  },
  icon: "wand-2",
  accent: "amber",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-bpm-01",
      difficulty: "junior",
      tags: ["Vector", "Raster", "SVG"],
      question: {
        fa: "تفاوت گرافیک «وکتور» (Vector) و «رستر» (Raster) چیست و هرکدام دقیقاً چه زمانی استفاده می‌شوند؟",
        en: "When should you use Vector graphics (SVG/AI) versus Raster images (PNG/JPEG/WebP)?",
      },
      quickAnswer: {
        fa: "وکتور بر پایهٔ منحنی‌های ریاضی است و در هر ابعادی از آیکون ۱۶px تا بیلبورد ۱۰ متری بدون ذره‌ای افت کیفیت تیغ‌تیز می‌ماند (مناسب لوگو، آیکون، نمودار و فونت)؛ رستر از پیکسل ساخته شده و برای عکس‌ها و بافت‌های عمیق و واقعی بهینه است.",
        en: "Vectors use mathematical paths that scale infinitely without blur (ideal for logos, icons, typography, and diagrams), while rasters use fixed pixel grids built for rich photography and painted textures.",
      },
      steps: [
        {
          title: { fa: "در وب، لوگو و آیکون‌ها همیشه SVG باشند", en: "Ship logos and UI icons as clean SVG" },
          detail: {
            fa: "SVG هم حجم بسیار کمی دارد، هم با CSS رنگش در تم تاریک عوض می‌شود و هم در نمایشگرهای 4K فوق‌العاده شفاف است.",
            en: "SVGs stay tiny, adapt cleanly to Dark Mode via currentColor, and render razor-sharp on any DPI.",
          },
        },
        {
          title: { fa: "برای عکس‌های وب از WebP یا AVIF بهینه استفاده کنید", en: "Serve raster photography in WebP or AVIF" },
          detail: {
            fa: "تبدیل عکس به SVG نتیجهٔ فاجعه‌بار و سنگین می‌دهد؛ عکس‌ها را در فرمت رستر مدرن و در ابعاد 2x بهینه ذخیره کنید.",
            en: "Never auto-trace photos into giant SVGs—deliver crisp 2x WebP/AVIF rasters sized to their containers.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Vector vs Raster", "SVG (Scalable Vector Graphics)", "DPI vs PPI"],
    },
    {
      id: "des-bpm-02",
      difficulty: "junior",
      tags: ["RGB", "CMYK", "Print"],
      question: {
        fa: "چرا آبی درخشان یا سبز نئونی که روی صفحهٔ لپ‌تاپ طراحی کرده‌اید، پس از چاپ روی کاغذ کدر و مات می‌شود؟",
        en: "Why do vivid electric blues and neon greens designed onscreen print noticeably duller on paper?",
      },
      quickAnswer: {
        fa: "مانیتور با نور مستقیم و مدل افزایشی RGB (قرمز، سبز، آبی) رنگ می‌سازد که دامنهٔ (Gamut) بسیار درخشان‌تری دارد؛ اما کاغذ با بازتاب نور و مدل کاهشی چهار مرکب CMYK کار می‌کند که نمی‌تواند روشنایی رنگ‌های نئونی را بازتولید کند.",
        en: "Screens emit direct light via additive RGB with a wider luminous gamut, whereas ink on paper absorbs light via subtractive CMYK—which physically cannot reproduce glowing neon RGB tones.",
      },
      steps: [
        {
          title: { fa: "کار چاپی را از ابتدا در فضای CMYK طراحی کنید", en: "Start print documents in CMYK from minute one" },
          detail: {
            fa: "تبدیل ناگهانی فایل RGB در دقیقهٔ نود، رنگ‌های برند شما را غیرقابل‌پیش‌بینی و کدر می‌کند.",
            en: "Converting an RGB layout to CMYK at the last second causes jarring, uncalibrated color shifts.",
          },
        },
        {
          title: { fa: "برای رنگ‌های خاص و زنده در چاپ از Pantone استفاده کنید", en: "Use Pantone spot inks when vibrant accuracy is vital" },
          detail: {
            fa: "اگر نارنجی یا سبز خاص برندتان در CMYK می‌میرد، چاپ یک رنگ ساختنی Pantone دقیقاً همان درخشش را روی کاغذ می‌آورد.",
            en: "Spot inks like Pantone print pre-mixed pigments that reach vibrant hues impossible in 4-color CMYK.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["RGB vs CMYK", "Pantone / Spot Color", "Gamut (sRGB vs Display P3)"],
    },
    {
      id: "des-bpm-03",
      difficulty: "junior",
      tags: ["Bleed", "Print", "Prepress"],
      question: {
        fa: "«بلید» (Bleed) در فایل چاپی چیست و اگر ۳ میلی‌متر بلید نگذاریم چه اتفاقی در چاپخانه می‌افتد؟",
        en: "What is Print Bleed, and what goes wrong at the print shop if you omit a 3mm bleed?",
      },
      quickAnswer: {
        fa: "بلید امتداد دادن رنگ پس‌زمینه یا عکس به اندازهٔ ۳ میلی‌متر بیرون‌تر از خط برش نهایی (Trim) است؛ چون تیغ گیوتین چاپخانه هنگام بریدن دسته‌ای از ۵۰۰ ورق ممکن است نیم میلی‌متر جابه‌جا شود، بدون بلید یک نوار سفید زشت و نامنظم در لبهٔ کارت یا بروشور باقی می‌ماند.",
        en: "Bleed extends background art 3mm beyond the final cut edge (Trim). Because industrial guillotine blades shift slightly across thick paper stacks, omitting bleed leaves ragged white slivers along trimmed edges.",
      },
      steps: [
        {
          title: { fa: "هر سه خط را هم‌زمان رعایت کنید: Bleed، Trim و Safe Zone", en: "Respect all three lines: Bleed, Trim, and Safe Zone" },
          detail: {
            fa: "پس‌زمینه تا ۳mm بیرون Trim، و لوگوها و متن‌ها حداقل ۵mm داخل‌تر از Trim (حاشیه امن) قرار گیرند.",
            en: "Extend art 3mm outside trim and keep all typography at least 5mm inside the Safe Zone.",
          },
        },
        {
          title: { fa: "خروجی PDF را با Crop Marks و رزولوشن ۳۰۰ PPI بفرستید", en: "Export press PDFs with crop marks at 300 PPI" },
          detail: {
            fa: "بیشتر چاپخانه‌ها PDF/X-1a یا PDF/X-4 با فونت‌های Outline یا Embed شده و بلید ۳mm می‌خواهند.",
            en: "Deliver PDF/X-4 with embedded fonts, 300 PPI imagery, and clean trim marks.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Bleed, Trim & Safe Zone", "DPI vs PPI", "Paper Weight (GSM)"],
    },
    {
      id: "des-bpm-04",
      difficulty: "junior",
      tags: ["Logo", "Brand Identity"],
      question: {
        fa: "یک لوگوی حرفه‌ای پیش از تایید نهایی باید از کدام سه آزمون ساده سربلند بیرون بیاید؟",
        en: "Which three essential stress tests must every professional logo pass before final approval?",
      },
      quickAnswer: {
        fa: "۱) آزمون سیاه‌وسفید مطلق (بدون گرادیان و سایه هنوز قوی و خوانا باشد)، ۲) آزمون سایز میکرو (در فاوآیکون ۱۶×۱۶ یا روی خودکار جزئیاتش محو نشود)، و ۳) آزمون معکوس (روی هر دو پس‌زمینهٔ سفید و تاریک تمیز بنشیند).",
        en: "(1) Pure monochrome black-and-white test (strong without gradients or color), (2) micro-scale test (clear at 16px favicon or embroidered on a cap), and (3) inverted dark/light background test.",
      },
      steps: [
        {
          title: { fa: "لوگو را اول سیاه‌وسفید طراحی کنید", en: "Design the silhouette in pure black first" },
          detail: {
            fa: "رنگ می‌تواند ضعف فرم را پنهان کند؛ اگر فرم در سیاه‌وسفید کار کرد، رنگ فقط آن را درخشان‌تر می‌کند.",
            en: "If the geometry isn't unmistakable in solid black, color gradients are only masking a weak mark.",
          },
        },
        {
          title: { fa: "برای کاربردهای مختلف سیستم لوگو (Responsive Logo) بسازید", en: "Deliver a responsive logo lockup suite" },
          detail: {
            fa: "ترکیب افقی برای هدر، نسخهٔ عمودی برای بسته‌بندی و لوگومارک تک‌نشانه برای آیکون اپلیکیشن.",
            en: "Provide primary horizontal, stacked, and standalone logomark variants inside Brand Guidelines.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Logomark vs Logotype", "Brand Identity", "Brand Guidelines"],
    },
    {
      id: "des-bpm-05",
      difficulty: "junior",
      tags: ["Easing", "Motion"],
      question: {
        fa: "چرا انیمیشن‌های رابط کاربری با سرعت خطی (Linear) مصنوعی و رباتیک به نظر می‌رسند و کدام منحنی Easing برای ورود عناصر بهتر است؟",
        en: "Why does linear animation feel robotic in UI, and which Easing Curve works best for entering elements?",
      },
      quickAnswer: {
        fa: "در دنیای فیزیکی هیچ جسمی آنی به سرعت ثابت نمی‌رسد و آنی متوقف نمی‌شود؛ برای ورود منو، کارت یا مودال، منحنی `Ease-Out` (شروع پرانرژی و توقف نرم) بهترین است چون بلافاصله به کلیک کاربر پاسخ می‌دهد و سپس آرام سر جایش می‌نشیند.",
        en: "Nothing in physics starts and stops at instant constant velocity. Entering UI elements should use Ease-Out—snapping rapidly out of the gate so the app feels immediate, then decelerating smoothly into place.",
      },
      steps: [
        {
          title: { fa: "مدت‌زمان را کوتاه و تیز نگه دارید", en: "Keep UI durations brisk (150–300ms)" },
          detail: {
            fa: "ریزتعامل‌ها ۱۵۰ تا ۲۰۰ میلی‌ثانیه و باز شدن پنل‌ها ۲۵۰ تا ۳۵۰ میلی‌ثانیه؛ انیمیشن بالای ۵۰۰ms حس کندی و تنبلی می‌دهد.",
            en: "Micro-interactions take 150–200ms and panel transitions 250–350ms—anything over 500ms feels sluggish.",
          },
        },
        {
          title: { fa: "Linear را فقط برای چرخش پیوسته (Spinner) یا تغییر رنگ نگه دارید", en: "Reserve linear strictly for continuous loops or opacity" },
          detail: {
            fa: "یک آیکون بارگذاری چرخان اگر Ease-In-Out باشد هر دور تِقه می‌زند؛ تنها آنجاست که Linear طبیعی است.",
            en: "Continuous spinning loaders need constant linear speed so they don't pulse awkwardly every rotation.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Easing Curve (Cubic Bezier)", "Duration & Choreography", "Keyframe"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-bpm-06",
      difficulty: "mid",
      tags: ["Spring Physics", "Motion"],
      question: {
        fa: "چرا در اپلیکیشن‌های مدرن (مثل iOS و Motion) «فیزیک فنر» (Spring Physics) اغلب بر انیمیشن‌های زمان‌دار (Duration) برتری دارد؟",
        en: "Why does Spring Physics often beat fixed-duration Cubic Bezier animations in interactive UI?",
      },
      quickAnswer: {
        fa: "انیمیشن زمان‌دار اگر وسط راه توسط کاربر متوقف یا برعکس شود تکان ناگهانی می‌خورد و سرعت کشیدن انگشت را نادیده می‌گیرد؛ اما فنر بر اساس سختی (Stiffness)، میرایی (Damping) و سرعت اولیهٔ ژست کاربر محاسبه می‌شود، بنابراین کاملاً «قابل‌توقف» (Interruptible) و فوق‌العاده زنده است.",
        en: "Duration-based curves snap awkwardly when interrupted mid-flight and ignore swipe velocity. Springs inherit gesture velocity and seamlessly redirect mid-motion using stiffness and damping.",
      },
      steps: [
        {
          title: { fa: "فیزیک فنر لزوماً به معنای «پرجَست‌وخیز و کارتونی» نیست!", en: "Springs don't have to look bouncy" },
          detail: {
            fa: "با افزایش میرایی (Critically Damped Spring)، فنر بدون هیچ پرش اضافه‌ای نرم و قاطع می‌نشیند—درست مثل iOS.",
            en: "A critically damped spring delivers zero overshoot bounce while keeping natural momentum and interruptibility.",
          },
        },
        {
          title: { fa: "از فنر برای کارت‌های کشیدنی و جابه‌جایی چیدمان استفاده کنید", en: "Use springs for gestures, sheets, and layout shifts" },
          detail: {
            fa: "هرجا کاربر مستقیم عنصر را با ماوس یا انگشت کنترل می‌کند، فنر حس پیوند فیزیکی با صفحه می‌سازد.",
            en: "Any directly manipulated drawer, drag card, or shared-element layout morph shines with spring physics.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Spring Physics (Motion)", "Easing Curve (Cubic Bezier)", "Shared Element Transition"],
    },
    {
      id: "des-bpm-07",
      difficulty: "mid",
      tags: ["Risograph", "Print Craft"],
      question: {
        fa: "«چاپ ریزوگراف» (Risograph) چه تفاوتی با چاپ دیجیتال لیزری و افست دارد و چرا طراحان مستقل عاشق آن هستند؟",
        en: "How does Risograph printing work, and why is it beloved by independent publishers and poster designers?",
      },
      quickAnswer: {
        fa: "ریزوگراف با استنسیل و مرکب‌های گیاهی (سویا) هر رنگ را در یک پاس جداگانه مثل سیلک‌اسکرین سریع چاپ می‌کند؛ رنگ‌های فلورسنت و زندهٔ آن (صورتی نئونی، طلایی، آبی تند) در CMYK وجود ندارند و هم‌پوشانی شفاف مرکب‌ها با کمی بافت و جابه‌جایی انسانی، اثری زنده و هنری می‌سازد.",
        en: "Risograph prints one spot soy-ink drum per pass through a master stencil—unlocking fluorescent pinks, bright teals, rich overprint color mixing, tactile grain, and charming slight misregistration impossible in sterile CMYK.",
      },
      steps: [
        {
          title: { fa: "فایل را به کانال‌های جداگانهٔ سیاه‌وسفید (Grayscale) تفکیک کنید", en: "Prepare separate grayscale master layers per ink" },
          detail: {
            fa: "هر درام رنگ یک فایل خاکستری جدا می‌گیرد که میزان تیرگی آن، تراکم مرکب آن رنگ را روی کاغذ تعیین می‌کند.",
            en: "Each spot ink drum prints from its own monochrome layer where darkness controls ink density.",
          },
        },
        {
          title: { fa: "با Overprint دو مرکب، رنگ سوم رایگان بسازید", en: "Overprint two drums to mix a vibrant third color" },
          detail: {
            fa: "چاپ ۵۰٪ زرد روی ۵۰٪ آبی، سبز زنده می‌سازد و با هزینهٔ دو رنگ، پوستر سه‌رنگ غنی تولید می‌کنید.",
            en: "Layering translucent yellow over blue yields rich green—giving a 3-color look at a 2-drum budget.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Risograph Printing", "Halftone", "Overprint & Trapping"],
    },
    {
      id: "des-bpm-08",
      difficulty: "mid",
      tags: ["Packaging", "Dieline"],
      question: {
        fa: "در طراحی «خط تیغ بسته‌بندی» (Packaging Dieline)، چه نکاتی جلوی فاجعهٔ چاپ هزاران جعبهٔ خراب را می‌گیرد؟",
        en: "Which prepress checks on a Packaging Dieline prevent printing thousands of unusable boxes?",
      },
      quickAnswer: {
        fa: "خطوط برش (ممتد) و خط تا (خط‌چین) باید روی لایهٔ جداگانه با رنگ Spot و تنظیم Overprint Stroke باشند تا روی کار چاپ نشوند؛ بلید دور تمام لبه‌های برش امتداد یابد؛ جهت متن روی تمام وجوه با «تا زدن ماکت کاغذی واقعی» بررسی شود؛ و زبانهٔ چسب بدون جوهر و لمینت رها شود تا چسب بگیرد.",
        en: "Put cut (solid) and crease (dashed) strokes on a non-printing overprint spot layer, extend 3mm bleed around every cut, leave glue flaps ink-free so adhesive bonds, and always fold a real paper mockup to check panel orientations.",
      },
      steps: [
        {
          title: { fa: "همیشه نمونهٔ واقعی پرینت بگیرید و تا بزنید", en: "Never approve a dieline without a physical fold test" },
          detail: {
            fa: "مغز انسان در تجسم سه‌بعدی از نقشهٔ تخت اشتباه می‌کند؛ ۹۰٪ خطاهای وارونه شدن متن درِ جعبه با یک قیچی و ماکت کاغذی لو می‌رود.",
            en: "A 5-minute paper-and-scissors mockup catches upside-down lid text and misaligned side graphics instantly.",
          },
        },
        {
          title: { fa: "ضخامت مقوا (GSM / Flute) را در محاسبهٔ زبانه لحاظ کنید", en: "Factor board thickness into structural folds" },
          detail: {
            fa: "دای‌لاین مقوای ۳۰۰ گرم با کارتن لمینت ۳ میلی‌متری متفاوت است؛ همیشه نقشهٔ دای‌لاین را از مهندس ساخت جعبه تایید بگیرید.",
            en: "Board caliper changes crease allowances—always finalize structural tolerances with the box manufacturer.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Packaging Dieline", "Bleed, Trim & Safe Zone", "Paper Weight (GSM)"],
    },
    {
      id: "des-bpm-09",
      difficulty: "mid",
      tags: ["Lottie", "Rive", "Vector Motion"],
      question: {
        fa: "تفاوت «Lottie» و «Rive» در پیاده‌سازی انیمیشن‌های وکتور اپلیکیشن و وب چیست؟",
        en: "When should a product team choose Lottie versus Rive for interactive vector motion?",
      },
      quickAnswer: {
        fa: "Lottie فایل JSON سبک برای پخش خطی انیمیشن‌های After Effects است (عالی برای آیکون‌های موفقیت، صفحهٔ خالی و آنبوردینگ)؛ Rive علاوه بر حجم کمتر، یک «ماشین حالت تعاملی» (State Machine) در دل فایل دارد که در لحظه به حرکت ماوس، ورودی کاربر و تغییر حالت‌های نرم‌افزار واکنش پویا نشان می‌دهد.",
        en: "Lottie plays lightweight timeline animations exported from After Effects (great for illustrations and loaders), whereas Rive embeds a real-time State Machine that blends smoothly in response to cursor tracking, clicks, and live app variables.",
      },
      steps: [
        {
          title: { fa: "انیمیشن سادهٔ UI را همچنان با CSS / Motion بسازید", en: "Stick to native CSS/Motion for standard UI transitions" },
          detail: {
            fa: "برای بازشدن دکمه، آکاردئون یا تغییر تب نیازی به Lottie یا Rive نیست؛ CSS/Motion سبک‌تر و دسترس‌پذیرتر است.",
            en: "Don't reach for external motion runtimes when CSS transforms or Motion cover the interaction cleanly.",
          },
        },
        {
          title: { fa: "از Rive برای شخصیت‌های زنده و نمودارهای تعاملی برند بهره ببرید", en: "Use Rive for stateful mascots and expressive interactive graphics" },
          detail: {
            fa: "تغییر نرم حالت یک شخصیت بین بیکاری، تایپ کردن، خطا و شادی بدون پرش فریم، نقطهٔ درخشش Rive است.",
            en: "Seamless blending between idle, typing, error, and success states is where Rive shines.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Lottie / Vector Motion", "Rive / State-Machine Motion", "SVG (Scalable Vector Graphics)"],
    },
    {
      id: "des-bpm-10",
      difficulty: "mid",
      tags: ["Letterpress", "Foil", "Tactile Print"],
      question: {
        fa: "در طراحی کارت یا جلد کتاب برای چاپ «لترپرس» (Letterpress) و «طلاکوب/امباس» چه محدودیت‌هایی باید رعایت شود؟",
        en: "What design constraints apply when preparing artwork for Letterpress, Foil Stamping, or Blind Embossing?",
      },
      quickAnswer: {
        fa: "چون کلیشهٔ فلزی یا پلیمری با فشار فیزیکی روی کاغذ می‌کوبد، نمی‌توان گرادیان رنگی، عکس یا خطوط بسیار نازک زیر ۰.۲۵pt داشت؛ طرح باید ۱۰۰٪ وکتور با خطوط محکم، فضای نفس زیاد و روی کاغذ پنبه‌ای ضخیم (۳۰۰ تا ۶۰۰ GSM) باشد تا فرورفتگی لمسی تمیز و شکیل بنشیند.",
        en: "Because metal/polymer dies press physically into paper, avoid gradients, photos, and hairline strokes under 0.25pt. Use crisp solid vectors with generous margins on soft, thick 300–600gsm cotton stock so the relief impressions stay sharp.",
      },
      steps: [
        {
          title: { fa: "از چاپ سطوح پرِ خیلی بزرگ در لترپرس پرهیز کنید", en: "Avoid huge solid ink blocks in letterpress" },
          detail: {
            fa: "در لترپرس، سطوح پهن یکدست معمولاً ظاهر نمک‌فلفلی (Salty) پیدا می‌کنند؛ خطوط، تایپوگرافی و نقوش وکتور بهترین خروجی را می‌دهند.",
            en: "Large solid flood areas often print mottled on letterpress; crisp type and fine line art look extraordinary.",
          },
        },
        {
          title: { fa: "به پشت ورق در امباس توجه کنید", en: "Remember emboss shows in reverse on the back" },
          detail: {
            fa: "اگر دو طرف کارت چاپ دارد، برای جلوگیری از آسیب به طرف دیگر از مقوای دولایه (Duplex) استفاده می‌کنند.",
            en: "For two-sided cards, duplex-laminate two sheets together so deep impressions don't mar the reverse side.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Letterpress", "Foil Stamping & Embossing", "Paper Weight (GSM)"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-bpm-11",
      difficulty: "senior",
      tags: ["Overprint", "Trapping", "Offset"],
      question: {
        fa: "چرا در چاپ افست، متن سیاه ریز باید روی پس‌زمینهٔ رنگی «Overprint» شود و «تله‌گذاری رنگ» (Trapping) چه خطایی را می‌پوشاند؟",
        en: "Why must small black text be set to Overprint in offset print, and what defect does Trapping prevent?",
      },
      quickAnswer: {
        fa: "در چاپ افست چهار زینک CMYK پشت سر هم روی کاغذ می‌خورند و ممکن است ۰.۱ میلی‌متر جابه‌جایی مکانیکی (Misregistration) رخ دهد؛ اگر زیر متن سیاه ریز رنگ پس‌زمینه خالی شده باشد (Knockout)، کنار حروف هالهٔ سفید می‌افتد! Overprint سیاه را مستقیم روی رنگ می‌اندازد و Trapping هم‌پوشانی مویی بین رنگ‌های مجاور ایجاد می‌کند تا درز سفید هرگز دیده نشود.",
        en: "Offset presses pass paper through four separate CMYK plates with microscopic mechanical shift. Knocking out background color beneath tiny black text exposes white halos; Overprint lays black directly atop the background, while Trapping adds a hairline overlap between adjacent inks.",
      },
      steps: [
        {
          title: { fa: "سیاه غنی (Rich Black) را فقط برای سطوح بزرگ نگه دارید نه متن ریز", en: "Use 100% K black for body text, Rich Black only for large solids" },
          detail: {
            fa: "ساختن متن ۹pt با چهار مرکب (`C60 M40 Y40 K100`) باعث تار و رنگی شدن لبهٔ حروف می‌شود؛ متن ریز باید فقط `K=100%` با Overprint باشد.",
            en: "Four-ink rich black blurs tiny body type on press—keep small text pure 100% K with overprint enabled.",
          },
        },
        {
          title: { fa: "فایل را در حالت Overprint Preview بررسی کنید", en: "Always inspect final PDFs in Overprint Preview" },
          detail: {
            fa: "یک خطای کلاسیک این است که به اشتباه متن سفید را Overprint کنند—در نتیجه هنگام چاپ کاملاً ناپدید می‌شود!",
            en: "Accidentally setting white text to overprint makes it completely vanish on press—always preflight in Overprint Preview.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Overprint & Trapping", "RGB vs CMYK", "Bleed, Trim & Safe Zone"],
    },
    {
      id: "des-bpm-12",
      difficulty: "senior",
      tags: ["Bezier", "Logo Craft", "Typography"],
      question: {
        fa: "قانون «نقاط اکسترمم» (Extrema Points) در رسم منحنی‌های بزیه چیست و چرا نشانهٔ طراحان حرفه‌ای لوگو و فونت است؟",
        en: "What is the Extrema Points rule for Bezier curves, and why do master type and logo designers swear by it?",
      },
      quickAnswer: {
        fa: "قرار دادن نقاط لنگر (Anchor Points) دقیقاً در بالاترین، پایین‌ترین، راست‌ترین و چپ‌ترین نقاط یک منحنی (با دسته‌های کاملاً افقی یا عمودی)؛ این کار کمترین تعداد نقطه را مصرف می‌کند، انحناها را عاری از شکستگی و برآمدگی پنهان نگه می‌دارد و موتورهای رندر فونت و SVG را بی‌نقص می‌کند.",
        en: "Placing anchor points strictly at a curve's vertical and horizontal extrema (with pure 0° or 90° handles) minimizes node count, eliminates subtle kinks, and lets font renderers and SVG engines rasterize cleanly.",
      },
      steps: [
        {
          title: { fa: "حداقل نقطه، بیشترین نرمی", en: "Fewer anchors yield smoother curves" },
          detail: {
            fa: "یک دایرهٔ کامل تنها به ۴ نقطهٔ اکسترمم نیاز دارد؛ گذاشتن ۱۲ نقطه روی یک قوس همیشه باعث موج‌دار شدن مسیر می‌شود.",
            en: "A perfect circle needs just 4 extrema points—extra mid-curve nodes almost always introduce subtle wobbles.",
          },
        },
        {
          title: { fa: "از قانون یک‌سوم برای طول دسته‌ها پیروی کنید", en: "Keep handle lengths balanced (~55–65%)" },
          detail: {
            fa: "دسته‌های متعادل که هرگز از یکدیگر عبور نمی‌کنند، تغییر انحنای پیوسته و خوش‌تراش می‌سازند.",
            en: "Balanced, non-crossing handles produce crisp optical tension free of sudden flat spots.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Bezier Curve", "Vector vs Raster", "Logomark vs Logotype"],
    },
    {
      id: "des-bpm-13",
      difficulty: "senior",
      tags: ["60 FPS", "Motion Performance", "Choreography"],
      question: {
        fa: "چگونه در وب و موبایل انیمیشن‌های پیچیدهٔ «انتقال عنصر مشترک» و «استگر» را با نرخ ثابت ۶۰ تا ۱۲۰ FPS اجرا کنیم؟",
        en: "How do you engineer Shared Element and Stagger transitions to stay locked at 60–120 FPS without frame drops?",
      },
      quickAnswer: {
        fa: "فقط ویژگی‌های اجراشونده روی لایهٔ Compositor/GPU (`transform` و `opacity`) را انیمیشن کنید و از انیمیشن کردن `width`، `height`، `top` یا `margin` (که در هر فریم کل Layout مرورگر را دوباره محاسبه می‌کنند) پرهیز کنید؛ برای تغییر ابعاد از تکنیک FLIP (تبدیل مقیاس با `transform`) و سقف کوتاه برای Stagger بهره ببرید.",
        en: "Animate solely GPU-composited properties (transform and opacity), never layout-triggering width/height/top. Use the FLIP technique (measure bounds, animate via transform) for shared elements and cap total stagger time.",
      },
      steps: [
        {
          title: { fa: "تکنیک FLIP را بشناسید (First, Last, Invert, Play)", en: "Understand FLIP layout projection" },
          detail: {
            fa: "کتابخانه‌هایی مثل Motion (`layout` / `layoutId`) موقعیت اول و آخر را اندازه می‌گیرند و حرکت را صرفاً با `transform` پرسرعت شبیه‌سازی می‌کنند.",
            en: "Libraries like Motion measure start/end boxes and play the morph purely with GPU transforms.",
          },
        },
        {
          title: { fa: "مراقب `blur()` و سایه‌های بزرگ متحرک روی موبایل باشید", en: "Avoid animating heavy blur filters on mobile" },
          detail: {
            fa: "انیمیشن `backdrop-filter: blur` یا `box-shadow` روی گوشی‌های میان‌رده فریم را می‌اندازد؛ شفافیت لایهٔ از پیش رندرشده را تغییر دهید.",
            en: "Instead of animating box-shadow radius every frame, crossfade the opacity of a pre-rendered shadow pseudo-element.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Frame Rate (FPS)", "Shared Element Transition", "Stagger Animation"],
    },
    {
      id: "des-bpm-14",
      difficulty: "senior",
      tags: ["Spatial Continuity", "Choreography"],
      question: {
        fa: "«پیوستگی فضایی» (Spatial Continuity) چگونه باعث می‌شود کاربر در یک اپلیکیشن پیچیده هیچ‌وقت احساس گم‌شدن نکند؟",
        en: "How does Spatial Continuity keep users effortlessly oriented inside a deep multi-level application?",
      },
      quickAnswer: {
        fa: "با اختصاص یک مکان ذهنی ثابت به هر نما در فضای مجازی: رفتن به سطح عمیق‌تر از یک جهت مشخص وارد می‌شود و بازگشت دقیقاً از مسیر عکس خارج می‌شود، پنل‌ها از همان دکمه‌ای که باز شده‌اند باز و بسته می‌شوند و عناصر مشترک بین دو صفحه پیوند خود را حفظ می‌کنند.",
        en: "By assigning every view a consistent spatial home: deeper drill-downs slide along one predictable axis and back-navigation reverses it, popovers originate from their trigger, and shared elements bridge context smoothly.",
      },
      steps: [
        {
          title: { fa: "انیمیشن‌های متضادِ جهت‌دار نسازید", en: "Never break directional symmetry" },
          detail: {
            fa: "اگر کشوی فیلتر از چپ باز شد، هنگام بستن هم باید به چپ برگردد—نه اینکه ناگهان به پایین محو شود.",
            en: "A drawer entering from the side must exit back to that same edge so the user's mental map holds steady.",
          },
        },
        {
          title: { fa: "جهت انتقال افقی را در فارسی (RTL) آینه کنید", en: "Mirror horizontal drill-down axis in RTL" },
          detail: {
            fa: "در LTR صفحهٔ بعدی از راست می‌آید، اما در فارسی RTL صفحهٔ بعدی از چپ وارد می‌شود و بازگشت به سمت راست می‌رود.",
            en: "In LTR forward views enter from the right; in Persian RTL forward views enter from the left.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Spatial Continuity", "Duration & Choreography", "RTL / BiDi Mirroring"],
    },
    {
      id: "des-bpm-15",
      difficulty: "senior",
      tags: ["Scroll-Linked", "Kinetic Type", "12 Principles"],
      question: {
        fa: "چگونه از «انیمیشن متصل به اسکرول» و «تایپوگرافی جنبشی» در صفحات روایی استفاده کنیم بدون اینکه کاربر کنترل اسکرول را از دست بدهد؟",
        en: "How do you craft Scroll-Linked Animation and Kinetic Typography without annoying users with scroll-jacking?",
      },
      quickAnswer: {
        fa: "هرگز سرعت طبیعی چرخ ماوس یا اسکرول کاربر را نربایید (No Scroll-Jacking)؛ در عوض پیشرفت انیمیشن (مثل چرخش محصول، تغییر وزن فونت متغیر یا آشکار شدن نمودار) را مستقیم و ۱-به-۱ به موقعیت طبیعی اسکرول متصل کنید تا کاربر هر لحظه بتواند متوقف شود یا به عقب برگردد.",
        en: "Never hijack native scroll inertia; instead scrub animation progress 1:1 directly to native scroll position so readers retain total control to pause, skim, or reverse—with crisp reduced-motion fallbacks.",
      },
      steps: [
        {
          title: { fa: "از `animation-timeline: scroll()` در CSS مدرن بهره ببرید", en: "Prefer CSS scroll-driven timelines off the main thread" },
          detail: {
            fa: "اتصال بومی مرورگر بدون لرزش جاوااسکریپت و با مصرف باتری بسیار کمتر اجرا می‌شود.",
            en: "Native scroll-driven timelines run smoothly on the compositor thread without JS scroll-listener jank.",
          },
        },
        {
          title: { fa: "محتوای حیاتی را پشت انیمیشن اسکرول قفل نکنید", en: "Never trap essential copy at opacity: 0" },
          detail: {
            fa: "اگر کاربر سریع اسکرول کرد یا جاوااسکریپت دیر رسید، همهٔ متون و تصاویر باید خوانا و در دسترس باشند.",
            en: "Ensure fast scrollers and reduced-motion users immediately see every heading and visual without waiting.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Scroll-Linked Animation", "Kinetic Typography", "12 Principles of Animation"],
    },
  ],
};
