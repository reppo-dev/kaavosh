import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Design Glossary Shard 5/6: Motion & Prototyping (18) + Architecture & Spatial Design (18) = 36 terms.
 * Consumed by: src/data/design/glossary/index.ts
 */
export const termsMotionArch: GlossaryTerm[] = [
  /* ── Motion & Prototyping (18) ── */
  {
    term: "Wireframe (Lo-Fi vs Hi-Fi)",
    fa: "وایرفریم (کم‌جزئیات و پرجزئیات)",
    category: "motion-prototyping",
    definition: {
      fa: "طرح اسکلتی صفحه که پیش از ورود به رنگ و زیبایی‌شناسی نهایی، ساختار اطلاعات، چیدمان و جریان کاربر را آزمایش می‌کند؛ نسخهٔ Lo-Fi سریع و طرح‌وار است و Hi-Fi نزدیک به محصول نهایی.",
      en: "A skeletal layout blueprint testing structure, hierarchy, and flow before visual polish—ranging from fast low-fidelity sketches to pixel-accurate high-fidelity screens.",
    },
    analogy: {
      fa: "مثل نقشهٔ پلان معماری با مداد؛ جابه‌جا کردن یک دیوار روی کاغذ پنج ثانیه طول می‌کشد اما بعد از بتن‌ریزی پرهزینه است.",
      en: "Like a pencil floor plan—moving a wall takes five seconds on paper and five weeks after concrete is poured.",
    },
    inConversation: {
      fa: "«اول با وایرفریم خاکستری جریان پرداخت را تست کنیم تا جلسه سر رنگ دکمه منحرف نشود.»",
      en: "“Let's review grayscale wireframes first so stakeholders critique the flow rather than debating button colors.”",
    },
    related: ["Prototype", "Information Architecture (IA)", "User Journey Map"],
  },
  {
    term: "Prototype",
    fa: "پروتوتایپ (نمونهٔ تعاملی اولیه)",
    category: "motion-prototyping",
    definition: {
      fa: "مدل قابل کلیک یا قابل لمس از محصول (از کاغذ تا فیگما یا کد واقعی) که برای آزمودن فرضیه‌ها با کاربران واقعی و انتقال دقیق رفتار تعاملی به تیم مهندسی ساخته می‌شود.",
      en: "An interactive simulation—paper, Figma, or coded—used to validate assumptions with real users and communicate interaction feel before full engineering.",
    },
    analogy: {
      fa: "مثل ماکت یا خودروی آزمایشی که قبل از راه‌اندازی خط تولید میلیون‌دلاری در تونل باد تست می‌شود.",
      en: "Like a wind-tunnel test model built before committing millions to a factory assembly line.",
    },
    inConversation: {
      fa: "«یک پروتوتایپ پنج‌صفحه‌ای در فیگما ساختیم و در تست با پنج کاربر، دو گرهٔ اصلی را همان روز اول پیدا کردیم.»",
      en: "“A five-screen clickable prototype uncovered two major checkout snags in a single afternoon of testing.”",
    },
    related: ["Wireframe (Lo-Fi vs Hi-Fi)", "Usability Testing", "Design Handoff"],
  },
  {
    term: "Easing Curve (Cubic Bezier)",
    fa: "منحنی شتاب و نرمی (Easing)",
    category: "motion-prototyping",
    definition: {
      fa: "تابع ریاضی که سرعت تغییر یک انیمیشن را در طول زمان کنترل می‌کند تا حرکت‌ها مثل دنیای واقعی با شتاب شروع یا آرام متوقف شوند (Ease-Out برای ورود عناصر رابط، نه حرکت خطی و رباتیک).",
      en: "A timing function shaping how an animation accelerates and decelerates over time so motion feels natural—using ease-out for entering UI instead of robotic linear speed.",
    },
    analogy: {
      fa: "مثل ترمز کردن نرم قطار در ایستگاه به جای برخورد ناگهانی با دیوار در سرعت ثابت.",
      en: "Like a train gliding smoothly to a halt instead of slamming to a dead stop at constant speed.",
    },
    inConversation: {
      fa: "«منو وقتی با منحنی `cubic-bezier(0.16, 1, 0.3, 1)` باز می‌شود سریع و تیز است اما نرم می‌نشیند.»",
      en: "“An exponential ease-out curve makes the drawer snap open responsively and settle with zero harshness.”",
    },
    related: ["Bezier Curve", "Spring Physics (Motion)", "Duration & Choreography"],
  },
  {
    term: "Spring Physics (Motion)",
    fa: "فیزیک فنر در انیمیشن",
    category: "motion-prototyping",
    definition: {
      fa: "مدل حرکتی مبتنی بر سختی (Stiffness)، میرایی (Damping) و جرم به‌جای زمان ثابت؛ مزیت بزرگش این است که اگر کاربر وسط حرکت جهت را عوض کند یا با سرعت انگشت بکشد، انیمیشن بی‌وقفه و طبیعی سرعت اولیه را ادامه می‌دهد.",
      en: "Physics-based animation driven by stiffness, damping, and mass rather than fixed durations—naturally preserving gesture velocity and remaining smoothly interruptible.",
    },
    analogy: {
      fa: "مثل کشیدن و رها کردن یک کارت واقعی روی میز یا فنر خودرو؛ هرچقدر تندتر هل بدهی، طبیعی‌تر واکنش نشان می‌دهد.",
      en: "Like flicking a real card on a table—it inherits your finger's velocity and smoothly reverses if interrupted.",
    },
    inConversation: {
      fa: "«برای Bottom Sheet موبایل که با انگشت کشیده می‌شود، فیزیک فنر خیلی زنده‌تر از منحنی زمان‌دار عمل می‌کند.»",
      en: "“For a swipeable mobile bottom sheet, spring physics feels far more responsive than a fixed-duration ease.”",
    },
    related: ["Easing Curve (Cubic Bezier)", "Micro-interaction", "Anticipation & Follow-Through"],
  },
  {
    term: "Anticipation & Follow-Through",
    fa: "پیش‌حرکت (Anticipation) و دنباله‌روی",
    category: "motion-prototyping",
    definition: {
      fa: "دو اصل کلاسیک انیمیشن: پیش‌حرکت (مثل کمی خم شدن پیش از پرش) مخاطب را برای اتفاق بعدی آماده می‌کند و دنباله‌روی (توقف دیرتر بخش‌های فرعی) به حرکت وزن و جان می‌بخشد.",
      en: "Classic animation principles: anticipation telegraphs an upcoming action (crouching before a leap), while follow-through lets secondary parts settle organically after the main stop.",
    },
    analogy: {
      fa: "مثل بازیکنی که قبل از شوت پا را عقب می‌برد (پیش‌حرکت) و پس از ضربه بدنش کمی ادامه می‌دهد (دنباله‌روی).",
      en: "Like a pitcher winding up before throwing (anticipation) and letting their arm swing through after release.",
    },
    inConversation: {
      fa: "«در انیمیشن برند و آیکون موفقیت، کمی دنباله‌روی ملایم حس زنده می‌دهد؛ اما در ابزارهای کاری سریع باید بسیار ظریف باشد.»",
      en: "“Subtle follow-through brings brand celebrations alive, though utilitarian UI should keep anticipation minimal.”",
    },
    related: ["12 Principles of Animation", "Spring Physics (Motion)", "Micro-interaction"],
  },
  {
    term: "Keyframe",
    fa: "کی‌فریم (فریم کلیدی)",
    category: "motion-prototyping",
    definition: {
      fa: "نقاط زمانی مشخص در خط زمان (Timeline) که حالت دقیق یک ویژگی (موقعیت، مقیاس، شفافیت یا چرخش) در آن تعریف می‌شود و موتور انیمیشن فریم‌های میانی را بین آن‌ها می‌سازد.",
      en: "Explicit anchor points on a timeline defining exact property values (position, scale, opacity), between which the engine interpolates intermediate frames.",
    },
    analogy: {
      fa: "مثل ترسیم ایستگاه‌های مبدأ، میانه و مقصد در نقشهٔ سفر؛ مسیر بینشان به‌صورت خودکار پر می‌شود.",
      en: "Like plotting start, apex, and landing poses while the computer draws all frames in between.",
    },
    inConversation: {
      fa: "«انیمیشن تپش نشانگر زنده را فقط با سه کی‌فریم در CSS نوشتیم تا بدون بار جاوااسکریپت روی GPU اجرا شود.»",
      en: "“We built the live pulse indicator with three CSS keyframes running purely on the compositor thread.”",
    },
    related: ["Tweening (Interpolation)", "Frame Rate (FPS)", "Easing Curve (Cubic Bezier)"],
  },
  {
    term: "Frame Rate (FPS)",
    fa: "نرخ فریم (FPS)",
    category: "motion-prototyping",
    definition: {
      fa: "تعداد تصاویر متوالی نمایش‌داده‌شده در هر ثانیه؛ در انیمیشن سینمایی معمولاً ۲۴ فریم، و در رابط کاربری مدرن ۶۰ تا ۱۲۰ فریم بر ثانیه (کمتر از ۱۶.۶ میلی‌ثانیه برای هر فریم) برای نرمی کامل ضروری است.",
      en: "Frames rendered per second—24 FPS in cinema, and 60–120 FPS (<= 16.6ms frame budget) in modern interactive UI for buttery-smooth responsiveness.",
    },
    analogy: {
      fa: "مثل سرعت ورق زدن دفترچهٔ نقاشی متحرک (Flipbook): هرچه سریع‌تر و یکنواخت‌تر، حرکت واقعی‌تر.",
      en: "Like flipping a flipbook—skip frames and the illusion shatters into jarring stutter (jank).",
    },
    inConversation: {
      fa: "«انیمیشن کردن `transform` و `opacity` به جای `width` باعث می‌شود نرخ فریم روی موبایل ثابت ۶۰ FPS بماند.»",
      en: "“Animating transform and opacity instead of layout properties keeps the transition locked at 60 FPS.”",
    },
    related: ["Keyframe", "Duration & Choreography", "Micro-interaction"],
  },
  {
    term: "Tweening (Interpolation)",
    fa: "میان‌یابی فریم (Tweening)",
    category: "motion-prototyping",
    definition: {
      fa: "محاسبهٔ خودکار مقادیر و فریم‌های میانی (In-betweens) میان دو کی‌فریم بر اساس منحنی شتاب انتخاب‌شده، که جابه‌جایی نرم رنگ، ابعاد یا مسیر SVG را ممکن می‌کند.",
      en: "Automatically calculating intermediate values between two keyframes along an easing curve to smoothly morph position, color, or vector paths.",
    },
    analogy: {
      fa: "در استودیوی دیزنی استادان فقط حالت اول و آخر را می‌کشیدند و دستیاران (In-betweeners) نقاشی‌های وسط را تکمیل می‌کردند.",
      en: "Named after classic studio ‘in-betweeners’ who drew the smooth frames connecting lead animators' key poses.",
    },
    inConversation: {
      fa: "«برای میان‌یابی روان رنگ بین دو حالت، بهتر است در فضای OKLCH انجام شود تا وسط راه خاکستری و کدر نشود.»",
      en: "“Interpolating color tweens in OKLCH avoids the muddy gray midpoint you get in sRGB.”",
    },
    related: ["Keyframe", "Easing Curve (Cubic Bezier)", "OKLCH Color Space"],
  },
  {
    term: "Shared Element Transition",
    fa: "انتقال عنصر مشترک",
    category: "motion-prototyping",
    definition: {
      fa: "انیمیشن پیوسته‌ای که در آن یک عنصر واحد (مثل تصویر کارت یا عنوان) هنگام تغییر صفحه به‌جای ناپدید شدن و ظاهر شدن دوباره، مستقیماً به موقعیت و ابعاد جدیدش در صفحهٔ مقصد تغییر شکل می‌دهد.",
      en: "A continuous transition where an element (like a card thumbnail) morphs smoothly into its hero position on the destination screen instead of hard-cutting.",
    },
    analogy: {
      fa: "مثل برداشتن یک عکس از آلبوم و نزدیک آوردنش به صورت؛ چشم هیچ‌وقت ارتباط قبل و بعد را گم نمی‌کند.",
      en: "Like lifting a photo out of an album and expanding it closer—your eye never loses track of what opened.",
    },
    inConversation: {
      fa: "«با `layoutId` در Motion یا View Transitions API، کارت محصول مستقیم به هدر صفحهٔ جزئیات تبدیل می‌شود.»",
      en: "“Using shared element transitions connects the catalog card directly to the detail header with effortless clarity.”",
    },
    related: ["Spatial Continuity", "Duration & Choreography", "Spring Physics (Motion)"],
  },
  {
    term: "Parallax Scrolling",
    fa: "اسکرول پارالاکس (اختلاف منظر)",
    category: "motion-prototyping",
    definition: {
      fa: "حرکت لایه‌های پس‌زمینه و پیش‌زمینه با سرعت‌های متفاوت هنگام اسکرول صفحه برای ایجاد توهم عمق سه‌بعدی؛ باید محتاطانه و با احترام به Reduced Motion به کار رود.",
      en: "Moving background and foreground layers at different speeds during scrolling to create depth—effective in editorial stories when kept subtle and accessible.",
    },
    analogy: {
      fa: "مثل نگاه کردن از پنجرهٔ قطار: تیرهای برق نزدیک با سرعت می‌گذرند اما کوه‌های دوردست آرام حرکت می‌کنند.",
      en: "Like looking out a train window—nearby trees rush past while distant mountains drift slowly.",
    },
    inConversation: {
      fa: "«پارالاکس ملایم در هدر روایت بصری عالی است، اما وقتی `prefers-reduced-motion` فعال است باید خاموش شود.»",
      en: "“Keep parallax subtle so it adds depth without stealing scroll control, and disable it under reduced motion.”",
    },
    related: ["Scroll-Linked Animation", "Reduced Motion", "Spatial Continuity"],
  },
  {
    term: "Spatial Continuity",
    fa: "پیوستگی فضایی",
    category: "motion-prototyping",
    definition: {
      fa: "حفظ یک نقشهٔ ذهنی ثابت از محل ورود و خروج صفحات، منوها و پنل‌ها در فضا؛ مثلاً منویی که از راست باز می‌شود باید دوباره به راست جمع شود تا کاربر دچار سردرگمی مکانی نشود.",
      en: "Maintaining a consistent mental map of where views live in space—if a panel enters from the right, dismissing it returns it to the right.",
    },
    analogy: {
      fa: "مثل کشوی میز کار: اگر کشو را جلو بکشی و بعد هنگام بستن به سقف پرواز کند، مغزت گیج می‌شود!",
      en: "Like a desk drawer—it slides out from one direction and always tucks back where it came from.",
    },
    inConversation: {
      fa: "«در رابط فارسی RTL، رفتن به صفحهٔ بعدی باید از چپ وارد شود تا پیوستگی فضایی با جهت خواندن هم‌راستا باشد.»",
      en: "“Consistent directional transitions build spatial continuity so users always know how deep they are in a flow.”",
    },
    related: ["Shared Element Transition", "Mental Model", "RTL / BiDi Mirroring"],
  },
  {
    term: "Duration & Choreography",
    fa: "مدت‌زمان و کارگردانی حرکت",
    category: "motion-prototyping",
    definition: {
      fa: "تنظیم دقیق سرعت انیمیشن متناسب با اندازهٔ عنصر و مسافت حرکت (معمولاً ۱۰۰ تا ۲۰۰ میلی‌ثانیه برای ریزتعامل‌ها و ۲۵۰ تا ۴۰۰ میلی‌ثانیه برای انتقال‌های بزرگ) و هماهنگی زمان‌بندی چند عنصر با هم.",
      en: "Calibrating animation speed to travel distance and object size (100–200ms micro, 250–400ms macro) and coordinating multi-element sequences so screens feel crisp, never sluggish.",
    },
    analogy: {
      fa: "مثل رقص گروهی با رهبری دقیق: همه با هم اما بدون برخورد و بدون معطل کردن تماشاگر حرکت می‌کنند.",
      en: "Like a tight stage ensemble—synchronized timing where small accents snap quickly and large panels glide smoothly.",
    },
    inConversation: {
      fa: "«انیمیشن خروج معمولاً کمی سریع‌تر از ورود است چون کاربر تصمیمش را گرفته و نمی‌خواهد منتظر بماند.»",
      en: "“Exits should be slightly faster than entrances—once the user dismisses a dialog, get out of their way.”",
    },
    related: ["Stagger Animation", "Easing Curve (Cubic Bezier)", "Frame Rate (FPS)"],
  },
  {
    term: "Stagger Animation",
    fa: "انیمیشن پلکانی (استگر)",
    category: "motion-prototyping",
    definition: {
      fa: "ورود یا خروج پیاپی اعضای یک فهرست یا شبکه با تأخیر بسیار کوتاه بین هر عضو (معمولاً ۲۰ تا ۵۰ میلی‌ثانیه) که چشم را هدایت می‌کند بدون اینکه کل صفحه را کند نشان دهد.",
      en: "Animating sibling items in sequence with a tiny 20–50ms offset between each item, guiding the eye smoothly while keeping total wait time brief.",
    },
    analogy: {
      fa: "مثل افتادن منظم مهره‌های دومینو یا ورق‌خوردن سریع کارت‌ها با یک ریتم موجی.",
      en: "Like a crisp wave of dominoes—rhythmic, scannable, and capped so long lists don't drag.",
    },
    inConversation: {
      fa: "«تأخیر استگر روی کارت‌ها را ۳۰ میلی‌ثانیه و سقف کل را ۲۵۰ میلی‌ثانیه بگذار تا کاربر منتظر بارگذاری نماند.»",
      en: "“Keep stagger delays around 30ms and cap total stagger time so long grids feel snappy, not theatrical.”",
    },
    related: ["Duration & Choreography", "Visual Hierarchy", "Easing Curve (Cubic Bezier)"],
  },
  {
    term: "Lottie / Vector Motion",
    fa: "موشن وکتور سبک (Lottie)",
    category: "motion-prototyping",
    definition: {
      fa: "فرمت JSON مبتنی بر وکتور برای اجرای انیمیشن‌های طراحی‌شده در After Effects به‌صورت بومی، کم‌حجم و با کیفیت بی‌نهایت روی وب، iOS و اندروید.",
      en: "A lightweight JSON vector animation format exporting After Effects motion directly to web, iOS, and Android at crisp infinite resolution.",
    },
    analogy: {
      fa: "مثل ارسال نت موسیقی چند کیلوبایتی به‌جای فایل ویدیویی چند مگابایتی.",
      en: "Like shipping a tiny 12KB musical score instead of a 4MB video file.",
    },
    inConversation: {
      fa: "«تصویرسازی صفحهٔ خالی را به جای GIF سنگین، با یک فایل Lottie ۱۵ کیلوبایتی پیاده‌سازی کردیم.»",
      en: "“Replacing a 2MB GIF with a 15KB Lottie animation sharpened the onboarding graphics and sped up page load.”",
    },
    related: ["SVG (Scalable Vector Graphics)", "Rive / State-Machine Motion", "Empty State"],
  },
  {
    term: "12 Principles of Animation",
    fa: "دوازده اصل کلاسیک انیمیشن",
    category: "motion-prototyping",
    definition: {
      fa: "اصول تدوین‌شده توسط انیماتورهای دیزنی (اولیه جانستون و فرانک توماس) شامل له و کش (Squash & Stretch)، پیش‌حرکت، قوس حرکت، زمان‌بندی، اغراق و جذابیت که امروز زیربنای موشن دیزاین مدرن است.",
      en: "Disney's foundational motion rules—squash and stretch, anticipation, staging, arcs, timing, exaggeration, and appeal—still governing expressive UI and motion design.",
    },
    analogy: {
      fa: "مثل گرامر زبان حرکت: حتی وقتی فقط یک دکمهٔ تیک می‌خورد، همین قواعد تعیین می‌کنند زنده به نظر برسد یا خشک.",
      en: "The grammar of believable motion—explaining why even a tiny checkmark bounce feels alive instead of mechanical.",
    },
    inConversation: {
      fa: "«حتی در UI مینیمال، دو اصل Staging و Slow In/Slow Out از ۱۲ اصل انیمیشن، ۸۰٪ کیفیت حرکت را می‌سازند.»",
      en: "“Even in minimal product UI, staging and slow-in/slow-out from the 12 principles carry 80% of the craft.”",
    },
    related: ["Anticipation & Follow-Through", "Easing Curve (Cubic Bezier)", "Kinetic Typography"],
  },
  {
    term: "Scroll-Linked Animation",
    fa: "انیمیشن متصل به اسکرول",
    category: "motion-prototyping",
    definition: {
      fa: "انیمیشنی که پیشرفت آن مستقیماً به موقعیت اسکرول کاربر قفل است (نه تایمر مستقل)؛ مثل نوار پیشرفت مطالعه، چرخش محصول سه‌بعدی یا داستان‌سرایی تعاملی (Scrollytelling).",
      en: "Animation whose timeline progress is scrubbed directly by the user's scroll position—ideal for reading progress bars and interactive scrollytelling.",
    },
    analogy: {
      fa: "مثل جلو و عقب بردن نوار ویدیو با انگشت؛ کاربر خودش کنترل‌کنندهٔ ریتم داستان است.",
      en: "Like scrubbing a video timeline with your thumb—the reader directly controls the pace.",
    },
    inConversation: {
      fa: "«انیمیشن متصل به اسکرول با `scroll-timeline` در CSS بدون هیچ کد سنگینی روی ترد اصلی، کاملاً روان اجرا می‌شود.»",
      en: "“Modern CSS scroll-driven animations keep progress indicators silky without hammering the main JS thread.”",
    },
    related: ["Parallax Scrolling", "Reduced Motion", "Frame Rate (FPS)"],
  },
  {
    term: "Rive / State-Machine Motion",
    fa: "موشن تعاملی با ماشین حالت (Rive)",
    category: "motion-prototyping",
    spotlight: "niche",
    definition: {
      fa: "نسل جدید انیمیشن وکتور تعاملی که به‌جای یک خط زمان ثابت، دارای «ماشین حالت» (State Machine) است و در لحظه به حرکت ماوس، ورودی فرم، خطا یا موفقیت واکنش زنده نشان می‌دهد.",
      en: "Interactive vector animation powered by an embedded state machine that reacts dynamically in real time to cursor tracking, form inputs, and live app state.",
    },
    analogy: {
      fa: "تفاوت Lottie و Rive مثل تفاوت یک کارتون ضبط‌شده با یک عروسک هوشمند است که نگاهش دنبال انگشت تو می‌چرخد.",
      en: "Whereas Lottie plays a linear clip, Rive runs a live state machine that follows your cursor or reacts to typing.",
    },
    inConversation: {
      fa: "«شخصیت صفحهٔ ورود با Rive ساخته شده که وقتی رمز عبور را می‌نویسی چشم‌هایش را می‌بندد!»",
      en: "“Our login mascot uses a Rive state machine to cover its eyes whenever the user focuses the password field.”",
    },
    related: ["Lottie / Vector Motion", "Micro-interaction", "Spring Physics (Motion)"],
  },
  {
    term: "Kinetic Typography",
    fa: "تایپوگرافی جنبشی (کینتیک)",
    category: "motion-prototyping",
    definition: {
      fa: "متحرک‌سازی حروف و واژه‌ها با تغییر وزن، مقیاس، کشیدگی و ریتم برای انتقال لحن، هیجان و تأکید پیام در تیتراژ، معرفی محصول و فونت‌های متغیر.",
      en: "Expressive animation of letterforms—shifting weight, scale, rhythm, and position to amplify emotional tone and meaning.",
    },
    analogy: {
      fa: "مثل صدای گوینده که روی یک کلمه مکث می‌کند، کلمهٔ بعدی را بلند می‌گوید و دیگری را نجوا می‌کند.",
      en: "Like vocal inflection made visible—whispering, shouting, and pausing through moving type.",
    },
    inConversation: {
      fa: "«ترکیب فونت متغیر (Variable Font) با تایپوگرافی جنبشی اجازه می‌دهد وزن حروف با ریتم موسیقی یا اسکرول تغییر کند.»",
      en: "“Pairing variable fonts with kinetic typography lets weight and width breathe smoothly in sync with the story.”",
    },
    related: ["Variable Font", "12 Principles of Animation", "Display vs Body Type"],
  },

  /* ── Architecture & Spatial Design (18) ── */
  {
    term: "Plan, Section & Elevation",
    fa: "پلان، مقطع و نما",
    category: "architecture-spatial",
    definition: {
      fa: "سه ترسیم بنیادی معماری: پلان برش افقی از بالا (چیدمان اتاق‌ها)، مقطع (Section) برش عمودی برای نمایش ارتفاع و ورود نور و ارتباط طبقات، و نما (Elevation) دید بیرونی صاف از جبههٔ بناست.",
      en: "The three fundamental architectural drawings: Plan (horizontal top cut), Section (vertical cut revealing height, structure, and light), and Elevation (flat exterior facade view).",
    },
    analogy: {
      fa: "مثل بریدن یک کیک لایه‌لایه: پلان طرح روی کیک است، نما نمای کناری و مقطع برش عمودی که لایه‌های خامه و نان را لو می‌دهد.",
      en: "Like slicing a layered cake: the plan shows the layout, the elevation shows the icing outside, and the section reveals every interior layer.",
    },
    inConversation: {
      fa: "«معمارهای باتجربه می‌گویند پلان عملکرد را حل می‌کند، اما کیفیت فضا و نور در مقطع (Section) متولد می‌شود.»",
      en: "“A plan organizes rooms, but the section is where ceiling heights, daylight, and spatial drama come alive.”",
    },
    related: ["Daylighting", "Scale & Proportion", "Facade"],
  },
  {
    term: "Scale & Proportion",
    fa: "مقیاس و تناسبات",
    category: "architecture-spatial",
    definition: {
      fa: "مقیاس نسبت اندازهٔ یک فضا یا شیء به قامت انسان (مقیاس انسانی در برابر مقیاس یادمانی) است و تناسبات رابطهٔ هماهنگ میان طول، عرض و ارتفاع اجزای خود بناست.",
      en: "Scale compares a space to the human body (intimate vs monumental), while proportion governs the harmonious ratios among the building's own parts.",
    },
    analogy: {
      fa: "سقف ۲.۸ متری حس خانهٔ صمیمی دارد (مقیاس انسانی) و گنبد ۳۰ متری حس شکوه و حیرت (مقیاس یادمانی).",
      en: "A 2.8m ceiling feels cozy and domestic; a 30m vaulted nave inspires awe through monumental scale.",
    },
    inConversation: {
      fa: "«بدون گذاشتن فیگور انسانی در مقطع، هیچ‌کس نمی‌تواند مقیاس واقعی این لابی را حس کند.»",
      en: "“Dropping human silhouettes into the architectural section immediately communicates the true scale of the atrium.”",
    },
    related: ["Golden Ratio", "Anthropometry", "Plan, Section & Elevation"],
  },
  {
    term: "Circulation (Architecture)",
    fa: "سیرکولاسیون (گردش حرکت در فضا)",
    category: "architecture-spatial",
    definition: {
      fa: "شبکهٔ مسیرهای حرکت انسان در داخل و اطراف ساختمان—راهروها، پله‌ها، لابی‌ها و گذرگاه‌ها—که تجربهٔ توالی فضاها، سهولت جهت‌یابی و ایمنی خروج را تعیین می‌کند.",
      en: "The pathways people move through in and around a building—corridors, stairs, ramps, and thresholds—shaping spatial sequence and ease of movement.",
    },
    analogy: {
      fa: "مثل جریان خون در رگ‌های بنا؛ اگر مسیرها گره بخورند یا بن‌بست شوند، کل فضا دچار خفگی می‌شود.",
      en: "Like the building's bloodstream—clear circulation guides people effortlessly without congestion or dead ends.",
    },
    inConversation: {
      fa: "«با جدا کردن سیرکولاسیون عمومی مراجعان از مسیر خدماتی، آرامش و کارایی کلینیک چند برابر شد.»",
      en: "“Separating visitor circulation from staff logistics eliminated bottlenecks throughout the museum.”",
    },
    related: ["Wayfinding & Signage", "Plan, Section & Elevation", "Parti (Architectural Concept)"],
  },
  {
    term: "Daylighting",
    fa: "نورگیری طبیعی (Daylighting)",
    category: "architecture-spatial",
    definition: {
      fa: "طراحی هوشمند جهت‌گیری بنا، پنجره‌ها، نورگیر سقفی و سطوح بازتابنده برای هدایت حداکثر نور طبیعی ملایم به عمق فضا، بدون ایجاد خیرگی (Glare) یا گرمای مزاحم.",
      en: "Strategically orienting windows, skylights, overhangs, and reflective surfaces to bring even, glare-free natural light deep into interiors.",
    },
    analogy: {
      fa: "مثل شستن دیوار با نور غیرمستقیم خورشید به جای تاباندن چراغ‌قوه مستقیم توی چشم.",
      en: "Like bouncing daylight softly across a ceiling instead of shining a bare spotlight in someone's eyes.",
    },
    inConversation: {
      fa: "«نورگیر شمالی آتلیه نقاشی، نور طبیعی یکنواخت و بدون تغییر رنگ در طول روز فراهم می‌کند.»",
      en: "“North-facing clerestories flood the studio with soft, shadow-free daylighting all afternoon.”",
    },
    related: ["Clerestory Window", "Passive Solar Design", "Fenestration"],
  },
  {
    term: "Passive Solar Design",
    fa: "طراحی خورشیدی غیرفعال",
    category: "architecture-spatial",
    definition: {
      fa: "استفاده از جهت‌گیری ساختمان، پیش‌آمدگی سایه‌بان، جرم حرارتی و پنجره‌ها برای جذب گرمای خورشید کوتاه‌زاویه در زمستان و مسدود کردن آفتاب تند تابستان، بدون مصرف انرژی مکانیکی.",
      en: "Using orientation, calculated roof overhangs, glazing, and thermal mass to welcome low winter sun for warmth while shading high summer sun—with zero mechanical power.",
    },
    analogy: {
      fa: "مثل کلاه لبه‌دار: وقتی خورشید ظهر تابستان بالای سر است سایه می‌اندازد، اما آفتاب مایل زمستان را به صورتت می‌رساند.",
      en: "Like a baseball cap brim—blocking harsh high summer sun while letting gentle low winter sun warm the room.",
    },
    inConversation: {
      fa: "«یک سایه‌بان ۱.۲ متری در جبههٔ جنوبی با محاسبهٔ زاویهٔ خورشید، بار سرمایش تابستان را ۴۰٪ کم می‌کند.»",
      en: "“A properly calculated southern overhang blocks July glare while welcoming December sun onto the thermal floor.”",
    },
    related: ["Thermal Mass", "Daylighting", "Vernacular Architecture"],
  },
  {
    term: "Cross Ventilation",
    fa: "تهویهٔ متقاطع طبیعی",
    category: "architecture-spatial",
    definition: {
      fa: "ایجاد بازشو در دو جبههٔ روبه‌رو یا مجاور فضا (یا در ترکیب با اثر دودکشی در ارتفاع) تا اختلاف فشار باد، هوای خنک تازه را داخل بکشد و هوای گرم را بدون کولر خارج کند.",
      en: "Placing operable openings on opposite or adjacent walls (or high/low stack zones) so natural wind pressure flushes stale warm air out and draws cool breezes in.",
    },
    analogy: {
      fa: "مثل باز کردن دو پنجرهٔ روبه‌روی هم در خانه؛ اگر فقط یک پنجره باز باشد هوا جابه‌جا نمی‌شود.",
      en: "Like opening two opposite windows in a room—one opening stalls air, two create a living breeze.",
    },
    inConversation: {
      fa: "«پنجرهٔ کوچک در جبههٔ بادگیر و پنجرهٔ بزرگ‌تر در جبههٔ مقابل، سرعت تهویهٔ متقاطع را بیشتر می‌کند.»",
      en: "“Pairing a low windward intake with a high leeward exhaust supercharges natural cross ventilation.”",
    },
    related: ["Badgir (Windcatcher)", "Courtyard Architecture", "Clerestory Window"],
  },
  {
    term: "Thermal Mass",
    fa: "جرم حرارتی",
    category: "architecture-spatial",
    definition: {
      fa: "توانایی مصالح سنگین مثل خشت، سنگ، آجر و بتن برای جذب و ذخیرهٔ گرما در طول روز و آزادسازی آرام آن در شب، که نوسان دمای داخلی بنا را در اقلیم‌های گرم‌وخشک متعادل نگه می‌دارد.",
      en: "The capacity of dense materials (adobe, stone, brick, concrete) to absorb heat slowly during hot days and radiate it gently through cold nights, stabilizing indoor temperature.",
    },
    analogy: {
      fa: "مثل باتری حرارتی طبیعی: گرمای ظهر را ذخیره می‌کند تا شب سرد کویر را گرم نگه دارد.",
      en: "Like a thermal battery—soaking up desert afternoon heat and releasing gentle warmth after midnight.",
    },
    inConversation: {
      fa: "«دیوارهای خشتی ضخیم در خانه‌های سنتی یزد به لطف جرم حرارتی بالا، دمای داخل را ۱۲ درجه از بیرون متعادل‌تر نگه می‌دارند.»",
      en: "“Thick adobe walls in Yazd act as giant thermal mass buffers against extreme desert swings.”",
    },
    related: ["Passive Solar Design", "Vernacular Architecture", "Badgir (Windcatcher)"],
  },
  {
    term: "Fenestration",
    fa: "پنجره‌بندی و بازشوها (فنستریشن)",
    category: "architecture-spatial",
    definition: {
      fa: "چیدمان، تناسبات، ریتم و جزئیات فنی همهٔ بازشوهای پوستهٔ بنا—پنجره‌ها، درها و نورگیرها—که هم زیبایی نما و هم عملکرد نوری، صوتی و انرژی ساختمان را رقم می‌زند.",
      en: "The design, rhythm, sizing, and detailing of all openings in a building envelope—windows, doors, and skylights—balancing aesthetics with light and thermal performance.",
    },
    analogy: {
      fa: "مثل چشم‌های چهرهٔ ساختمان: ریتم و نسبتشان کل شخصیت نما را عوض می‌کند.",
      en: "The eyes of a facade—their rhythm and depth give a building both its expression and its climate control.",
    },
    inConversation: {
      fa: "«ریتم پنجره‌بندی (Fenestration) روی نمای شرقی با سایه‌بان عمودی، هم نظم بصری ساخت و هم نور صبح را کنترل کرد.»",
      en: "“Deep recessed fenestration on the west facade provides crisp rhythm while cutting harsh afternoon heat gain.”",
    },
    related: ["Facade", "Daylighting", "Clerestory Window"],
  },
  {
    term: "Cantilever",
    fa: "کنسول (طرهٔ آزاد)",
    category: "architecture-spatial",
    definition: {
      fa: "عنصر سازه‌ای افقی (تیر، بالکن یا کل یک طبقه) که تنها از یک سر مهار شده و سر دیگرش بدون ستون زیرین در فضا معلق مانده است؛ نماد جسارت مهندسی و سبک‌سازی معماری مدرن.",
      en: "A horizontal structural beam, balcony, or wing anchored at only one end and projecting freely into space without support columns beneath.",
    },
    analogy: {
      fa: "مثل تختهٔ شیرجه در استخر یا تراس‌های معلق خانهٔ آبشار فرانک لوید رایت.",
      en: "Like a diving board—or Frank Lloyd Wright's Fallingwater terraces floating dramatically above the waterfall.",
    },
    inConversation: {
      fa: "«سقف کنسولی ۴ متری ورودی، بدون هیچ ستون مزاحمی، هم سایه‌بان ساخت و هم دعوت‌کنندگی بصری.»",
      en: "“A four-meter roof cantilever shelters the entry plaza without a single column blocking the view.”",
    },
    related: ["Load-Bearing Wall vs Frame", "Facade", "Brutalism (Architecture & Web)"],
  },
  {
    term: "Load-Bearing Wall vs Frame",
    fa: "دیوار باربر در برابر اسکلت سازه‌ای",
    category: "architecture-spatial",
    definition: {
      fa: "در سیستم دیوار باربر، خود دیوارها وزن سقف را تحمل می‌کنند و پنجره‌ها محدودترند؛ در سیستم اسکلت (فلزی یا بتنی)، ستون‌ها و تیرها بار را می‌برند و معمار در پلان آزاد و نمای شیشه‌ای دست باز دارد.",
      en: "Load-bearing walls carry roof weight directly (limiting openings), whereas structural frames (steel/concrete columns and beams) free interior partitions and facades.",
    },
    analogy: {
      fa: "دیوار باربر مثل پوستهٔ سخت لاک‌پشت است و اسکلت سازه‌ای مثل استخوان‌بندی انسان با پوشش آزاد.",
      en: "Load-bearing masonry is an exoskeleton; a column-and-beam frame is an internal skeleton permitting free plans.",
    },
    inConversation: {
      fa: "«تحول معماری مدرن با پلان آزاد لوکوربوزیه، مستقیماً محصول جایگزینی دیوار باربر با اسکلت بتنی بود.»",
      en: "“Switching from load-bearing brick to a reinforced concrete frame unlocked Le Corbusier's free plan and ribbon windows.”",
    },
    related: ["Cantilever", "Plan, Section & Elevation", "Adaptive Reuse"],
  },
  {
    term: "Facade",
    fa: "نمای ساختمان (پوستهٔ بیرونی)",
    category: "architecture-spatial",
    definition: {
      fa: "چهرهٔ بیرونی و پوستهٔ اقلیمی ساختمان که نقش سه‌گانهٔ هویت شهری، تنظیم نور و انرژی (پوستهٔ دوجداره یا سایه‌بان) و پیوند میان درون خصوصی و خیابان عمومی را ایفا می‌کند.",
      en: "The exterior face and environmental skin of a building, uniting urban identity, climate shading, and the threshold between private life and public street.",
    },
    analogy: {
      fa: "مثل پوست بدن: هم ظاهر را می‌سازد و هم مثل یک فیلتر زنده گرما، سرما و نور را تنظیم می‌کند.",
      en: "Not just wallpaper—a living skin filtering sun, wind, privacy, and civic presence.",
    },
    inConversation: {
      fa: "«نمای آجری مشبک (فخرومدین) هم به بافت محله احترام می‌گذارد و هم مثل فیلتر نور طبیعی عمل می‌کند.»",
      en: "“The perforated brick facade honors neighborhood texture while acting as a passive solar screen.”",
    },
    related: ["Fenestration", "Context & Site Analysis", "Urban Fabric"],
  },
  {
    term: "Courtyard Architecture",
    fa: "معماری حیاط مرکزی (درون‌گرا)",
    category: "architecture-spatial",
    definition: {
      fa: "سازمان‌دهی اتاق‌های بنا پیرامون یک حیاط باز، سرسبز و اغلب دارای حوض آب؛ شاهکار معماری ایرانی و مدیترانه‌ای برای ایجاد ریزاقلیم خنک، نور امن، آرامش صوتی و حریم خصوصی.",
      en: "Organizing rooms around a sheltered open-air courtyard with trees and water—a timeless Persian and Mediterranean typology creating cool microclimates, daylight, and calm privacy.",
    },
    analogy: {
      fa: "مثل یک واحهٔ خصوصی در دل شهر پرهیاهو که آسمان را به قلب خانه می‌آورد.",
      en: "Like a private sky-lit oasis tucked inside a busy urban block.",
    },
    inConversation: {
      fa: "«در معماری حیاط مرکزی، تبخیر آب حوض و سایهٔ درختان دمای حیاط را در تابستان چندین درجه از کوچه خنک‌تر می‌کند.»",
      en: "“Courtyard architecture pairs shade, vegetation, and evaporative cooling from a central pool to tame desert heat.”",
    },
    related: ["Vernacular Architecture", "Cross Ventilation", "Badgir (Windcatcher)"],
  },
  {
    term: "Clerestory Window",
    fa: "پنجرهٔ فوقانی (کلرستوری)",
    category: "architecture-spatial",
    definition: {
      fa: "ردیف پنجره‌های باریک و مرتفع در بخش بالایی دیوار (بالای خط دید عادی) که نور طبیعی و تهویهٔ هوای گرم را بدون از دست رفتن دیوار قابل استفاده یا حریم خصوصی به عمق اتاق می‌رساند.",
      en: "A high band of windows placed well above eye level, washing ceilings with daylight and venting hot air while preserving wall space and privacy.",
    },
    analogy: {
      fa: "مثل پنجره‌های بالای شبستان مسجد یا موزه که نور را از آسمان می‌گیرند بدون آنکه دید خیابان مزاحم شود.",
      en: "Like high gallery windows capturing sky light while leaving lower walls free for art and privacy.",
    },
    inConversation: {
      fa: "«با افزودن پنجرهٔ کلرستوری در بام شیب‌دار، حتی وسط اتاق بدون نیاز به چراغ روشن ماند و هوای گرم از بالا تخلیه شد.»",
      en: "“Adding an operable clerestory window brought daylight deep inside and vented trapped warm ceiling air.”",
    },
    related: ["Daylighting", "Cross Ventilation", "Plan, Section & Elevation"],
  },
  {
    term: "Parti (Architectural Concept)",
    fa: "پارتی (ایدهٔ مرکزی و نمودار بنا)",
    category: "architecture-spatial",
    spotlight: "niche",
    definition: {
      fa: "عصارهٔ سازمان‌دهنده و دیاگرام ساده‌ای که تصمیم بنیادی یک پروژهٔ معماری (مثلاً دو حجم متقاطع، حیاط مرکزی، یا محور خطی) را در یک اسکچ چندخطی خلاصه می‌کند.",
      en: "From the French 'parti pris'—the big organizing idea or distilled diagram capturing a building's core spatial concept in a few strokes.",
    },
    analogy: {
      fa: "مثل تک‌جملهٔ خلاصهٔ داستان (Logline) یک فیلم که تمام تصمیم‌های جزئی به آن وفادار می‌مانند.",
      en: "Like a film's one-line premise—every detail of the building answers back to the parti.",
    },
    inConversation: {
      fa: "«پارتی این کتابخانه یک رمپ مارپیچ پیوسته دور حیاط نورگیر است که همهٔ تالارهای مطالعه را به هم وصل می‌کند.»",
      en: "“The library's parti is a continuous spiral reading ramp wrapping a sunlit central courtyard.”",
    },
    related: ["Plan, Section & Elevation", "Circulation (Architecture)", "Context & Site Analysis"],
  },
  {
    term: "Context & Site Analysis",
    fa: "تحلیل سایت و بستر",
    category: "architecture-spatial",
    definition: {
      fa: "مطالعهٔ جامع پیش از طراحی شامل مسیر خورشید، باد غالب، توپوگرافی زمین، دسترسی‌های شهری، صدا، مصالح بومی و بافت تاریخی اطراف تا بنا با بستر خود گفت‌وگو کند نه اینکه بیگانه بیفتد.",
      en: "Studying sun paths, prevailing winds, topography, noise, views, transit, and cultural surroundings before sketching so the building belongs to its place.",
    },
    analogy: {
      fa: "مثل گوش دادن به گفتگو قبل از صحبت کردن؛ ساختمان بدون تحلیل سایت مثل مهمانی است که وسط جمع حرف بی‌ربط می‌زند.",
      en: "Like listening carefully to a room before speaking—designing with the site rather than against it.",
    },
    inConversation: {
      fa: "«تحلیل سایت نشان داد باد خنک غربی از دره می‌آید، پس ایوان اصلی را دقیقاً رو به آن جهت چرخاندیم.»",
      en: "“Site analysis revealed a steady afternoon canyon breeze, so we oriented the living terrace directly into it.”",
    },
    related: ["Urban Fabric", "Passive Solar Design", "Vernacular Architecture"],
  },
  {
    term: "Urban Fabric",
    fa: "بافت شهری",
    category: "architecture-spatial",
    definition: {
      fa: "الگوی فیزیکی به‌هم‌تنیدهٔ خیابان‌ها، بلوک‌ها، میادین، فضای سبز، ارتفاع بناها و جریان پیاده‌ها که شخصیت، پیاده‌مداری و هویت زندهٔ یک محله یا شهر را شکل می‌دهد.",
      en: "The woven physical pattern of streets, blocks, squares, building heights, and pedestrian corridors that gives a city its character and walkability.",
    },
    analogy: {
      fa: "مثل تاروپود یک فرش: هر ساختمان جدید یک گره در این بافت است؛ اگر ناهماهنگ باشد کل نقش را پاره می‌کند.",
      en: "Like threads in a tapestry—each new building should mend and enrich the urban fabric, not tear a hole in it.",
    },
    inConversation: {
      fa: "«عقب‌نشینی طبقهٔ همکف و ایجاد مغازهٔ شفاف به جای دیوار بتنی بسته، پیوند پروژه را با بافت شهری زنده کرد.»",
      en: "“Activating the ground floor with transparent storefronts stitches the new block back into the urban fabric.”",
    },
    related: ["Third Place", "Context & Site Analysis", "Adaptive Reuse"],
  },
  {
    term: "Third Place",
    fa: "مکان سوم",
    category: "architecture-spatial",
    definition: {
      fa: "مفهوم جامعه‌شناسی شهری (ری اولدنبرگ) برای فضاهای اجتماعی غیررسمی و رایگان یا کم‌هزینه—کتابخانه، پارک، کافه محلی، میدان—خارج از خانه (مکان اول) و محل کار (مکان دوم) که پیوند اجتماعی می‌سازند.",
      en: "Ray Oldenburg's urban concept for welcoming social gathering spaces—libraries, parks, neighborhood cafés, plazas—outside home (first place) and work (second place).",
    },
    analogy: {
      fa: "مثل اتاق نشیمن مشترک یک محله که غریبه‌ها در آن به همسایه تبدیل می‌شوند.",
      en: "A neighborhood's shared living room where casual encounters build community.",
    },
    inConversation: {
      fa: "«طراحی نیمکت‌های سایه‌دار و آبخوری کنار کتابخانه محلی، آن را به یک مکان سوم واقعی برای همهٔ نسل‌ها تبدیل کرد.»",
      en: "“Shaded seating, free Wi-Fi, and open plazas turn public libraries into thriving third places.”",
    },
    related: ["Urban Fabric", "Biophilic Design", "Universal Design"],
  },
  {
    term: "Adaptive Reuse",
    fa: "بازکاربری تطبیقی (تغییر کاربری خلاقانه)",
    category: "architecture-spatial",
    definition: {
      fa: "احیا و تبدیل یک ساختمان قدیمی، کارخانه، کاروانسرا یا انبار متروک به کاربری جدید (موزه، استودیو، مسکن) به‌جای تخریب؛ هم حافظهٔ تاریخی شهر را حفظ می‌کند و هم کربن ساخت‌وساز را به‌شدت کاهش می‌دهد.",
      en: "Transforming an obsolete historic building, factory, or warehouse for a new contemporary use instead of demolishing it—preserving cultural memory and embodied carbon.",
    },
    analogy: {
      fa: "مثل تبدیل یک کاروانسرای تاریخی یا کارخانهٔ آجری صدساله به مرکز فرهنگی و گالری زنده؛ پوست قدیمی، قلب جدید.",
      en: "Like turning a century-old brick power station into Tate Modern—honoring old bones with new life.",
    },
    inConversation: {
      fa: "«پایدارترین ساختمان همان ساختمانی است که از قبل ساخته شده؛ بازکاربری تطبیقی هم هویت می‌سازد هم ضایعات را حذف می‌کند.»",
      en: "“The greenest building is the one already standing—adaptive reuse preserves embodied carbon and urban character.”",
    },
    related: ["Circular Design", "Urban Fabric", "Load-Bearing Wall vs Frame"],
  },
];
