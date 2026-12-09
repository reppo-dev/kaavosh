import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Design Questions Track 3/8: UX Research, Information Architecture & Usability (15 Qs: 5/5/5).
 * Consumed by: src/data/design/questions/index.ts & /domains/design/questions/ux-research-usability.
 */
export const uxResearchUsabilityTrack: InterviewField = {
  slug: "ux-research-usability",
  title: {
    fa: "پژوهش UX، معماری اطلاعات و تست کاربردپذیری",
    en: "UX Research, Information Architecture & Usability",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ مصاحبه کاربری، JTBD، پرسونای واقعی، مرتب‌سازی کارت، تست درختی، Heuristics و امتیاز SUS.",
    en: "15 practical questions on user interviews, JTBD, card sorting, tree testing, heuristics, biases, and SUS scoring.",
  },
  icon: "compass",
  accent: "cyan",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "des-ux-01",
      difficulty: "junior",
      tags: ["UX", "UI", "Research"],
      question: {
        fa: "تفاوت واقعی UX (تجربه کاربری) و UI (رابط کاربری) چیست و چرا یکی بدون دیگری ناقص است؟",
        en: "What is the real difference between UX and UI, and why does neither succeed alone?",
      },
      quickAnswer: {
        fa: "UX کل سفر، منطق، معماری اطلاعات و احساس کاربر در حل نیازش (از جست‌وجو تا پشتیبانی) است؛ UI نقطهٔ تماس بصری و تعاملی (دکمه‌ها، تایپوگرافی، رنگ و حرکت) است که آن تجربه را ملموس و لذت‌بخش می‌کند.",
        en: "UX encompasses the entire end-to-end journey, structure, and usefulness of solving a human need; UI is the visual and interactive surface (type, color, controls, motion) that brings that experience to life.",
      },
      steps: [
        {
          title: { fa: "قیاس رستوران را ببینید", en: "Think of a restaurant" },
          detail: {
            fa: "UI دکور میز، طراحی منو و چیدمان بشقاب است؛ UX کل تجربه از رزرو آسان و سرعت سرو تا کیفیت غذا و حس خروج است.",
            en: "UI is the table setting and menu typography; UX is the entire evening from easy booking to delicious food and warm farewell.",
          },
        },
        {
          title: { fa: "زیبایی، اعتماد و ادراک کاربردپذیری را بالا می‌برد", en: "Visual craft directly shapes perceived usability" },
          detail: {
            fa: "طبق اثر زیبایی-کاربردپذیری، رابط تمیز و خوانا (UI) باعث می‌شود کاربر با آرامش و خطای کمتر با منطق محصول (UX) تعامل کند.",
            en: "Clean UI hierarchy reduces friction and builds immediate trust in the underlying UX flow.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["User Experience (UX)", "User Research", "Information Architecture (IA)"],
    },
    {
      id: "des-ux-02",
      difficulty: "junior",
      tags: ["User Interviews", "Bias"],
      question: {
        fa: "چرا در مصاحبهٔ کاربری نباید بپرسیم «آیا اگر این قابلیت را بسازیم از آن استفاده می‌کنید؟»",
        en: "Why should you never ask ‘Would you use this feature if we built it?’ in a user interview?",
      },
      quickAnswer: {
        fa: "چون انسان‌ها از روی ادب بله می‌گویند و در پیش‌بینی رفتار آیندهٔ خود بسیار ناتوان‌اند! به‌جای سوال فرضی، باید دربارهٔ آخرین بارِ واقعی که با آن مشکل روبه‌رو شدند و کاری که واقعاً انجام دادند بپرسید.",
        en: "Because humans are polite and terrible at predicting future behavior. Instead of hypotheticals, ask about the last concrete time they faced the problem and what they actually did to work around it.",
      },
      steps: [
        {
          title: { fa: "دربارهٔ گذشتهٔ واقعی بپرسید نه آیندهٔ خیالی", en: "Anchor every question in concrete past behavior" },
          detail: {
            fa: "بپرسید: «آخرین باری که خواستید قبضتان را تقسیم کنید دقیقاً چه کردید و کجا اذیت شدید؟»",
            en: "Ask: ‘Walk me through the last time you tried to split a bill—where did you get stuck?’",
          },
        },
        {
          title: { fa: "در برابر «سوگیری تأیید» هوشیار باشید", en: "Guard against confirmation bias" },
          detail: {
            fa: "به‌دنبال شواهدی باشید که فرضیهٔ شما را رد می‌کند، نه تعریف‌هایی که فقط حس خوب می‌دهند.",
            en: "Actively listen for evidence that disproves your pet idea rather than cherry-picking polite praise.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["User Research", "Survivorship & Confirmation Bias", "Contextual Inquiry"],
    },
    {
      id: "des-ux-03",
      difficulty: "junior",
      tags: ["Usability Testing", "Think-Aloud"],
      question: {
        fa: "در یک جلسهٔ «تست کاربردپذیری» (Usability Testing) با پروتکل Think-Aloud، مهم‌ترین وظیفهٔ پژوهشگر چیست؟",
        en: "During a Think-Aloud usability test, what is the facilitator's most important job?",
      },
      quickAnswer: {
        fa: "دادن یک سناریوی واقعی بدون راهنمایی، دعوت کاربر به بلند فکر کردن، و سپس «سکوت و مشاهدهٔ بی‌طرفانه»؛ هر بار که طراح دخالت کند و بگوید «روی آن دکمه بزن»، ارزشمندترین یافتهٔ تست را نابود کرده است!",
        en: "Give a realistic task without hints, invite the participant to narrate their thoughts aloud, and stay quietly neutral—every time a designer rescues a stuck user, they destroy the test's most valuable signal.",
      },
      steps: [
        {
          title: { fa: "تأکید کنید که نرم‌افزار در حال آزمون است نه کاربر", en: "Reassure users you are testing the design, not them" },
          detail: {
            fa: "اگر کاربر احساس کند نمره می‌گیرد، از اشتباه کردن می‌ترسد و واکنش طبیعی نشان نمی‌دهد.",
            en: "Opening with ‘there are no wrong clicks—we are testing our prototype’ removes test anxiety.",
          },
        },
        {
          title: { fa: "در برابر سوال کاربر، سوال را برگردانید", en: "Bounce questions back neutrally" },
          detail: {
            fa: "وقتی کاربر پرسید «این دکمه چه کار می‌کند؟» بپرسید «شما انتظار دارید با کلیک روی آن چه اتفاقی بیفتد؟»",
            en: "When asked ‘What does this do?’, reply gently: ‘What would you expect to happen if you clicked it?’",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Usability Testing", "Think-Aloud Protocol", "Mental Model"],
    },
    {
      id: "des-ux-04",
      difficulty: "junior",
      tags: ["Persona", "JTBD"],
      question: {
        fa: "تفاوت «پرسونای کاربری» (User Persona) با چارچوب «Jobs To Be Done» (JTBD) چیست؟",
        en: "How does a User Persona differ from Jobs To Be Done (JTBD), and why do strong teams combine them?",
      },
      quickAnswer: {
        fa: "پرسونا بر «چه کسی» (الگوهای رفتاری، زمینه و محدودیت‌های کاربر) تمرکز می‌کند؛ JTBD بر «چه وظیفه‌ای و در چه موقعیتی» کاربر محصول را استخدام می‌کند تا از یک وضعیت به نتیجهٔ مطلوب برسد.",
        en: "Personas clarify who the user is (context, constraints, behaviors), while JTBD pinpoints the exact situational progress a user hires your product to achieve.",
      },
      steps: [
        {
          title: { fa: "از پرسوناهای تخیلی و کلیشه‌ای پرهیز کنید", en: "Avoid fictional demographic fluff" },
          detail: {
            fa: "اینکه کاربر «قهوه لاته دوست دارد و سگ دارد» به طراحی کمک نمی‌کند؛ انگیزه، محدودیت زمانی و سطح مهارت فنی مهم است.",
            en: "Skip arbitrary age/hobby trivia—document real goals, frustrations, workflows, and environmental constraints.",
          },
        },
        {
          title: { fa: "فرمول JTBD را دقیق بنویسید", en: "Write crisp JTBD statements" },
          detail: {
            fa: "«وقتی [موقعیت] پیش می‌آید، می‌خواهم [انگیزه] تا بتوانم [نتیجهٔ مطلوب]»؛ این جمله مستقیم اولویت قابلیت‌ها را روشن می‌کند.",
            en: "‘When [situation], I want to [motivation], so I can [outcome]’ immediately clarifies what to build.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["User Persona", "Jobs To Be Done (JTBD)", "User Research"],
    },
    {
      id: "des-ux-05",
      difficulty: "junior",
      tags: ["Mental Model", "IA"],
      question: {
        fa: "«مدل ذهنی» (Mental Model) کاربر چیست و وقتی با ساختار محصول ما ناهماهنگ باشد چه اتفاقی می‌افتد؟",
        en: "What is a user's Mental Model, and what happens when your product structure clashes with it?",
      },
      quickAnswer: {
        fa: "مدل ذهنی تصویری است که کاربر از پیش در ذهنش دربارهٔ نحوهٔ کار کردن یک سیستم دارد؛ وقتی ساختار داخلی شرکت یا اصطلاحات فنی تیم را به جای مدل ذهنی کاربر در منو می‌گذاریم، کاربر گم می‌شود و محصول را رها می‌کند.",
        en: "A mental model is how a user already believes a system works based on past experience. Exposing internal company org charts or jargon instead of matching their model causes immediate confusion and abandonment.",
      },
      steps: [
        {
          title: { fa: "واژگان واقعی کاربران را در منوها بگذارید", en: "Mirror the user's vocabulary in navigation" },
          detail: {
            fa: "اگر کاربران به بخشی می‌گویند «صورت‌حساب»، نامش را در منو «ماژول تسویهٔ مالی» نگذارید.",
            en: "If customers say ‘Invoices’, don't hide it under an internal label like ‘Ledger Settlements’.",
          },
        },
        {
          title: { fa: "از الگوهای آشنا بهره ببرید", en: "Lean on familiar interaction patterns" },
          detail: {
            fa: "نوآوری را برای حل مسئلهٔ اصلی نگه دارید، نه برای اختراع دوبارهٔ جای سبد خرید یا جست‌وجو.",
            en: "Save novelty for core value—keep search, cart, and settings right where mental models expect them.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Mental Model", "Information Architecture (IA)", "Jakob's Law"],
    },

    /* ── Mid (5) ── */
    {
      id: "des-ux-06",
      difficulty: "mid",
      tags: ["Card Sorting", "Tree Testing"],
      question: {
        fa: "چه تفاوتی بین «مرتب‌سازی کارت» (Card Sorting) و «تست درختی» (Tree Testing) وجود دارد و به چه ترتیبی اجرا می‌شوند؟",
        en: "How do Card Sorting and Tree Testing differ, and in what order should you run them?",
      },
      quickAnswer: {
        fa: "اول مرتب‌سازی کارت اجرا می‌شود تا بفهمیم کاربران چگونه آیتم‌ها را در ذهن خود دسته‌بندی و نام‌گذاری می‌کنند (تولید ساختار)؛ سپس تست درختی روی یک درخت متنی ساده اجرا می‌شود تا بسنجیم آیا کاربران واقعاً می‌توانند هدف را در آن منو پیدا کنند (راستی‌آزمایی ساختار).",
        en: "Run Card Sorting first to discover how users naturally group and label topics (generative), then run Tree Testing on a plain text hierarchy to verify whether people can actually find targets inside your new menu (evaluative).",
      },
      steps: [
        {
          title: { fa: "مرتب‌سازی باز برای ساختار نو، بسته برای ساختار ثابت", en: "Open sort for discovery, closed sort for fixed tiers" },
          detail: {
            fa: "در Open Card Sorting کاربران خودشان نام دسته‌ها را می‌نویسند و غنی‌ترین بینش را دربارهٔ واژگان طبیعی می‌دهند.",
            en: "Open card sorting lets participants invent category names, exposing authentic user language.",
          },
        },
        {
          title: { fa: "تست درختی پیش از طراحی بصری هزینه را صفر می‌کند", en: "Tree-test before drawing a single UI pixel" },
          detail: {
            fa: "اگر کاربر در درخت متنی ساده نتواند «لغو اشتراک» را پیدا کند، رنگ و آیکون زیبا هم نجاتش نمی‌دهد.",
            en: "If users fail to find ‘Cancel plan’ in a bare text tree, visual polish won't fix broken IA.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Card Sorting", "Tree Testing", "Information Architecture (IA)"],
    },
    {
      id: "des-ux-07",
      difficulty: "mid",
      tags: ["Heuristic Evaluation", "Audit"],
      question: {
        fa: "«ارزیابی اکتشافی» (Heuristic Evaluation) چه مزیتی دارد و چرا جایگزین کامل تست با کاربر واقعی نیست؟",
        en: "When is Heuristic Evaluation most valuable, and why can't it completely replace real user testing?",
      },
      quickAnswer: {
        fa: "ارزیابی اکتشافی توسط ۳ تا ۵ متخصص بر پایهٔ ۱۰ اصل نیلسن، خیلی سریع و ارزان مشکلات بدیهی (نبود بازخورد، ناسازگاری، خطاهای قابل پیشگیری) را پیش از تست کاربری شکار می‌کند؛ اما متخصصان هرگز نمی‌توانند تمام رفتارهای غیرمنتظره و بستر واقعی کاربران نهایی را حدس بزنند.",
        en: "Having 3–5 evaluators audit a UI against Nielsen's 10 heuristics cheaply catches obvious usability flaws before user sessions, but experts can't predict every real-world user misconception or domain edge case.",
      },
      steps: [
        {
          title: { fa: "ابتدا با Heuristics خطاهای واضح را پاک کنید", en: "Sweep low-hanging issues with heuristics first" },
          detail: {
            fa: "وقت گران‌بهای کاربران تست را صرف کشف دکمهٔ خراب یا پیام خطای نامفهوم نکنید.",
            en: "Fix obvious visibility and consistency flaws before recruiting real participants so sessions uncover deeper insights.",
          },
        },
        {
          title: { fa: "هر یافته را با شدت (۱ تا ۴) اولویت‌بندی کنید", en: "Assign severity scores (1–4) to findings" },
          detail: {
            fa: "تفکیک «اشکال فاجعه‌بار مانع خرید» از «اصلاح آرایشی جزئی» تصمیم‌گیری تیم مهندسی را فوری می‌کند.",
            en: "Separating task-blocking severity-4 defects from cosmetic tweaks keeps sprints focused.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Heuristic Evaluation", "Usability Testing", "Feedback & System Status"],
    },
    {
      id: "des-ux-08",
      difficulty: "mid",
      tags: ["Journey Map", "Service Blueprint"],
      question: {
        fa: "تفاوت «نقشهٔ سفر کاربر» (User Journey Map) و «بلوپرینت خدمت» (Service Blueprint) چیست؟",
        en: "What is the key difference between a User Journey Map and a Service Blueprint?",
      },
      quickAnswer: {
        fa: "نقشهٔ سفر داستان را صرفاً از چشم کاربر (مراحل، احساسات، نقاط درد و کانال‌ها) روایت می‌کند؛ بلوپرینت خدمت لایه‌ای زیر آن باز می‌کند و نشان می‌دهد پشت صحنه چه کارکنان، سیستم‌ها و فرآیندهایی باید هماهنگ شوند تا آن تجربه رقم بخورد.",
        en: "A User Journey Map visualizes the frontstage experience solely through the customer's eyes; a Service Blueprint adds backstage actions, employee workflows, and backend systems beneath the line of visibility.",
      },
      steps: [
        {
          title: { fa: "از خط دید (Line of Visibility) برای همسوسازی تیم‌ها استفاده کنید", en: "Use the Line of Visibility to align silos" },
          detail: {
            fa: "بسیاری از باگ‌های UX (مثل تأخیر ۳ روزهٔ عودت وجه) نه در رابط کاربری بلکه در ناهماهنگی تیم مالی پشت‌صحنه ریشه دارد.",
            en: "Many painful UX drops—like slow refund approvals—stem from backstage operational bottlenecks, not UI screens.",
          },
        },
        {
          title: { fa: "هر دو نقشه را زنده و متصل به پژوهش نگه دارید", en: "Ground both maps in real research evidence" },
          detail: {
            fa: "نقل‌قول واقعی کاربران و داده‌های تیکت پشتیبانی روی هر مرحله، نقشه را از پوستر تزئینی به ابزار تصمیم تبدیل می‌کند.",
            en: "Attaching real support ticket rates and user quotes turns maps into living decision tools.",
          },
        },
      ],
      visual: "gestalt-principles",
      vocab: ["User Journey Map", "Service Blueprint", "User Experience (UX)"],
    },
    {
      id: "des-ux-09",
      difficulty: "mid",
      tags: ["Contextual Inquiry", "Field Research"],
      question: {
        fa: "چرا «مشاهده در بستر واقعی» (Contextual Inquiry) نکاتی را فاش می‌کند که در مصاحبهٔ اتاق جلسه هرگز نمی‌شنوید؟",
        en: "Why does Contextual Inquiry uncover truths that conference-room interviews almost always miss?",
      },
      quickAnswer: {
        fa: "چون مردم کارهای روزمره‌شان را عادی فرض می‌کنند و یادشان می‌رود بگویند! وقتی کنار پرستار، صندوقدار یا انباردار می‌نشینید، برچسب‌های زرد چسبانده‌شده روی مانیتور، شلوغی محیط، کار با یک دست و فایل‌های اکسل مخفی را با چشم خودتان می‌بینید.",
        en: "People forget tacit habits they do on autopilot. Observing them in their real environment reveals sticky notes taped to monitors, glare, interruptions, one-handed use, and shadow Excel workarounds.",
      },
      steps: [
        {
          title: { fa: "نقش شاگرد کنجکاو را بگیرید", en: "Adopt the master-apprentice stance" },
          detail: {
            fa: "به‌جای پرسشنامهٔ خشک، هنگام کار واقعی بپرسید: «چرا الان این عدد را توی دفترچه یادداشت کردید؟»",
            en: "Watch live workflows and ask in the moment: ‘What made you copy that ID into a notepad just now?’",
          },
        },
        {
          title: { fa: "به میان‌بُرها و ابزارهای جانبی توجه کنید", en: "Hunt for workarounds and artifacts" },
          detail: {
            fa: "هر برگهٔ کاغذ یا فایل اکسل کنار نرم‌افزار، دقیقاً نشانهٔ یک نیاز حل‌نشده در طراحی محصول شماست.",
            en: "Every sticky note or side spreadsheet beside your software marks an unmet product opportunity.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Contextual Inquiry", "User Research", "Mental Model"],
    },
    {
      id: "des-ux-10",
      difficulty: "mid",
      tags: ["SUS", "Metrics"],
      question: {
        fa: "مقیاس کاربردپذیری سیستم (SUS) چیست و عدد ۶۸ در آن چه معنایی دارد؟",
        en: "What is the System Usability Scale (SUS), and what does the benchmark score of 68 mean?",
      },
      quickAnswer: {
        fa: "SUS یک پرسشنامهٔ استاندارد ۱۰سوالی بسیار سریع است که پس از تست کاربردپذیری از کاربر گرفته می‌شود و امتیازی بین ۰ تا ۱۰۰ (نه درصد!) می‌دهد؛ میانگین جهانی در هزاران مطالعه ۶۸ است—بالای ۸۰ عالی و زیر ۵۰ نشانهٔ بحران جدی UX است.",
        en: "SUS is a fast, validated 10-item post-test questionnaire yielding a 0–100 composite score (not a percentage). Across thousands of studies, 68 is average, 80+ is strong, and below 50 signals urgent usability debt.",
      },
      steps: [
        {
          title: { fa: "SUS را در کنار نرخ موفقیت تسک بخوانید", en: "Pair SUS with objective Task Success Rate" },
          detail: {
            fa: "SUS حس ذهنی کاربر از سادگی را می‌سنجد، اما Task Success Rate نشان می‌دهد آیا واقعاً کار را درست به پایان رساند یا نه.",
            en: "SUS captures perceived ease while Task Success Rate proves whether users actually completed the goal.",
          },
        },
        {
          title: { fa: "روند نسخه به نسخه را ردیابی کنید", en: "Track SUS across major releases" },
          detail: {
            fa: "رشد امتیاز SUS از ۶۱ به ۷۹ پس از بازطراحی، محکم‌ترین سند کمی ارزش کار تیم UX برای مدیران است.",
            en: "Tracking a jump from 61 to 79 post-redesign gives executives concrete proof of UX ROI.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["System Usability Scale (SUS)", "Task Success Rate", "Usability Testing"],
    },

    /* ── Senior (5) ── */
    {
      id: "des-ux-11",
      difficulty: "senior",
      tags: ["Sample Size", "Usability"],
      question: {
        fa: "آیا واقعاً «تست با ۵ کاربر» برای همهٔ پروژه‌ها کافی است؟ چه زمانی ۵ نفر گمراه‌کننده می‌شود؟",
        en: "Is ‘testing with 5 users’ really enough for every project—and when does n=5 fail?",
      },
      quickAnswer: {
        fa: "قاعدهٔ ۵ کاربر نیلسن فقط برای تست کاربردپذیری کیفی یک گروه همگن از کاربران و یک جریان مشخص صادق است (حدود ۸۰٪ مشکلات بزرگ را لو می‌دهد)؛ اما برای سنجش کمی (نرخ تبدیل، SUS دقیق)، محصولات چندگروهی (خریدار و فروشنده) یا سیستم‌های حساس پزشکی، نمونهٔ بزرگ‌تر و تفکیک‌شده ضروری است.",
        en: "Nielsen's 5-user rule applies strictly to qualitative usability discovery within one homogeneous persona and flow. Quantitative benchmarks, multi-role products (buyers vs admins), or safety-critical flows require segmented and larger samples.",
      },
      steps: [
        {
          title: { fa: "۳ دور تست با ۵ نفر بهتر از ۱ دور با ۱۵ نفر است", en: "Prefer 3 iterative rounds of 5 over 1 round of 15" },
          detail: {
            fa: "بعد از ۵ کاربر اول مشکلات را اصلاح کنید و نسخهٔ بهبودیافته را با ۵ کاربر جدید بسنجید.",
            en: "Fix the glaring blockers after 5 sessions, then validate your fixes with the next 5 participants.",
          },
        },
        {
          title: { fa: "برای هر پرسونا یا نقش مجزا نمونهٔ جدا بگیرید", en: "Recruit per distinct user segment" },
          detail: {
            fa: "۵ پزشک و ۵ بیمار، دو گروه ۵نفرهٔ جدا هستند نه یک گروه ۱۰نفرهٔ یکدست.",
            en: "Five clinicians and five patients are two separate 5-user cohorts, not one unified sample.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Usability Testing", "Task Success Rate", "Survivorship & Confirmation Bias"],
    },
    {
      id: "des-ux-12",
      difficulty: "senior",
      tags: ["A/B Testing", "Ethics", "Dark Patterns"],
      question: {
        fa: "تست A/B چه چیزی را نشان می‌دهد و چه چیزی را هرگز نمی‌تواند توضیح دهد—و چگونه از افتادن در دام Dark Pattern جلوگیری کنیم؟",
        en: "What can A/B Testing prove versus what can it never explain—and how do guardrails stop Dark Patterns?",
      },
      quickAnswer: {
        fa: "تست A/B می‌گوید «کدام نسخه بیشتر کلیک خورد» (چه شد)، اما هرگز نمی‌گوید «چرا» یا آیا کاربر با حس فریب‌خوردگی کلیک کرد! بدون شاخص‌های نگهبان (نرخ ریزش، لغو، تیکت پشتیبانی)، بهینه‌سازی کورکورانهٔ کلیک کوتاه‌مدت به الگوهای فریبکارانه و نابودی برند ختم می‌شود.",
        en: "A/B tests tell you which variant converted higher (what), never why—or whether users felt tricked. Without guardrail metrics (churn, refunds, support tickets), blind conversion optimization breeds Dark Patterns that erode long-term trust.",
      },
      steps: [
        {
          title: { fa: "پژوهش کیفی را با تست A/B جفت کنید", en: "Pair qualitative research with quantitative A/B tests" },
          detail: {
            fa: "با مصاحبه و تست کاربردپذیری فرضیه‌های پرارزش بسازید و سپس اثر واقعی آن‌ها را با A/B بسنجید.",
            en: "Use qualitative insights to form strong hypotheses, then validate magnitude at scale via A/B.",
          },
        },
        {
          title: { fa: "شاخص نگهبان اعتماد را الزامی کنید", en: "Define trust guardrail metrics upfront" },
          detail: {
            fa: "آزمایشی که ثبت‌نام را ۵٪ بالا ببرد اما لغو اشتراک و تماس پشتیبانی را ۲۰٪ زیاد کند، شکست‌خورده است.",
            en: "A variant lifting signups +5% while spiking cancellations or complaints +20% is an outright failure.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["A/B Testing (Design)", "Dark Pattern (Deceptive UX)", "User Research"],
    },
    {
      id: "des-ux-13",
      difficulty: "senior",
      tags: ["Survivorship Bias", "Analytics"],
      question: {
        fa: "«سوگیری بازماندگان» (Survivorship Bias) در پژوهش محصول چگونه باعث تصمیم‌های اشتباه می‌شود؟",
        en: "How does Survivorship Bias distort product research and analytics?",
      },
      quickAnswer: {
        fa: "وقتی فقط از کاربران فعال و وفادار فعلی نظرسنجی می‌کنیم و نظر هزاران نفری را که در همان دقیقهٔ اول ورود محصول را بستند و رفتند نمی‌شنویم، بزرگ‌ترین موانع رشد و آنبوردینگ را کاملاً از دست می‌دهیم.",
        en: "Surveying only active, loyal customers ignores the silent majority who bounced during onboarding or churned—blinding the team to the exact friction blocking growth.",
      },
      steps: [
        {
          title: { fa: "کاربران ریزش‌کرده و تازه‌واردها را هم جذب مصاحبه کنید", en: "Recruit churned users and first-time visitors" },
          detail: {
            fa: "مصاحبه با ۵ نفری که هفتهٔ پیش اشتراک را لغو کردند اغلب از ۵۰ نظرسنجی کاربران راضی آموزنده‌تر است.",
            en: "Five interviews with recently churned signups often reveal more than fifty surveys of happy power users.",
          },
        },
        {
          title: { fa: "قیف خروج را کنار بازخورد کیفی ببینید", en: "Triangulate funnel drop-offs with field observation" },
          detail: {
            fa: "دقیقاً روی مرحله‌ای که بیشترین ریزش عددی دارد، تست کاربردپذیری با کاربران کاملاً جدید بگذارید.",
            en: "Run fresh-user usability sessions specifically targeting your steepest funnel drop-off step.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Survivorship & Confirmation Bias", "Onboarding Flow", "Task Success Rate"],
    },
    {
      id: "des-ux-14",
      difficulty: "senior",
      tags: ["IA", "Breadcrumbs", "Navigation"],
      question: {
        fa: "در یک دانشنامه یا فروشگاه چندحوزه‌ای بزرگ، چگونه میان «ساختار پهن و کم‌عمق» (Flat IA) و «ساختار عمیق» تعادل برقرار کنیم؟",
        en: "In a large multi-domain encyclopedia or catalog, how do you balance a flat vs deep Information Architecture?",
      },
      quickAnswer: {
        fa: "معماری خیلی عمیق کاربر را در ۵ لایه کلیک دفن می‌کند و معماری خیلی پهن با ۴۰ گزینهٔ هم‌زمان او را دچار فلج تصمیم (قانون هیک) می‌کند؛ راه‌حل طلایی ۲ تا ۳ لایهٔ شفاف با ۵ تا ۷ دستهٔ متمایز، جست‌وجوی سریع و نوار مسیر (Breadcrumb) است.",
        en: "Overly deep trees bury content behind 5+ clicks, while ultra-flat menus trigger Hick's Law overload. The sweet spot is 2–3 clear levels of 5–7 distinct categories backed by fast search and persistent breadcrumbs.",
      },
      steps: [
        {
          title: { fa: "همپوشانی دسته‌ها را حذف کنید (MECE)", en: "Keep top-level categories mutually exclusive" },
          detail: {
            fa: "اگر کاربر نداند یک موضوع زیر «ابزارها» است یا «امکانات»، هر دو برچسب مبهم‌اند و باید بازنویسی شوند.",
            en: "If users hesitate between ‘Tools’ and ‘Features’, the taxonomy overlaps and needs sharper nouns.",
          },
        },
        {
          title: { fa: "مسیرهای موازی (جست‌وجو، فیلتر، Breadcrumb) بسازید", en: "Support both browsers and searchers" },
          detail: {
            fa: "کاربران تازه از مرور دسته‌ها و Breadcrumb کمک می‌گیرند و کاربران حرفه‌ای مستقیم سراغ جست‌وجوی فوری می‌روند.",
            en: "Newcomers explore via categories and breadcrumbs; returning users jump straight via instant search.",
          },
        },
      ],
      visual: "ux-laws-fitts-hick",
      vocab: ["Information Architecture (IA)", "Breadcrumb Navigation", "Hick's Law"],
    },
    {
      id: "des-ux-15",
      difficulty: "senior",
      tags: ["Design Critique", "Research Ops"],
      question: {
        fa: "چگونه یک جلسهٔ «نقد طراحی» (Design Critique) را طوری هدایت کنیم که از جدال سلیقه‌ای به بهبود واقعی UX تبدیل شود؟",
        en: "How do you run a Design Critique so it improves real UX outcomes instead of devolving into personal taste debates?",
      },
      quickAnswer: {
        fa: "ارائه‌دهنده در ۲ دقیقه اول باید سه چیز را روشن کند: ۱) مسئله و هدف کاربر چیست، ۲) طرح در چه مرحله‌ای است (وایرفریم یا نهایی) و ۳) دقیقاً روی چه تصمیمی بازخورد می‌خواهد—و منتقدان به‌جای «رنگش را دوست ندارم» سوال‌های مبتنی بر هدف کاربر بپرسند.",
        en: "The presenter sets a 2-minute frame—user goal, fidelity stage, and exact feedback requested—and reviewers phrase critiques as user-centered questions (‘Will a first-time buyer spot shipping costs?’) rather than personal taste.",
      },
      steps: [
        {
          title: { fa: "پیشنهاد راه‌حل عجولانه ندهید؛ اول مشکل را نام ببرید", en: "Diagnose the problem before prescribing a fix" },
          detail: {
            fa: "به‌جای «این دکمه را سبز کن»، بگویید «چون دکمهٔ انصراف همرنگ تأیید است، احتمال خطای کاربر بالاست».",
            en: "Replace ‘Make that button green’ with ‘Cancel and Confirm carry identical weight, risking misclicks.’",
          },
        },
        {
          title: { fa: "بینش‌های پژوهش را داور نهایی قرار دهید", en: "Let user evidence break ties" },
          detail: {
            fa: "وقتی دو نظر حرفه‌ای برابرند، یک تست کاربردپذیری سریع روی پروتوتایپ خیلی بهتر از نظر بلندترین صدای جلسه تصمیم می‌گیرد.",
            en: "When strong opinions deadlock, settle the bet with a quick 5-user prototype test instead of rank.",
          },
        },
      ],
      visual: "visual-hierarchy",
      vocab: ["Design Critique", "Wireframe (Lo-Fi vs Hi-Fi)", "Prototype"],
    },
  ],
};
