import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 1/8: Visual Composition, Grids & Color Craft (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/visual-composition-color.
 */
export const visualCompositionColorTrack: InterviewField = {
  slug: "visual-composition-color",
  title: {
    fa: "ترکیب‌بندی بصری، شبکه و تئوری رنگ",
    en: "Visual Composition, Grids & Color Craft",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ سلسله‌مراتب بصری، فضای منفی، اصول گشتالت، شبکهٔ ۸پیکسلی، OKLCH و تم تاریک.",
    en: "15 practical questions on visual hierarchy, whitespace, Gestalt laws, 8pt grids, OKLCH palettes, and dark mode.",
  },
  icon: "palette",
  accent: "rose",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-vis-01",
      difficulty: "junior",
      tags: ["Visual Hierarchy", "Whitespace"],
      question: {
        fa: "چرا صفحه‌ای که همهٔ عناصرش بزرگ، پررنگ و برجسته‌اند در عمل بی‌اثر و شلوغ به نظر می‌رسد؟",
        en: "Why does a page where every element is big, bold, and brightly colored end up feeling flat and noisy?",
      },
      quickAnswer: {
        fa: "چون سلسله‌مراتب بصری بر پایهٔ کنتراست نسبی کار می‌کند: وقتی همه چیز هم‌زمان فریاد بزند، هیچ نقطه‌ای نقطهٔ کانونی نمی‌شود و چشم مخاطب نمی‌داند اول کجا را بخواند.",
        en: "Because visual hierarchy works through relative contrast—when every element shouts at full volume, nothing becomes a focal point and the reader's eye stalls.",
      },
      steps: [
        {
          title: { fa: "یک نقطهٔ کانونی اصلی انتخاب کنید", en: "Pick one unmistakable focal point" },
          detail: {
            fa: "در هر صفحه تنها یک پیام یا دکمهٔ اقدام اصلی باید بیشترین وزن بصری (اندازه + رنگ تأکید) را داشته باشد.",
            en: "Reserve your strongest scale and accent color for the single primary message or call to action.",
          },
        },
        {
          title: { fa: "عناصر فرعی را با وزن و رنگ آرام‌تر عقب ببرید", en: "Recede secondary details intentionally" },
          detail: {
            fa: "متن‌های کمکی و دکمه‌های ثانویه را با خاکستری ملایم‌تر و فضای خالی بیشتر آرام کنید تا ترتیب خوانش فوری شود.",
            en: "Soften metadata and secondary buttons with muted neutral tones and generous whitespace so scan order is immediate.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Visual Hierarchy", "Focal Point", "Visual Weight"],
    },
    {
      id: "des-vis-02",
      difficulty: "junior",
      tags: ["Whitespace", "Proximity"],
      question: {
        fa: "آیا «فضای خالی» (Whitespace) به معنای هدر دادن فضای ارزشمند صفحه است؟",
        en: "Is generous whitespace wasting valuable screen real estate?",
      },
      quickAnswer: {
        fa: "برعکس! فضای منفی فعال‌ترین ابزار سازمان‌دهی صفحه است؛ بدون نیاز به خط و کادر اضافه گروه‌ها را جدا می‌کند، خوانایی را بالا می‌برد و حس اعتماد و کیفیت حرفه‌ای می‌سازد.",
        en: "Quite the opposite—whitespace is an active structural tool that groups content without heavy borders, boosts comprehension, and signals polish and trust.",
      },
      steps: [
        {
          title: { fa: "فاصلهٔ داخلی کمتر از فاصلهٔ بیرونی", en: "Keep inner spacing tighter than outer spacing" },
          detail: {
            fa: "طبق اصل مجاورت گشتالت، فاصلهٔ بین تیتر و پاراگراف خودش باید نصف فاصلهٔ آن از بخش بعدی باشد.",
            en: "By Gestalt proximity, keep headings tightly coupled to their own text and double the gap before the next section.",
          },
        },
        {
          title: { fa: "حذف کادرهای زائد", en: "Delete redundant divider lines" },
          detail: {
            fa: "پیش از افزودن خط جداکننده یا سایهٔ سنگین، با افزایش ۸ تا ۱۶ پیکسل فضای خالی امتحان کنید.",
            en: "Before adding another border or box, test adding 8–16px of breathing room first.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["Whitespace (Negative Space)", "Proximity", "Gestalt Principles"],
    },
    {
      id: "des-vis-03",
      difficulty: "junior",
      tags: ["60-30-10", "Color Harmony"],
      question: {
        fa: "قانون ۶۰-۳۰-۱۰ در انتخاب رنگ رابط کاربری و طراحی داخلی دقیقاً چه کمکی می‌کند؟",
        en: "How does the 60-30-10 rule prevent visual chaos in UI and interior palettes?",
      },
      quickAnswer: {
        fa: "به پالت رنگ تعادل می‌دهد: ۶۰٪ پس‌زمینهٔ خنثی و آرام، ۳۰٪ رنگ ثانویه برای کارت‌ها و بخش‌ها، و تنها ۱۰٪ رنگ تأکید زنده برای دکمه‌ها و هشدارهای مهم.",
        en: "It assigns disciplined proportions: 60% calm neutral canvas, 30% supporting surface or secondary tone, and just 10% vibrant accent reserved for key actions.",
      },
      steps: [
        {
          title: { fa: "برندینگ را در ۱۰٪ متمرکز کنید", en: "Concentrate brand energy in the 10%" },
          detail: {
            fa: "اگر رنگ برندتان روی ۶۰٪ صفحه پاشیده شود، دکمهٔ خرید دیگر دیده نمی‌شود و چشم سریع خسته می‌شود.",
            en: "Flooding 60% of a screen with saturated brand color drowns out CTAs and triggers visual fatigue.",
          },
        },
        {
          title: { fa: "۶۰٪ را با خنثی‌های ظریف بسازید", en: "Anchor the 60% in nuanced neutrals" },
          detail: {
            fa: "خنثی‌های کمی گرم یا کمی سرد هماهنگ با رنگ برند، صفحه را یکدست و خوانا نگه می‌دارند.",
            en: "Tint neutrals slightly toward your brand hue so the dominant canvas feels cohesive and calm.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["60-30-10 Rule", "Color Harmony", "Tint, Shade & Tone"],
    },
    {
      id: "des-vis-04",
      difficulty: "junior",
      tags: ["8pt Grid", "Grid System"],
      question: {
        fa: "چرا بیشتر تیم‌های طراحی محصول از «سیستم شبکهٔ ۸ پیکسلی» (8pt Grid) استفاده می‌کنند؟",
        en: "Why do most modern UI teams standardize on an 8pt spacing grid?",
      },
      quickAnswer: {
        fa: "چون عدد ۸ روی تراکم‌های مختلف نمایشگر (1x، 1.5x، 2x، 3x) به اعداد صحیح و بدون پیکسل تار تقسیم می‌شود و با محدود کردن انتخاب‌ها (۸، ۱۶، ۲۴، ۳۲...) سرعت و یکپارچگی طراحی را بالا می‌برد.",
        en: "8 divides cleanly into whole pixels across 1x, 1.5x, 2x, and 3x display scales—preventing blurry half-pixel edges while keeping team spacing decisions fast and consistent.",
      },
      steps: [
        {
          title: { fa: "از مضرب‌های ۸ و ۴ (برای جزئیات ریز) استفاده کنید", en: "Use 8px steps (and 4px for tight micro-elements)" },
          detail: {
            fa: "مثلاً ۴px بین آیکون و متن، ۸px یا ۱۶px داخل کارت و ۲۴ تا ۳۲px بین بخش‌های بزرگ.",
            en: "Use 4px for tight icon-label pairs, 8–16px inside cards, and 24–32px between major layout blocks.",
          },
        },
        {
          title: { fa: "حذف تصمیم‌گیری‌های تصادفی", en: "Eliminate guesswork numbers" },
          detail: {
            fa: "طراح و برنامه‌نویس دیگر میان ۱۳px و ۱۵px تردید نمی‌کنند؛ همه روی پلهٔ ۱۶px توافق دارند.",
            en: "Designers and engineers stop debating 13px vs 15px and snap cleanly to shared scale tokens.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["8pt Grid System", "Grid System", "Gutter & Margin"],
    },
    {
      id: "des-vis-05",
      difficulty: "junior",
      tags: ["Scanning", "F-Pattern"],
      question: {
        fa: "تفاوت الگوی نگاه F-Pattern و Z-Pattern چیست و هرکدام به چه صفحه‌ای مربوط است؟",
        en: "What is the difference between F-Pattern and Z-Pattern eye scanning, and where does each apply?",
      },
      quickAnswer: {
        fa: "در صفحات متنی و نتایج جست‌وجو، کاربر مثل حرف F بالا و حاشیهٔ شروع خط را اسکن می‌کند؛ در صفحات لندینگ خلوت و تصویری، چشم مثل حرف Z از لوگو به منو، سپس مرکز و در نهایت دکمهٔ اقدام می‌رود.",
        en: "Users scan text-heavy lists and articles in an F-pattern (top lines and leading edge), while sparse visual landing pages guide eyes in a Z-pattern ending at the primary CTA.",
      },
      steps: [
        {
          title: { fa: "در صفحات متنی، کلمات کلیدی را ابتدای خط بگذارید", en: "Front-load key words in text-heavy screens" },
          detail: {
            fa: "در فارسی سمت راست و در انگلیسی سمت چپ زیرتیترها و بولت‌ها، شکارگاه اصلی چشم کاربر است.",
            en: "Place scannable nouns at the start of headings and bullets—right edge in RTL, left edge in LTR.",
          },
        },
        {
          title: { fa: "در لندینگ، مسیر Z را با دکمهٔ واضح ببندید", en: "Close Z-pattern heroes with a clear CTA" },
          detail: {
            fa: "چشم را با یک تصویر و پیام روشن مستقیم به سمت دکمهٔ اقدام اصلی هدایت کنید.",
            en: "Anchor the final corner of the Z scan with an unmistakable primary call to action.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["F-Pattern & Z-Pattern", "Visual Hierarchy", "Alignment"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-vis-06",
      difficulty: "mid",
      tags: ["Optical Alignment", "Geometry"],
      question: {
        fa: "چرا وقتی آیکون مثلث «پخش» (Play) را دقیقاً وسط ریاضی یک دایره می‌گذاریم، کج به نظر می‌رسد؟",
        en: "Why does a play-button triangle look off-center when mathematically centered inside a circle?",
      },
      quickAnswer: {
        fa: "چون مرکز ثقل بصری (Visual Weight) مثلث سمت قاعدهٔ پهن آن است نه وسط کادر مستطیلی دورش؛ برای تعادل واقعی باید با «هم‌ترازی نوری» آن را ۲ تا ۳ پیکسل به سمت رأس مثلث هل داد.",
        en: "Because a triangle's visual mass sits closer to its wide base than its bounding-box center—optical alignment shifts it 2–3px toward its tip so it looks truly centered.",
      },
      steps: [
        {
          title: { fa: "چشمانتان را کمی تنگ کنید (Squint Test)", en: "Run the squint test on asymmetric marks" },
          detail: {
            fa: "وقتی با چشم نیمه‌بسته به آیکون نگاه می‌کنید، جابه‌جایی مرکز جرم بصری بلافاصله لو می‌رود.",
            en: "Squinting blurs crisp edges and exposes where the shape's perceived weight actually pulls.",
          },
        },
        {
          title: { fa: "اصلاح را داخل کادر آیکون ذخیره کنید", en: "Bake optical offset into the icon frame" },
          detail: {
            fa: "در فایل SVG آیکون را درون viewBox طوری تنظیم کنید تا توسعه‌دهنده با `items-center` عادی نتیجهٔ بی‌نقص بگیرد.",
            en: "Adjust the glyph inside its square SVG viewBox so developers can use standard centering cleanly.",
          },
        },
      ],
      visual: "typography-anatomy",
      vocab: ["Optical Alignment", "Visual Weight", "Alignment"],
    },
    {
      id: "des-vis-07",
      difficulty: "mid",
      tags: ["Gestalt", "Figure-Ground"],
      question: {
        fa: "رابطهٔ «شکل و زمینه» (Figure-Ground) چگونه در طراحی مودال‌ها، نوارهای شناور و خوانایی تصویر عمل می‌کند؟",
        en: "How does the Gestalt Figure-Ground relationship govern modals, floating sheets, and text over photos?",
      },
      quickAnswer: {
        fa: "مغز برای تمرکز باید بلافاصله تشخیص دهد چه چیزی پیش‌زمینهٔ فعال (شکل) و چه چیزی پس‌زمینهٔ غیرفعال (زمینه) است؛ لایهٔ تیرهٔ پشت مودال (Scrim)، سایهٔ نرم و کنتراست، این تفکیک را فوری می‌کنند.",
        en: "The brain must instantly separate the active foreground object (figure) from the inactive backdrop (ground)—achieved via backdrop scrims, blur, elevation, and clear luminance contrast.",
      },
      steps: [
        {
          title: { fa: "روی عکس همیشه گرادیان یا لایهٔ تیره بگذارید", en: "Shield text over photography with a scrim" },
          detail: {
            fa: "نوشتن متن سفید مستقیم روی عکس شلوغ رابطهٔ شکل-زمینه را می‌شکند و خوانایی را نابود می‌کند.",
            en: "Direct text on busy photos collapses figure-ground contrast; a subtle dark gradient restores legibility.",
          },
        },
        {
          title: { fa: "با Scrim نیمه‌شفاف روی صفحهٔ پشت، فوکوس را قفل کنید", en: "Dim the background layer behind modals" },
          detail: {
            fa: "پردهٔ تیرهٔ ۴۰–۶۰٪ پشت پنجرهٔ Modal به کاربر می‌گوید صفحهٔ عقب فعلاً غیرفعال است.",
            en: "A 40–60% dimmed backdrop tells the eye immediately that background controls are paused.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["Figure-Ground Relationship", "Gestalt Principles", "Color Contrast Ratio"],
    },
    {
      id: "des-vis-08",
      difficulty: "mid",
      tags: ["Dark Mode", "Elevation"],
      question: {
        fa: "چرا در طراحی تم تاریک (Dark Mode) استفاده از مشکی خالص `#000000` و سایهٔ مشکی معمولاً نتیجهٔ ضعیفی می‌دهد؟",
        en: "Why do pure #000000 backgrounds and dark drop shadows often fail in Dark Mode UI?",
      },
      quickAnswer: {
        fa: "روی مشکی خالص، متن سفید شدیداً هاله می‌اندازد (Halation) و سایهٔ سیاه دیگر دیده نمی‌شود؛ بنابراین در تم تاریک به‌جای سایه، سطوح بالاتر را با «روشن‌تر کردن تدریجی خاکستری تیره» و خط حاشیهٔ ظریف متمایز می‌کنند.",
        en: "Pure black triggers harsh white-text halation and swallows black drop shadows—so refined dark mode signals elevation by stepping cards progressively lighter with crisp subtle hairline borders.",
      },
      steps: [
        {
          title: { fa: "از خاکستری‌های تیرهٔ لایه‌لایه استفاده کنید", en: "Layer elevated surfaces progressively lighter" },
          detail: {
            fa: "مثلاً پس‌زمینه `#0E1117`، کارت `#161B22` و منوی شناور `#1F2630` همراه با حاشیهٔ `white/10`.",
            en: "Step from deep slate canvas to slightly lighter cards and popovers topped with subtle translucent borders.",
          },
        },
        {
          title: { fa: "اشباع رنگ‌های تأکید را کمی کاهش دهید", en: "Slightly desaturate bright accent hues" },
          detail: {
            fa: "رنگ‌های نئونی پرانرژی روی پس‌زمینهٔ تاریک چشم را می‌زنند و خوانایی متن روی خود را کم می‌کنند.",
            en: "Overly saturated primaries vibrate painfully on dark surfaces—tone chroma down while preserving contrast.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Dark Mode Elevation", "Elevation & Shadow", "Semantic Color Token"],
    },
    {
      id: "des-vis-09",
      difficulty: "mid",
      tags: ["Asymmetry", "Rule of Thirds"],
      question: {
        fa: "چه زمانی «تعادل نامتقارن» (Asymmetric Balance) انتخاب بهتری نسبت به چیدمان کاملاً متقارن است؟",
        en: "When does asymmetric balance outperform strict center-axis symmetry in layout design?",
      },
      quickAnswer: {
        fa: "تقارن حس رسمی، آرام و کلاسیک می‌دهد (مثل صفحهٔ ورود یا برند لوکس)، اما تعادل نامتقارن با توازن یک تیتر سبک کنار یک تصویر سنگین، پویایی، انرژی مدرن و ریتم تحریریه‌ای بسیار جذاب‌تری می‌سازد.",
        en: "Symmetry conveys formal calm (login boxes, luxury crests), whereas asymmetric balance pairs contrasting weights—like bold editorial copy beside a crisp visual—to create modern energy and flow.",
      },
      steps: [
        {
          title: { fa: "وزن بصری را مثل ترازو متعادل کنید", en: "Balance visual mass like a seesaw" },
          detail: {
            fa: "یک بلوک عکس بزرگ در یک سمت را می‌توان با تیتر درشت، دکمهٔ پررنگ و فضای خالی در سمت مقابل متعادل کرد.",
            en: "Counterweight a large dark illustration on one side with bold type, accent color, and open space on the other.",
          },
        },
        {
          title: { fa: "شبکهٔ ۱۲ ستونه را مخفیانه حفظ کنید", en: "Anchor asymmetry on a strict column grid" },
          detail: {
            fa: "نامتقارن بودن به معنای بی‌نظمی نیست؛ تقسیم ۵ ستون متن به ۷ ستون تصویر روی شبکهٔ ۱۲ ستونه نظم پنهان دارد.",
            en: "Asymmetry still obeys math—e.g. a 5-column / 7-column split on a 12-column grid feels deliberate, never sloppy.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Asymmetry & Balance", "Rule of Thirds", "Grid System"],
    },
    {
      id: "des-vis-10",
      difficulty: "mid",
      tags: ["Simultaneous Contrast", "Color"],
      question: {
        fa: "پدیدهٔ «تضاد هم‌زمان» (Simultaneous Contrast) چیست و چرا یک رنگ ثابت در دو بخش صفحه دو رنگ متفاوت دیده می‌شود؟",
        en: "What is Simultaneous Contrast, and why can the exact same hex color look completely different in two parts of a screen?",
      },
      quickAnswer: {
        fa: "مغز ما رنگ را مطلق نمی‌بیند بلکه نسبت به رنگ مجاورش تفسیر می‌کند؛ همان خاکستری میانی روی پس‌زمینهٔ تیره روشن‌تر و روی پس‌زمینهٔ سفید تیره‌تر دیده می‌شود.",
        en: "Human vision perceives color relatively, not absolutely—the identical mid-gray looks light against a dark card and dark against a white canvas.",
      },
      steps: [
        {
          title: { fa: "رنگ‌ها را همیشه در بستر واقعی بسنجید", en: "Judge colors strictly in context" },
          detail: {
            fa: "هرگز پالت رنگ را فقط روی مربع‌های جداگانه کنار هم تایید نکنید؛ آن‌ها را روی کارت‌ها و متن واقعی ببینید.",
            en: "Never approve color swatches in isolation—inspect them on actual buttons, cards, and light/dark canvases.",
          },
        },
        {
          title: { fa: "از توکن‌های معنایی جدا برای تم روشن و تاریک استفاده کنید", en: "Tune light and dark semantic tokens separately" },
          detail: {
            fa: "رنگ برند در تم تاریک معمولاً نیاز به افزایش روشنایی (Lightness) دارد تا همان حس زندهٔ تم روشن را حفظ کند.",
            en: "Adjust accent lightness per theme so brand tones feel equally vivid against both light and dark backgrounds.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Simultaneous Contrast", "Warm vs Cool Colors", "Semantic Color Token"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-vis-11",
      difficulty: "senior",
      tags: ["OKLCH", "HSL", "Color Systems"],
      question: {
        fa: "چرا طراحان سیستم‌های دیزاین مدرن در حال کوچ از HSL به فضای رنگی OKLCH هستند؟",
        en: "Why are modern design systems migrating from HSL to the OKLCH color space?",
      },
      quickAnswer: {
        fa: "در HSL دو رنگ زرد و آبی با روشنایی یکسان `L=50%` در چشم انسان کنتراست کاملاً متفاوتی دارند (زرد بسیار روشن و آبی تاریک است)؛ اما OKLCH از نظر ادراکی یکنواخت است، پس `L` یکسان یعنی روشنایی و کنتراست WCAG پیش‌بینی‌پذیر در تمام طیف‌ها!",
        en: "In HSL, yellow and blue at identical L=50% have wildly different perceived brightness and contrast; OKLCH is perceptually uniform, so matching L values yield predictable visual weight and WCAG contrast across every hue.",
      },
      steps: [
        {
          title: { fa: "ساخت پالت‌های چندرنگه با کنتراست یکسان", en: "Generate multi-hue ramps with guaranteed contrast" },
          detail: {
            fa: "با ثابت نگه داشتن L و C و چرخاندن H در OKLCH، همهٔ نشانک‌های وضعیت (سبز، آبی، بنفش، نارنجی) وزن بصری و خوانایی برابر دارند.",
            en: "Hold Lightness and Chroma steady while rotating Hue so success, info, and warning badges carry identical visual balance.",
          },
        },
        {
          title: { fa: "دسترسی به گاموت گسترده Display P3", en: "Unlock vibrant Display P3 colors cleanly" },
          detail: {
            fa: "OKLCH به‌طور بومی از رنگ‌های زندهٔ نمایشگرهای P3 پشتیبانی می‌کند و گرادیان‌های آن وسط راه خاکستری نمی‌شوند.",
            en: "OKLCH natively addresses Display P3 gamut colors and interpolates vivid gradients without muddy gray midpoints.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["OKLCH Color Space", "Hue, Saturation & Lightness (HSL)", "Gamut (sRGB vs Display P3)"],
    },
    {
      id: "des-vis-12",
      difficulty: "senior",
      tags: ["Gamut", "Display P3", "Gradient Banding"],
      question: {
        fa: "گاموت Display P3 چه تفاوتی با sRGB دارد و چگونه از «راه‌راه شدن گرادیان» (Gradient Banding) جلوگیری کنیم؟",
        en: "How does Display P3 expand beyond sRGB, and how do you eliminate ugly Gradient Banding on modern screens?",
      },
      quickAnswer: {
        fa: "Display P3 حدود ۲۵٪ رنگ‌های زنده‌تر (به‌ویژه سبز و قرمز عمیق) نسبت به sRGB نمایش می‌دهد؛ و راه‌راه شدن گرادیان وقتی رخ می‌دهد که تغییر رنگ در فضای ۸بیتی روی مسافت طولانی خیلی ملایم باشد که با افزودن بافت نویز ظریف (Dithering) یا گام‌های میانی OKLCH حل می‌شود.",
        en: "Display P3 covers ~25% more saturated colors than sRGB; gradient banding occurs when subtle tonal transitions run out of 8-bit steps over large areas, solved via subtle dithering noise or OKLCH intermediate stops.",
      },
      steps: [
        {
          title: { fa: "همیشه رنگ جایگزین sRGB ارائه دهید", en: "Provide clean sRGB fallbacks for P3 hues" },
          detail: {
            fa: "در CSS مدرن مرورگرهای جدید رنگ P3 را نشان می‌دهند و مانیتورهای قدیمی به نزدیک‌ترین معادل sRGB برمی‌گردند.",
            en: "Use progressive CSS color syntax so wide-gamut displays pop while standard sRGB monitors fall back cleanly.",
          },
        },
        {
          title: { fa: "رفع Banding با ۱ تا ۲٪ نویز تک‌رنگ", en: "Eliminate dark gradient banding with 1–2% noise" },
          detail: {
            fa: "در پس‌زمینه‌های تاریک بزرگ، لایهٔ میکرو-نویز نامحسوس پله‌های رنگی ۸بیتی را کاملاً محو می‌کند.",
            en: "Adding a faint 1–2% monochrome noise overlay breaks up visible 8-bit stepping in large dark gradients.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Gamut (sRGB vs Display P3)", "Gradient Banding", "OKLCH Color Space"],
    },
    {
      id: "des-vis-13",
      difficulty: "senior",
      tags: ["Baseline Grid", "Editorial", "Rhythm"],
      question: {
        fa: "چه زمانی پایبندی سخت‌گیرانه به «شبکهٔ خط پایه» (Baseline Grid) در UI دیجیتال کارساز است و چه زمانی دست‌وپاگیر می‌شود؟",
        en: "When does a strict Baseline Grid elevate digital layout, and when should UI teams relax it?",
      },
      quickAnswer: {
        fa: "در صفحات تحریریه‌ای چندستونه (مجله، خبرنامه، جدول مقایسه) تراز شدن سطرهای ستون‌های مجاور حس نظم استثنایی می‌دهد؛ اما در اپلیکیشن‌های تعاملی با دکمه‌ها و فونت فارسی/دوزبانه، شبکهٔ ۴پیکسلی برای فواصل عمودی بسیار منعطف‌تر و پایدارتر از قفل کردن خط پایه است.",
        en: "Strict baseline grids shine in multi-column editorial layouts where adjacent prose lines align horizontally, whereas dynamic web apps and bilingual scripts fare far better with a 4px vertical spacing rhythm.",
      },
      steps: [
        {
          title: { fa: "ارتفاع خط را مضرب ۴ پیکسل تنظیم کنید", en: "Snap line-heights to 4px increments" },
          detail: {
            fa: "مثلاً متن ۱۶px با `line-height: 24px` و تیتر ۲۴px با `line-height: 32px` ریتم عمودی منظم بدون شکنندگی می‌سازد.",
            en: "Pairing 16px body / 24px leading and 24px heading / 32px leading achieves vertical rhythm without brittle hacks.",
          },
        },
        {
          title: { fa: "در ترکیب فارسی و انگلیسی به اختلاف عمق خط پایه دقت کنید", en: "Account for script metrics in bilingual rows" },
          detail: {
            fa: "فونت‌های فارسی و لاتین عمق پایین‌روندهٔ متفاوتی دارند؛ تراز بر پایهٔ ارتفاع جعبه (`items-center`) از ناهماهنگی بصری جلوگیری می‌کند.",
            en: "Persian and Latin glyphs sit on different optical metrics—use flexible box alignment over rigid baseline lock.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Baseline Grid", "8pt Grid System", "Grid-Based Editorial Design"],
    },
    {
      id: "des-vis-14",
      difficulty: "senior",
      tags: ["Metamerism", "Color Temperature", "Print"],
      question: {
        fa: "پدیدهٔ «متامریسم» (Metamerism) چیست و چرا رنگ بسته‌بندی یا پارچه در استودیو هماهنگ است اما زیر نور فروشگاه دو رنگ می‌شود؟",
        en: "What is Metamerism, and why do two matched colors in a studio suddenly clash under retail lighting?",
      },
      quickAnswer: {
        fa: "دو ماده با رنگ‌دانه‌های شیمیایی متفاوت می‌توانند زیر یک نور خاص (مثلاً لامپ استودیو ۶۵۰۰K) کاملاً همرنگ دیده شوند اما زیر نور خورشید یا لامپ گرم مغازه (۳۰۰۰K) بازتاب طیفی متفاوتی بدهند و ناهماهنگ شوند.",
        en: "Two differently formulated pigments can reflect identically under one light spectrum (e.g. 6500K studio LED) yet diverge visibly under warm 3000K retail bulbs or daylight because their spectral curves differ.",
      },
      steps: [
        {
          title: { fa: "نمونهٔ فیزیکی را زیر حداقل سه منبع نور بررسی کنید", en: "Inspect physical proofs under at least three light sources" },
          detail: {
            fa: "رنگ چاپ، پارچه و پلاستیک CMF را در جعبه نور (D50/D65)، نور روز و نور گرم فروشگاه مقایسه کنید.",
            en: "Compare printed packaging and CMF plastics under D50/D65 light booths, natural window daylight, and warm store lighting.",
          },
        },
        {
          title: { fa: "در کارهای حساس به برند از رنگ‌های اسپات استاندارد استفاده کنید", en: "Specify calibrated spot standards for critical brand marks" },
          detail: {
            fa: "ارجاع به کد Pantone و اندازه‌گیری با اسپکتروفتومتر خطای متامریسم بین چاپخانه و تولید بدنه را به حداقل می‌رساند.",
            en: "Anchoring vendors to Pantone references and spectrophotometer Delta-E targets minimizes cross-material drift.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Metamerism", "Color Temperature (Kelvin)", "Pantone / Spot Color"],
    },
    {
      id: "des-vis-15",
      difficulty: "senior",
      tags: ["Safe Area", "Responsive", "Mobile"],
      question: {
        fa: "مفهوم «حاشیهٔ امن» (Safe Area) چگونه میان اپلیکیشن‌های موبایل مدرن (ناچ/جزیره پویا)، تلویزیون و چاپ مشترک است؟",
        en: "How does the concept of Safe Area translate across modern mobile notches, TV overscan, and print trim?",
      },
      quickAnswer: {
        fa: "در هر رسانه، لبه‌های فیزیکی غیرقابل‌پیش‌بینی‌اند (بریدگی دوربین و نوار هوم گوشی، گوشه‌های گرد نمایشگر یا تلرانس تیغ چاپخانه)؛ بنابراین پس‌زمینه تا لبهٔ بیرونی امتداد می‌یابد اما همهٔ متن‌ها و دکمه‌های حیاتی داخل Safe Area می‌مانند.",
        en: "Every medium has unpredictable physical edges—camera cutouts, rounded corners, home indicators, or guillotine blades—so backgrounds bleed edge-to-edge while all vital text and controls stay inside the Safe Area.",
      },
      steps: [
        {
          title: { fa: "در وب موبایل از `env(safe-area-inset-*)` استفاده کنید", en: "Respect CSS env(safe-area-inset-*) on mobile web" },
          detail: {
            fa: "نوار ناوبری پایین صفحه باید با `safe-area-inset-bottom` فاصله بگیرد تا زیر نوار کشیدنی iOS نرود.",
            en: "Pad sticky bottom bars with safe-area-inset-bottom so primary buttons never collide with the iOS home indicator.",
          },
        },
        {
          title: { fa: "پس‌زمینه را آزاد و محتوا را محافظت‌شده نگه دارید", en: "Let backgrounds bleed while guarding interactive chrome" },
          detail: {
            fa: "این همان منطق دوگانهٔ Bleed و Safe Zone در چاپ است که به دنیای صفحه‌نمایش‌های بدون حاشیه منتقل شده.",
            en: "Just like print bleed vs safe zone, extend colors/images edge-to-edge while keeping typography safely inset.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Safe Area", "Bleed, Trim & Safe Zone", "Breakpoints (Responsive)"],
    },
  ],
};
