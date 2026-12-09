import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 1/6: Visual Composition & Layout (18) + Typography & Type Craft (20) = 38 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsCompositionType: GlossaryTerm[] = [
  /* ── Visual Composition & Layout (18) ── */
  {
    term: "Visual Hierarchy",
    fa: "سلسله‌مراتب بصری",
    category: "visual-composition-layout",
    definition: {
      fa: "چیدمان آگاهانهٔ اندازه، کنتراست، وزن، رنگ و فاصله تا چشم مخاطب بدون زحمت و دقیقاً به ترتیب اهمیت (تیتر، پیام، اقدام) صفحه را بخواند.",
      en: "Deliberately organizing scale, contrast, weight, color, and spacing so the viewer's eye scans elements in exact order of importance.",
    },
    analogy: {
      fa: "مثل صفحهٔ اول روزنامه: تیتر درشت فریاد می‌زند، زیرتیتر توضیح می‌دهد و متن اصلی منتظر خواندن عمیق است.",
      en: "Like a newspaper front page: when every element shouts at the same volume, nobody hears anything.",
    },
    inConversation: {
      fa: "«این صفحه شلوغ نیست؛ فقط سلسله‌مراتب بصری تخت دارد چون دکمهٔ اصلی و فرعی وزن یکسانی دارند.»",
      en: "“The layout isn't crowded—its visual hierarchy is flat because primary and secondary actions carry equal weight.”",
    },
    related: ["Visual Weight", "Focal Point", "Whitespace (Negative Space)"],
  },
  {
    term: "Whitespace (Negative Space)",
    fa: "فضای خالی (فضای منفی)",
    category: "visual-composition-layout",
    definition: {
      fa: "فضای عمداً رهاشده میان عناصر، متن‌ها و حاشیه‌ها که به چشم نفس می‌دهد، گروه‌بندی می‌سازد و حس کیفیت و خوانایی ایجاد می‌کند (لزوماً سفید نیست).",
      en: "Intentional breathing room around and between elements that improves legibility, groups related content, and elevates perceived clarity.",
    },
    analogy: {
      fa: "مثل سکوت بین نت‌های موسیقی؛ بدون سکوت، موسیقی فقط سر و صدای بی‌معنی می‌شود.",
      en: "Like rests between musical notes—without pauses, melody turns into noise.",
    },
    inConversation: {
      fa: "«به جای اضافه کردن کادر و خط دور هر کارت، با فضای منفی بیشتر گروه‌ها را جدا کنیم.»",
      en: "“Instead of wrapping every block in a border, let's separate groups with generous whitespace.”",
    },
    related: ["Visual Hierarchy", "Proximity", "Minimalism"],
  },
  {
    term: "Gestalt Principles",
    fa: "اصول گشتالت (ادراک بصری)",
    category: "visual-composition-layout",
    definition: {
      fa: "مجموعه‌ای از قوانین روان‌شناسی ادراک (مجاورت، شباهت، پیوستگی، بستار و شکل-زمینه) که توضیح می‌دهد مغز انسان عناصر پراکنده را به‌طور خودکار در قالب الگوهای منسجم می‌بیند.",
      en: "Perceptual psychology laws (proximity, similarity, continuity, closure, figure-ground) explaining how the human brain automatically groups visual elements.",
    },
    analogy: {
      fa: "مثل دیدن صورت‌های فلکی در آسمان شب: ستاره‌ها جدا از هم‌اند اما مغز بین آن‌ها خط و شکل می‌سازد.",
      en: "Like spotting constellations in the night sky—separate dots the brain effortlessly unifies into shapes.",
    },
    inConversation: {
      fa: "«اگر لیبل فیلد را به ورودی بالایی بچسبانی، اصل مجاورت گشتالت کاربر را گیج می‌کند.»",
      en: "“By Gestalt proximity, placing a label closer to the field above makes users misread which input it owns.”",
    },
    related: ["Proximity", "Figure-Ground Relationship", "Visual Hierarchy"],
  },
  {
    term: "Grid System",
    fa: "سیستم شبکه‌بندی (گرید)",
    category: "visual-composition-layout",
    definition: {
      fa: "ساختار نامرئی از ستون‌ها، ردیف‌ها، شیارها (Gutter) و حاشیه‌ها که نظم هندسی، هم‌ترازی و انعطاف واکنش‌گرا در صفحات وب، کتاب و پوستر ایجاد می‌کند.",
      en: "An invisible framework of columns, rows, gutters, and margins that brings alignment, proportion, and responsive order to layouts.",
    },
    analogy: {
      fa: "مثل اسکلت فلزی ساختمان؛ دیده نمی‌شود اما باعث می‌شود تمام اتاق‌ها و پنجره‌ها سر جای دقیق خود بنشینند.",
      en: "Like a building's structural steel frame—hidden behind the walls, yet keeping every floor aligned.",
    },
    inConversation: {
      fa: "«گرید ۱۲ ستونه به ما اجازه می‌دهد صفحه را راحت به ۲، ۳، ۴ یا ۶ بخش مساوی تقسیم کنیم.»",
      en: "“A 12-column grid lets us divide the page cleanly into halves, thirds, quarters, or sixths.”",
    },
    related: ["Gutter & Margin", "Baseline Grid", "Swiss Style (International Typographic)"],
  },
  {
    term: "Baseline Grid",
    fa: "گرید خط پایه",
    category: "visual-composition-layout",
    definition: {
      fa: "خطوط افقی هم‌فاصله (معمولاً هر ۴ یا ۸ پیکسل) که خطوط متن در ستون‌های مجاور روی آن‌ها قفل می‌شوند تا ریتم عمودی صفحه منظم و کتابی باشد.",
      en: "Evenly spaced horizontal lines (often 4px or 8px apart) that align lines of text across adjacent columns for steady vertical rhythm.",
    },
    analogy: {
      fa: "مثل خطوط دفتر مشق که کمک می‌کند سطرهای صفحهٔ راست و چپ دقیقاً هم‌تراز بایستند.",
      en: "Like ruled notebook paper keeping text lines level across facing pages.",
    },
    inConversation: {
      fa: "«ارتفاع خط تیترها و متن را مضربی از ۴ تنظیم کردیم تا روی گرید خط پایه بنشینند.»",
      en: "“We set all line-heights to multiples of 4px so copy snaps cleanly to the baseline grid.”",
    },
    related: ["Baseline", "8pt Grid System", "Leading (Line Height)"],
  },
  {
    term: "8pt Grid System",
    fa: "سیستم فاصله‌گذاری ۸ پیکسلی",
    category: "visual-composition-layout",
    definition: {
      fa: "استاندارد رایج طراحی رابط کاربری که در آن تمام فاصله‌ها، حاشیه‌ها و ابعاد کامپوننت‌ها مضربی از ۸ (یا ۴ برای ریزفاصله‌ها) انتخاب می‌شوند تا روی صفحه‌نمایش‌های مختلف بی‌اعشار و یکپارچه مقیاس شوند.",
      en: "A UI spacing convention sizing margins, padding, and components in increments of 8px (with 4px half-steps) for clean scaling across screen densities.",
    },
    analogy: {
      fa: "مثل آجرهای لگو که چون همه مضرب یک واحد پایه‌اند، هر قطعه‌ای بدون برش اضافه روی دیگری چفت می‌شود.",
      en: "Like LEGO bricks—standard base units ensure every component locks together effortlessly.",
    },
    inConversation: {
      fa: "«به جای پدینگ ۱۳ و ۱۹ پیکسلی، همهٔ کارت‌ها را روی مقیاس ۸pt (۱۶ و ۲۴) قفل کردیم.»",
      en: "“Instead of arbitrary 13px and 19px gaps, we standardized all cards on the 8pt scale.”",
    },
    related: ["Spacing Scale", "Grid System", "Design Token"],
  },
  {
    term: "Gutter & Margin",
    fa: "شیار بین ستون (گاتر) و حاشیه",
    category: "visual-composition-layout",
    definition: {
      fa: "گاتر فاصلهٔ خالی بین دو ستون مجاور در گرید است و مارجین فاصلهٔ محافظ بین لبهٔ بیرونی محتوا تا لبهٔ صفحه یا نمایشگر.",
      en: "Gutters are the protective alleys separating grid columns, while margins buffer the outer edges of content from the screen or paper trim.",
    },
    analogy: {
      fa: "مارجین مثل حیاط دور خانه است و گاتر مثل راهروهای بین اتاق‌ها.",
      en: "Margins are the perimeter yard around a house; gutters are the hallways between rooms.",
    },
    inConversation: {
      fa: "«گاتر بین کارت‌ها را از ۱۲ به ۲۴ پیکسل افزایش دادیم تا کارت‌ها به هم نچسبند.»",
      en: "“Widening the gutter from 12px to 24px stopped adjacent cards from visually colliding.”",
    },
    related: ["Grid System", "Whitespace (Negative Space)", "Breakpoints (Responsive)"],
  },
  {
    term: "Rule of Thirds",
    fa: "قانون یک‌سوم",
    category: "visual-composition-layout",
    definition: {
      fa: "تقسیم کادر با دو خط افقی و دو خط عمودی به ۹ مستطیل مساوی و قرار دادن سوژهٔ اصلی روی نقاط تقاطع برای ایجاد ترکیب‌بندی پویا و چشم‌نوازتر از مرکز مطلق.",
      en: "Dividing a frame into a 3×3 grid and placing key subjects along intersections to create more dynamic tension than dead-center framing.",
    },
    analogy: {
      fa: "مثل قاب دوربین عکاسی که قرار دادن چشم سوژه روی نقطهٔ یک‌سوم، عکس را سینمایی‌تر می‌کند.",
      en: "Like a camera viewfinder grid that turns stiff snapshots into balanced editorial shots.",
    },
    inConversation: {
      fa: "«سوژهٔ بنر را روی خط یک‌سوم چپ گذاشتیم تا فضای تمیز برای تیتر فارسی سمت راست باز بماند.»",
      en: "“We placed the hero subject on the left third so headline copy breathes cleanly on the right.”",
    },
    related: ["Focal Point", "Asymmetry & Balance", "Golden Ratio"],
  },
  {
    term: "Golden Ratio",
    fa: "نسبت طلایی (۱.۶۱۸)",
    category: "visual-composition-layout",
    definition: {
      fa: "نسبت ریاضی تقریباً ۱ به ۱.۶۱۸ (φ) که در مقیاس‌های تایپوگرافی، نسبت ستون اصلی به سایدبار و تناسبات کلاسیک معماری به‌عنوان راهنمای توازن به کار می‌رود.",
      en: "The mathematical ratio ~1:1.618 (phi) used as a proportional guide for type scales, layout splits, and classical architectural forms.",
    },
    analogy: {
      fa: "یک راهنمای هماهنگی مثل گام موسیقی است—الزام جادویی نیست، اما نقطهٔ شروع متوازنی می‌دهد.",
      en: "A proportional guide like a musical interval—not magic law, just a reliable starting harmony.",
    },
    inConversation: {
      fa: "«برای تیترهای نمایشی از مقیاس طلایی ۱.۶۱۸ و برای رابط کاربری فشرده از ۱.۲۵ استفاده می‌کنیم.»",
      en: "“We use 1.618 for dramatic editorial posters, but a tighter 1.25 scale for dense SaaS dashboards.”",
    },
    related: ["Modular Type Scale", "Scale & Proportion", "Rule of Thirds"],
  },
  {
    term: "Focal Point",
    fa: "نقطهٔ کانونی",
    category: "visual-composition-layout",
    definition: {
      fa: "عنصر یا ناحیه‌ای که در نیم‌ثانیهٔ اول نگاه کاربر را قلاب می‌کند و لنگر آغاز مسیر خوانش صفحه می‌شود.",
      en: "The dominant element that captures attention in the first half-second and anchors the viewer's scanning path.",
    },
    analogy: {
      fa: "مثل بازیگر نقش اول زیر نور پروژکتور روی صحنه؛ اگر ده پروژکتور هم‌زمان روشن باشند هیچ‌کس دیده نمی‌شود.",
      en: "Like the lead actor under a single spotlight—ten competing spotlights cancel each other out.",
    },
    inConversation: {
      fa: "«هر اسلاید یا صفحهٔ فرود فقط باید یک نقطهٔ کانونی مسلط داشته باشد.»",
      en: "“Every landing fold should commit to one unmistakable focal point.”",
    },
    related: ["Visual Hierarchy", "Visual Weight", "Rule of Thirds"],
  },
  {
    term: "Visual Weight",
    fa: "وزن بصری",
    category: "visual-composition-layout",
    definition: {
      fa: "میزان «سنگینی» ادراکی یک عنصر در نگاه چشم که به اندازه، تیرگی رنگ، اشباع، بافت، ضخامت خط و فضای خالی اطراف آن بستگی دارد.",
      en: "How heavy or attention-grabbing an element feels to the eye, driven by size, contrast, saturation, density, and surrounding space.",
    },
    analogy: {
      fa: "یک دایرهٔ کوچک قرمز تند می‌تواند از یک مستطیل بزرگ خاکستری کم‌رنگ «سنگین‌تر» به نظر برسد.",
      en: "A tiny vivid crimson circle can outweigh a massive pale gray rectangle on a visual balance scale.",
    },
    inConversation: {
      fa: "«آیکون توپر کنار متن ظریف وزن بصری زیادی دارد؛ نسخهٔ خطی (Outline) متعادل‌تر می‌نشیند.»",
      en: "“That solid filled icon carries too much visual weight next to light body text—try a thin stroke.”",
    },
    related: ["Visual Hierarchy", "Asymmetry & Balance", "Optical Alignment"],
  },
  {
    term: "Alignment",
    fa: "هم‌ترازی",
    category: "visual-composition-layout",
    definition: {
      fa: "قرار دادن عناصر در امتداد محورهای مشترک افقی یا عمودی تا رابطه‌ای نامرئی اما فوری میان بخش‌های صفحه ایجاد شود و آشفتگی از بین برود.",
      en: "Placing elements along shared invisible axes so the layout reads as intentional, organized, and effortless to scan.",
    },
    analogy: {
      fa: "مثل صف منظم کتاب‌ها روی قفسه؛ کافی است دو کتاب ۳ میلی‌متر جلوتر باشند تا کل قفسه نامرتب دیده شود.",
      en: "Like books lined cleanly on a shelf—even a 2-pixel stray edge makes the whole screen feel sloppy.",
    },
    inConversation: {
      fa: "«لبهٔ راست تیتر، پاراگراف و دکمه روی یک محور عمودی قفل شدند و صفحه یک‌باره حرفه‌ای شد.»",
      en: "“Snapping the headline, copy, and CTA onto one vertical axis immediately sharpened the page.”",
    },
    related: ["Grid System", "Optical Alignment", "Visual Hierarchy"],
  },
  {
    term: "Optical Alignment",
    fa: "هم‌ترازی بصری (چشمی)",
    category: "visual-composition-layout",
    definition: {
      fa: "تنظیم دستی موقعیت یک شکل یا حرف (مثل مثلث دکمهٔ Play درون دایره) برخلاف مرکز ریاضی دقیق، تا چشم انسان آن را واقعاً در مرکز ببیند.",
      en: "Nudging an element off its strict mathematical center (like shifting a Play triangle slightly right inside a circle) so it appears truly centered to human eyes.",
    },
    analogy: {
      fa: "مثل آویزان کردن یک قاب‌عکس نامتقارن روی دیوار با چشم، نه صرفاً با متر هندسی.",
      en: "Like leveling an asymmetric sculpture by eye rather than a blind tape measure.",
    },
    inConversation: {
      fa: "«مثلث دکمهٔ پخش را ۲ پیکسل به سمت نوکش هل دادیم تا هم‌ترازی بصری داخل دایره درست شود.»",
      en: "“We nudged the play triangle 2px right for optical alignment inside the circular button.”",
    },
    related: ["Alignment", "Overshoot (Typography)", "Visual Weight"],
  },
  {
    term: "Proximity",
    fa: "قانون مجاورت",
    category: "visual-composition-layout",
    definition: {
      fa: "اصل کلیدی گشتالت که می‌گوید عناصر نزدیک به هم به‌طور خودکار مرتبط و یک گروه درک می‌شوند و عناصر دور از هم مجزا دیده می‌شوند.",
      en: "The Gestalt rule that objects placed close together are perceived as a single functional group, while wider gaps signal separation.",
    },
    analogy: {
      fa: "در یک مهمانی، سه نفری که کنار هم ایستاده‌اند ناخودآگاه یک جمع دوستانه دیده می‌شوند.",
      en: "At a gathering, people standing close together are instantly assumed to be part of the same conversation.",
    },
    inConversation: {
      fa: "«فاصلهٔ تیتر تا پاراگراف خودش باید کمتر از فاصله‌اش تا بخش بالایی باشد—این قلب قانون مجاورت است.»",
      en: "“A heading must sit closer to its own paragraph than to the section above it.”",
    },
    related: ["Gestalt Principles", "Whitespace (Negative Space)", "8pt Grid System"],
  },
  {
    term: "Figure-Ground Relationship",
    fa: "رابطهٔ شکل و زمینه",
    category: "visual-composition-layout",
    definition: {
      fa: "توانایی مغز در تفکیک فوری سوژهٔ اصلی پیش‌زمینه (شکل) از پس‌زمینه (زمینه) با کمک کنتراست، سایه یا محوشدگی.",
      en: "How the eye immediately separates the active foreground subject (figure) from the supporting backdrop (ground).",
    },
    analogy: {
      fa: "مثل تاریک‌کردن پس‌زمینه پشت یک پنجرهٔ بازشو (Modal) تا چشم بلافاصله روی پنجرهٔ جلو قفل شود.",
      en: "Like dimming a backdrop behind a modal dialog so attention snaps straight to the active layer.",
    },
    inConversation: {
      fa: "«با افزودن اسکریم تیره پشت دیالوگ، رابطهٔ شکل و زمینه شفاف شد.»",
      en: "“Adding a subtle scrim behind the dialog restored clear figure-ground separation.”",
    },
    related: ["Gestalt Principles", "Modal vs Drawer", "Elevation & Shadow"],
  },
  {
    term: "F-Pattern & Z-Pattern",
    fa: "الگوی اسکن F و Z",
    category: "visual-composition-layout",
    definition: {
      fa: "دو الگوی شناخته‌شدهٔ حرکت چشم در پژوهش‌های ردیابی چشم: در صفحات پرمتن (مقاله و نتایج جست‌وجو) چشم به شکل F اسکن می‌کند و در صفحات فرود کم‌متن به شکل Z (در فارسی معکوسِ راست‌به‌چپ).",
      en: "Eye-tracking reading habits: text-heavy pages are scanned in an F-shape (headings and leading words), whereas airy landing layouts follow a Z-path (mirrored in RTL).",
    },
    analogy: {
      fa: "کاربران اینترنت «نمی‌خوانند»، بلکه مثل شکارچی دنبال سرنخ‌های کلیدی روی صفحه «اسکن» می‌کنند.",
      en: "Web visitors rarely read word-for-word—they skim headlines and anchors like a radar sweep.",
    },
    inConversation: {
      fa: "«کلمات کلیدی هر تیتر را در ابتدای خط گذاشتیم تا در اسکن الگوی F فوری دیده شوند.»",
      en: "“We front-loaded keywords at the start of every bullet to match F-pattern scanning.”",
    },
    related: ["Visual Hierarchy", "RTL / BiDi Mirroring", "Usability Testing"],
  },
  {
    term: "Asymmetry & Balance",
    fa: "تقارن، عدم‌تقارن و تعادل",
    category: "visual-composition-layout",
    definition: {
      fa: "تعادل لزوماً به معنی تقارن آینه‌ای نیست؛ در ترکیب‌بندی نامتقارن، یک عنصر بزرگ در یک سمت با مجموعه‌ای از عناصر کوچک‌تر و فضای خالی در سمت مقابل توازن پویا می‌سازد.",
      en: "Visual equilibrium doesn't require mirror symmetry: asymmetrical balance offsets a bold element on one side with lighter elements and whitespace on the other.",
    },
    analogy: {
      fa: "مثل الاکلنگ که یک بزرگسال نزدیک مرکز با دو کودک در انتهای طرف دیگر به تعادل می‌رسد.",
      en: "Like a seesaw where one heavy block near the fulcrum balances two lighter blocks farther out.",
    },
    inConversation: {
      fa: "«ترکیب‌بندی نامتقارن ۶۰ به ۴۰ حس مجله‌ای مدرن‌تری از وسط‌چینِ تکراری می‌دهد.»",
      en: "“An asymmetric 60/40 split feels far more editorial than another centered template.”",
    },
    related: ["Visual Weight", "Rule of Thirds", "Whitespace (Negative Space)"],
  },
  {
    term: "Safe Area",
    fa: "ناحیهٔ امن نمایش",
    category: "visual-composition-layout",
    definition: {
      fa: "محدودهٔ مطمئن داخل صفحهٔ موبایل، تلویزیون یا فایل چاپی که در آن دکمه‌ها و متن‌ها پشت ناچ دوربین، نوار ژست پایین یا برش کاغذ پنهان نمی‌شوند.",
      en: "The guaranteed visible region on phones, TVs, or print layouts where critical text and controls avoid notches, home indicators, or trim blades.",
    },
    analogy: {
      fa: "مثل حاشیهٔ امن کنار جاده که هیچ تیر چراغ برقی را درست روی خط آسفالت نمی‌کارند.",
      en: "Like keeping road signs clear of the shoulder so nothing gets clipped off.",
    },
    inConversation: {
      fa: "«دکمهٔ ثبت سفارش در آیفون زیر نوار Home افتاده بود؛ با Safe Area Inset درستش کردیم.»",
      en: "“Adding bottom safe-area padding kept the sticky checkout CTA clear of the iOS home indicator.”",
    },
    related: ["Bleed, Trim & Safe Zone", "Touch Target Size", "Breakpoints (Responsive)"],
  },

  /* ── Typography & Type Craft (20) ── */
  {
    term: "Typeface vs Font",
    fa: "تایپ‌فیس (خانواده قلم) در برابر فونت",
    category: "typography-type-craft",
    definition: {
      fa: "تایپ‌فیس کل خانوادهٔ طراحی‌شدهٔ یک قلم است (مثلاً Vazirmatn یا Inter) و فونت یک فایل، وزن یا سبک مشخص از آن خانواده است (مثلاً Vazirmatn Bold 16px).",
      en: "A typeface is the complete design family (e.g., Inter or Vazirmatn), whereas a font is one specific weight, style, or deliverable file (e.g., Inter SemiBold).",
    },
    analogy: {
      fa: "تایپ‌فیس مثل «ترانه» است و فونت مثل «فایل MP3» آن ترانه با یک اجرای خاص.",
      en: "Typeface is the song; font is the specific MP3 recording you load and play.",
    },
    inConversation: {
      fa: "«برای کل برند یک تایپ‌فیس واحد انتخاب کردیم اما فقط دو وزن فونت را بارگذاری می‌کنیم تا سرعت بالا بماند.»",
      en: "“We picked one cohesive typeface for the brand and load only two font weights for speed.”",
    },
    related: ["Variable Font", "Serif vs Sans-Serif", "Display vs Body Type"],
  },
  {
    term: "Serif vs Sans-Serif",
    fa: "قلم سِریف (پایه‌دار) در برابر سن‌سریف",
    category: "typography-type-craft",
    definition: {
      fa: "قلم‌های سِریف در انتهای خطوط حروف زائده‌های کوچک تزئینی/هدایت‌کننده دارند (حس کتابی، رسمی و مطبوعاتی) و سن‌سریف بدون پایه و مدرن است (خوانایی تمیز در نمایشگر و UI).",
      en: "Serif typefaces have small decorative strokes at letter ends (editorial, classic feel), while sans-serifs omit them for clean, crisp UI legibility.",
    },
    analogy: {
      fa: "سریف مثل کت‌وشلوار کلاسیک و روزنامهٔ چاپی است؛ سن‌سریف مثل تابلوی مدرن فرودگاه.",
      en: "Serifs dress like a classic literary journal; sans-serifs speak like modern airport signage.",
    },
    inConversation: {
      fa: "«تیترهای دانشنامه را با حس سرمقاله‌ای و متن رابط کاربری را سن‌سریف خوانا چیدیم.»",
      en: "“Pairing an expressive display serif with a neutral sans-serif UI font adds instant personality.”",
    },
    related: ["Typeface vs Font", "Display vs Body Type", "Swiss Style (International Typographic)"],
  },
  {
    term: "Kerning",
    fa: "کرنینگ (فاصلهٔ اختصاصی میان دو حرف)",
    category: "typography-type-craft",
    definition: {
      fa: "تنظیم دقیق فضای خالی میان یک جفت حرف خاص (مثل A و V یا T و o) تا فاصلهٔ حروف از نظر بصری یکنواخت دیده شود، نه فقط روی کاغذ هندسی.",
      en: "Fine-tuning the horizontal space between one specific pair of characters (like AV or To) so letters look optically even.",
    },
    analogy: {
      fa: "مثل چیدن مبل‌های با شکل نامنظم کنار هم طوری که چشم فاصله‌ها را یکسان ببیند.",
      en: "Like spacing oddly shaped chairs around a table by eye rather than a rigid ruler.",
    },
    inConversation: {
      fa: "«قبل از خروجی نهایی لوگوتایپ، کرنینگ بین حروف درشت را دستی اصلاح کن.»",
      en: "“Before exporting the wordmark, tighten the kerning between those two display capitals.”",
    },
    related: ["Tracking (Letter-Spacing)", "Optical Alignment", "Logomark vs Logotype"],
  },
  {
    term: "Tracking (Letter-Spacing)",
    fa: "ترکینگ (فاصله‌گذاری یکنواخت حروف)",
    category: "typography-type-craft",
    definition: {
      fa: "افزایش یا کاهش یکنواخت فاصله میان «تمام» حروف یک واژه یا جمله—در حروف بزرگ انگلیسی کمی ترکینگ مثبت خوانایی می‌دهد، اما در خط پیوستهٔ فارسی نباید ترکینگ اضافه کرد چون حروف از هم می‌گسلند!",
      en: "Uniformly adjusting spacing across an entire word or block of text—great for small Latin uppercase labels, but avoided on connected Persian/Arabic scripts.",
    },
    analogy: {
      fa: "کرنینگ تنظیم فاصلهٔ دو مسافر خاص در صف است؛ ترکینگ تغییر فاصلهٔ تمام مسافران صف به‌طور یکجا.",
      en: "Kerning adjusts two neighbors; tracking spreads or tightens the entire row equally.",
    },
    inConversation: {
      fa: "«روی تیترهای خیلی درشت انگلیسی کمی ترکینگ منفی (−۰.۰۲em) دادیم اما در نسخهٔ فارسی ترکینگ را صفر نگه داشتیم.»",
      en: "“We tightened tracking on oversized Latin headlines while keeping letter-spacing at zero for Persian.”",
    },
    related: ["Kerning", "RTL / BiDi Mirroring", "Display vs Body Type"],
  },
  {
    term: "Leading (Line Height)",
    fa: "فاصلهٔ سطرها (لیدینگ)",
    category: "typography-type-craft",
    definition: {
      fa: "فاصلهٔ عمودی میان خطوط پایهٔ دو سطر متوالی متن؛ معمولاً برای متن فارسی ۱.۷ تا ۱.۹ و برای انگلیسی ۱.۴۵ تا ۱.۶ برابر اندازهٔ فونت است تا چشم هنگام برگشت به خط بعد گم نشود.",
      en: "The vertical distance between baselines of consecutive lines of text—typically 1.45–1.6× for Latin body copy and 1.7–1.9× for Persian scripts.",
    },
    analogy: {
      fa: "مثل فاصلهٔ بین خطوط پیست دوومیدانی؛ اگر خیلی تنگ باشد دوندگان (اعراب و نقطه‌ها) به هم می‌خورند.",
      en: "Like lanes on a running track—too narrow and descenders collide with the line below.",
    },
    inConversation: {
      fa: "«متن فارسی نقطه‌دار است؛ با بالا بردن Line-Height به ۱.۸، خوانایی پاراگراف دو برابر شد.»",
      en: "“Increasing line-height from 1.2 to 1.65 made long-form articles dramatically easier to scan.”",
    },
    related: ["Baseline Grid", "Measure (Line Length)", "Ascender & Descender"],
  },
  {
    term: "x-Height",
    fa: "ارتفاع x (بدنهٔ حروف کوچک)",
    category: "typography-type-craft",
    definition: {
      fa: "ارتفاع بدنهٔ اصلی حروف کوچک (مثل حرف x) نسبت به حروف بزرگ؛ فونت‌هایی با x-Height بزرگ‌تر در اندازه‌های ریز موبایل و تابلوهای جاده بسیار خواناتر دیده می‌شوند.",
      en: "The height of lowercase letter bodies (like 'x') relative to capitals—generous x-height dramatically boosts readability at small UI sizes.",
    },
    analogy: {
      fa: "دو ساختمان ممکن است با آنتن هم‌ارتفاع باشند، اما ساختمانی که طبقات اصلی‌اش بلندتر است جادارتر دیده می‌شود.",
      en: "Two fonts set at 16px can look completely different in size depending on their x-height.",
    },
    inConversation: {
      fa: "«فونت Inter به‌خاطر x-Height بلند، در سایز ۱۲ پیکسل جدول‌ها خیلی تمیزتر از فونت‌های کلاسیک خوانده می‌شود.»",
      en: "“Inter's tall x-height keeps 12px data-table labels legible where classic book fonts blur.”",
    },
    related: ["Baseline", "Ascender & Descender", "Optical Size"],
  },
  {
    term: "Baseline",
    fa: "خط پایه (بیس‌لاین)",
    category: "typography-type-craft",
    definition: {
      fa: "خط افقی نامرئی که بدنهٔ اصلی بیشتر حروف روی آن می‌نشینند و پایه‌های حروفی مثل g و y (یا در فارسی ق، ل و ن) از زیر آن پایین می‌روند.",
      en: "The invisible horizontal floor upon which most letterforms sit, while descenders dip below it.",
    },
    analogy: {
      fa: "مثل خط زمین در نقاشی؛ بدون خط زمین، حروف انگار در هوا معلق‌اند.",
      en: "Like the ground line in a sketch—aligning icons and numbers to the baseline locks typography together.",
    },
    inConversation: {
      fa: "«عدد قیمت و واحد تومان را روی خط پایه (Baseline) هم‌تراز کن نه وسط عمودی.»",
      en: "“Align the large price numeral and currency suffix on their text baseline, not box center.”",
    },
    related: ["Baseline Grid", "x-Height", "Overshoot (Typography)"],
  },
  {
    term: "Ascender & Descender",
    fa: "بالارونده و پایین‌روندهٔ حروف",
    category: "typography-type-craft",
    definition: {
      fa: "بالارونده بخش‌هایی از حروف است که از ارتفاع x بالاتر می‌روند (مثل b، h، الف، ک) و پایین‌رونده بخش‌هایی که زیر خط پایه می‌افتند (مثل p، y، ر، م، ق).",
      en: "Ascenders rise above x-height (b, d, h) while descenders drop below the baseline (g, p, y)—giving words their unique recognizable silhouettes.",
    },
    analogy: {
      fa: "مثل خط آسمان شهر (Skyline)؛ مغز ما واژه‌ها را از روی همین برجستگی‌ها سریع تشخیص می‌دهد.",
      en: "Like a city skyline—their peaks and dips help readers recognize familiar words at a glance.",
    },
    inConversation: {
      fa: "«اگر Line-Height خیلی کم باشد، پایین‌روندهٔ خط بالا با بالاروندهٔ خط پایین برخورد می‌کند.»",
      en: "“Tight leading causes descenders on line one to crash into ascenders on line two.”",
    },
    related: ["Baseline", "x-Height", "Leading (Line Height)"],
  },
  {
    term: "Measure (Line Length)",
    fa: "طول سطر (مِژر)",
    category: "typography-type-craft",
    definition: {
      fa: "تعداد کاراکترها در هر سطر پاراگراف؛ محدودهٔ ایده‌آل برای مطالعهٔ راحت حدود ۴۵ تا ۷۵ کاراکتر است تا چشم در مسیر رفت‌وبرگشت خسته نشود یا خط را گم نکند.",
      en: "The character width of a single line of text—ideally 45 to 75 characters so readers neither fatigue scanning wide rows nor jump lines constantly.",
    },
    analogy: {
      fa: "پاراگرافی که تمام عرض مانیتور عریض را پر کند مثل تماشای تنیس از ردیف اول است؛ گردن چشم خسته می‌شود!",
      en: "Full-width desktop paragraphs force your eyes to swing back and forth like watching tennis from court-side.",
    },
    inConversation: {
      fa: "«عرض ستون مقاله را روی `max-w-prose` (حدود ۶۵ کاراکتر) قفل کردیم تا خواندن طولانی لذت‌بخش بماند.»",
      en: "“Capping article prose at 65ch fixed the exhausting full-bleed reading width.”",
    },
    related: ["Leading (Line Height)", "Dyslexia-Friendly Typography", "Grid-Based Editorial Design"],
  },
  {
    term: "Modular Type Scale",
    fa: "مقیاس تایپوگرافی مدولار",
    category: "typography-type-craft",
    definition: {
      fa: "رشته‌ای از اندازه‌های فونت که با ضرب شدن یک عدد پایه (مثلاً ۱۶px) در یک نسبت ثابت (مثل ۱.۲۵ یا ۱.۳۳۳) ساخته می‌شود تا هارمونی منسجمی بین تیترها و متن ایجاد شود.",
      en: "A harmonious ladder of font sizes generated by multiplying a base size (e.g., 16px) by a consistent ratio (such as 1.25 Major Third).",
    },
    analogy: {
      fa: "مثل پله‌های یک نردبان با فاصلهٔ حساب‌شده به‌جای انتخاب تصادفی ۱۷، ۲۱ و ۲۳ پیکسل.",
      en: "Like musical notes tuned to a scale rather than picking random frequencies.",
    },
    inConversation: {
      fa: "«با مقیاس ۱.۲۵، تفاوت H1 تا H3 بدون شلوغی کاملاً قابل‌تشخیص شد.»",
      en: "“Using a 1.25 modular scale gave every heading tier clear distinction without arbitrary sizes.”",
    },
    related: ["Golden Ratio", "Visual Hierarchy", "Design Token"],
  },
  {
    term: "Ligature",
    fa: "لیگاتور (حروف پیوستهٔ ترکیبی)",
    category: "typography-type-craft",
    definition: {
      fa: "ادغام هوشمندانهٔ دو یا چند حرف مجاور در یک شکل واحد و زیباتر (مثل `fi` و `fl` در لاتین یا `لا` و اتصالات کشیده در تایپوگرافی فارسی) برای جلوگیری از برخورد ناموزون.",
      en: "A custom single glyph combining two or more adjacent characters (like fi, fl, or Arabic/Persian lam-alef) to prevent awkward collisions.",
    },
    analogy: {
      fa: "مثل دو هم‌رقص که به جای تنه زدن به هم، یک حرکت مشترک هماهنگ اجرا می‌کنند.",
      en: "Like two letters shaking hands smoothly instead of crashing their dots and hooks together.",
    },
    inConversation: {
      fa: "«در فونت‌های کدنویسی مثل JetBrains Mono، لیگاتورها علامت `=>` را به یک فلش یکپارچه تبدیل می‌کنند.»",
      en: "“Discretionary ligatures in coding fonts turn `!==` into a single crisp mathematical glyph.”",
    },
    related: ["Typeface vs Font", "Kerning", "Monospace Font"],
  },
  {
    term: "Variable Font",
    fa: "فونت متغیر (Variable Font)",
    category: "typography-type-craft",
    definition: {
      fa: "یک فایل فونت مدرن که به‌جای چند فایل جداگانه برای وزن‌ها و عرض‌ها، محورهای پیوسته‌ای (وزن، عرض، شیب، اندازهٔ بصری) در دل خود دارد و هم حجم صفحه را کم می‌کند و هم انیمیشن تایپ ممکن می‌سازد.",
      en: "A single OpenType font file containing continuous design axes (weight, width, slant, optical size)—replacing dozens of static files and enabling fluid transitions.",
    },
    analogy: {
      fa: "مثل کلید دیمر نور به‌جای داشتن پنج کلید جداگانه برای نور کم، متوسط و زیاد.",
      en: "Like a smooth dimmer dial instead of carrying six separate lightbulbs.",
    },
    inConversation: {
      fa: "«با مهاجرت به نسخهٔ Variable فونت Vazirmatn، به جای ۶ فایل فقط یک فایل بارگذاری می‌کنیم.»",
      en: "“Switching to a variable font cut four separate weight files down to one cached download.”",
    },
    related: ["Typeface vs Font", "Optical Size", "Kinetic Typography"],
  },
  {
    term: "Optical Size",
    fa: "اندازهٔ بصری فونت (Optical Size)",
    category: "typography-type-craft",
    definition: {
      fa: "طراحی نسخه‌های ظریف‌تر و فشرده‌تر یک فونت برای تیترهای غول‌پیکر (Display) و نسخه‌های مقاوم‌تر با خطوط ضخیم‌تر و فضای بازتر برای متن‌های ریز (Text/Caption).",
      en: "Tailoring a typeface's stroke contrast and spacing specifically for its rendered size—delicate and tight for giant headlines, sturdier and open for tiny captions.",
    },
    analogy: {
      fa: "نقشهٔ یک خیابان روی بیلبورد بزرگراه با همان نقشه روی ساعت هوشمند نباید ضخامت خط یکسانی داشته باشد.",
      en: "A tiny wristwatch dial needs bolder, more open numerals than a six-foot station clock.",
    },
    inConversation: {
      fa: "«محور `opsz` در فونت متغیر باعث می‌شود در سایز ۱۲ پیکسل حروف محو نشوند.»",
      en: "“Enabling the optical-size axis keeps 11px footnotes sturdy while letting 64px titles stay razor-sharp.”",
    },
    related: ["Variable Font", "Display vs Body Type", "x-Height"],
  },
  {
    term: "Overshoot (Typography)",
    fa: "بیرون‌زدگی بصری حروف (اورشوت)",
    category: "typography-type-craft",
    definition: {
      fa: "طراحی عمدی حروف گرد یا نوک‌تیز (مثل O، A، ه، م) به‌اندازهٔ ۱ تا ۳ درصد بلندتر از خط پایه و خط بالایی، تا چشم انسان آن‌ها را دقیقاً هم‌قد حروف تخت (مثل H) ببیند.",
      en: "Intentionally extending curved or pointed glyphs (O, S, A) 1–3% past the baseline and cap-height so they optically look the exact same height as flat letters (H, E).",
    },
    analogy: {
      fa: "اگر یک دایره و یک مربع دقیقاً یک قد باشند، دایره در چشم کوتاه‌تر دیده می‌شود؛ اورشوت این خطای دید را اصلاح می‌کند.",
      en: "A circle mathematically equal in height to a square looks smaller—overshoot fixes that optical illusion.",
    },
    inConversation: {
      fa: "«بدون اورشوت، حروف گرد در لوگو کوتاه‌تر و فرورفته‌تر از حروف صاف دیده می‌شوند.»",
      en: "“Without optical overshoot on the 'O' and 'C', a geometric wordmark looks awkwardly uneven.”",
    },
    related: ["Optical Alignment", "Baseline", "Ink Trap"],
  },
  {
    term: "Ink Trap",
    fa: "تلهٔ جوهر (Ink Trap)",
    category: "typography-type-craft",
    spotlight: "niche",
    definition: {
      fa: "برش‌های ریز مثلثی در گوشه‌های تنگ داخلی حروف که ابتدا برای جلوگیری از پخش شدن جوهر روی کاغذ روزنامه اختراع شد و امروز در تایپوگرافی مدرن به‌عنوان امضای زیباشناختی تیز هم به کار می‌رود.",
      en: "Tiny notched cutouts carved into tight inner corners of letterforms—invented so wet newsprint ink wouldn't bleed into dark blobs, now also prized as sharp display craft.",
    },
    analogy: {
      fa: "مثل شیارهای تخلیهٔ آب روی آسفالت تا جوهر اضافی در زاویه‌های تند جمع نشود و شکل حرف تمیز بماند.",
      en: "Like tiny drainage notches giving excess ink a place to pool so letter corners print crisp.",
    },
    inConversation: {
      fa: "«فونت Bell Centennial با Ink Trap طراحی شد تا در دفترچهٔ تلفن ۶ پونتی روی کاغذ ارزان همچنان خوانا بماند.»",
      en: "“Matthew Carter carved deep ink traps into Bell Centennial so 6pt phonebooks stayed razor-sharp.”",
    },
    related: ["Overshoot (Typography)", "Font Hinting", "Letterpress"],
  },
  {
    term: "Tabular Numerals",
    fa: "اعداد هم‌عرض جدولی",
    category: "typography-type-craft",
    definition: {
      fa: "حالتی از اعداد فونت (`tabular-nums`) که در آن تمام رقم‌ها از ۰ تا ۹ دقیقاً عرض افقی یکسانی دارند تا ستون قیمت‌ها در جداول و شمارنده‌های زنده هنگام تغییر نلرزند.",
      en: "Numerals set on identical horizontal widths (`font-variant-numeric: tabular-nums`) so financial columns align vertically and live timers never jitter.",
    },
    analogy: {
      fa: "مثل جدول شطرنج که هر رقم صندلی هم‌اندازه دارد؛ رقم ۱ لاغرتر از ۸ جای کمتری نمی‌گیرد.",
      en: "Like giving every digit its own identical parking spot so a ticking clock never wobbles.",
    },
    inConversation: {
      fa: "«روی تمام اعداد داشبورد کلاس `tabular-nums` گذاشتیم تا ستون مبالغ تراز بماند.»",
      en: "“Adding tabular numerals stopped the live countdown timer from jiggling horizontally.”",
    },
    related: ["Monospace Font", "Alignment", "Data Visualization Grammar"],
  },
  {
    term: "Orphan & Widow",
    fa: "سطر یتیم و بیوه (در صفحه‌آرایی)",
    category: "typography-type-craft",
    definition: {
      fa: "تک‌واژه یا تک‌سطری که تنها و بی‌کس در انتهای یک پاراگراف یا ابتدای ستون/صفحهٔ بعدی جا می‌ماند و توازن و ریتم خواندن را برهم می‌زند.",
      en: "A lone word left dangling on the final line of a paragraph (widow/runt) or a single line stranded at the top or bottom of a column or page (orphan).",
    },
    analogy: {
      fa: "مثل یک کلمهٔ سرگردان که از قطار پاراگراف جا مانده و در سطر آخر تنها ایستاده است.",
      en: "Like a straggler trailing behind a marching band, breaking the silhouette of the block.",
    },
    inConversation: {
      fa: "«با خاصیت CSS `text-wrap: balance` روی تیترها جلوی ماندن تک‌کلمه در خط آخر را گرفتیم.»",
      en: "“Applying `text-wrap: balance` on hero headings eliminated awkward single-word orphans.”",
    },
    related: ["Measure (Line Length)", "Grid-Based Editorial Design", "Leading (Line Height)"],
  },
  {
    term: "Monospace Font",
    fa: "فونت هم‌عرض (مونواسپیس)",
    category: "typography-type-craft",
    definition: {
      fa: "تایپ‌فیسی که در آن هر کاراکتر (چه i و چه W) دقیقاً عرض افقی یکسانی اشغال می‌کند؛ استاندارد ویرایشگر کد، ترمینال، شمارهٔ فاکتور و داده‌های فنی.",
      en: "A typeface where every single character occupies the exact same horizontal width—essential for code, terminal output, and technical IDs.",
    },
    analogy: {
      fa: "مثل ماشین‌تحریر کلاسیک که پس از هر کلید دقیقاً یک پلهٔ مساوی جلو می‌رفت.",
      en: "Like a vintage typewriter carriage advancing one identical notch per keystroke.",
    },
    inConversation: {
      fa: "«اصطلاحات انگلیسی و کدهای خطا را با فونت Monospace متمایز کردیم تا فوری اسکن شوند.»",
      en: "“Setting token names and API codes in monospace separates technical keys from prose.”",
    },
    related: ["Tabular Numerals", "Typeface vs Font", "Ligature"],
  },
  {
    term: "Display vs Body Type",
    fa: "قلم نمایشی در برابر قلم متن",
    category: "typography-type-craft",
    definition: {
      fa: "قلم نمایشی (Display) برای تیترهای بزرگ و شخصیت دادن به برند طراحی می‌شود (پرکنتراست و چشم‌گیر)، اما قلم متن (Body) برای خواندن بی‌خستگی هزاران کلمه در سایز ۱۴ تا ۱۸ پیکسل بهینه است.",
      en: "Display faces are crafted for personality and punch at large headline sizes, whereas body faces prioritize quiet endurance across thousands of small words.",
    },
    analogy: {
      fa: "قلم نمایشی مثل تابلو نئون سردر مغازه است؛ قلم متن مثل صندلی راحت سالن مطالعه.",
      en: "Display type is the marquee sign outside the theater; body type is the comfortable seat inside.",
    },
    inConversation: {
      fa: "«استفاده از فونت نمایشی فانتزی برای متن پاراگراف، کاربر را ظرف ۱۰ ثانیه خسته می‌کند.»",
      en: "“Never set long body copy in a decorative display face—it shreds readability after two lines.”",
    },
    related: ["Optical Size", "Serif vs Sans-Serif", "Typeface vs Font"],
  },
  {
    term: "Font Hinting",
    fa: "هینتینگ فونت (تنظیم پیکسلی حروف)",
    category: "typography-type-craft",
    spotlight: "niche",
    definition: {
      fa: "دستورالعمل‌های ریاضی نهفته داخل فایل فونت که خطوط برداری حروف را روی نمایشگرهای کم‌تراکم به شبکهٔ پیکسل‌ها می‌چسباند تا متن در سایز ریز تار یا دوده‌آلود نشود.",
      en: "Mathematical instructions embedded inside font files that snap vector outlines onto low-DPI pixel grids so tiny letters render crisp instead of blurry.",
    },
    analogy: {
      fa: "مثل راهنمای دوخت که الگوی منحنی را روی خانه‌های شطرنجی پارچهٔ شماره‌دوزی طوری می‌نشاند که شکل واضح بماند.",
      en: "Like snapping a smooth sketch onto graph paper squares so thin lines don't blur across two pixels.",
    },
    inConversation: {
      fa: "«روی مانیتورهای معمولی ویندوز، فونت بدون Hinting مناسب در سایز ۱۳ پیکسل مات و نامنظم دیده می‌شود.»",
      en: "“On standard-DPI Windows screens, poor font hinting makes 13px UI labels look fuzzy and uneven.”",
    },
    related: ["Ink Trap", "DPI vs PPI", "Vector vs Raster"],
  },
];
