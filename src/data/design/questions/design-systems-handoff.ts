import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 5/8: Design Systems, Tokens & Engineering Handoff (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/design-systems-handoff.
 */
export const designSystemsHandoffTrack: InterviewField = {
  slug: "design-systems-handoff",
  title: {
    fa: "سیستم دیزاین، توکن‌ها و تحویل مهندسی",
    en: "Design Systems, Tokens & Engineering Handoff",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ توکن‌های معنایی، Auto Layout، الگوی Slot، طراحی اتمی، شعاع گوشهٔ تودرتو و حکمرانی سیستم.",
    en: "15 practical questions on semantic tokens, Auto Layout, Slot patterns, Atomic Design, nested radii, and governance.",
  },
  icon: "component",
  accent: "emerald",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-sys-01",
      difficulty: "junior",
      tags: ["Design System", "Style Guide"],
      question: {
        fa: "تفاوت «کتابچهٔ سبک» (Style Guide)، «کتابخانهٔ کامپوننت» و «سیستم دیزاین» کامل چیست؟",
        en: "How does a full Design System differ from a Style Guide or a standalone Component Library?",
      },
      quickAnswer: {
        fa: "Style Guide سند ثابت رنگ‌ها و فونت‌هاست؛ کتابخانهٔ کامپوننت مجموعهٔ دکمه‌ها و کارت‌های آماده است؛ اما «سیستم دیزاین» علاوه بر این دو شامل توکن‌های متصل به کد، قوانین کاربرد (کی و چرا استفاده شود)، الگوهای دسترس‌پذیری و فرآیند حکمرانی مشترک میان طراحان و برنامه‌نویسان است.",
        en: "A Style Guide documents static colors and type; a Component Library provides reusable UI pieces; a true Design System unifies tokens, coded components, usage guidelines, accessibility standards, and team governance.",
      },
      steps: [
        {
          title: { fa: "سیستم دیزاین یک «محصول زنده» است نه یک فایل PDF یک‌باره", en: "Treat a design system as a living product" },
          detail: {
            fa: "کاربران سیستم دیزاین، طراحان و مهندسان داخلی شرکت هستند و سیستم باید هم‌پای محصول واقعی رشد کند.",
            en: "Its customers are internal designers and engineers—if it stops evolving, teams abandon it.",
          },
        },
        {
          title: { fa: "مستندات «چرا» مهم‌تر از صرفاً «چه» است", en: "Document ‘when & why’, not just pixels" },
          detail: {
            fa: "داشتن ۵ نوع دکمه کافی نیست؛ باید دقیقاً نوشته شود چه زمانی از Primary و چه زمانی از Ghost استفاده شود.",
            en: "Shipping five button variants fails unless docs explain exactly when to choose Primary vs Ghost.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Design System", "Style Guide", "Component Library"],
    },
    {
      id: "des-sys-02",
      difficulty: "junior",
      tags: ["Design Token", "Theming"],
      question: {
        fa: "«توکن طراحی» (Design Token) دقیقاً چیست و چرا بهتر از نوشتن مستقیم کد رنگ `#3B82F6` است؟",
        en: "What is a Design Token, and why is it far superior to hardcoding hex values like #3B82F6?",
      },
      quickAnswer: {
        fa: "توکن طراحی یک جفت «نام و مقدار» مستقل از پلتفرم (مثل `color.action.primary`) است که تصمیم طراحی را ذخیره می‌کند؛ با تغییر مقدار آن در یک نقطه، وب، iOS، اندروید و فایل فیگما همه هم‌زمان و بدون خطای دستی به‌روز می‌شوند.",
        en: "A design token stores a design decision as a platform-agnostic name-value pair (e.g. color.action.primary)—letting one single update propagate cleanly across Figma, CSS, iOS, and Android.",
      },
      steps: [
        {
          title: { fa: "توکن‌ها فقط برای رنگ نیستند", en: "Tokens cover far more than color" },
          detail: {
            fa: "فاصله‌گذاری (`space.md`)، شعاع گوشه (`radius.card`)، تایپوگرافی، سایه و مدت انیمیشن همگی با توکن مدیریت می‌شوند.",
            en: "Spacing, corner radii, type scales, elevation shadows, and motion durations all live cleanly as tokens.",
          },
        },
        {
          title: { fa: "یک زبان مشترک میان طراح و مهندس می‌سازد", en: "Share one exact vocabulary across design and code" },
          detail: {
            fa: "وقتی در فیگما و کد هر دو نام `space-4` را صدا می‌زنند، خطای ترجمه در تحویل مهندسی تقریباً صفر می‌شود.",
            en: "When Figma and CSS use the exact same token names, handoff guesswork disappears.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Design Token", "Semantic Color Token", "Design Handoff"],
    },
    {
      id: "des-sys-03",
      difficulty: "junior",
      tags: ["Auto Layout", "Responsive"],
      question: {
        fa: "چرا استفاده از «Auto Layout» در فیگما طراحی را بسیار شبیه‌تر به واقعیت CSS Flexbox می‌کند؟",
        en: "Why does mastering Figma Auto Layout bridge the gap between design mockups and CSS Flexbox?",
      },
      quickAnswer: {
        fa: "به‌جای کشیدن دستی مستطیل‌ها با مختصات ثابت، Auto Layout قوانین واقعی جریان (Padding، Gap، Hug Contents و Fill Container) را تعریف می‌کند؛ در نتیجه وقتی متن دکمه طولانی‌تر یا به زبان فارسی/آلمانی ترجمه شود، کارت به‌طور خودکار مثل CSS کش می‌آید و نمی‌شکند.",
        en: "Instead of fixed X/Y boxes, Auto Layout mirrors real CSS Flexbox rules (padding, gap, hug, fill)—so buttons and cards expand naturally when text changes length or switches languages.",
      },
      steps: [
        {
          title: { fa: "روی قیدهای `Hug` و `Fill` مسلط شوید", en: "Master Hug Contents vs Fill Container" },
          detail: {
            fa: "دکمه معمولاً عرض `Hug` دارد (متناسب با متن)، اما متن داخل یک کارت ریسپانسیو باید `Fill Container` باشد تا خط بشکند.",
            en: "Buttons usually Hug their label, while body text inside responsive cards should Fill container width to wrap cleanly.",
          },
        },
        {
          title: { fa: "طرح را با کشیدن عرض فریم تست کنید", en: "Stress-test frames by resizing horizontally" },
          detail: {
            fa: "اگر با باریک کردن فریم از ۱۴۴۰ به ۳۹۰ پیکسل همه چیز روی هم افتاد، مهندس فرانت‌اند هم دقیقاً در همان نقطه به مشکل می‌خورد.",
            en: "Dragging a frame from 1440px down to 390px immediately reveals layout bugs before engineering starts.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Auto Layout", "Figma Component", "Breakpoints (Responsive)"],
    },
    {
      id: "des-sys-04",
      difficulty: "junior",
      tags: ["Atomic Design", "Architecture"],
      question: {
        fa: "پنج سطح «طراحی اتمی» (Atomic Design) برد فراست کدام‌اند و چگونه به تفکر سیستماتیک کمک می‌کنند؟",
        en: "What are the five stages of Brad Frost's Atomic Design methodology?",
      },
      quickAnswer: {
        fa: "۱) اتم‌ها (برچسب، آیکون، ورودی ساده)، ۲) مولکول‌ها (باکس جست‌وجو = ورودی + دکمه)، ۳) ارگانیسم‌ها (هدر کامل یا کارت محصول)، ۴) قالب‌ها (اسکلت صفحه بدون محتوای نهایی)، و ۵) صفحات (قالب پرشده با دادهٔ واقعی کاربر).",
        en: "Atoms (icon, input, button) → Molecules (search bar) → Organisms (site header, product card) → Templates (wireframe page skeletons) → Pages (templates populated with real user content).",
      },
      steps: [
        {
          title: { fa: "ابزار ذهنی است نه ساختار پوشهٔ اجباری", en: "Treat it as a mental model, not rigid folder law" },
          detail: {
            fa: "تیم‌ها نباید ساعت‌ها بحث کنند یک کارت مولکول است یا ارگانیسم؛ ارزش اصلی در «ترکیب‌پذیری از اجزای کوچک به بزرگ» است.",
            en: "Don't waste hours debating molecule vs organism folder names—focus on clean bottom-up composability.",
          },
        },
        {
          title: { fa: "همیشه قالب را با محتوای واقعی (نه لورم ایپسوم) تست کنید", en: "Test Templates with real messy data on Pages" },
          detail: {
            fa: "نام‌های خیلی بلند، عکس‌های افقی و عمودی و قیمت‌های چندرقمی در سطح Page نقص‌های کامپوننت را آشکار می‌کنند.",
            en: "Real long titles, missing images, and wide prices at the Page stage reveal edge cases Lorem Ipsum hides.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Atomic Design", "Component Library", "Modular Design"],
    },
    {
      id: "des-sys-05",
      difficulty: "junior",
      tags: ["Nested Radius", "Geometry"],
      question: {
        fa: "قانون ریاضی «شعاع گوشهٔ تودرتو» (Nested Border Radius) چیست و چرا کارت‌ها را حرفه‌ای‌تر می‌کند؟",
        en: "What is the Nested Border Radius rule, and why does it instantly polish cards and buttons?",
      },
      quickAnswer: {
        fa: "وقتی یک دکمه یا تصویر داخل کارتی با فاصلهٔ داخلی `Padding` قرار می‌گیرد، برای اینکه انحنای گوشهٔ بیرونی و درونی هم‌مرکز و موازی باشند باید `R_outer = R_inner + Padding` باشد (مثلاً اگر گوشهٔ داخلی ۱۲px و پدینگ ۸px است، گوشهٔ بیرونی کارت ۲۰px شود).",
        en: "When an inner photo or button sits inside a padded card, outer and inner curves only look concentric if R_outer = R_inner + Padding (e.g. 12px inner radius + 8px padding = 20px outer card radius).",
      },
      steps: [
        {
          title: { fa: "شعاع یکسان برای داخل و بیرون «تپهٔ ناهموار» می‌سازد", en: "Identical inner and outer radii look pinched" },
          detail: {
            fa: "اگر هم کارت بیرونی و هم عکس داخلی هر دو ۱۶px گرد باشند، فاصلهٔ بینشان در گوشه‌ها به‌شکل ناهنجاری باریک و زشت می‌شود.",
            en: "Matching 16px outer and 16px inner radii leaves awkward extra diagonal thickness in every corner.",
          },
        },
        {
          title: { fa: "اگر پدینگ بزرگ است، گوشهٔ داخلی را حداقل ۴ تا ۸px نگه دارید", en: "Clamp inner radii gently when padding is large" },
          detail: {
            fa: "در کارت‌های با پدینگ ۲۴px، اگر شعاع بیرونی ۲۴px است، یک گوشهٔ نرم ۸px داخلی حس هماهنگ و تمیز می‌دهد.",
            en: "When outer radius equals padding, give inner elements a clean 6–8px radius instead of sharp 0px corners.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Nested Border Radius", "Spacing Scale", "Chamfer vs Fillet"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-sys-06",
      difficulty: "mid",
      tags: ["Primitive Token", "Semantic Token"],
      question: {
        fa: "چرا تفکیک «توکن پایه» (Primitive) از «توکن معنایی» (Semantic) ستون فقرات پشتیبانی از تم روشن و تاریک است؟",
        en: "Why is separating Primitive tokens from Semantic tokens the backbone of clean light/dark and multi-brand theming?",
      },
      quickAnswer: {
        fa: "توکن پایه فقط یک مقدار خام را نام‌گذاری می‌کند (`slate-900: #0F172A`) و نباید مستقیم در کامپوننت مصرف شود؛ توکن معنایی نقش آن را می‌گوید (`surface.primary` یا `text.muted`)—در نتیجه برای تم تاریک کافی است فقط نگاشت لایهٔ معنایی را عوض کنید بدون دست زدن به حتی یک کامپوننت!",
        en: "Primitives hold raw palette values (slate-900) while Semantic tokens express intent (surface.primary, text.muted). Switching light to dark mode simply remaps semantic pointers without touching a single component.",
      },
      steps: [
        {
          title: { fa: "نام معنایی را بر اساس «نقش» بنویسید نه «رنگ»", en: "Name semantic tokens by role, never by hue" },
          detail: {
            fa: "نام‌گذاری `bg-white` در تم تاریک بی‌معنی می‌شود؛ نام `surface-elevated` در هر دو تم صادق و دقیق است.",
            en: "Calling a token ‘white-bg’ breaks in Dark Mode; ‘surface-card’ stays truthful in every theme.",
          },
        },
        {
          title: { fa: "در صورت نیاز، لایهٔ سوم (Component Token) اضافه کنید", en: "Add component-level tokens sparingly" },
          detail: {
            fa: "فقط برای اجزای خیلی خاص (مثل `button.danger.bg`) لایهٔ کامپوننتی بسازید تا سیستم بیش‌ازحد پیچیده نشود.",
            en: "Introduce component-scoped tokens only where overrides genuinely diverge from global semantics.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Primitive vs Semantic Token", "Design Token", "Dark Mode Elevation"],
    },
    {
      id: "des-sys-07",
      difficulty: "mid",
      tags: ["Slot Pattern", "Figma", "Components"],
      question: {
        fa: "«الگوی Slot» (Slot Pattern) در کامپوننت‌های فیگما و React چه مشکلی را حل می‌کند؟",
        en: "What scaling headache does the Slot Pattern solve in both Figma components and React UI libraries?",
      },
      quickAnswer: {
        fa: "به‌جای ساخت ۵۰ نسخهٔ مختلف از یک Modal یا Card برای هر نوع محتوای داخلی، یک جایگاه قابل‌تعویض (`children` در React / Instance Swap Slot در Figma) می‌گذارید تا طراح هر محتوای دلخواهی را بدون «Detach» کردن کامپوننت اصلی داخل قاب استاندارد قرار دهد.",
        en: "Instead of maintaining 50 rigid Modal or Card variants for every inner layout, a Slot exposes an interchangeable placeholder (React children / Figma slot instance) so teams inject custom content without detaching the parent component.",
      },
      steps: [
        {
          title: { fa: "قفل ساختار بیرونی، آزادی محتوای درونی", en: "Lock the outer chrome, free the inner body" },
          detail: {
            fa: "هدر، دکمهٔ بستن، پدینگ و سایهٔ Modal همیشه از سیستم دیزاین می‌آید و اگر فردا آپدیت شود، همهٔ صفحات خودکار به‌روز می‌شوند.",
            en: "Header, padding, elevation, and close controls stay centrally synced while body content remains flexible.",
          },
        },
        {
          title: { fa: "از نرخ Detach بالا جلوگیری کنید", en: "Use Slots to crush component detach rates" },
          detail: {
            fa: "وقتی طراحان مجبور به Detach کردن یک کامپوننت می‌شوند، معمولاً نشانهٔ این است که کامپوننت خیلی سفت‌وسخت بوده و نیاز به Slot دارد.",
            en: "High Figma detach rates almost always signal an overly rigid component crying out for a Slot.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Slot Pattern", "Figma Component", "Variant & Prop"],
    },
    {
      id: "des-sys-08",
      difficulty: "mid",
      tags: ["Variants", "Props", "API"],
      question: {
        fa: "چگونه از «انفجار ترکیبی واریانت‌ها» (Variant Explosion) در یک کامپوننت دکمه یا ورودی جلوگیری کنیم؟",
        en: "How do you prevent Combinatorial Variant Explosion in a Button or Input component?",
      },
      quickAnswer: {
        fa: "اگر برای هر ترکیبِ نوع × اندازه × حالت × آیکون راست × آیکون چپ یک واریانت جدا بسازید، به ۵۰۰ واریانت غیرقابل نگهداری می‌رسید! به‌جای آن، ویژگی‌های مستقل مثل نمایش آیکون یا متن را با Boolean/Instance Props جدا کنید تا تنها واریانت‌های واقعاً متمایز بصری باقی بمانند.",
        en: "Multiplying style × size × state × leftIcon × rightIcon explodes into 500 unmaintainable variants. Extract optional icons and labels into Component Properties (booleans & swaps) so variants only represent true visual states.",
      },
      steps: [
        {
          title: { fa: "API فیگما را آینهٔ دقیق TypeScript Props بسازید", en: "Align Figma props 1:1 with React props" },
          detail: {
            fa: "نام‌گذاری یکسان (`variant=\"primary\" | \"ghost\"`، `size=\"sm\" | \"md\"`، `isLoading: boolean`) تحویل را بی‌درز می‌کند.",
            en: "Sharing identical prop names like variant, size, and isLoading turns handoff into direct translation.",
          },
        },
        {
          title: { fa: "حالت‌های تعاملی ضروری را فراموش نکنید", en: "Always include focus, disabled, and loading states" },
          detail: {
            fa: "ساده کردن واریانت به معنای حذف حالت Focus Ring کیبورد یا Loading نیست؛ این حالت‌ها حیاتی‌اند.",
            en: "Pruning redundant icon permutations frees time to craft rock-solid focus-visible, error, and loading states.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Variant & Prop", "Component Library", "Design Handoff"],
    },
    {
      id: "des-sys-09",
      difficulty: "mid",
      tags: ["Elevation", "Shadows"],
      question: {
        fa: "چرا سایه‌های چندلایهٔ نرم با نور محیطی بسیار طبیعی‌تر از سایه‌های تک‌لایهٔ خاکستری تیره هستند؟",
        en: "Why do layered, tinted soft shadows look dramatically cleaner than harsh single-layer gray drop shadows?",
      },
      quickAnswer: {
        fa: "در دنیای واقعی هر شیء دو سایه دارد: یک سایهٔ تیز و کوتاه درست در محل تماس با سطح (Ambient Occlusion) و یک سایهٔ پهن و نرم از نور اصلی بالای سر؛ ترکیب این دو لایه با ته‌رنگ هماهنگ پس‌زمینه عمق واقعی و تمیز می‌سازد.",
        en: "Real objects cast both a crisp tight contact shadow (ambient occlusion) and a wide soft diffused key shadow. Combining two subtle layers tinted toward the backdrop creates effortless natural depth.",
      },
      steps: [
        {
          title: { fa: "به‌جای ۵۰ سایه، ۳ تا ۴ پلهٔ ارتفاع استاندارد تعریف کنید", en: "Standardize 3–4 clear elevation steps" },
          detail: {
            fa: "مثلاً سطح ۰ (تخت)، سطح ۱ (کارت ملایم)، سطح ۲ (منوی کشویی/Popover) و سطح ۳ (Modal شناور).",
            en: "Level 0 (flat), Level 1 (cards), Level 2 (dropdowns/popovers), and Level 3 (modals).",
          },
        },
        {
          title: { fa: "سایه را با حاشیهٔ ظریف ۱px جفت کنید", en: "Pair subtle shadows with a 1px translucent hairline border" },
          detail: {
            fa: "حاشیهٔ بسیار ملایم (`border-black/5` در روشن، `border-white/10` در تاریک) لبه‌ها را در هر مانیتوری تمیز نگه می‌دارد.",
            en: "A whisper-thin translucent border keeps card edges razor-crisp on low-contrast displays.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Elevation & Shadow", "Ambient Occlusion", "Dark Mode Elevation"],
    },
    {
      id: "des-sys-10",
      difficulty: "mid",
      tags: ["Design Handoff", "Collaboration"],
      question: {
        fa: "بهترین روش «تحویل طراحی به تیم مهندسی» (Design Handoff) چیست تا دیگر عبارت «این چیزی نیست که من طراحی کردم» شنیده نشود؟",
        en: "How do high-performing teams run Design Handoff so engineers never feel surprised and shipped UI matches craft?",
      },
      quickAnswer: {
        fa: "تحویل مهندسی یک رویداد یک‌باره در روز آخر نیست؛ آوردن مهندس فرانت‌اند در همان مرحلهٔ وایرفریم، مستندسازی حالت‌های لبه (خالی، خطا، متن بلند، RTL، کیبورد)، ارجاع به توکن‌های مشترک و یک جلسهٔ ۱۵دقیقه‌ای Design QA پیش از انتشار، شکاف طراحی و کد را می‌بندد.",
        en: "Handoff is continuous collaboration, not throwing a Figma link over a wall—involve engineers during wireframing, spec edge states (empty, error, long text, RTL, focus), speak in shared tokens, and pair on brief pre-launch Design QA.",
      },
      steps: [
        {
          title: { fa: "رفتار را مستند کنید نه فقط ظاهر ثابت را", en: "Specify interactive behavior, not just static happy paths" },
          detail: {
            fa: "بنویسید اگر عنوان کارت ۳ خط شد `line-clamp-2` شود یا کامل نمایش داده شود، و هنگام اسکرول چه اتفاقی برای هدر می‌افتد.",
            en: "Clarify truncation rules, sticky headers, focus order, and responsive breakpoint stacking explicitly.",
          },
        },
        {
          title: { fa: "فایل تحویل را از پیش‌نویس‌های آزمایشی جدا کنید", en: "Keep a crisp ‘Ready for Dev’ page separate from explorations" },
          detail: {
            fa: "مرتب بودن فایل فیگما و حذف صفحات منسوخ جلوی ساعت‌ها سردرگمی و اجرای اشتباه را می‌گیرد.",
            en: "Clearly separate approved production flows from messy scratchpad explorations.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Design Handoff", "Redlining & Specs", "Design Token"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-sys-11",
      difficulty: "senior",
      tags: ["Design Debt", "Audit"],
      question: {
        fa: "«بدهی طراحی» (Design Debt) چگونه انباشته می‌شود و چطور بدون متوقف کردن نقشهٔ راه محصول آن را تسویه کنیم؟",
        en: "How does Design Debt quietly accumulate, and how can a team pay it down without freezing the product roadmap?",
      },
      quickAnswer: {
        fa: "وقتی هر تیم برای رسیدن به ددلاین، دکمه، رنگ یا الگوی مودال اختصاصی خودش را می‌سازد، محصول تکه‌تکه و کند می‌شود؛ تسویهٔ هوشمند به جای «توقف سه‌ماهه برای بازطراحی کامل»، از ممیزی رابط شروع شده و با اختصاص ۱۵–۲۰٪ ظرفیت هر اسپرینت و جایگزینی تدریجی پرکاربردترین الگوها انجام می‌شود.",
        en: "Design debt piles up through rushed one-off components and inconsistent flows. Instead of halting shipping for a risky ‘big bang’ rewrite, run an interface audit and retire inconsistencies incrementally inside every sprint.",
      },
      steps: [
        {
          title: { fa: "ممیزی بصری (Screenshot Wall) بسازید", en: "Build a visual screenshot wall of inconsistencies" },
          detail: {
            fa: "وقتی همهٔ ۱۱ مدل مختلف دکمه و ۸ مدل فیلتر را کنار هم روی یک برد به مدیران نشان دهید، اولویت تسویه فوراً پذیرفته می‌شود.",
            en: "Placing 11 competing button styles side by side on one board makes design debt instantly undeniable to leadership.",
          },
        },
        {
          title: { fa: "قانون «اردوگاه تمیزتر» (Boy Scout Rule) را اجرا کنید", en: "Adopt the incremental Boy Scout Rule" },
          detail: {
            fa: "هر صفحه‌ای که برای قابلیت جدید باز می‌شود، همان‌جا به کامپوننت‌ها و توکن‌های استاندارد مهاجرت می‌کند.",
            en: "Whenever a squad touches a legacy screen for a new feature, swap its old widgets to standard system components.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Design Debt", "Design System", "Design Governance"],
    },
    {
      id: "des-sys-12",
      difficulty: "senior",
      tags: ["Governance", "Contribution"],
      question: {
        fa: "تفاوت مدل حکمرانی متمرکز (Centralized) و فدرال (Federated) در یک سیستم دیزاین چیست و کدام پایدارتر است؟",
        en: "How do Centralized vs Federated governance models compare in scaling a Design System?",
      },
      quickAnswer: {
        fa: "مدل کاملاً متمرکز کیفیت بالایی دارد اما به گلوگاه کند تبدیل می‌شود؛ مدل کاملاً فدرال بدون هستهٔ هماهنگ‌کننده سریع آشفته می‌شود؛ موفق‌ترین سازمان‌ها از «مدل ترکیبی» (تیم هستهٔ کوچک برای کیفیت، توکن و دسترسی‌پذیری + فرآیند مشارکت باز برای تیم‌های محصول) استفاده می‌کنند.",
        en: "Purely centralized teams become slow bottlenecks, while purely federated setups drift into chaos. A hybrid model—small core stewards guarding tokens, a11y, and architecture plus lightweight product-team contributions—scales best.",
      },
      steps: [
        {
          title: { fa: "قاعدهٔ سه (Rule of Three) برای افزودن کامپوننت", en: "Apply the Rule of Three for new system components" },
          detail: {
            fa: "الگویی که فقط یک تیم یک بار نیاز دارد محلی بماند؛ وقتی دست‌کم دو یا سه بخش محصول به آن نیاز داشتند وارد سیستم دیزاین شود.",
            en: "Keep one-off patterns local; promote a pattern into the global system once 2–3 squads genuinely need it.",
          },
        },
        {
          title: { fa: "مسیر بازنشستگی (Deprecation) شفاف بگذارید", en: "Publish clear deprecation guides" },
          detail: {
            fa: "وقتی کامپوننت قدیمی جایگزین می‌شود، راهنمای مهاجرت و هشدار نرم در کد و فیگما بگذارید تا ارتقا بی‌دردسر باشد.",
            en: "Provide side-by-side migration docs and gentle deprecation warnings so squads upgrade smoothly.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Design Governance", "Design System", "Design Critique"],
    },
    {
      id: "des-sys-13",
      difficulty: "senior",
      tags: ["Responsive", "Breakpoints", "Container Queries"],
      question: {
        fa: "چه زمانی «نقاط شکست صفحه» (Viewport Breakpoints) کافی نیستند و «Container Queries» بازی طراحی کامپوننت را عوض می‌کند؟",
        en: "When do traditional Viewport Breakpoints fall short, and how do CSS Container Queries transform reusable components?",
      },
      quickAnswer: {
        fa: "یک کارت محصول ممکن است روی همان مانیتور ۱۴۴۰پیکسلی، یک‌جا داخل سایدبار باریک ۲۸۰px و جای دیگر در عرض ۸۰۰px قرار بگیرد؛ Breakpoint فقط عرض کل صفحه را می‌بیند، اما Container Query به خود کامپوننت اجازه می‌دهد بر اساس عرض ظرف مستقیم خودش افقی یا عمودی شود!",
        en: "On the same 1440px desktop, one card might sit inside a 280px sidebar or an 800px main grid. Viewport breakpoints can't tell them apart, whereas CSS Container Queries let a component adapt autonomously to its parent container's width.",
      },
      steps: [
        {
          title: { fa: "کامپوننت‌ها را مستقل از صفحه طراحی کنید", en: "Design truly self-adapting components" },
          detail: {
            fa: "در سیستم دیزاین، رفتار کارت را بر اساس «عرض کارت» (زیر ۳۲۰px عمودی، بالای ۴۸۰px افقی) تعریف کنید نه عرض مانیتور.",
            en: "Spec component layout flips by component width (< 320px stacked, >= 480px horizontal) rather than global viewport.",
          },
        },
        {
          title: { fa: "نقاط شکست کلان را برای اسکلت صفحه نگه دارید", en: "Reserve viewport breakpoints for page-level shells" },
          detail: {
            fa: "تبدیل سایدبار دائمی به منوی کشویی موبایل همچنان وظیفهٔ Breakpointهای صفحه است.",
            en: "Macro shell layout (persistent sidebar vs mobile drawer) still belongs to viewport breakpoints.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Breakpoints (Responsive)", "Component Library", "Auto Layout"],
    },
    {
      id: "des-sys-14",
      difficulty: "senior",
      tags: ["Spacing Scale", "Density"],
      question: {
        fa: "چگونه یک سیستم دیزاین واحد هم از «صفحهٔ لندینگ خلوت» و هم از «داشبورد تحلیلی پرتراکم» پشتیبانی کند؟",
        en: "How can one unified Design System serve both airy marketing pages and dense enterprise data tables?",
      },
      quickAnswer: {
        fa: "با تعریف «حالت‌های تراکم» (Density Modes مثل Compact / Default / Comfortable) روی همان مقیاس توکن‌های فاصله و اندازهٔ کنترل‌ها، به‌طوری که داشبورد حرفه‌ای بدون شکستن هویت برند و بدون کاهش خوانایی داده‌های بیشتری در یک نگاه نمایش دهد.",
        en: "By introducing semantic Density modes (Compact / Default / Comfortable) that shift padding and row-height tokens consistently—letting data-heavy workspaces show more rows without breaking brand cohesion or accessibility.",
      },
      steps: [
        {
          title: { fa: "تراکم را با تغییر پدینگ تنظیم کنید نه خرد کردن فونت به ۹px", en: "Adjust container padding, never shrink body text below legible limits" },
          detail: {
            fa: "متن زیر ۱۲–۱۳px خوانایی را نابود می‌کند؛ در حالت Compact فضای خالی حاشیه و ارتفاع ردیف را هوشمندانه جمع کنید.",
            en: "Keep typography readable while tightening vertical cell padding and inter-card gaps in compact mode.",
          },
        },
        {
          title: { fa: "حداقل اندازهٔ کلیک ۲۴px را حتی در حالت فشرده حفظ کنید", en: "Respect WCAG 24px minimum target size even in Compact mode" },
          detail: {
            fa: "تراکم بالا هرگز نباید دکمه‌های ردیف جدول را به اهداف غیرقابل کلیک تبدیل کند.",
            en: "Even dense tables must preserve accessible hit areas and clean focus outlines.",
          },
        },
      ],
      visual: "grid-spacing-system",
      vocab: ["Spacing Scale", "8pt Grid System", "Target Size (WCAG)"],
    },
    {
      id: "des-sys-15",
      difficulty: "senior",
      tags: ["Tokens", "Multi-Brand", "Architecture"],
      question: {
        fa: "اگر شرکت شما سه زیربرند مختلف (با فونت، شعاع گوشه و رنگ متفاوت) دارد، چگونه معماری سیستم دیزاین چندبرندی (Multi-Brand) را طراحی می‌کنید؟",
        en: "How do you architect a Multi-Brand Design System serving three distinct brands with different colors, fonts, and corner radii?",
      },
      quickAnswer: {
        fa: "منطق رفتاری، دسترس‌پذیری و ساختار کامپوننت‌ها (Headless Core) یک بار برای همه ساخته می‌شود، اما تمام مشخصات بصری (پالت رنگ، تایپوگرافی، شعاع گوشه، سایه و منحنی حرکت) در قالب «بستهٔ تم توکن» برای هر برند تزریق می‌شود.",
        en: "Build one shared accessible headless/structural component core, and express each brand's distinct visual language—color, font families, border radii, shadows, and motion curves—purely as swappable theme token layers.",
      },
      steps: [
        {
          title: { fa: "چهار محور «شخصیت برند» را در توکن‌ها بگنجانید", en: "Tokenize the four axes of brand personality" },
          detail: {
            fa: "رنگ معنایی، خانوادهٔ فونت، هندسهٔ گوشه‌ها (`0px` تیز در برابر `16px` دوستانه) و ارتفاع/حاشیه، ۸۰٪ تمایز برند را می‌سازند.",
            en: "Semantic color, typography, corner geometry (sharp vs pill), and border/shadow craft create instant brand distinction.",
          },
        },
        {
          title: { fa: "تضمین خودکار کنتراست در همهٔ تم‌ها", en: "Run automated WCAG contrast checks across every brand theme" },
          detail: {
            fa: "وقتی هر برند توکن‌های خودش را دارد، تست خودکار کنتراست روی جفت توکن‌های متن و پس‌زمینه جلوی خطا در هر سه برند را می‌گیرد.",
            en: "Automated unit tests verifying foreground/background token contrast prevent accessibility regressions across brands.",
          },
        },
      ],
      visual: "color-contrast-wcag",
      vocab: ["Primitive vs Semantic Token", "Brand Identity", "Visual Language"],
    },
  ],
};
