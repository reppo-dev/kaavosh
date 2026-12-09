import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 3/6: Interaction & UI Patterns (18) + Design Systems & Tokens (18) = 36 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsInteractionSystems: GlossaryTerm[] = [
  /* ── Interaction & UI Patterns (18) ── */
  {
    term: "Affordance",
    fa: "نشانهٔ کاربری (افوردنس)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "ویژگی ذاتی و رابطه‌ای میان یک شیء و توانایی کاربر که مشخص می‌کند با آن چه کارهایی ممکن است (دسته برای کشیدن، دکمه برای فشار دادن، اسلایدر برای کشیدن).",
      en: "The actionable relationship between an object's properties and a person's capabilities—what actions are physically or digitally possible with it.",
    },
    analogy: {
      fa: "صندلی امکان «نشستن» می‌دهد و قیچی امکان «بریدن»؛ در UI، فیلد متنی امکان «تایپ کردن» می‌دهد.",
      en: "A handle affords pulling; a flat plate affords pushing; an input box affords typing.",
    },
    inConversation: {
      fa: "«کاربران متوجه نشدند این کارت قابل کشیدن (Drag) است چون هیچ نشانهٔ واضحی نداشت.»",
      en: "“Users missed that rows were draggable because the list lacked clear visual affordance.”",
    },
    related: ["Signifier", "Mental Model", "Skeuomorphism vs Flat Design"],
  },
  {
    term: "Signifier",
    fa: "نشانگر تعامل (سیگنیفایر)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "نشانهٔ دیداری، متنی یا صوتی (مثل خط زیر لینک، آیکون ۶ نقطهٔ دستگیره، برچسب «بکشید» روی در) که به کاربر اطلاع می‌دهد عمل مورد نظر دقیقاً «کجا» و «چطور» انجام می‌شود.",
      en: "A perceivable cue (underline, chevron, grip dots, 'Push' label) communicating where and how to perform an available action.",
    },
    analogy: {
      fa: "درِ شیشه‌ای افوردنس بازشدن دارد، اما برچسب «هل بده» روی آن سیگنیفایر است که جلوی برخورد به شیشه را می‌گیرد!",
      en: "A glass door affords opening; the 'PUSH' plate is the signifier saving you from pulling it awkwardly.",
    },
    inConversation: {
      fa: "«طراحی فلتِ افراطی سیگنیفایر دکمه‌ها را حذف کرده بود؛ با افزودن حاشیه و حالت هاور، کلیک‌ها ۴۰٪ بیشتر شد.»",
      en: "“Ultra-flat UI erased button signifiers—restoring subtle borders and hover states lifted clicks.”",
    },
    related: ["Affordance", "Feedback & System Status", "Skeuomorphism vs Flat Design"],
  },
  {
    term: "Fitts's Law",
    fa: "قانون فیتس (اندازه و فاصلهٔ هدف)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "قانون ریاضی تعامل انسان و رایانه که می‌گوید زمان رسیدن به یک دکمه به نسبت «فاصله» تا آن و «اندازهٔ» آن وابسته است: دکمه‌های مهم باید بزرگ‌تر و نزدیک‌تر به انگشت شست یا نشانگر باشند.",
      en: "A predictive ergonomics law stating that the time to hit a target depends on its distance and size—key actions should be generous and close to natural hand reach.",
    },
    analogy: {
      fa: "پدال ترمز خودرو از پدال گاز پهن‌تر و درست زیر پاست تا در لحظهٔ بحرانی بی‌خطا لمس شود.",
      en: "A car's brake pedal is wider and closer than auxiliary switches so you never miss it under pressure.",
    },
    inConversation: {
      fa: "«طبق قانون فیتس، دکمهٔ اصلی خرید در موبایل را تمام‌عرض و در نوار پایین (منطقهٔ شست) قرار دادیم.»",
      en: "“By Fitts's Law, placing the primary mobile CTA full-width in the bottom thumb zone speeds completion.”",
    },
    related: ["Touch Target Size", "Hick's Law", "Ergonomics (Human Factors)"],
  },
  {
    term: "Hick's Law",
    fa: "قانون هیک (تعداد گزینه‌ها و زمان تصمیم)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "هرچه تعداد و پیچیدگی گزینه‌های پیش روی کاربر افزایش یابد، زمان تصمیم‌گیری او به‌شکل لگاریتمی بیشتر می‌شود—و در حالت افراطی به فلج انتخاب و ترک صفحه می‌انجامد.",
      en: "Decision time increases logarithmically with the number and complexity of choices—making curated options and progressive disclosure far faster to act on.",
    },
    analogy: {
      fa: "انتخاب شام از منوی ۵ صفحه‌ایِ ۹۰ غذایی بسیار سخت‌تر و پراسترس‌تر از یک منوی مرتب با ۴ دسته و ۵ غذای شاخص است.",
      en: "Ordering from a 90-item diner binder takes far longer than choosing from five curated dishes.",
    },
    inConversation: {
      fa: "«برای احترام به قانون هیک، منوی بالا را به ۵ لینک اصلی محدود کردیم و بقیه را در دایرکتوری دسته‌بندی کردیم.»",
      en: "“Applying Hick's Law, we trimmed the top nav from twelve links down to five clear categories.”",
    },
    related: ["Progressive Disclosure", "Cognitive Load", "Miller's Law"],
  },
  {
    term: "Jakob's Law",
    fa: "قانون یاکوب (الگوهای آشنا)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "کاربران بیشتر وقت خود را در سایت‌ها و اپ‌های «دیگر» می‌گذرانند؛ بنابراین انتظار دارند محصول شما نیز مثل همان الگوهای آشنا (سبد خرید بالا، جست‌وجو با Ctrl+K، لوگو برای خانه) عمل کند.",
      en: "Users spend most of their time on OTHER websites, so they prefer your site to work the same familiar way rather than reinventing basic controls.",
    },
    analogy: {
      fa: "هیچ خودروسازی فرمان و پدال ترمز را به صرف «خلاقیت» در صندوق عقب یا جای عجیب نمی‌گذارد!",
      en: "No carmaker puts the steering wheel in the back seat just to look innovative.",
    },
    inConversation: {
      fa: "«طبق قانون یاکوب، خلاقیت را در محتوا و تصویرسازی خرج می‌کنیم نه در جابه‌جا کردن جای دکمهٔ بستن پنجره.»",
      en: "“Jakob's Law reminds us to innovate on core value, not on basic navigation conventions.”",
    },
    related: ["Mental Model", "Affordance", "Design System"],
  },
  {
    term: "Miller's Law",
    fa: "قانون میلر (تکه‌تکه‌کردن حافظه)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "حافظهٔ کاری انسان در هر لحظه فقط حدود ۷ (به علاوه/منهای ۲) قطعه اطلاعات را نگه می‌دارد؛ بنابراین دسته‌بندی و تکه‌تکه کردن (Chunking) اطلاعات مثل شماره کارت ۴رقمی ۴رقمی، درک را به‌شدت آسان می‌کند.",
      en: "Working memory holds roughly 7 (±2) chunks at once—which is why chunking long data (like grouping card digits in fours) dramatically boosts comprehension.",
    },
    analogy: {
      fa: "حفظ کردن `۰۹۱۲۳۴۵۶۷۸۹` سخت است اما `۰۹۱۲ ۳۴۵ ۶۷۸۹` ظرف دو ثانیه در ذهن می‌نشیند.",
      en: "Reading `4158902311` blurs together, while `415-890-2311` is effortless to scan and verify.",
    },
    inConversation: {
      fa: "«فرم طولانی ۱۲ فیلدی را به ۳ گروه ۴تایی با تیتر مشخص تقسیم (Chunk) کردیم.»",
      en: "“Chunking the 12-field checkout into three labeled steps reduced cognitive fatigue.”",
    },
    related: ["Cognitive Load", "Hick's Law", "Progressive Disclosure"],
  },
  {
    term: "Progressive Disclosure",
    fa: "افشای تدریجی اطلاعات",
    category: "interaction-ui-patterns",
    definition: {
      fa: "نمایش تنها اطلاعات و ابزارهای ضروری در لحظهٔ اول و پنهان نگه‌داشتن گزینه‌های پیشرفته یا جزئیات عمیق در لایهٔ بعدی (مثل آکاردئون، دکمهٔ «تنظیمات پیشرفته» یا کارت قابل‌بازشدن).",
      en: "Showing only essential controls upfront while tucking secondary or advanced options behind an intentional click—keeping beginners calm without handicapping experts.",
    },
    analogy: {
      fa: "مثل کاپوت خودرو: داشبورد فقط سرعت و سوخت را نشان می‌دهد و تنظیمات موتور زیر کاپوت آماده است.",
      en: "Like a car dashboard showing speed and fuel while keeping diagnostic gauges tucked under the hood.",
    },
    inConversation: {
      fa: "«پاسخ ۳۰ ثانیه‌ای بالا باز است و گام‌های تفصیلی با افشای تدریجی پایین‌تر باز می‌شوند.»",
      en: "“Progressive disclosure keeps the initial view clean while letting power users expand full details.”",
    },
    related: ["Hick's Law", "Cognitive Load", "Miller's Law"],
  },
  {
    term: "Micro-interaction",
    fa: "ریزتعامل (میکرواینتراکشن)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "یک لحظهٔ تعاملی کوچک و هدفمند (مثل تیک خوردن دکمهٔ کپی، لرزش ظریف رمز اشتباه، یا کشیدن صفحه برای تازه‌سازی) که حس زنده بودن، پاسخ‌گویی و ظرافت به محصول می‌دهد.",
      en: "A small, single-purpose interactive moment—a copy checkmark, pull-to-refresh bounce, or toggle snap—that communicates status and makes software feel alive.",
    },
    analogy: {
      fa: "مثل صدای «کلیک» رضایت‌بخش بسته شدن درِ یک خودروی باکیفیت.",
      en: "Like the crisp tactile click of a well-engineered camera shutter.",
    },
    inConversation: {
      fa: "«یک ریزتعامل ۲۰۰ میلی‌ثانیه‌ای روی دکمهٔ کپی کافی بود تا کاربر مطمئن شود متن ذخیره شده است.»",
      en: "“A 200ms checkmark micro-interaction reassured users instantly that the link was copied.”",
    },
    related: ["Feedback & System Status", "Spring Physics (Motion)", "Tactile Feedback"],
  },
  {
    term: "Feedback & System Status",
    fa: "بازخورد و شفافیت وضعیت سیستم",
    category: "interaction-ui-patterns",
    definition: {
      fa: "نخستین اصل کاربردپذیری نیلسن: سیستم باید پس از هر عمل کاربر، در زمان معقول و به زبان واضح اعلام کند چه اتفاقی در حال افتادن است (در حال ذخیره، ارسال شد، خطا رخ داد).",
      en: "Nielsen's #1 usability heuristic: always inform the user promptly about what the system is doing—loading, saving, succeeded, or why something failed.",
    },
    analogy: {
      fa: "مثل روشن شدن چراغ دکمهٔ آسانسور؛ بدون آن، آدم‌ها ۱۰ بار پشت سر هم دکمه را می‌کوبند!",
      en: "Like an elevator button lighting up—without immediate feedback, people mash it endlessly.",
    },
    inConversation: {
      fa: "«روی دکمهٔ پرداخت حالت Loading گذاشتیم تا کاربر در تاخیر ۲ ثانیه‌ای بانک دوباره کلیک نکند.»",
      en: "“Disabling the submit button with an inline spinner gives clear system-status feedback.”",
    },
    related: ["Heuristic Evaluation", "Skeleton Screen", "Micro-interaction"],
  },
  {
    term: "Empty State",
    fa: "حالت خالی (Empty State)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "طراحی هوشمندانهٔ صفحه یا فهرستی که هنوز هیچ داده‌ای ندارد (یا نتیجهٔ جست‌وجو صفر است) تا به جای صفحهٔ سفیدِ سردرگم‌کننده، توضیح دهد چه شده و قدم بعدی کاربر چیست.",
      en: "Designing intentionally for zero-data moments (new accounts, cleared inboxes, zero search hits) with helpful guidance and a clear next action instead of a blank void.",
    },
    analogy: {
      fa: "مثل یک میزبان خوش‌برخورد در اتاق تازه که به جای سکوت، می‌گوید «اولین پروژه‌ات را از اینجا بساز».",
      en: "Like a welcoming host pointing out where to hang your coat instead of leaving you in an empty lobby.",
    },
    inConversation: {
      fa: "«وقتی جست‌وجوی واژه‌نامه نتیجه‌ای نداشت، در Empty State دکمهٔ پاک‌کردن فیلترها را گذاشتیم.»",
      en: "“Our zero-results empty state offers a one-click 'Clear filters' button so users never hit a dead end.”",
    },
    related: ["Onboarding Flow", "Microcopy", "Feedback & System Status"],
  },
  {
    term: "Skeleton Screen",
    fa: "صفحهٔ اسکلت بارگذاری (اسکلتون)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "نمایش قاب‌های خاکستریِ هم‌شکل چیدمان واقعی صفحه هنگام بارگذاری داده تا انتظار در ذهن کاربر کوتاه‌تر حس شود و صفحه هنگام آمدن محتوا ناگهان نپرد.",
      en: "Low-contrast layout placeholders mimicking incoming cards and text while data fetches—making load times feel faster and preventing sudden layout shifts.",
    },
    analogy: {
      fa: "مثل دیدن اسکلت آمادهٔ صحنه پیش از روشن شدن نورها به جای نگاه کردن به یک چرخ‌دندهٔ چرخان بی‌انتها.",
      en: "Watching the structure take shape feels noticeably quicker than staring at an isolated spinner.",
    },
    inConversation: {
      fa: "«جایگزینی اسپینر مرکزی با Skeleton Screen هم پرش صفحه (CLS) را صفر کرد و هم سرعت ادراکی را بالا برد.»",
      en: "“Swapping full-page spinners for matching skeleton cards cut perceived wait time and layout shift.”",
    },
    related: ["Feedback & System Status", "Empty State", "Spatial Continuity"],
  },
  {
    term: "Modal vs Drawer",
    fa: "مودال (پنجرهٔ مرکزی) در برابر کشو (Drawer)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "مودال پنجره‌ای در مرکز صفحه است که کار اصلی را متوقف می‌کند و برای تصمیم‌های متمرکز و کوتاه (مثل تایید حذف) به کار می‌رود؛ کشو از کنار یا پایین باز می‌شود و برای فیلترها، سبد خرید یا جزئیات تکمیلی در کنار بافت صفحه ایده‌آل است.",
      en: "Modals interrupt the flow centrally for focused confirmations or short tasks; drawers slide in from a screen edge for filters, side details, or mobile navigation while preserving context.",
    },
    analogy: {
      fa: "مودال مثل سوال فوری وسط کار است؛ کشو مثل باز کردن کشوی میز کنار دست بدون بستن دفتر اصلی.",
      en: "A modal pauses the room for a quick decision; a drawer opens a side tray without clearing your desk.",
    },
    inConversation: {
      fa: "«تنظیمات فیلتر موبایل را به جای مودال کوچک، در Bottom Drawer گذاشتیم تا با انگشت شست راحت کنترل شود.»",
      en: "“Moving mobile filters into a bottom drawer made one-handed browsing much smoother.”",
    },
    related: ["Figure-Ground Relationship", "Fitts's Law", "Focus Ring (Keyboard Nav)"],
  },
  {
    term: "Breadcrumb Navigation",
    fa: "مسیر راهنما (بردکرامب)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "نوار مسیر سلسله‌مراتبی در بالای صفحه (مثلاً: حوزه‌ها / طراحی و UX / واژه‌نامه) که موقعیت دقیق کاربر در عمق سایت را نشان می‌دهد و بازگشت یک‌کلیکی به لایه‌های بالاتر را ممکن می‌کند.",
      en: "A compact hierarchical trail (`Domains / Design / Glossary`) showing the user's current location and allowing instant one-click jumps to parent levels.",
    },
    analogy: {
      fa: "برگرفته از داستان هانسل و گرتل که خرده‌نان روی مسیر می‌ریختند تا راه برگشت را گم نکنند.",
      en: "Named after Hansel and Gretel's trail of crumbs so you always know how deep you are and how to climb back.",
    },
    inConversation: {
      fa: "«در دانشنامه‌های چندحوزه‌ای، Breadcrumb بالای هدر از گم‌شدن کاربر بین حوزه‌ها جلوگیری می‌کند.»",
      en: "“Top-bar breadcrumbs anchor multi-domain users so they always know which subject they're inside.”",
    },
    related: ["Information Architecture (IA)", "Wayfinding & Signage", "ARIA Landmark"],
  },
  {
    term: "Touch Target Size",
    fa: "اندازهٔ حداقل هدف لمسی",
    category: "interaction-ui-patterns",
    definition: {
      fa: "حداقل ابعاد قابل‌کلیک یا لمس یک دکمه در موبایل (۴۴×۴۴pt در راهنمای اپل و ۴۸×۴۸dp در متریال گوگل) تا سرانگشت انسان بدون خطا و لمس اشتباه دکمهٔ کناری روی آن بنشیند.",
      en: "The minimum interactive footprint for finger taps (44×44pt Apple HIG / 48×48dp Material Design) to prevent frustrating mis-taps on touchscreens.",
    },
    analogy: {
      fa: "حتی اگر آیکون فقط ۱۸ پیکسل باشد، ناحیهٔ کلیک نامرئی اطرافش باید به اندازهٔ سرانگشت پهن باشد.",
      en: "Even a crisp 18px icon needs an invisible 44px tap cushion around it so thumbs never miss.",
    },
    inConversation: {
      fa: "«آیکون بستن تگ خیلی ریز بود؛ با افزایش پدینگ نامرئی، Touch Target آن را به ۴۴ پیکسل رساندیم.»",
      en: "“Expanding the invisible hit area brought icon-only controls up to 44×44px touch targets.”",
    },
    related: ["Fitts's Law", "Target Size (WCAG)", "Safe Area"],
  },
  {
    term: "Dark Pattern (Deceptive UX)",
    fa: "الگوی تاریک (فریب کاربری)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "ترفندهای غیراخلاقی در طراحی رابط (مثل مخفی کردن دکمهٔ لغو اشتراک، شمارشگر جعلیِ «فقط ۲ دقیقه فرصت»، یا جمله‌های شرم‌آور روی دکمهٔ رد کردن) که کاربر را برخلاف نفعش به تصمیمی هل می‌دهد.",
      en: "Deceptive interface tricks—hidden unsubscribe flows, fake countdown timers, confirmshaming, or pre-checked add-ons—engineered to manipulate users against their own interest.",
    },
    analogy: {
      fa: "مثل فروشگاهی که درِ ورودیش بزرگ و درِ خروجش پشت انباری قفل شده است؛ شاید یک بار بفروشد اما اعتماد را برای همیشه نابود می‌کند.",
      en: "Like a store whose entrance is wide open while the exit is hidden behind a maze—short-term gain, permanent distrust.",
    },
    inConversation: {
      fa: "«به‌جای الگوی تاریک Confirmshaming، دکمهٔ رد را ساده و محترمانه «فعلاً نه» نوشتیم.»",
      en: "“We rejected confirmshaming copy in favor of a clear, respectful 'Not now' button.”",
    },
    related: ["Microcopy", "A/B Testing (Design)", "User Experience (UX)"],
  },
  {
    term: "Error Prevention",
    fa: "پیشگیری از خطا (به‌جای تنبیه بعد از خطا)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "طراحی هوشمندانهٔ محدودیت‌ها، فرمت‌دهی خودکار و راهنمای پیشگیرانه (مثل غیرفعال کردن تاریخ‌های گذشته در تقویم پرواز) تا کاربر اصلاً نتواند اشتباه کند.",
      en: "Designing constraints, inline formatting, and smart defaults (like disabling past return dates) so mistakes cannot happen in the first place.",
    },
    analogy: {
      fa: "مثل پورت USB-C که برعکس جا نمی‌رود یا گاردریل کنار جاده به جای تابلوی «مراقب باش نیفتی!».",
      en: "Like a symmetrical USB-C plug that prevents upside-down insertion instead of scolding you afterward.",
    },
    inConversation: {
      fa: "«به جای نشان دادن خطای قرمز پس از زدن دکمه، تاریخ‌های قبل از رفت را در تقویم برگشت غیرفعال کردیم.»",
      en: "“Graying out return dates earlier than departure prevents date errors before they occur.”",
    },
    related: ["Heuristic Evaluation", "Undo vs Confirmation", "Microcopy"],
  },
  {
    term: "Undo vs Confirmation",
    fa: "بازگشت فوری (Undo) در برابر پنجرهٔ تایید",
    category: "interaction-ui-patterns",
    definition: {
      fa: "کاربران به دیالوگ‌های تکراری «آیا مطمئن هستید؟» عادت کرده و بی‌فکر تایید می‌زنند؛ برای کارهای برگشت‌پذیر (مثل آرشیو ایمیل) دکمهٔ سریع «بازگردانی / Undo» بسیار ایمن‌تر و روانتر است، و دیالوگ تایید فقط برای حذف غیرقابل‌بازگشت ذخیره می‌شود.",
      en: "Users click past repetitive 'Are you sure?' dialogs on autopilot; instant Undo toasts feel smoother and safer for reversible actions, reserving confirmation dialogs for permanent destruction.",
    },
    analogy: {
      fa: "مثل دکمهٔ `Ctrl+Z` که آزادی عمل و آرامش می‌دهد، در حالی که قفل دوکلیده فقط برای دکمهٔ تخریب کامل است.",
      en: "Undo is a friendly safety net; confirmation prompts should stay rare so people actually read them.",
    },
    inConversation: {
      fa: "«حذف پیام را به جای مودال آزاردهنده با نوار «حذف شد · بازگردانی» (Undo ۵ ثانیه‌ای) جایگزین کردیم.»",
      en: "“Replacing the archive modal with a 5-second Undo toast sped up inbox triage effortlessly.”",
    },
    related: ["Error Prevention", "Modal vs Drawer", "Feedback & System Status"],
  },
  {
    term: "Onboarding Flow",
    fa: "جریان خوش‌آمدگویی و شروع کار (آنبوردینگ)",
    category: "interaction-ui-patterns",
    definition: {
      fa: "تجربهٔ نخستین دقایق ورود کاربر جدید که به‌جای اسلایدهای خسته‌کنندهٔ تبلیغاتی، سریع‌ترین مسیر را برای رسیدن به اولین لحظهٔ ارزش واقعی («Aha! Moment») هموار می‌کند.",
      en: "The first-run experience guiding newcomers straight to their first meaningful win ('Aha! moment') through action rather than skippable tutorial slides.",
    },
    analogy: {
      fa: "مثل مرحلهٔ اول یک بازی خوش‌ساخت که بدون دفترچهٔ ۵۰ صفحه‌ای، حین بازی کردن دکمه‌ها را یاد می‌دهد.",
      en: "Like World 1-1 of Mario—teaching core mechanics through play rather than a wall of text.",
    },
    inConversation: {
      fa: "«مترجم زندهٔ اصطلاحات در صفحهٔ اول کاوش بهترین آنبوردینگ است؛ کاربر در ۵ ثانیه هدف سایت را لمس می‌کند.»",
      en: "“Letting visitors try the live translator immediately beats a five-slide carousel every time.”",
    },
    related: ["Empty State", "Progressive Disclosure", "User Journey Map"],
  },

  /* ── Design Systems & Tokens (18) ── */
  {
    term: "Design System",
    fa: "سیستم طراحی (دیزاین سیستم)",
    category: "design-systems-tokens",
    definition: {
      fa: "منبع حقیقت واحد و زنده شامل اصول، توکن‌های طراحی، کتابخانهٔ کامپوننت‌های کدشده و مستندات کاربرد که به تیم‌های طراحی و برنامه‌نویسی اجازه می‌دهد محصولی یکپارچه و مقیاس‌پذیر بسازند.",
      en: "A living single source of truth combining design tokens, reusable coded components, accessibility rules, and usage guidelines shared by designers and engineers.",
    },
    analogy: {
      fa: "یک کتابچهٔ استایل فقط «عکس غذاها»ست؛ سیستم طراحی هم «مواد اولیه استاندارد»، هم «دستورپخت» و هم «تجهیزات آشپزخانه» است.",
      en: "A style guide is a static poster; a design system is the complete modular kitchen and recipe book.",
    },
    inConversation: {
      fa: "«با سیستم طراحی واحد کاوش، اضافه کردن حوزهٔ پزشکی و طراحی بدون نوشتن یک صفحهٔ CSS جدید انجام شد.»",
      en: "“Our design system let us launch four complete domains with identical polish and zero CSS drift.”",
    },
    related: ["Design Token", "Component Library", "Design Governance"],
  },
  {
    term: "Design Token",
    fa: "توکن طراحی (Design Token)",
    category: "design-systems-tokens",
    definition: {
      fa: "کوچک‌ترین اتم‌های نام‌گذاری‌شدهٔ تصمیم‌های بصری (رنگ، فاصله، سایز فونت، شعاع گوشه، سایه) در قالب فایل مستقل از پلتفرم (JSON/CSS) که هم در Figma و هم در وب، iOS و اندروید یکسان مصرف می‌شوند.",
      en: "Platform-agnostic named variables storing atomic visual decisions (colors, spacing, type, radii, motion) synced across Figma, web CSS, iOS, and Android.",
    },
    analogy: {
      fa: "مثل متغیرهای مشترک در یک نقشهٔ ساختمانی؛ اگر ضخامت دیوار استاندارد عوض شود، تمام نقشه‌ها یکجا آپدیت می‌شوند.",
      en: "Like named ingredients in a central pantry—updating one token ripples cleanly across every platform.",
    },
    inConversation: {
      fa: "«توکن `--radius-card` را از ۱۲ به ۱۶ تغییر دادیم و تمام کارت‌های سایت هماهنگ به‌روز شدند.»",
      en: "“Updating one spacing token kept Figma specs and production CSS 100% locked in sync.”",
    },
    related: ["Primitive vs Semantic Token", "Semantic Color Token", "Design System"],
  },
  {
    term: "Primitive vs Semantic Token",
    fa: "توکن پایه (Primitive) در برابر معنایی (Semantic)",
    category: "design-systems-tokens",
    definition: {
      fa: "توکن پایه فقط مقدار خام را نگه می‌دارد (`indigo-600: #4f46e5`)؛ توکن معنایی به آن نقش می‌دهد (`action-primary: {indigo-600}`) تا تغییر تم یا برند بدون شکستن نام‌ها انجام شود.",
      en: "Primitive tokens define raw palette values (`indigo-600`), while semantic tokens map them to UI intent (`action-primary`) so themes swap without renaming.",
    },
    analogy: {
      fa: "توکن پایه شمارهٔ تلفن خام است؛ توکن معنایی نام مخاطب («اورژانس» یا «مادر») در دفترچه تلفن است.",
      en: "Primitives are raw phone numbers; semantic tokens are the named contacts pointing to them.",
    },
    inConversation: {
      fa: "«کامپوننت‌ها هرگز نباید مستقیم به توکن پایه وصل شوند؛ همیشه از لایهٔ معنایی می‌خوانند.»",
      en: "“Components reference semantic tokens exclusively so dark mode and rebrands require zero component edits.”",
    },
    related: ["Design Token", "Semantic Color Token", "Dark Mode Elevation"],
  },
  {
    term: "Component Library",
    fa: "کتابخانهٔ کامپوننت",
    category: "design-systems-tokens",
    definition: {
      fa: "مجموعهٔ قطعات آماده، آزمون‌شده و دسترس‌پذیر رابط کاربری (دکمه، ورودی، تب، مودال، کارت) که با کد و طراحی هم‌ارز ساخته شده‌اند تا چرخ هر بار از نو اختراع نشود.",
      en: "A curated catalog of reusable, accessible UI building blocks (buttons, inputs, tabs, modals) engineered once and composed across every screen.",
    },
    analogy: {
      fa: "مثل قفسهٔ قطعات استاندارد در کارگاه که سرعت ساخت را بالا می‌برد و کیفیت همهٔ اتاق‌ها را هم‌سطح نگه می‌دارد.",
      en: "Like standardized prefabricated doors and windows—faster assembly with guaranteed build quality.",
    },
    inConversation: {
      fa: "«چون کامپوننت تب در کتابخانه دسترس‌پذیری کیبورد دارد، همهٔ بخش‌های سایت خودکار از آن بهره‌مند می‌شوند.»",
      en: "“Baking keyboard support into the shared Tabs component made every page accessible by default.”",
    },
    related: ["Design System", "Variant & Prop", "Atomic Design"],
  },
  {
    term: "Variant & Prop",
    fa: "واریانت و ویژگی کامپوننت (Variant & Prop)",
    category: "design-systems-tokens",
    definition: {
      fa: "حالت‌ها و پارامترهای قابل‌تنظیم یک کامپوننت واحد (مثلاً دکمه با `variant: primary | ghost`, `size: sm | md`, `disabled: true`) به جای ساختن ۳۰ کامپوننت تکراری جداگانه.",
      en: "Configurable states and options on a single component (e.g., `variant`, `size`, `disabled`, `icon`) replacing dozens of brittle one-off copies.",
    },
    analogy: {
      fa: "یک مدل قهوه با گزینه‌های اندازه و نوع شیر، نه ده منوی کاملاً جدا برای هر ترکیب.",
      en: "One base jacket pattern with size and color options instead of sewing twenty unrelated templates.",
    },
    inConversation: {
      fa: "«نام‌گذاری Variantها در Figma را دقیقاً هم‌نام Propهای React گذاشتیم تا تحویل به برنامه‌نویس بی‌ابهام باشد.»",
      en: "“Matching Figma variant names 1-to-1 with React props eliminated handoff translation errors.”",
    },
    related: ["Figma Component", "Component Library", "Design Handoff"],
  },
  {
    term: "Auto Layout",
    fa: "چیدمان خودکار (Auto Layout)",
    category: "design-systems-tokens",
    definition: {
      fa: "قابلیت چیدمان پویا در ابزارهای طراحی (هم‌ارز Flexbox در CSS) که با تغییر طول متن یا ترجمهٔ فارسی/انگلیسی، اندازهٔ دکمه، کارت و فاصله‌ها به‌طور خودکار منبسط یا منقبض می‌شود.",
      en: "Dynamic layout constraints (mirroring CSS Flexbox) where buttons, cards, and stacks automatically resize and reflow when text grows or translates.",
    },
    analogy: {
      fa: "مثل کیف کشی که با گذاشتن کتاب بیشتر منظم باز می‌شود، نه جعبهٔ خشک که متن از دیوارش بیرون بزند.",
      en: "Like an elastic frame that expands cleanly with longer copy instead of clipping text.",
    },
    inConversation: {
      fa: "«وقتی تمام کارت‌ها با Auto Layout ساخته شوند، تغییر زبان از انگلیسی به فارسی هیچ هم‌پوشانی ایجاد نمی‌کند.»",
      en: "“Building every card in Auto Layout ensured longer localized strings never broke button padding.”",
    },
    related: ["Figma Component", "Breakpoints (Responsive)", "RTL / BiDi Mirroring"],
  },
  {
    term: "Slot Pattern",
    fa: "الگوی اسلات (جایگاه محتوای آزاد)",
    category: "design-systems-tokens",
    definition: {
      fa: "تکنیک معماری کامپوننت در Figma و React که در آن یک بخش داخل کارت یا مودال به صورت «جایگاه قابل تعویض» (Slot) تعریف می‌شود تا بدون شکستن (Detach) کامپوننت، هر محتوای دلخواهی در آن قرار گیرد.",
      en: "A composable component pattern reserving an open placeholder area (`children` / slot) so teams insert custom content without detaching the master component.",
    },
    analogy: {
      fa: "مثل قاب استاندارد تابلو که بدون شکستن قاب می‌توانی هر زمان نقاشی داخل آن را عوض کنی.",
      en: "Like a modular picture frame letting you swap artwork freely while keeping the outer molding intact.",
    },
    inConversation: {
      fa: "«با افزودن Slot داخل کامپوننت Dialog، تیم‌ها دیگر مجبور به Detach کردن مودال در Figma نیستند.»",
      en: "“Adding a content slot to our Modal component cut Figma detachments by 90%.”",
    },
    related: ["Figma Component", "Variant & Prop", "Design System"],
  },
  {
    term: "Atomic Design",
    fa: "طراحی اتمی (برد فراست)",
    category: "design-systems-tokens",
    definition: {
      fa: "متدولوژی ساخت رابط کاربری در ۵ لایهٔ سلسله‌مراتبی از ریز به کل: اتم‌ها (دکمه/ورودی) ← مولکول‌ها (جعبهٔ جست‌وجو) ← ارگانیسم‌ها (هدر) ← قالب‌ها ← صفحات واقعی.",
      en: "Brad Frost's five-tier mental model composing interfaces bottom-up: Atoms (inputs) → Molecules (search bar) → Organisms (header) → Templates → Pages.",
    },
    analogy: {
      fa: "مثل شیمی و زیست‌شناسی: اتم‌ها مولکول می‌سازند و مولکول‌ها اندام‌های پیچیدهٔ قابل‌اتکا تشکیل می‌دهند.",
      en: "Just like chemistry—simple atoms combine into molecules and full organisms.",
    },
    inConversation: {
      fa: "«نوار جست‌وجو یک مولکول است که از دو اتم Input و Button ساخته شده و درون ارگانیسم Sidebar می‌نشیند.»",
      en: "“Thinking in Atomic Design helps juniors see how tiny tokens assemble into complete pages.”",
    },
    related: ["Design System", "Component Library", "Design Token"],
  },
  {
    term: "Style Guide",
    fa: "راهنمای سبک بصری (Style Guide)",
    category: "design-systems-tokens",
    definition: {
      fa: "سند مرجع ثابت‌تر شامل پالت رنگ، فونت‌ها، قواعد لوگو و لحن نوشتاری؛ معمولاً زیرمجموعه‌ای از یک سیستم طراحی کامل یا راهنمای برند است.",
      en: "A reference document specifying typography, color palettes, logo rules, and tone of voice—a static visual slice compared to a coded Design System.",
    },
    analogy: {
      fa: "مثل کاتالوگ رنگ و فونت یک مجله پیش از تبدیل شدن به کامپوننت‌های نرم‌افزاری.",
      en: "Like a magazine's visual spec sheet defining colors, fonts, and editorial tone.",
    },
    inConversation: {
      fa: "«برای استارتاپ کوچک در ماه اول یک Style Guide یک‌صفحه‌ای کافی است؛ سیستم طراحی کامل با رشد تیم ساخته می‌شود.»",
      en: "“Start with a crisp one-page style guide before investing in a full multi-team design system.”",
    },
    related: ["Design System", "Brand Guidelines", "Design Token"],
  },
  {
    term: "Design Debt",
    fa: "بدهی طراحی",
    category: "design-systems-tokens",
    definition: {
      fa: "انباشت ناهماهنگی‌های بصری و تعاملی (۵ مدل دکمهٔ مختلف، ۳ نوع منوی بازشو، فاصله‌های پراکنده) در اثر تحویل‌های عجولانه که محصول را تکه‌پاره و نگهداری آن را پرهزینه می‌کند.",
      en: "Accumulated visual and UX inconsistencies (five button styles, mismatched modals, broken flows) caused by rushed shipping without system cleanup.",
    },
    analogy: {
      fa: "مثل بازسازی اتاق‌های یک خانه در سال‌های مختلف بدون نقشهٔ مشترک؛ هر اتاق به یک سبک درمی‌آید.",
      en: "Like renovating one room per year without a floor plan until the house feels cobbled together.",
    },
    inConversation: {
      fa: "«یک اسپرینت پاکسازی برای تسویهٔ بدهی طراحی گذاشتیم و ۴ نوع جدول متفاوت را به یک کامپوننت واحد تبدیل کردیم.»",
      en: "“We scheduled a polish sprint to pay down design debt by unifying four competing table styles.”",
    },
    related: ["Design System", "Design Governance", "Design Critique"],
  },
  {
    term: "Figma Component",
    fa: "کامپوننت مادر در فیگما",
    category: "design-systems-tokens",
    definition: {
      fa: "عنصر الگوی اصلی (Main Component) در فایل طراحی که هر نمونه (Instance) از آن در تمام صفحات با تغییر الگوی مادر به‌طور خودکار آپدیت می‌شود.",
      en: "A reusable master blueprint in Figma whose linked instances inherit structural and style updates automatically across every artboard.",
    },
    analogy: {
      fa: "مثل مهر اصلی؛ کافی است طرح مهر را اصلاح کنی تا تمام چاپ‌های متصل به آن هم‌زمان اصلاح شوند.",
      en: "Like a master stamp—edit the original once and every linked instance updates everywhere.",
    },
    inConversation: {
      fa: "«هرگز کامپوننت مادر را در صفحات کاری Detach نکن؛ اگر حالت جدیدی نیاز است به آن Variant اضافه کن.»",
      en: "“Avoid detaching Figma components—add a proper variant or slot so system updates keep flowing.”",
    },
    related: ["Variant & Prop", "Auto Layout", "Slot Pattern"],
  },
  {
    term: "Design Handoff",
    fa: "تحویل طراحی به مهندسی (Handoff)",
    category: "design-systems-tokens",
    definition: {
      fa: "فرآیند انتقال دقیق طراحی، تمام حالت‌های لبه‌ای (خالی، خطا، بارگذاری، متن طولانی)، توکن‌ها و رفتار ریسپانسیو به تیم برنامه‌نویسی—که در تیم‌های بالغ به جای پرتاب فایل، با گفت‌وگوی پیوسته انجام می‌شود.",
      en: "Collaboratively transitioning designs, edge states (empty, loading, error, long text), tokens, and responsive specs into production code.",
    },
    analogy: {
      fa: "مثل دو امدادی؛ چوب را از دور پرتاب نمی‌کنند، بلکه چند قدم کنار هم می‌دوند تا تحویل بی‌خطا انجام شود.",
      en: "Like a relay baton pass—designers and engineers run side-by-side instead of throwing files over a wall.",
    },
    inConversation: {
      fa: "«تحویل طراحی خوب فقط حالت ایده‌آل نیست؛ شامل حالت خطا، متن دوخطی و نمایش موبایل ۳۹۰px هم هست.»",
      en: "“A great handoff documents empty states, error messages, and keyboard focus—not just the happy path.”",
    },
    related: ["Redlining & Specs", "Design Token", "Empty State"],
  },
  {
    term: "Redlining & Specs",
    fa: "خط‌کشی و مشخصات فنی (Redlining)",
    category: "design-systems-tokens",
    definition: {
      fa: "مشخص کردن دقیق فاصله‌ها، نام توکن‌ها، اندازهٔ فونت، رفتار انیمیشن و قواعد شکست خط روی طراحی (امروز عمدتاً خودکار در Dev Mode ابزارهای طراحی).",
      en: "Annotating exact spacing tokens, typography specs, states, and motion timings on mockups (now largely automated via Dev Mode inspection).",
    },
    analogy: {
      fa: "مثل اندازه‌گذاری میلی‌متری روی نقشهٔ معماری پیش از شروع بنایی.",
      en: "Like dimension callouts on an architectural blueprint before construction begins.",
    },
    inConversation: {
      fa: "«در Dev Mode به جای عدد پیکسلی خام، نام توکن‌های فاصله و رنگ را برای مهندس مشخص کردیم.»",
      en: "“Annotating semantic token names instead of raw hex values makes redlining twice as fast.”",
    },
    related: ["Design Handoff", "Design Token", "Plan, Section & Elevation"],
  },
  {
    term: "Spacing Scale",
    fa: "مقیاس فاصله‌گذاری",
    category: "design-systems-tokens",
    definition: {
      fa: "مجموعهٔ محدود و پله‌ای از اندازه‌های فاصله (مثلاً ۴، ۸، ۱۲، ۱۶، ۲۴، ۳۲، ۴۸، ۶۴ پیکسل) که به جای اعداد دلخواه، ریتم منسجم و سلسله‌مراتب میان اجزای صفحه می‌سازد.",
      en: "A constrained progression of spacing steps (4, 8, 12, 16, 24, 32, 48, 64px) replacing arbitrary pixel guesses with predictable visual rhythm.",
    },
    analogy: {
      fa: "مثل سایزبندی استاندارد S/M/L/XL؛ تصمیم‌گیری را سریع و ظاهر کل محصول را یک‌دست می‌کند.",
      en: "Like t-shirt sizing for whitespace—fewer arbitrary choices, sharper visual rhythm.",
    },
    inConversation: {
      fa: "«فاصلهٔ داخلی کارت ۲۴px و فاصلهٔ بین بخش‌های اصلی ۶۴px است تا مرز بخش‌ها بدون خط اضافه روشن باشد.»",
      en: "“Using 16px inside cards and 64px between sections creates effortless spatial grouping.”",
    },
    related: ["8pt Grid System", "Proximity", "Design Token"],
  },
  {
    term: "Elevation & Shadow",
    fa: "ارتفاع بصری و سایه (Elevation)",
    category: "design-systems-tokens",
    definition: {
      fa: "ایجاد حس عمق روی محور Z در رابط کاربری (پس‌زمینه ← کارت ← هدر چسبان ← منوی بازشو ← مودال) با سایه‌های چندلایه و نرم در تم روشن و روشن‌تر شدن سطوح در تم تاریک.",
      en: "Expressing Z-axis depth across interface layers (canvas → card → sticky bar → popover → modal) using subtle layered shadows in light mode and surface lightness in dark mode.",
    },
    analogy: {
      fa: "مثل ورقه‌های کاغذ روی میز؛ ورقه‌ای که بالاتر است سایهٔ نرم‌تر و پهن‌تری زیر خودش می‌اندازد.",
      en: "Like sheets of paper hovering at different heights above a desk—higher layers cast softer, wider shadows.",
    },
    inConversation: {
      fa: "«به‌جای یک سایهٔ تیره و کثیف، دو لایه سایهٔ خیلی محو به کارت‌ها دادیم تا طبیعی و مدرن بنشینند.»",
      en: "“Two soft ambient shadows look far cleaner and more natural than one harsh dark drop shadow.”",
    },
    related: ["Dark Mode Elevation", "Figure-Ground Relationship", "Design Token"],
  },
  {
    term: "Nested Border Radius",
    fa: "ریاضیات شعاع گوشهٔ تودرتو",
    category: "design-systems-tokens",
    definition: {
      fa: "قاعدهٔ هندسی ظریف برای کارت‌های تودرتو: `شعاع بیرونی = شعاع درونی + فاصلهٔ داخلی (Padding)` تا انحنای دو گوشه کاملاً هم‌مرکز و بدون برآمدگی ناخوشایند کنار هم بنشینند.",
      en: "The optical geometry formula `outerRadius = innerRadius + padding` ensuring concentric nested corners curve smoothly together instead of pinching awkwardly.",
    },
    analogy: {
      fa: "مثل دو خط موازی در پیچ پیست دوومیدانی؛ قوس بیرونی همیشه شعاع بزرگ‌تری از قوس درونی دارد.",
      en: "Like concentric lanes on a running track—the outer lane must carry a larger curve radius than the inner lane.",
    },
    inConversation: {
      fa: "«اگر پدینگ کارت ۸px و شعاع دکمهٔ داخل آن ۸px است، شعاع بیرونی کارت را ۱۶px می‌گذاریم تا کاملاً هم‌مرکز شود.»",
      en: "“With 8px padding and an 8px inner radius, setting the outer card to 16px makes the corners perfectly concentric.”",
    },
    related: ["Optical Alignment", "Spacing Scale", "Chamfer vs Fillet"],
  },
  {
    term: "Breakpoints (Responsive)",
    fa: "نقاط شکست واکنش‌گرا (Breakpoints)",
    category: "design-systems-tokens",
    definition: {
      fa: "عرض‌های مشخص نمایشگر (معمولاً موبایل ۶۴۰px، تبلت ۷۶۸px، لپ‌تاپ ۱۰۲۴px، دسکتاپ ۱۲۸۰px) که در آن‌ها تعداد ستون‌های گرید، سایدبار و اندازهٔ تایپ برای بهترین تجربه تغییر شکل می‌دهد.",
      en: "Viewport width thresholds (e.g., 640px, 768px, 1024px, 1280px) where grid columns, navigation, and type proportions adapt smoothly to the screen.",
    },
    analogy: {
      fa: "مثل آب که شکل ظرفش را می‌گیرد؛ محتوا روی ساعت، موبایل و مانیتور عریض بی‌بریدگی جا می‌افتد.",
      en: "Like folding a map cleanly for a pocket versus spreading it wide across a table.",
    },
    inConversation: {
      fa: "«از Breakpoint ۱۰۲۴px به پایین سایدبار دائمی به کشوی بازشو تبدیل می‌شود تا فضای خواندن باز بماند.»",
      en: "“Below the `lg` breakpoint, the persistent sidebar collapses into a slide-over drawer.”",
    },
    related: ["Grid System", "Auto Layout", "Reflow & Zoom (200–400%)"],
  },
  {
    term: "Design Governance",
    fa: "حاکمیت و نگهداری سیستم طراحی",
    category: "design-systems-tokens",
    definition: {
      fa: "فرآیند شفاف تصمیم‌گیری دربارهٔ اینکه چه زمانی یک کامپوننت جدید به سیستم اضافه شود، چطور تغییرات مستند شوند و چطور از رشد آشفته یا انجماد سیستم جلوگیری گردد.",
      en: "The collaborative workflow deciding how new components are proposed, reviewed, versioned, and deprecated so a design system stays useful without becoming a bottleneck.",
    },
    analogy: {
      fa: "مثل شورای ترافیک شهر؛ قوانین روشن هستند تا همه آزاد و ایمن حرکت کنند، نه اینکه جاده را ببندند.",
      en: "Like a well-run city code—enabling teams to build fast while protecting shared consistency.",
    },
    inConversation: {
      fa: "«سیستم طراحی بدون Governance ظرف شش ماه یا منسوخ می‌شود یا پر از استثناهای بی‌صاحب.»",
      en: "“Without lightweight governance, teams fork components locally and design debt returns.”",
    },
    related: ["Design System", "Design Debt", "Design Critique"],
  },
];
