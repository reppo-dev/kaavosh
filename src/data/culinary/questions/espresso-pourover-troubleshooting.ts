/**
 * DATA FILE — Culinary Questions Track 07: Espresso, Pour-Over & Extraction Troubleshooting (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const espressoPouroverTroubleshootingField: InterviewField = {
  slug: "espresso-pourover-troubleshooting",
  title: { fa: "عیب‌یابی اسپرسو، دمی و عصاره‌گیری", en: "Espresso, Pour-Over & Extraction Troubleshooting" },
  description: {
    fa: "اصلاح آنی قهوهٔ ترش یا تلخ، دایل‌این اسپرسو، رفع چنلینگ، انتخاب آسیاب، میکروفوم شیر و موکاپات.",
    en: "Fixing sour or bitter cups fast, dialing in espresso, curing channeling, burr grinders, microfoam, and moka pots.",
  },
  icon: "coffee",
  accent: "cyan",
  questions: [
    {
      id: "cul-ext-01",
      difficulty: "junior",
      question: { fa: "قهوهٔ دمی یا اسپرسوی من خیلی «ترشِ تیز و آبکی» شده — اول کدام متغیر را عوض کنم؟", en: "My espresso or pour-over tastes sharply sour and thin—what should I adjust first?" },
      tags: ["Under-Extraction", "Dialing In", "Grind"],
      quickAnswer: {
        fa: "این علامت کلاسیک کم‌عصاره‌گیری (Under-Extraction) است! اول درجهٔ آسیاب را ریزتر کن تا سطح تماس و زمان عبور آب بیشتر شود؛ اگر در اسپرسو بود و همچنان ترش ماند، نسبت خروجی را کمی بلندتر کن (مثلاً از ۱:۲ به ۱:۲٫۵).",
        en: "Classic under-extraction! Grind finer first to increase surface area and contact time; on light-roast espresso, you can also lengthen your brew ratio (e.g., from 1:2 to 1:2.5) to pull more balancing sweetness.",
      },
      steps: [
        {
          title: { fa: "هر بار فقط یک متغیر را تغییر بده", en: "Change one variable at a time" },
          detail: { fa: "دوز قهوه و دمای آب را ثابت نگه دار و فقط آسیاب را قدم‌به‌قدم ریزتر کن تا ترشی تیز جای خودش را به شیرینی و میوه بدهد.", en: "Keep dose and temperature locked while stepping the grinder finer until harsh sourness resolves into sweetness." },
        },
      ],
      visual: "coffee-extraction-chart",
      vocab: ["Under-Extraction", "Dialing In", "Extraction Yield", "Brew Ratio"],
    },
    {
      id: "cul-ext-02",
      difficulty: "junior",
      question: { fa: "قهوه‌ام تلخ، خشک و گس (جمع‌کنندهٔ دهان) شده — چطور شیرینش کنم؟", en: "My coffee tastes harsh, bitter, and dry-astringent—how do I sweeten it?" },
      tags: ["Over-Extraction", "Astringency", "Dialing In"],
      quickAnswer: {
        fa: "این نشانهٔ بیش‌عصاره‌گیری (Over-Extraction) است: آسیاب را درشت‌تر کن (تا زمان تماس کوتاه‌تر شود) و اگر دانه رُست مدیوم-تیره دارد، دمای آب را از ۹۶ به حدود ۸۹–۹۱ درجه پایین بیاور.",
        en: "Classic over-extraction: coarsen the grind to shorten extraction and reduce surface area, and if using a medium-dark roast, drop water temperature down to ~89–91°C.",
      },
      steps: [
        {
          title: { fa: "در اسپرسو نسبت را کمی کوتاه‌تر کن", en: "Shorten espresso yield if needed" },
          detail: { fa: "متوقف‌کردن شات روی ۱:۱٫۷ به‌جای ۱:۲٫۵ جلوی ورود ترکیبات تلخ و گس انتهای عصاره‌گیری را می‌گیرد.", en: "Pulling a slightly shorter 1:1.7 ratio leaves late bitter astringents behind in the puck." },
        },
      ],
      visual: "coffee-extraction-chart",
      vocab: ["Over-Extraction", "Astringency", "Dialing In", "Ristretto vs Lungo"],
    },
    {
      id: "cul-ext-03",
      difficulty: "junior",
      question: { fa: "چرا در شروع دم‌آوری V60 باید ۴۵ ثانیه «بلومینگ» (Bloom) انجام دهیم؟", en: "Why do pour-over recipes always start with a 35–45 second bloom?" },
      tags: ["Bloom", "Pour-Over", "CO2"],
      quickAnswer: {
        fa: "سابهٔ تازه گاز CO₂ دارد که آب را دفع می‌کند؛ ریختن ۲ تا ۳ برابر وزن قهوه آب داغ در شروع، گازها را خارج و کل بستر را یکدست خیس می‌کند تا در پورهای بعدی آب به‌جای سرریز از کناره‌ها، به‌طور یکنواخت از ذرات عصاره بگیرد.",
        en: "Fresh grounds release trapped CO₂ that repels water; saturating with 2–3× coffee weight in water for 45 seconds vents gas so subsequent pours extract evenly instead of tunneling.",
      },
      steps: [
        {
          title: { fa: "چرخش آرام دریپر در ثانیهٔ ۱۵", en: "Gentle swirl during bloom" },
          detail: { fa: "یک چرخش ملایم به V60 بده تا تمام گلوله‌های خشک خیس شوند و بستر کاملاً تخت بماند.", en: "Give the dripper a gentle swirl so zero dry clumps hide at the bottom." },
        },
      ],
      vocab: ["Bloom in Pour-Over", "Degassing", "Percolation vs Immersion"],
    },
    {
      id: "cul-ext-04",
      difficulty: "junior",
      question: { fa: "چگونه موکاپات را طوری دم کنیم که مثل همیشه سوخته و تلخ نشود؟", en: "How do you brew a moka pot so it comes out sweet and syrupy instead of burnt and bitter?" },
      tags: ["Moka Pot", "Brewing", "Home Coffee"],
      quickAnswer: {
        fa: "سه ترفند طلایی: مخزن پایین را از قبل با «آب جوش» پر کن (تا قهوه روی شعله نپزد)، سبد را هرگز تمپ و فشرده نکن، و به محض شروع قل‌قل و پاشش بخار، کف موکاپات را زیر آب سرد بگیر تا عصاره‌گیری فوراً متوقف شود.",
        en: "Fill the base chamber with pre-boiled hot water so grounds don't bake on the stove, never tamp the basket, use low gentle heat, and run the base under cold tap water the instant sputtering begins.",
      },
      steps: [
        {
          title: { fa: "شعلهٔ ملایم = جریان آرام عسلی", en: "Low heat gives steady flow" },
          detail: { fa: "شعلهٔ زیاد بخار فوق‌داغ می‌سازد که قهوه را می‌سوزاند؛ با درِ باز نگاه کن تا جریان مثل عسل آرام بیرون بیاید.", en: "Watch with the lid open so coffee oozes gently like honey instead of erupting violently." },
        },
      ],
      vocab: ["Moka Pot Mechanics", "Over-Extraction", "Brew Ratio"],
    },
    {
      id: "cul-ext-05",
      difficulty: "junior",
      question: { fa: "چرا آسیاب تیغه‌ای (ملخی) حتی برای قهوهٔ خانگی هم کیفیت فنجان را خراب می‌کند؟", en: "Why does a spinning blade grinder sabotage coffee flavor compared to a burr grinder?" },
      tags: ["Grinder", "Grind Distribution", "Fines"],
      quickAnswer: {
        fa: "آسیاب تیغه‌ای دانه را تصادفی خرد می‌کند و هم‌زمان «تکه‌های درشت» (که ترش می‌مانند) و «غبار نرمه» (که تلخ و گس می‌شوند) می‌سازد؛ یک آسیاب برّ (دستی یا برقی) ذرات یکدست تولید می‌کند تا همه هم‌زمان به نقطهٔ شیرین برسند.",
        en: "Blade choppers create a chaotic mix of sour-extracting boulders and bitter-extracting dust in the same cup; a burr grinder crushes beans uniformly so all particles reach sweetness together.",
      },
      steps: [
        {
          title: { fa: "بهترین سرمایه‌گذاری اول در خانه", en: "Best first coffee upgrade" },
          detail: { fa: "حتی یک آسیاب دستی با تیغهٔ فولادی باکیفیت، تفاوتی شگفت‌انگیز نسبت به قهوهٔ ازپیش آسیاب‌شده ایجاد می‌کند.", en: "A solid steel-burr hand grinder beats expensive brewers paired with pre-ground coffee every single time." },
        },
      ],
      vocab: ["Grind Distribution", "Under-Extraction", "Over-Extraction"],
    },
    {
      id: "cul-ext-06",
      difficulty: "mid",
      question: { fa: "چرا یک فنجان قهوه می‌تواند هم‌زمان هم «ترشِ تیز» باشد و هم «تلخ و گس»؟", en: "How can the exact same cup of espresso or filter coffee taste BOTH sour AND harshly bitter at once?" },
      tags: ["Channeling", "Grind Distribution", "Troubleshooting"],
      quickAnswer: {
        fa: "به دلیل «عصاره‌گیری ناهموار» (کانال‌زنی در اسپرسو یا آسیاب پرنرمه در دمی): آب از یک شکاف سریع رد می‌شود و آن مسیر را به شدت بیش‌عصاره‌گیری (تلخ و گس) می‌کند درحالی‌که بقیهٔ سابه تقریباً خشک و کم‌عصاره‌گیری (ترش) می‌ماند!",
        en: "Uneven extraction! In espresso channeling (or uneven blade grinds), water blasts through one crack—over-extracting those grounds bitter and astringent—while starving the rest of the puck into sharp sourness.",
      },
      steps: [
        {
          title: { fa: "تلهٔ ریزتر کردن آسیاب هنگام چنلینگ", en: "The 'grind finer' trap" },
          detail: { fa: "بسیاری با حس ترشی، آسیاب را ریزتر می‌کنند اما پاکِ زیادی ریز بیشتر ترک می‌خورد و چنلینگ بدتر می‌شود! ابتدا پاک‌پرپ (WDT و تمپ صاف) را اصلاح کن و گاهی حتی کمی درشت‌تر بگیر.", en: "Grinding finer into a channeling puck makes cracks worse—fix WDT, level tamping, or coarsen slightly first." },
        },
      ],
      visual: "espresso-dial-in",
      vocab: ["Channeling", "Puck Prep & WDT", "Astringency", "Under-Extraction"],
    },
    {
      id: "cul-ext-07",
      difficulty: "mid",
      question: { fa: "تفاوت دقیق «غلظت (TDS)» و «درصد عصاره‌گیری (EY%)» چیست و چرا این دو یکی نیستند؟", en: "Why are coffee strength (TDS) and extraction yield (EY%) two completely independent axes?" },
      tags: ["TDS", "Extraction Yield", "Science"],
      quickAnswer: {
        fa: "TDS میزان «سنگینی و غلیظ‌بودن» نوشیدنی است (وابسته به نسبت آب به قهوه)، اما EY% یعنی «چند درصد از دانه حل شده» (کیفیت تعادل طعم)؛ می‌توانی قهوهٔ بسیار رقیقِ آبکی داشته باشی که ۲۴٪ عصاره‌گیری شده و شدیداً تلخ و گس باشد!",
        en: "TDS measures concentration (heavy vs watery, driven by ratio), while EY% measures how much of the bean dissolved (sour vs sweet vs bitter); a watery 1:22 brew can still be bitterly over-extracted at 24% EY.",
      },
      steps: [
        {
          title: { fa: "کاربرد عملی در اصلاح طعم", en: "Practical fix using both axes" },
          detail: { fa: "اگر طعم شیرین و متعادل است اما زیادی غلیظ یا رقیق شده، آسیاب را دست نزن—فقط نسبت آب (یا بای‌پس) را عوض کن.", en: "If flavor balance is sweet but strength feels heavy, don't touch grind—just dilute with bypass water or tweak ratio." },
        },
      ],
      visual: "coffee-extraction-chart",
      vocab: ["Extraction Yield", "TDS in Coffee", "Bypass Brewing", "Brew Ratio"],
    },
    {
      id: "cul-ext-08",
      difficulty: "mid",
      question: { fa: "در اسپرسو چطور بدون هدر دادن نصف بسته قهوه، یک دانهٔ جدید را ظرف ۳ شات دایل‌این (کالیبره) کنیم؟", en: "What is the fastest 3-shot method to dial in a brand-new espresso bean without wasting half the bag?" },
      tags: ["Espresso", "Dialing In", "Workflow"],
      quickAnswer: {
        fa: "دوز (مثلاً ۱۸ گرم) و نسبت پایه (۱:۲ = ۳۶ گرم خروجی) را با ترازو قفل کن. شات ۱: اگر خیلی سریع ریخت (زیر ۲۰ ثانیه) و ترش بود، ریزتر کن؛ اگر قطره‌ای ریخت (بالای ۴۰ ثانیه) درشت‌تر کن. شات ۲: زمان را حوالی ۲۵–۳۲ ثانیه بیار و بچش. شات ۳: تنظیم نهایی را فقط با تغییر نسبت (کوتاه‌تر برای رُست تیره، بلندتر برای رُست لایت) ببند.",
        en: "Lock dose (e.g., 18g) and target yield (36g) on a scale. Shot 1: move grind boldly if time is far outside 25–32s. Shot 2: taste balance in range. Shot 3: fine-tune sweetness by shortening ratio for dark roasts or lengthening (1:2.5) for light roasts.",
      },
      steps: [
        {
          title: { fa: "هم‌زدن شات پیش از چشیدن", en: "Always stir espresso first" },
          detail: { fa: "اسپرسو در فنجان لایه‌بندی می‌شود؛ بدون هم‌زدن با قاشق، جرعهٔ اول فقط کرمای تلخ است و تصمیم دایل‌این را اشتباه می‌کند.", en: "Stir crema into the syrupy base before sipping so top bitterness doesn't fool your adjustment." },
        },
      ],
      visual: "espresso-dial-in",
      vocab: ["Dialing In", "Brew Ratio", "Crema", "Ristretto vs Lungo"],
    },
    {
      id: "cul-ext-09",
      difficulty: "mid",
      question: { fa: "چگونه شیر را بخار بدهیم تا به‌جای کف صابونیِ خشک، «میکروفوم» براق و شیرین برای لاته آرت بسازیم؟", en: "How do you steam milk into glossy wet-paint microfoam instead of stiff soapy bubbles?" },
      tags: ["Microfoam", "Milk", "Latte Art"],
      quickAnswer: {
        fa: "کار به دو فاز کوتاه تقسیم می‌شود: اول «هوادادن» (Stretching) فقط در ۳ تا ۵ ثانیهٔ اول تا دمای ۳۷ درجه با صدای ظریف «پاره شدن کاغذ»؛ سپس فرورفتن نازل زیر سطح برای «گرداب‌سازی» (Rolling) تا دمای ۵۸–۶۲ درجه تا حباب‌ها ریز و یکپارچه شوند.",
        en: "Split steaming into two phases: brief aeration (gentle paper-tearing hiss) only until ~37°C, then submerge the wand tip to create a steady rolling vortex up to 58–62°C that polishes bubbles invisible.",
      },
      steps: [
        {
          title: { fa: "خط قرمز ۷۰ درجه", en: "Stop before 65°C" },
          detail: { fa: "بالای ۷۰ درجه پروتئین‌های وِی می‌سوزند، فوم می‌شکند و شیر طعم پخته و کم‌شیرین می‌گیرد؛ وقتی پیچر برای دستت تازه داغ شد (حدود ۶۰ درجه) بخار را ببند.", en: "Past 70°C milk proteins scorch sulfurous and sweet perception drops—stop right as the pitcher feels too hot to hold." },
        },
      ],
      vocab: ["Microfoam", "Milk Protein Coagulation", "Denaturation"],
    },
    {
      id: "cul-ext-10",
      difficulty: "mid",
      question: { fa: "چرا در قهوهٔ دمی V60 گاهی زمان عبور آب به بالای ۴ دقیقه کش می‌آید و فیلتر «گیر می‌کند» (Stalling)؟", en: "Why does a V60 pour-over sometimes choke and stall past 4 minutes?" },
      tags: ["V60", "Agitation", "Fines"],
      quickAnswer: {
        fa: "تلاطم زیاد (ریختن آب از ارتفاع بالا، هم‌زدن شدید یا تعداد پورهای زیاد) به‌ویژه در دانه‌های چگال اتیوپی یا آسیاب‌های پرنرمه، ذرات میکروسکوپی Fines را به کف فیلتر کاغذی می‌راند و منافذ کاغذ را مثل گِل مسدود می‌کند.",
        en: "Excessive pour height, aggressive swirling, or high-fines beans (like dense Ethiopian lots) migrate microscopic fines straight into the paper pores, clogging drawdown.",
      },
      steps: [
        {
          title: { fa: "کاهش ارتفاع ریزش و تعداد پورها", en: "Pour lower with fewer pulses" },
          detail: { fa: "نوک کتری گردن‌غازی را نزدیک سطح بستر نگه دار، به ۱ بلوم + ۱ تا ۲ پور آرام بسنده کن و آسیاب را کمی درشت‌تر بگیر.", en: "Keep the gooseneck spout low, switch to bloom + 1–2 gentle pours, and skip aggressive late swirls." },
        },
      ],
      vocab: ["Agitation in Brewing", "Grind Distribution", "Bloom in Pour-Over"],
    },
    {
      id: "cul-ext-11",
      difficulty: "senior",
      question: { fa: "چرا «آیس‌دمی ژاپنی» (Flash Brew) برای قهوه‌های تخصصی گلی و میوه‌ای بسیار بهتر از کلدبرو (Cold Brew) است؟", en: "Why does Japanese iced flash brew outperform overnight cold brew for floral single-origin coffees?" },
      tags: ["Flash Brew", "Cold Brew", "Solubility"],
      quickAnswer: {
        fa: "بسیاری از اسیدهای میوه‌ای و ترکیبات عطری گلی تنها در دمای بالا (۹۰+ درجه) از دانه آزاد می‌شوند؛ کلدبرو با آب سرد آن‌ها را استخراج نمی‌کند و طعمی یکنواخت و شکلاتی می‌دهد، اما فلش برو با دم داغ مستقیم روی یخ همه‌چیز را استخراج و بلافاصله قفل می‌کند.",
        en: "Delicate floral aromatics and bright fruit acids require hot water (90°C+) to dissolve; cold brew leaves them behind for a muted chocolaty cup, whereas flash brew extracts hot and chills instantly over ice to trap volatiles.",
      },
      steps: [
        {
          title: { fa: "نسبت استاندارد فلش برو", en: "Flash brew ratio" },
          detail: { fa: "مثلاً برای ۱۵ گرم قهوه و ۲۴۰ گرم کل آب، ۱۰۰ گرم یخ در سرور بگذار و ۱۴۰ گرم آب ۹۴ درجه با آسیاب کمی ریزتر روی قهوه دم کن.", en: "Split total brew water ~40% ice in the carafe and ~60% hot water poured over slightly finer grounds." },
        },
      ],
      vocab: ["Cold Brew vs Flash Brew", "Solubility in Coffee", "Percolation vs Immersion"],
    },
    {
      id: "cul-ext-12",
      difficulty: "senior",
      question: { fa: "چرا پروفایل‌دهی فشار (کاهش فشار از ۹ به ۶ بار یا شات توربو) در اسپرسوی مدرن محبوب شده است؟", en: "Why do modern baristas use declining pressure profiles or 6-bar 'turbo' shots instead of flat 9 bars?" },
      tags: ["Pressure Profiling", "Espresso", "Channeling"],
      quickAnswer: {
        fa: "در نیمهٔ دوم شات، بخش زیادی از مواد محلول پاک شسته شده و مقاومت آن افت می‌کند؛ فشار ثابت ۹ بار پاک ضعیف‌شده را فشرده و دچار چنلینگ می‌کند، اما کاهش تدریجی فشار (یا فشار ۶ بار با آسیاب کمی درشت‌تر در شات توربو) عصاره‌گیری یکنواخت‌تر، EY% بالاتر و تلخی کمتر می‌دهد.",
        en: "Late in a shot, dissolved mass leaves the puck eroded and fragile—flat 9-bar pressure compresses fines and triggers channeling, while declining pressure (or 6-bar coarser 'turbo' shots) boosts evenness and sweetness with less bitterness.",
      },
      steps: [
        {
          title: { fa: "نقش کلیدی پیش‌عصاره‌گیری (Pre-Infusion)", en: "Start with gentle pre-infusion" },
          detail: { fa: "خیساندن اولیه در ۲ بار به ذرات فرصت می‌دهد متورم شوند و ترک‌های ریز را پیش از ورود فشار اصلی ببندند.", en: "Low-pressure 2-bar pre-infusion lets grounds swell and seal micro-fissures before peak pressure." },
        },
      ],
      visual: "espresso-dial-in",
      vocab: ["Pressure Profiling", "Pre-Infusion", "Channeling", "Extraction Yield"],
    },
    {
      id: "cul-ext-13",
      difficulty: "senior",
      question: { fa: "در دم‌آوری غوطه‌وری (مثل فرنچ‌پرس یا کلور دریپر) چرا خطاپذیری بسیار بیشتر از V60 است؟", en: "Physically, why are immersion brewers (French press, Clever Dripper) so much more forgiving than pour-overs?" },
      tags: ["Immersion", "Percolation", "Physics"],
      quickAnswer: {
        fa: "در غوطه‌وری، هرچه قهوه بیشتری در آب حل می‌شود، شیب غلظت کاهش یافته و سرعت عصاره‌گیری به‌طور طبیعی کند و متوقف می‌شود (پس ریسک اور اکسترکشن و چنلینگ بسیار پایین است)؛ در پرکولیشن، آب تازهٔ ۱۰۰٪ خالص پیوسته می‌رسد و با کوچک‌ترین خطای آسیاب سریع بیش‌عصاره‌گیری رخ می‌دهد.",
        en: "In immersion, as brew water saturates with solubles, the concentration gradient drops and extraction naturally plateaus—making channeling nearly impossible—whereas percolation constantly flushes fresh solvent over grounds.",
      },
      steps: [
        {
          title: { fa: "ترفند تمیزکردن فرنچ‌پرس (روش بدون پرس عمیق)", en: "Clean French press technique" },
          detail: { fa: "بعد از ۴ دقیقه پوسته را بشکن، کف روی سطح را بردار، ۵ دقیقه صبر کن تا ذرات ته‌نشین شوند و فقط توری را تا سطح مایع پایین بیاور و آرام بریز.", en: "Break the crust at 4 minutes, skim foam, wait 5 minutes for sediment to settle, and plunge only to the surface before pouring gently." },
        },
      ],
      vocab: ["Percolation vs Immersion", "Body in Coffee", "Extraction Yield"],
    },
    {
      id: "cul-ext-14",
      difficulty: "senior",
      question: { fa: "چرا در روش «بای‌پس» (Bypass Brewing) با افزودن آب داغ به عصارهٔ غلیظ، فنجان شیرین‌تر و تمیزتر می‌شود؟", en: "Why does adding clean bypass water to a tighter brew often taste sweeter than pouring all water through the coffee bed?" },
      tags: ["Bypass", "TDS", "Astringency"],
      quickAnswer: {
        fa: "در ۳۰ درصد پایانی ریزش آب در پرکولیشن، ترکیبات خوشمزه قبلاً خارج شده‌اند و آب اضافه عمدتاً پلی‌فنول‌های تلخ و گس را می‌شوید؛ قطع دم‌آوری کمی زودتر و رقیق‌کردن با آب تمیز، همان TDS دلخواه را بدون تلخی انتهای خط می‌سازد.",
        en: "The final portion of percolation water washes mostly late-extracting bitter astringents out of spent grounds; stopping slightly earlier and diluting to target TDS with clean hot water keeps clarity high and bitterness low.",
      },
      steps: [
        {
          title: { fa: "کاربرد در ایروپرس و دمی", en: "Ideal in AeroPress & pour-over" },
          detail: { fa: "برای دانهٔ رُست مدیوم-تیره یا نچرال، ۱:۱۳ دم کن و ۳۰–۴۰ گرم آب تمیز اضافه کن تا شیرینی بدرخشد.", en: "Brew medium-dark or intense naturals at 1:13 and bypass with 30–40g hot water for crisp sweetness." },
        },
      ],
      visual: "coffee-extraction-chart",
      vocab: ["Bypass Brewing", "TDS in Coffee", "Over-Extraction", "Astringency"],
    },
    {
      id: "cul-ext-15",
      difficulty: "senior",
      question: { fa: "در قهوهٔ ترک (جذوه/ایبریک) چرا شروع با آب گرم ۶۵–۷۰ درجه و یک‌بار بالاآمدن فوم نتیجهٔ بهتری از آب سرد و سه‌بار جوشاندن می‌دهد؟", en: "Why does starting Turkish coffee (ibrik) with 65–70°C water and a single foam rise beat cold water and triple boiling?" },
      tags: ["Turkish Coffee", "Ibrik", "Extraction"],
      quickAnswer: {
        fa: "سابهٔ قهوهٔ ترک آردی است و سطح تماس عظیمی دارد؛ شروع با آب سرد زمان تماس را به ۵–۶ دقیقه می‌رساند و جوشاندن مکرر در ۱۰۰ درجه ترکیبات تلخ و گس را منفجر می‌کند، درحالی‌که آب گرم ۷۰ درجه زمان کل دم را در ۲ تا ۲٫۵ دقیقه نگه می‌دارد و درست در ~۹۲ درجه با یک بالاآمدن فوم، فنجانی شیرین و معطر تحویل می‌دهد.",
        en: "Powder-fine ibrik grounds extract rapidly; starting cold drags contact time past 5 minutes and triple boiling at 100°C scorches harsh bitterness, whereas starting at ~65–70°C finishes in ~2–2.5 minutes right as foam crests near 92°C.",
      },
      steps: [
        {
          title: { fa: "نسبت طلایی جذوهٔ تخصصی", en: "Specialty ibrik ratio" },
          detail: { fa: "نسبت ۱:۹ تا ۱:۱۰ (مثلاً ۷ گرم قهوه با ۶۵ تا ۷۰ گرم آب)، فقط یک هم‌زدن ملایم در ابتدا، و ۲ دقیقه استراحت در فنجان پیش از نوشیدن تا ته‌نشین شود.", en: "Use a 1:9 to 1:10 ratio, stir gently once at the start, pull on the first rise, and wait 2 minutes in the cup for fines to settle." },
        },
      ],
      vocab: ["Turkish Coffee (Ibrik)", "Over-Extraction", "Body in Coffee"],
    },
  ],
};
