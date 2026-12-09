import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 4/8: Interaction Laws & Core UI Patterns (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/interaction-laws-ui-patterns.
 */
export const interactionLawsUiPatternsTrack: InterviewField = {
  slug: "interaction-laws-ui-patterns",
  title: {
    fa: "قوانین تعامل و الگوهای کلیدی رابط کاربری",
    en: "Interaction Laws & Core UI Patterns",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ Affordance، قانون فیتس و هیک و جیکوب، وضعیت خالی، اسکلتون، مودال، پیشگیری خطا و Undo.",
    en: "15 practical questions on affordances, Fitts's/Hick's/Jakob's laws, empty states, skeletons, modals, and Undo UX.",
  },
  icon: "mouse-pointer-click",
  accent: "sky",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-int-01",
      difficulty: "junior",
      tags: ["Affordance", "Signifier"],
      question: {
        fa: "تفاوت «امکان‌بخشی» (Affordance) و «نشانگر» (Signifier) در طراحی رابط کاربری چیست؟",
        en: "What is the distinction between an Affordance and a Signifier in UI design?",
      },
      quickAnswer: {
        fa: "Affordance قابلیتی است که یک شیء یا عنصر واقعاً اجازهٔ انجامش را می‌دهد (دکمه قابل کلیک شدن است)؛ Signifier نشانهٔ بصری است که به کاربر لو می‌دهد آن قابلیت کجا و چگونه است (سایه، حاشیه، آیکون دست یا زیرخط لینک).",
        en: "An affordance is the action an object actually permits (clicking, dragging); a signifier is the perceivable visual cue signaling where and how to act (button fill, underline, drag handle).",
      },
      steps: [
        {
          title: { fa: "در دنیای دیجیتال، Signifier پادشاه است", en: "In digital UI, clear signifiers are everything" },
          detail: {
            fa: "یک سطح شیشه‌ای صاف موبایل به خودی خود هیچ برجستگی فیزیکی ندارد؛ اگر نشانگر بصری نباشد، کاربر نمی‌فهمد کجا را لمس کند.",
            en: "Flat glass screens offer no physical bumps—users rely entirely on visual signifiers to discover interactive controls.",
          },
        },
        {
          title: { fa: "نشانگر کاذب (False Signifier) نسازید", en: "Avoid false signifiers" },
          detail: {
            fa: "اگر کلمهٔ غیرقابل کلیک را زیرخط‌دار یا شبیه دکمه کنید، کاربر کلیک می‌کند و وقتی اتفاقی نمی‌افتد حس خرابی می‌گیرد.",
            en: "Never style non-clickable tags to look identical to primary buttons or underlined links.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Affordance", "Signifier", "Skeuomorphism vs Flat Design"],
    },
    {
      id: "des-int-02",
      difficulty: "junior",
      tags: ["Fitts's Law", "Touch Target"],
      question: {
        fa: "«قانون فیتس» (Fitts's Law) چه می‌گوید و چگونه جای دکمهٔ اصلی موبایل را تعیین می‌کند؟",
        en: "What does Fitts's Law state, and how should it guide primary button placement on mobile?",
      },
      quickAnswer: {
        fa: "زمان رسیدن به یک هدف به نسبت فاصلهٔ آن و عکس اندازهٔ هدف بستگی دارد؛ یعنی هرچه دکمه بزرگ‌تر و به شست نزدیک‌تر باشد سریع‌تر و کم‌خطاتر لمس می‌شود—پس اقدام اصلی موبایل باید پایین صفحه و با حداقل ابعاد ۴۴–۴۸ پیکسل باشد.",
        en: "Time to acquire a target shrinks as target size grows and travel distance drops—so primary mobile actions belong within comfortable bottom thumb reach at a generous 44–48px hit area.",
      },
      steps: [
        {
          title: { fa: "اقدام‌های مخرب را کوچک‌تر و دورتر بگذارید", en: "Use Fitts's Law in reverse for destructive actions" },
          detail: {
            fa: "دکمهٔ «حذف حساب» نباید درست چسبیده به دکمهٔ «ذخیره» باشد؛ فاصله‌گذاری ایمن از لمس تصادفی جلوگیری می‌کند.",
            en: "Keep destructive actions visually separated from frequent primary controls to prevent accidental taps.",
          },
        },
        {
          title: { fa: "دکمه‌های دسکتاپ لبه‌های صفحه عمق بی‌نهایت دارند", en: "Leverage screen edges on desktop" },
          detail: {
            fa: "روی دسکتاپ نشانگر ماوس در لبهٔ صفحه متوقف می‌شود؛ به همین دلیل منوی استارت و نوار اسکرول کنار لبه بسیار سریع هدف‌گیری می‌شوند.",
            en: "Desktop pointers stop at viewport edges, making edge-pinned nav bars remarkably fast to hit.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Fitts's Law", "Touch Target Size", "Target Size (WCAG)"],
    },
    {
      id: "des-int-03",
      difficulty: "junior",
      tags: ["Hick's Law", "Cognitive Load"],
      question: {
        fa: "«قانون هیک» (Hick's Law) چگونه توضیح می‌دهد چرا منوهای شلوغ باعث فرار کاربر می‌شوند؟",
        en: "How does Hick's Law explain why bloated menus and pricing tables drive users away?",
      },
      quickAnswer: {
        fa: "هرچه تعداد و پیچیدگی گزینه‌های پیش روی کاربر بیشتر شود، زمان تصمیم‌گیری او به‌شکل لگاریتمی بالا می‌رود و در شرایط شلوغ به «فلج تصمیم» و ترک صفحه منجر می‌شود.",
        en: "Decision time rises logarithmically with the number and complexity of choices—overloading a user with 16 equal options triggers choice paralysis and drop-off.",
      },
      steps: [
        {
          title: { fa: "گزینه‌ها را به ۳ تا ۵ انتخاب روشن محدود کنید", en: "Curate down to 3–5 clear choices" },
          detail: {
            fa: "مثلاً در جدول قیمت‌گذاری ۳ پلن با برجسته‌کردن پلن «پیشنهادی»، انتخاب را فوری می‌کند.",
            en: "Highlighting one recommended tier among 3 plans removes hesitation far better than 7 similar tiers.",
          },
        },
        {
          title: { fa: "تنظیمات تخصصی را با افشای تدریجی پنهان کنید", en: "Tuck advanced options behind Progressive Disclosure" },
          detail: {
            fa: "کاربر تازه‌وارد فقط گزینه‌های ضروری را می‌بیند و کاربر حرفه‌ای با یک کلیک «تنظیمات پیشرفته» را باز می‌کند.",
            en: "Keep defaults calm for 90% of users while offering an expandable ‘Advanced’ drawer for experts.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Hick's Law", "Progressive Disclosure", "Cognitive Load"],
    },
    {
      id: "des-int-04",
      difficulty: "junior",
      tags: ["Empty State", "Onboarding"],
      question: {
        fa: "چرا نمایش یک صفحهٔ سفید و بی‌روح هنگام خالی بودن لیست (Empty State) یک فرصت طلایی از دست رفته است؟",
        en: "Why is showing a blank page for an Empty State a huge missed UX opportunity?",
      },
      quickAnswer: {
        fa: "اولین باری که کاربر وارد محصول می‌شود دقیقاً با وضعیت خالی روبه‌روست؛ یک Empty State خوب با تصویرسازی آرام، توضیح کوتاهِ فایدهٔ این بخش و یک دکمهٔ اقدام واضح، حس سردرگمی را به انگیزهٔ شروع تبدیل می‌کند.",
        en: "New users almost always meet an empty state first; a thoughtful empty state pairs a calm illustration, clear explanation of value, and a single primary CTA to turn hesitation into first momentum.",
      },
      steps: [
        {
          title: { fa: "سه نوع وضعیت خالی را تفکیک کنید", en: "Tailor the three kinds of empty states" },
          detail: {
            fa: "۱) اولین استفاده (دعوت به ساخت)، ۲) نتیجهٔ جست‌وجو پیدا نشد (پیشنهاد اصلاح/پاک‌کردن فیلتر)، ۳) همه کارها انجام شد (جشن و آرامش!).",
            en: "First-use (invite creation), zero search hits (suggest clearing filters), and inbox-zero (reward completion).",
          },
        },
        {
          title: { fa: "نمونهٔ آماده یا قالب پیشنهادی بگذارید", en: "Offer one-click starter templates" },
          detail: {
            fa: "شروع از «قالب آماده» ترس صفحهٔ سفید را برای کاربر تازه‌کار کاملاً از بین می‌برد.",
            en: "Providing starter templates conquers blank-canvas anxiety on day one.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Empty State", "Onboarding Flow", "Microcopy"],
    },
    {
      id: "des-int-05",
      difficulty: "junior",
      tags: ["Skeleton Screen", "Loading"],
      question: {
        fa: "چه زمانی «اسکلتون اسکرین» (Skeleton Screen) حس سرعت بیشتری نسبت به دایرهٔ چرخان (Spinner) می‌دهد؟",
        en: "When does a Skeleton Screen feel significantly faster than a generic loading spinner?",
      },
      quickAnswer: {
        fa: "برای بارگذاری‌های ۱ تا ۴ ثانیه‌ای در صفحات ساختاری (فید، کارت‌ها، پروفایل)، اسکلتون ذهن کاربر را برای شکل صفحهٔ بعدی آماده می‌کند و از پرش ناگهانی چیدمان (Layout Shift) جلوگیری می‌کند؛ اما برای کارهای فوری زیر ۳۰۰ms اصلاً هیچ لودری نباید چشمک بزند.",
        en: "For 1–4 second loads of structured layouts, skeletons preview upcoming geometry and prevent jarring layout shifts—making waits feel shorter. For sub-300ms actions, show no loader at all to avoid flicker.",
      },
      steps: [
        {
          title: { fa: "هندسهٔ اسکلتون را دقیقاً هم‌اندازهٔ محتوای واقعی بسازید", en: "Match skeleton dimensions to real content" },
          detail: {
            fa: "اگر اسکلتون کوتاه‌تر از کارت واقعی باشد، هنگام بارگذاری صفحه بالا و پایین می‌پرد و حس ناپایداری می‌دهد.",
            en: "Matching exact card heights keeps Cumulative Layout Shift (CLS) near zero when data arrives.",
          },
        },
        {
          title: { fa: "در کارهای طولانی بالای ۵ ثانیه نوار پیشرفت واقعی بگذارید", en: "Use determinate progress bars for long tasks" },
          detail: {
            fa: "آپلود فایل یا خروجی گرفتن طولانی نیاز به درصد پیشرفت و دکمهٔ لغو دارد نه اسکلتون بی‌پایان.",
            en: "Uploads and exports over 5 seconds need percentage progress indicators and a cancel control.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Skeleton Screen", "Feedback & System Status", "Visual Hierarchy"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-int-06",
      difficulty: "mid",
      tags: ["Jakob's Law", "Conventions"],
      question: {
        fa: "«قانون جیکوب» (Jakob's Law) چیست و چگونه مرز میان «خلاقیت بصری» و «سردرگم کردن کاربر» را مشخص می‌کند؟",
        en: "What is Jakob's Law, and where do you draw the line between fresh design and breaking user expectations?",
      },
      quickAnswer: {
        fa: "کاربران بیشتر وقت خود را در سایت‌ها و اپلیکیشن‌های دیگر می‌گذرانند و انتظار دارند محصول شما هم از همان الگوهای آشنا پیروی کند؛ بنابراین در هویت بصری و ارزش اصلی نوآور باشید اما در مکان جست‌وجو، سبد خرید و فرم‌ها استانداردهای جاافتاده را نشکنید.",
        en: "Users spend most of their time on other products, so they expect yours to behave similarly. Innovate in brand craft and core utility, but honor established conventions for navigation, search, forms, and checkout.",
      },
      steps: [
        {
          title: { fa: "تغییر بزرگ را با راهنمای ملایم یا نسخهٔ اختیاری عرضه کنید", en: "Ease users into major redesigns" },
          detail: {
            fa: "حتی وقتی الگوی جدیدتان واقعاً بهتر است، جابه‌جایی ناگهانی ابزارهای روزمره بدون توضیح باعث مقاومت کاربر می‌شود.",
            en: "Even superior new layouts cause initial friction—introduce major shifts gradually with clear signposts.",
          },
        },
        {
          title: { fa: "از خودتان بپرسید: آیا این نوآوری واقعاً ۱۰٪ کار کاربر را سریع‌تر می‌کند؟", en: "Demand real user value from novel controls" },
          detail: {
            fa: "اگر اسکرول افقی عجیب یا منوی مخفی فقط برای جایزهٔ طراحی است و کاربر را کند می‌کند، حذفش کنید.",
            en: "Cut clever scroll-jacking or mystery icons unless usability testing proves they actually help users.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Jakob's Law", "Mental Model", "Usability Testing"],
    },
    {
      id: "des-int-07",
      difficulty: "mid",
      tags: ["Modal", "Drawer", "Patterns"],
      question: {
        fa: "چه زمانی باید از «مودال» (Modal) و چه زمانی از «کشو» (Drawer / Side Sheet) استفاده کنیم؟",
        en: "When should you choose a Modal dialog versus a Side Drawer (Sheet)?",
      },
      quickAnswer: {
        fa: "مودال کل کار کاربر را متوقف می‌کند و فقط برای تصمیم‌های کوتاه، فوری یا حساس (مثل تأیید حذف یا ورود سریع) مناسب است؛ کشو (Drawer) برای نمایش جزئیات یک ردیف، فیلترها یا فرم‌های بلندتر عالی است چون پیوند چشمی با صفحهٔ اصلی را حفظ می‌کند.",
        en: "Use a Modal sparingly for short, blocking decisions demanding immediate attention (confirming deletion, quick auth). Choose a Drawer for inspecting item details, rich filters, or longer forms where retaining context matters.",
      },
      steps: [
        {
          title: { fa: "هرگز مودال تو در تو (Modal روی Modal) نسازید", en: "Never stack a modal on top of another modal" },
          detail: {
            fa: "اگر داخل یک پنجره به جریان چندمرحله‌ای نیاز دارید، به یک صفحهٔ مستقل یا کشوی ساختاریافته منتقلش کنید.",
            en: "Stacked dialogs shatter spatial continuity—promote multi-step flows to dedicated routes or drawers.",
          },
        },
        {
          title: { fa: "در موبایل کشوی پایینی (Bottom Sheet) ارگونومیک‌تر است", en: "Convert side drawers to Bottom Sheets on mobile" },
          detail: {
            fa: "باز شدن پنل از پایین صفحه دقیقاً در دسترس شست کاربر است و با کشیدن به پایین به‌راحتی بسته می‌شود.",
            en: "Bottom sheets align naturally with mobile thumb reach and support intuitive swipe-to-dismiss.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["Modal vs Drawer", "Spatial Continuity", "Figure-Ground Relationship"],
    },
    {
      id: "des-int-08",
      difficulty: "mid",
      tags: ["Undo", "Confirmation", "Error Prevention"],
      question: {
        fa: "چرا ارائهٔ دکمهٔ «بازگردانی فوری» (Undo) در اغلب موارد بسیار بهتر از پنجرهٔ «آیا مطمئن هستید؟» است؟",
        en: "Why is an instant Undo toast usually far better UX than an ‘Are you sure?’ confirmation dialog?",
      },
      quickAnswer: {
        fa: "کاربران پس از چند بار دیدن پنجره‌های تأیید تکراری، بدون خواندن عادت می‌کنند روی «بله» کلیک کنند (Confirmation Fatigue) و باز هم دچار خطا می‌شوند! در کارهای برگشت‌پذیر (مثل آرشیو یا حذف ایمیل)، اجرا همراه با نوار Undo پنج‌ثانیه‌ای هم سریع‌تر است و هم امن‌تر.",
        en: "Repetitive ‘Are you sure?’ dialogs induce confirmation fatigue—users click Yes on autopilot anyway. For reversible actions (archiving, deleting an item to trash), executing immediately with a 5-second Undo toast is faster and safer.",
      },
      steps: [
        {
          title: { fa: "پنجرهٔ تأیید را فقط برای کارهای واقعاً غیرقابل‌برگشت نگه دارید", en: "Reserve confirmations for truly irreversible actions" },
          detail: {
            fa: "برای حذف دائمی پایگاه داده یا لغو پرداخت، تأیید صریح (حتی تایپ نام پروژه) کاملاً ضروری است.",
            en: "For permanent account deletion or billing changes, require explicit confirmation—even typing the resource name.",
          },
        },
        {
          title: { fa: "دکمهٔ تأیید را با فعل مشخص بنویسید نه «بله/خیر»", en: "Label buttons with explicit verbs, never bare OK/Yes" },
          detail: {
            fa: "به جای «بله / خیر»، بنویسید «حذف دائمی پروژه / انصراف» تا کاربر بدون خواندن متن کامل هم بداند چه می‌کند.",
            en: "Write ‘Delete project’ and ‘Keep editing’ so scanning users never misread an ambiguous ‘OK’.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Undo vs Confirmation", "Error Prevention", "Microcopy"],
    },
    {
      id: "des-int-09",
      difficulty: "mid",
      tags: ["Miller's Law", "Chunking"],
      question: {
        fa: "«قانون میلر» (Miller's Law) چگونه با تکنیک «تکه‌تکه‌سازی» (Chunking) فرم‌ها و اعداد را خواناتر می‌کند؟",
        en: "How do Miller's Law and Chunking make long numbers, dashboards, and forms effortless to scan?",
      },
      quickAnswer: {
        fa: "حافظهٔ کاری انسان تنها حدود ۵ تا ۷ قطعه اطلاعات را هم‌زمان نگه می‌دارد؛ به همین دلیل خواندن شماره کارت ۱۶رقمی پیوسته دشوار است اما شکستن آن به چهار دستهٔ ۴رقمی (`6037 9971 ...`) یا گروه‌بندی فیلدهای فرم، خطا و خستگی ذهنی را به‌شدت کاهش می‌دهد.",
        en: "Human working memory holds roughly 5–7 chunks at once—breaking a 16-digit card number into four 4-digit groups or clustering form inputs under clear subheadings slashes reading errors and mental strain.",
      },
      steps: [
        {
          title: { fa: "تلفن، کد پستی و شماره کارت را خودکار فاصله‌گذاری کنید", en: "Auto-format card, phone, and IBAN inputs" },
          detail: {
            fa: "فرمت‌بندی زنده حین تایپ اجازه می‌دهد کاربر در یک نگاه اشتباه تایپی خود را قبل از ارسال پیدا کند.",
            en: "Live spacing while typing helps users verify digits instantly without squinting at a 16-char wall.",
          },
        },
        {
          title: { fa: "قانون میلر به معنای محدود کردن منو به دقیقاً ۷ آیتم نیست", en: "Don't misread Miller's Law as a rigid ‘7 items’ rule" },
          detail: {
            fa: "نکتهٔ اصلی گروه‌بندی معنادار (Chunking) است تا ذهن بتواند حجم زیاد اطلاعات را به بسته‌های قابل هضم بشکند.",
            en: "The true takeaway is meaningful grouping—not blindly truncating legitimate navigation to 7 slots.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["Miller's Law", "Cognitive Load", "Proximity"],
    },
    {
      id: "des-int-10",
      difficulty: "mid",
      tags: ["Micro-interaction", "Feedback"],
      question: {
        fa: "چهار جزء تشکیل‌دهندهٔ یک «ریزتعامل» (Micro-interaction) موفق چیست؟",
        en: "What are the four structural parts of an effective Micro-interaction?",
      },
      quickAnswer: {
        fa: "طبق مدل دن سافر: ۱) محرک (Trigger: کلیک کاربر یا رویداد سیستم)، ۲) قانون (Rules: چه اتفاقی می‌افتد)، ۳) بازخورد (Feedback: انیمیشن قلب، لرزش فیلد، صدا)، و ۴) حلقه‌ها و حالت‌ها (Loops & Modes: چه تغییری در طول زمان یا تکرار رخ می‌دهد).",
        en: "Per Dan Saffer's model: (1) Trigger (user click or system event), (2) Rules (what happens), (3) Feedback (visual, motion, or haptic confirmation), and (4) Loops & Modes (how behavior adapts over time).",
      },
      steps: [
        {
          title: { fa: "بازخورد باید زیر ۱۰۰ میلی‌ثانیه آغاز شود", en: "Start feedback within 100ms" },
          detail: {
            fa: "فاصلهٔ زیر ۱۰۰ms در مغز انسان «آنی» درک می‌شود و حس زنده و پاسخ‌گو بودن محصول را می‌سازد.",
            en: "Responses under 100ms feel instantaneous, grounding trust in the interface.",
          },
        },
        {
          title: { fa: "ریزتعامل‌های پرتکرار را ظریف و سریع نگه دارید", en: "Keep high-frequency micro-interactions crisp" },
          detail: {
            fa: "دکمه‌ای که کاربر روزی ۱۰۰ بار می‌زند نباید انیمیشن نمایشی ۱ ثانیه‌ای داشته باشد که وقتش را بگیرد.",
            en: "Save playful flourishes for rare celebrations; keep everyday toggles brisk and unobtrusive.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Micro-interaction", "Feedback & System Status", "Tactile Feedback"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-int-11",
      difficulty: "senior",
      tags: ["Error Prevention", "Forms"],
      question: {
        fa: "«پیشگیری از خطا» (Error Prevention) چگونه از «نوشتن پیام خطای خوب» یک پله بالاتر است؟",
        en: "How does true Error Prevention go a level beyond writing polite error messages?",
      },
      quickAnswer: {
        fa: "بهترین پیام خطا، خطایی است که اصلاً رخ ندهد! با محدود کردن تاریخ برگشت قبل از تاریخ رفت، نشان دادن زندهٔ شرایط رمز عبور، فرمت خودکار ورودی‌ها و غیرفعال‌سازی هوشمند، اصلاً اجازه نمی‌دهید کاربر در تلهٔ لغزش (Slip) یا اشتباه (Mistake) بیفتد.",
        en: "The best error message is the one users never trigger. Disabling return dates earlier than departure, showing live password criteria, and accepting flexible phone formats eliminate slips before submission.",
      },
      steps: [
        {
          title: { fa: "تفاوت لغزش (Slip) و اشتباه (Mistake) را بشناسید", en: "Distinguish Slips from Mistakes" },
          detail: {
            fa: "لغزش یعنی هدف درست بوده اما دست خطا رفته (راه‌حل: فاصله و Undo)؛ اشتباه یعنی مدل ذهنی کاربر غلط بوده (راه‌حل: راهنمای شفاف و پیش‌نمایش زنده).",
            en: "Prevent slips with spacing and constraints; prevent mistakes with clear previews and plain guidance.",
          },
        },
        {
          title: { fa: "در ورودی‌ها بخشنده باشید", en: "Be forgiving with input formatting" },
          detail: {
            fa: "اگر کاربر شماره تلفن را با فاصله یا خط تیره یا اعداد فارسی نوشت، سیستم باید خودکار بپذیرد نه اینکه با کادر قرمز تنبیه‌اش کند!",
            en: "Accept spaces, dashes, and Persian/Arabic numerals automatically instead of scolding users with red borders.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Error Prevention", "Undo vs Confirmation", "Plain Language (UX Writing)"],
    },
    {
      id: "des-int-12",
      difficulty: "senior",
      tags: ["Onboarding", "Activation"],
      question: {
        fa: "چرا اسلایدهای معرفی ۵صفحه‌ای اول اپلیکیشن (Carousel Tour) معمولاً شکست می‌خورند و جایگزین حرفه‌ای آن چیست؟",
        en: "Why do 5-slide welcome carousels almost always fail, and what replaces them in modern product onboarding?",
      },
      quickAnswer: {
        fa: "کاربر هنگام ورود عجله دارد کارش را انجام دهد، پس بدون خواندن تندتند دکمهٔ «رد کردن» را می‌زند و هیچ‌چیز به خاطر نمی‌سپارد؛ جایگزین حرفه‌ای، آنبوردینگ زمینه‌ای و تعاملی (Learn-by-doing) است که کاربر را در ۳۰ ثانیه به اولین «لحظهٔ ارزش» (Aha Moment) می‌رساند.",
        en: "Users swipe blindly past upfront lecture slides to get to work. Effective onboarding removes barriers to the first ‘Aha moment’ through contextual hints, starter templates, and learn-by-doing checklists.",
      },
      steps: [
        {
          title: { fa: "ارزش را قبل از دیوار ثبت‌نام نشان دهید", en: "Show value before demanding signup" },
          detail: {
            fa: "هرجا ممکن است اجازه دهید کاربر ابزار را امتحان کند و هنگام ذخیرهٔ خروجی ثبت‌نام بخواهید.",
            en: "Let visitors try the core experience first and ask for an account when they want to save their work.",
          },
        },
        {
          title: { fa: "نکات آموزشی را دقیقاً زمان نیاز (Just-in-Time) نمایش دهید", en: "Deliver tooltips just in time" },
          detail: {
            fa: "نکتهٔ استفاده از فیلتر پیشرفته را وقتی کاربر ۱۰ آیتم ساخت نشان دهید نه در ثانیهٔ اول ورود.",
            en: "Trigger contextual tips at the exact moment a feature becomes relevant, never all at once.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Onboarding Flow", "Progressive Disclosure", "Empty State"],
    },
    {
      id: "des-int-13",
      difficulty: "senior",
      tags: ["Progressive Disclosure", "Enterprise UX"],
      question: {
        fa: "در طراحی نرم‌افزارهای تخصصی پرتراکم (مثل Figma یا داشبورد مالی)، چگونه از «افشای تدریجی» استفاده کنیم بدون اینکه کاربران حرفه‌ای را کلافه کنیم؟",
        en: "In power-user tools like Figma or trading terminals, how do you apply Progressive Disclosure without slowing experts down?",
      },
      quickAnswer: {
        fa: "ابزارهای روزمرهٔ پرتکرار (۸۰٪ کار) را همیشه در سطح اول و با میان‌بُر کیبورد در دسترس نگه دارید و فقط تنظیمات نادر یا وابسته به انتخاب فعلی (Contextual Inspector) را در لایهٔ دوم قرار دهید—تا هم تازه‌کار نترسد و هم حرفه‌ای معطل نشود.",
        en: "Keep the 80% high-frequency controls immediately visible (plus keyboard shortcuts), while surfacing contextual or rare settings dynamically when a matching object is selected—never hiding daily tools behind 3 menus.",
      },
      steps: [
        {
          title: { fa: "حداکثر دو لایهٔ افشا بسازید", en: "Cap disclosure at two clean layers" },
          detail: {
            fa: "اگر کاربر مجبور شود از سه لایه «بیشتر ← پیشرفته ← تنظیمات» عبور کند، حس قایم‌موشک می‌گیرد.",
            en: "Three+ nested ‘More → Advanced’ layers turn clarity into a frustrating scavenger hunt.",
          },
        },
        {
          title: { fa: "پنل ویژگی‌ها را هوشمند و زمینه‌محور کنید", en: "Make inspectors context-aware" },
          detail: {
            fa: "تنظیمات تایپوگرافی فقط وقتی لایهٔ متن انتخاب شده ظاهر شود؛ این‌گونه صفحه همیشه آرام و مرتبط است.",
            en: "Show typography controls only when a text layer is active—keeping the workspace focused automatically.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Progressive Disclosure", "Cognitive Load", "Hick's Law"],
    },
    {
      id: "des-int-14",
      difficulty: "senior",
      tags: ["Dark Patterns", "Ethics"],
      question: {
        fa: "پنج «الگوی فریبکارانه» (Dark Pattern) رایج در محصولات دیجیتال کدام‌اند و چرا به کسب‌وکار هم ضربه می‌زنند؟",
        en: "What are the most common Dark Patterns in digital products, and why do they ultimately backfire on businesses?",
      },
      quickAnswer: {
        fa: "موش‌تله (Roach Motel: ثبت‌نام یک‌کلیکی اما لغو فقط تلفنی)، هزینه‌های پنهان در مرحلهٔ آخر پرداخت، تایید شرم‌آور (Confirmshaming)، تیک پیش‌فرض اضافه به سبد خرید و شمارشگر جعلی اضطرار؛ این روش‌ها علاوه بر جریمه‌های قانونی (مثل قوانین اروپا)، نرخ بازگشت مشتری و اعتماد برند را نابود می‌کنند.",
        en: "Roach Motel (one-click signup, phone-only cancel), hidden drip fees at checkout, confirmshaming copy, pre-checked add-ons, and fake countdowns. Beyond regulatory fines, they trigger chargebacks, bad reviews, and lasting brand distrust.",
      },
      steps: [
        {
          title: { fa: "آزمون سادگی لغو (Symmetry of Effort)", en: "Apply the Symmetry of Effort test" },
          detail: {
            fa: "لغو اشتراک باید به همان سادگی و شفافی ثبت‌نام باشد؛ خروج محترمانه احتمال بازگشت آیندهٔ مشتری را بالا می‌برد.",
            en: "Canceling should be as straightforward as subscribing—respectful exits actually increase future win-backs.",
          },
        },
        {
          title: { fa: "با داده‌های بلندمدت از طراحی اخلاقی دفاع کنید", en: "Defend ethical UX with LTV and retention data" },
          detail: {
            fa: "ارزش طول عمر مشتری (LTV) و معرفی دهان‌به‌دهان تنها در سایهٔ شفافیت قیمت و احترام به انتخاب کاربر رشد می‌کند.",
            en: "Show stakeholders how transparent pricing lifts long-term retention, referrals, and lifetime value.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Dark Pattern (Deceptive UX)", "Microcopy", "A/B Testing (Design)"],
    },
    {
      id: "des-int-15",
      difficulty: "senior",
      tags: ["Optimistic UI", "Feedback", "System Status"],
      question: {
        fa: "«رابط خوش‌بینانه» (Optimistic UI) چگونه اصل اول نیلسن (شفافیت وضعیت سیستم) را ارتقا می‌دهد و چه ریسکی دارد؟",
        en: "How does Optimistic UI elevate perceived speed, and how must you handle failure states responsibly?",
      },
      quickAnswer: {
        fa: "در کارهای کم‌ریسک و پرتکرار (مثل لایک کردن یا افزودن به نشانک)، رابط کاربری بلافاصله تغییر را نشان می‌دهد پیش از آنکه پاسخ سرور برگردد تا سرعت آنی حس شود؛ اما اگر درخواست شبکه شکست بخورد، باید حالت را تمیز برگرداند و با پیام شفاف و دکمهٔ «تلاش مجدد» اطلاع دهد.",
        en: "For low-risk, high-confidence actions (liking, bookmarking, toggling a task), Optimistic UI updates immediately before the server responds—creating zero-latency feel—while rolling back cleanly with a retry toast if the request fails.",
      },
      steps: [
        {
          title: { fa: "هرگز روی تراکنش مالی یا حذف دائمی خوش‌بینانه عمل نکنید", en: "Never use Optimistic UI for payments or irreversible writes" },
          detail: {
            fa: "در پرداخت بانکی یا ثبت سفارش، نشان دادن موفقیت پیش از تایید سرور خطرناک است و اعتماد را می‌شکند.",
            en: "Wait for verified server confirmation on payments, bookings, and critical account changes.",
          },
        },
        {
          title: { fa: "مسیر بازگشت (Rollback) را از روز اول طراحی کنید", en: "Design the rollback state upfront" },
          detail: {
            fa: "اگر اینترنت قطع بود، به‌جای پاک کردن بی‌سر‌و‌صدای کار کاربر، ذخیرهٔ محلی یا هشدار واضح با دکمهٔ Retry نمایش دهید.",
            en: "If a network call fails, preserve user input and pair a gentle rollback with an explicit Retry action.",
          },
        },
      ],
      visual: "motion-easing-curves",
      vocab: ["Feedback & System Status", "Micro-interaction", "Error Prevention"],
    },
  ],
};
