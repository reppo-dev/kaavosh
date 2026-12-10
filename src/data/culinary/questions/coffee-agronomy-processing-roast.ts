/**
 * DATA FILE — Culinary Questions Track 06: Specialty Coffee Agronomy, Processing & Roasting (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const coffeeAgronomyProcessingRoastField: InterviewField = {
  slug: "coffee-agronomy-processing-roast",
  title: { fa: "قهوهٔ تخصصی: زراعت، فرآوری و رُست", en: "Coffee Agronomy, Processing & Roasting" },
  description: {
    fa: "تفاوت عربیکا و روبوستا، فرآوری شسته، عسلی و بی‌هوازی، ترک اول، نسبت توسعه (DTR)، گاززدایی و کاپینگ.",
    en: "Arabica vs Robusta, washed vs natural vs anaerobic processing, first crack, RoR/DTR curves, degassing, and cupping.",
  },
  icon: "bean",
  accent: "amber",
  questions: [
    {
      id: "cul-cof-01",
      difficulty: "junior",
      question: { fa: "تفاوت واقعی قهوهٔ عربیکا و روبوستا چیست و کدام برای چه نوشیدنی مناسب‌تر است؟", en: "How do Arabica and Robusta really differ, and where does each belong?" },
      tags: ["Arabica", "Robusta", "Species"],
      quickAnswer: {
        fa: "عربیکا در ارتفاع بالا رشد می‌کند، قند و چربی بیشتر، کافئین کمتر (~۱٫۲٪) و طعم‌های میوه‌ای، گلی و پیچیده دارد؛ روبوستا کافئین دو برابر (~۲٫۴٪)، تلخی خاکی/شکلاتی قوی و کرمای ضخیم‌تر می‌دهد و بیشتر در بلندهای کلاسیک اسپرسو استفاده می‌شود.",
        en: "Arabica grows at high altitude with more sugars, nuanced fruit/floral notes, and ~1.2% caffeine; Robusta has ~2.4% caffeine, earthy bitterness, and heavy crema—used mainly in traditional Italian espresso blends.",
      },
      steps: [
        {
          title: { fa: "انتخاب بر اساس روش دم‌آوری", en: "Match species to brew style" },
          detail: { fa: "برای دمی (V60، کمکس، فرنچ‌پرس) همیشه ۱۰۰٪ عربیکا انتخاب کن؛ برای اسپرسوی پرانرژی با شیر می‌توان از بلند ۷۰/۳۰ هم استفاده کرد.", en: "Pick 100% Arabica for pour-over clarity; some traditional milk-espresso lovers enjoy a small Robusta blend for punch." },
        },
      ],
      vocab: ["Arabica vs Robusta", "Specialty Coffee", "Crema"],
    },
    {
      id: "cul-cof-02",
      difficulty: "junior",
      question: { fa: "روی بستهٔ قهوه نوشته «شسته (Washed)»، «طبیعی (Natural)» یا «عسلی (Honey)» — این‌ها چه تغییری در طعم می‌دهند؟", en: "What do Washed, Natural, and Honey on a coffee bag actually tell you about taste?" },
      tags: ["Processing", "Washed", "Natural"],
      quickAnswer: {
        fa: "شسته (جداکردن کامل میوه قبل از خشک‌کردن) فنجانی شفاف، مرکباتی و تمیز می‌دهد؛ طبیعی (خشک‌کردن کامل داخل پوست گیلاس) شیرینی مربایی، توت‌فرنگی و بادی سنگین‌تر می‌سازد؛ عسلی حد وسط این دو با شیرینی کاراملی و تمیزی متعادل است.",
        en: "Washed removes all fruit before drying for crisp citrus clarity; Natural dries the whole cherry for jammy berry sweetness and syrupy body; Honey dries partial mucilage on the bean for sweet caramel balance.",
      },
      steps: [
        {
          title: { fa: "در فرآوری عسلی اصلاً عسل اضافه نمی‌شود!", en: "Honey process uses zero actual honey" },
          detail: { fa: "نام عسلی به چسبندگی طلایی-قهوه‌ای لایهٔ قندی میوه (موسیلاژ) زیر آفتاب اشاره دارد.", en: "The name simply describes the golden sticky fruit mucilage left drying around the seed." },
        },
      ],
      vocab: ["Washed Process", "Natural Process", "Honey Process", "Single Origin"],
    },
    {
      id: "cul-cof-03",
      difficulty: "junior",
      question: { fa: "چرا قهوهٔ خیلی تازه که «دیروز رُست شده» گاهی در دم‌آوری یا اسپرسو نتیجهٔ بدی می‌دهد؟", en: "Why can coffee roasted just yesterday taste erratic or bubbly when brewed immediately?" },
      tags: ["Degassing", "CO2", "Freshness"],
      quickAnswer: {
        fa: "دانهٔ تازه رُست‌شده مملو از گاز CO₂ محبوس است؛ اگر فوراً دم شود، خروج شدید حباب‌های گاز جلوی تماس یکنواخت آب با سابه را می‌گیرد و باعث کم‌عصاره‌گیری، چنلینگ و طعم تیز گازدار می‌شود.",
        en: "Freshly roasted beans trap huge amounts of CO₂; brewing too soon releases vigorous gas bubbles that push water away from grounds, causing uneven extraction and sputtering channels.",
      },
      steps: [
        {
          title: { fa: "پنجرهٔ طلایی استراحت (گاززدایی)", en: "Ideal degassing window" },
          detail: { fa: "برای قهوهٔ دمی حداقل ۴ تا ۷ روز و برای اسپرسو (به‌ویژه رُست لایت) ۱۰ تا ۱۴ روز بعد از تاریخ رُست صبر کن.", en: "Rest filter beans 4–7 days and light-roast espresso 10–14 days post-roast before peak brewing." },
        },
      ],
      vocab: ["Degassing", "Bloom in Pour-Over", "Channeling"],
    },
    {
      id: "cul-cof-04",
      difficulty: "junior",
      question: { fa: "آیا قهوهٔ رُست تیره واقعاً کافئین بیشتری از رُست روشن (لایت) دارد؟", en: "Does dark-roast coffee actually contain more caffeine than light-roast coffee?" },
      tags: ["Roasting", "Caffeine", "Myth"],
      quickAnswer: {
        fa: "خیر — کافئین در دمای رُست بسیار پایدار است و تقریباً ثابت می‌ماند! اما چون دانهٔ رُست تیره آب بیشتری از دست داده و سبک‌تر است، اگر بر حسب «وزن (گرم)» بسنجی تعداد دانه و کافئین رُست تیره کمی بیشتر، و اگر با «پیمانه (حجم)» بسنجی رُست روشن کمی بیشتر است — تفاوت ناچیز است.",
        en: "No—caffeine is thermally stable through roasting! The intense bitter flavor tricks people; measured by weight dark roast has slightly more beans per gram, while by scoop light roast packs denser beans, making the net difference tiny.",
      },
      steps: [
        {
          title: { fa: "چه چیزی واقعاً کافئین را تعیین می‌کند؟", en: "What truly drives caffeine" },
          detail: { fa: "گونهٔ گیاه (روبوستا دو برابر عربیکا) و مقدار گرم قهوهٔ مصرفی در نسبت دم‌آوری تعیین‌کنندهٔ اصلی کافئین هستند.", en: "Species (Robusta has 2× Arabica's caffeine) and dry gram dose govern caffeine far more than roast color." },
        },
      ],
      vocab: ["Arabica vs Robusta", "Bean Density & Roast", "First Crack"],
    },
    {
      id: "cul-cof-05",
      difficulty: "junior",
      question: { fa: "«قهوهٔ تخصصی (Specialty)» دقیقاً چه فرقی با قهوهٔ تجاری سوپرمارکتی دارد؟", en: "What makes Specialty Coffee objectively different from commodity supermarket coffee?" },
      tags: ["Specialty Coffee", "SCA", "Quality"],
      quickAnswer: {
        fa: "قهوهٔ تخصصی عربیکای بدون نقص اولیه است که توسط ارزیابان دارای گواهی Q-Grader امتیاز ۸۰+ از ۱۰۰ گرفته، مزرعه و تاریخ رُست دقیق دارد و معمولاً روشن‌تر رُست می‌شود تا طعم واقعی خاستگاهش زیر سوختگی پنهان نشود.",
        en: "Specialty coffee is defect-free Arabica scoring 80+ out of 100 by certified Q-Graders, traceable to farm/region, stamped with a real roast date, and roasted thoughtfully rather than burnt dark to hide defects.",
      },
      steps: [
        {
          title: { fa: "علائم روی بستهٔ واقعی", en: "Read the bag clues" },
          detail: { fa: "به‌جای تاریخ انقضای ۲ ساله، دنبال تاریخ رُست دقیق، کشور/منطقه، ارتفاع کشت و روش فرآوری بگرد.", en: "Look for a specific roast date, elevation, varietal, and processing method instead of a 2-year best-by date." },
        },
      ],
      vocab: ["Specialty Coffee", "Single Origin", "Terroir in Coffee"],
    },
    {
      id: "cul-cof-06",
      difficulty: "mid",
      question: { fa: "«ترک اول» (First Crack) و «ترک دوم» (Second Crack) در رُست قهوه چه اتفاق فیزیکی هستند؟", en: "What happens physically inside a coffee bean at First Crack versus Second Crack?" },
      tags: ["Roasting", "First Crack", "Second Crack"],
      quickAnswer: {
        fa: "در ترک اول (~۱۹۶–۲۰۵°C) فشار بخار آب و CO₂ پوستهٔ دانه را با صدایی مثل پاپ‌کورن می‌شکافد و رُست لایت/مدیوم آغاز می‌شود؛ در ترک دوم (~۲۲۴–۲۳۰°C) دیوارهٔ سلولزی دانه می‌شکند، روغن‌ها به سطح می‌آیند و طعم‌های دودی و تلخ رُست تیره غالب می‌شوند.",
        en: "At First Crack (~196–205°C), internal steam and CO₂ rupture the bean like popcorn, launching flavor development; at Second Crack (~224–230°C), cellulose cell walls fracture, oils surface, and dark-roast char dominates.",
      },
      steps: [
        {
          title: { fa: "بازهٔ طلایی اسپشالتی", en: "The specialty sweet spot" },
          detail: { fa: "تقریباً تمام قهوه‌های تخصصی بین ۴۵ ثانیه تا ۳ دقیقه پس از ترک اول و پیش از رسیدن به ترک دوم تخلیه و خنک می‌شوند.", en: "Most specialty roasts drop between 45 seconds and 3 minutes past first crack—well before second crack." },
        },
      ],
      visual: "coffee-roast-curve",
      vocab: ["First Crack", "Second Crack", "Development Time Ratio"],
    },
    {
      id: "cul-cof-07",
      difficulty: "mid",
      question: { fa: "چرا قهوه‌های کشت‌شده در ارتفاع بالا (۱۸۰۰+ متر) معمولاً گران‌تر، معطرتر و چگال‌ترند؟", en: "Why do high-altitude coffees (1,800m+) typically taste more complex and require hotter brew water?" },
      tags: ["Terroir", "Elevation", "Density"],
      quickAnswer: {
        fa: "هوای خنک‌تر ارتفاع بالا رسیدن گیلاس قهوه را کندتر می‌کند؛ این رشد آهسته به گیاه فرصت می‌دهد قندها و اسیدهای ارگانیک پیچیده‌تری درون دانه‌ای سخت و متراکم ذخیره کند که هنگام دم‌آوری به دمای آب بالاتر نیاز دارد.",
        en: "Cooler mountain temperatures slow cherry maturation, packing complex organic acids and sugars into a dense, hard seed that resists extraction and thrives with hotter brew water (~94–96°C).",
      },
      steps: [
        {
          title: { fa: "مقایسهٔ اتیوپی ۲۰۰۰ متری با برزیل ۹۰۰ متری", en: "Ethiopia vs Brazil example" },
          detail: { fa: "برزیل کم‌ارتفاع نرم‌تر، آجیلی-شکلاتی و کم‌اسیدتر است؛ اتیوپی و کنیای مرتفع چگال‌تر، گلی و میوه‌ای‌ترند.", en: "Lower-elevation Brazil delivers cozy cocoa-nut notes; high-elevation Ethiopia and Kenya sparkle with floral citrus." },
        },
      ],
      visual: "coffee-roast-curve",
      vocab: ["Terroir in Coffee", "Bean Density & Roast", "Solubility in Coffee"],
    },
    {
      id: "cul-cof-08",
      difficulty: "mid",
      question: { fa: "در کاپینگ استاندارد قهوه چرا کارشناسان قهوه را با صدای بلند «هورت» می‌کشند (Slurping)؟", en: "Why do coffee professionals loudly slurp from cupping spoons instead of sipping politely?" },
      tags: ["Cupping", "Sensory", "Retronasal"],
      quickAnswer: {
        fa: "هورت‌کشیدن پرسرعت، مایع قهوه را به ذرات بسیار ریز (اسپری) تبدیل کرده و همراه هوا هم‌زمان روی کل پرزهای زبان و به سمت پشت حلق (بویایی پس‌بینی) می‌فرستد تا تمام نت‌های عطری و بافتی در یک لحظه آشکار شوند.",
        en: "Forceful slurping atomizes coffee across the entire tongue while pulling volatile aromas straight up the retronasal passage to olfactory receptors for full-spectrum flavor evaluation.",
      },
      steps: [
        {
          title: { fa: "چشیدن در سه دما (داغ، ولرم، خنک)", en: "Evaluate across cooling stages" },
          detail: { fa: "قهوهٔ داغ سوزان عطر و اسیدیته را پنهان می‌کند؛ عیوب و شیرینی واقعی وقتی فنجان به ۵۵–۴۰ درجه می‌رسد کاملاً عیان می‌شوند.", en: "Scalding heat masks both sweetness and flaws—re-taste as bowls cool to 55°C and 40°C." },
        },
      ],
      vocab: ["Cupping", "Retronasal Olfaction", "Flavor Wheel"],
    },
    {
      id: "cul-cof-09",
      difficulty: "mid",
      question: { fa: "چرا قهوه‌های فرآوری‌شده به روش «بی‌هوازی» (Anaerobic) سریع‌تر عصاره‌گیری می‌شوند و گاهی بیش‌ازحد سنگین یا تلخ درمی‌آیند؟", en: "Why do anaerobic-fermented coffees extract much faster and easily over-extract if brewed with standard recipes?" },
      tags: ["Anaerobic", "Solubility", "Brewing"],
      quickAnswer: {
        fa: "تخمیر شدید و طولانی میکروبی در مخازن بی‌هوازی، ساختار سلولی دانه را متخلخل‌تر و «حلال‌پذیری» آن را بسیار بالاتر می‌برد؛ اگر با آب ۹۶ درجه و آسیاب ریزِ قهوهٔ شسته دم شود، فوراً بیش‌عصاره‌گیری و گس می‌شود.",
        en: "Extended tank fermentation breaks down bean cell structure, making anaerobic lots dramatically more porous and soluble; brewing them like dense washed beans triggers rapid bitter over-extraction.",
      },
      steps: [
        {
          title: { fa: "تعديل سریع دستور دم برای بی‌هوازی", en: "Recipe tweak for anaerobic lots" },
          detail: { fa: "دمای آب را روی ۸۸ تا ۹۱ درجه پایین بیاور، آسیاب را کمی درشت‌تر کن و تلاطم ریزش را ملایم نگه دار.", en: "Drop water temp to 88–91°C, coarsen the grind slightly, and pour gently." },
        },
      ],
      vocab: ["Anaerobic Fermentation Coffee", "Solubility in Coffee", "Over-Extraction"],
    },
    {
      id: "cul-cof-10",
      difficulty: "mid",
      question: { fa: "بهترین راه نگهداری دانهٔ قهوه در خانه چیست و آیا فریزکردن قهوه کار درستی است؟", en: "What is the best way to store coffee beans at home, and is freezing beans safe?" },
      tags: ["Storage", "Degassing", "Freezing"],
      quickAnswer: {
        fa: "چهار دشمن قهوه: اکسیژن، رطوبت، نور و گرما. بستهٔ سوپاپ‌دارِ کیپ در کابینت خنک و تاریک برای مصرف ۲–۴ هفته عالی است؛ اما برای نگهداری ماهانه، فریزکردن در بسته‌های تک‌دوز کاملاً وکیوم‌شده (و بازنکردن تا هم‌دما شدن) تازگی را تقریباً ۱۰۰٪ قفل می‌کند!",
        en: "Block oxygen, moisture, light, and heat: keep active bags sealed in a cool dark cupboard for 2–4 weeks, and vacuum-seal extra rested beans in single-use portions in the freezer—never repeatedly open a frozen bag.",
      },
      steps: [
        {
          title: { fa: "هرگز دانه را در یخچال عادی نگذار!", en: "Never use the regular fridge" },
          detail: { fa: "یخچال پر از رطوبت، بوهای غذایی و تعریق است که دانهٔ متخلخل قهوه را ظرف چند روز نابود می‌کند.", en: "Fridge humidity and food odors ruin porous coffee beans quickly." },
        },
      ],
      vocab: ["Degassing", "Vacuum Sealing & Freeze Quality", "Specialty Coffee"],
    },
    {
      id: "cul-cof-11",
      difficulty: "senior",
      question: { fa: "در نمودار رُست، مفهوم «نرخ صعود دما (RoR)» چیست و افت ناگهانی آن (Crash) چه عیبی در فنجان می‌سازد؟", en: "In roast profiling, what is Rate of Rise (RoR), and what flavor defect occurs if RoR crashes flat after first crack?" },
      tags: ["RoR", "Roasting", "Defects"],
      quickAnswer: {
        fa: "RoR سرعت افزایش دمای دانه بر دقیقه است و باید پیوسته و روان نزولی باشد؛ اگر پس از ترک اول ناگهان به صفر سقوط کند (Crash)، واکنش‌های عطری متوقف شده و قهوه «Baked» (پختهٔ بی‌جان، نانی و تخت بدون شیرینی زنده) می‌شود، و جهش ناگهانی (Flick) طعم سوخته و دودی می‌دهد.",
        en: "RoR tracks °C rise per minute and should decline smoothly throughout the roast; a sharp crash near zero stalls aromatic development into flat, bready 'baked' coffee, while an upward flick scorches bitter roasty notes.",
      },
      steps: [
        {
          title: { fa: "تفاوت قهوهٔ نارس (Underdeveloped) و پختهٔ تخت (Baked)", en: "Underdeveloped vs baked" },
          detail: { fa: "رُست نارس مزهٔ علف، بادام‌زمینی خام و ترشی گَزنده دارد؛ رُست Baked تلخ نیست ولی هیچ شیرینی و شادابی میوه‌ای هم ندارد.", en: "Underdeveloped tastes grassy/peanuty/sour; baked tastes hollow, papery, and lifelessly flat." },
        },
      ],
      visual: "coffee-roast-curve",
      vocab: ["Rate of Rise", "First Crack", "Development Time Ratio"],
    },
    {
      id: "cul-cof-12",
      difficulty: "senior",
      question: { fa: "نسبت زمان توسعه (DTR) در رُست چگونه تعادل اسیدیته، شیرینی و حلال‌پذیری را جابه‌جا می‌کند؟", en: "How does Development Time Ratio (DTR) shift acidity, sweetness, and solubility between filter and espresso roasts?" },
      tags: ["DTR", "Roasting", "Solubility"],
      quickAnswer: {
        fa: "DTR درصد زمان سپری‌شده پس از ترک اول نسبت به کل زمان رُست است: DTR کوتاه‌تر (~۱۳–۱۶٪) اسیدیتهٔ میوه‌ای درخشان و بادی سبک برای دمی حفظ می‌کند؛ DTR طولانی‌تر (~۱۸–۲۲٪) اسیدهای تیز را ملایم، کارامل را پررنگ‌تر و دانه را برای فشار ۹ بار اسپرسو حلال‌پذیرتر می‌سازد.",
        en: "DTR is the share of total roast time spent after first crack: ~13–16% preserves sparkling fruit acidity for filter brews, whereas ~18–22% mellows sharp acids, builds caramel sweetness, and boosts solubility for 9-bar espresso.",
      },
      steps: [
        {
          title: { fa: "تلهٔ تکیه صرف به عدد DTR", en: "Context matters alongside DTR" },
          detail: { fa: "یک رُست با DTR ۲۰٪ اگر با دمای پایین کش بیاید Baked می‌شود؛ DTR همیشه در کنار دمای نهایی تخلیه (Drop Temp) و منحنی RoR معنا دارد.", en: "DTR must be read alongside final drop temperature and declining RoR—long stalled development still bakes flavor." },
        },
      ],
      visual: "coffee-roast-curve",
      vocab: ["Development Time Ratio", "Rate of Rise", "Solubility in Coffee"],
    },
    {
      id: "cul-cof-13",
      difficulty: "senior",
      question: { fa: "تفاوت «اسیدیتهٔ مطلوب (Acidity)» و «ترشی نامطلوب (Sourness)» در ارزیابی قهوه چیست؟", en: "How do Q-Graders distinguish desirable bright acidity from unpleasant sourness in coffee?" },
      tags: ["Acidity", "Cupping", "Extraction"],
      quickAnswer: {
        fa: "اسیدیتهٔ مطلوب (اسیدهای سیتریک، مالیک، فسفریک) با شیرینی کافی همراه است و حس آبدار و شاداب میوهٔ رسیده مثل سیب سبز یا پرتقال می‌دهد؛ ترشی نامطلوب (ناشی از کم‌عصاره‌گیری یا رُست خام) فاقد شیرینی، گَزنده، سرکه‌ای و جمع‌کنندهٔ گونه‌هاست.",
        en: "Desirable acidity (citric, malic, phosphoric) is supported by ample sweetness and feels juicy like ripe orange or crisp apple; unpleasant sourness lacks sweetness and hits sharply like unripe lemon or vinegar.",
      },
      steps: [
        {
          title: { fa: "تست تشخیص: شیرینی در میان‌کام", en: "Check mid-palate sweetness" },
          detail: { fa: "اگر پس از جرعهٔ اول بزاق دهان شیرین و تازه ماند، اسیدیته عالی است؛ اگر ناخودآگاه اخم کردی و پایان طعم کوتاه و گچی شد، آندر اکسترکت است.", en: "Pleasant acidity makes your mouth water with a sweet finish; harsh sourness makes you wince and drops off hollow." },
        },
      ],
      vocab: ["Acidity in Coffee", "Under-Extraction", "Cupping", "Flavor Wheel"],
    },
    {
      id: "cul-cof-14",
      difficulty: "senior",
      question: { fa: "چرا در مزارع قهوهٔ تخصصی کشاورزان پیش از برداشت با رفراکتومتر «بریکس» گیلاس را می‌سنجند؟", en: "Why do specialty coffee producers measure cherry Brix with a refractometer before harvesting?" },
      tags: ["Brix", "Agronomy", "Specialty Coffee"],
      quickAnswer: {
        fa: "درصد بریکس میزان قند محلول آب گیلاس را نشان می‌دهد؛ برداشت گیلاس‌ها در اوج رسیدگی (معمولاً بریکس ۲۰ تا ۲۴٪) پیش‌ماده‌های قندی لازم برای تخمیر تمیز و واکنش مایارد شیرین در رُست را تضمین می‌کند (گیلاس نارس حتی با بهترین رُست هم گس و خام می‌ماند).",
        en: "Brix quantifies dissolved fruit sugar—picking cherries strictly at peak ripeness (~20–24% Brix) supplies the sugar precursors essential for clean fermentation and sweet Maillard development during roasting.",
      },
      steps: [
        {
          title: { fa: "رُست نمی‌تواند نقص مزرعه را خلق کند", en: "Roasters reveal, they can't invent sweetness" },
          detail: { fa: "مخلوط‌شدن حتی ۵٪ گیلاس کال یا بیش‌ازحد رسیده می‌تواند کل یک میکرولات را به طعم گس یا فاسد آلوده کند.", en: "Even a small share of under-ripe quakers introduces papery astringency into an otherwise stellar lot." },
        },
      ],
      vocab: ["Refractometer & Brix", "Specialty Coffee", "Terroir in Coffee"],
    },
    {
      id: "cul-cof-15",
      difficulty: "senior",
      question: { fa: "چرا قهوهٔ بدون کافئین (Decaf) معمولاً بسیار تیره‌تر به نظر می‌رسد و در آسیاب نرمهٔ (Fines) بیشتری تولید می‌کند؟", en: "Why does decaf coffee look darker than its actual roast level and produce extra fines in the grinder?" },
      tags: ["Decaf", "Solubility", "Grind Distribution"],
      quickAnswer: {
        fa: "فرآیند کافئین‌زدایی (آب سوئیسی یا اتیل استاتِ نیشکر) پیش از رُست ساختار سلولی دانهٔ سبز را متخلخل و شکننده می‌کند؛ در نتیجه دانه در رُست سریع‌تر قهوه‌ای می‌شود، زیر تیغه‌های آسیاب بیشتر خرد شده (Fines بالا) و حلال‌پذیری بسیار بالایی دارد.",
        en: "Decaffeination (Swiss Water or sugarcane EA) makes green beans porous and brittle before roasting—so they brown darker externally, shatter into extra fines in grinders, and extract much faster.",
      },
      steps: [
        {
          title: { fa: "تنظیم دم‌آوری برای دی‌کف", en: "Brewing adjustments for decaf" },
          detail: { fa: "برای دی‌کف همیشه آسیاب را چند درجه درشت‌تر کن و تلاطم را کم نگه دار تا نرمه‌های اضافه فیلتر را مسدود نکنند.", en: "Grind coarser and pour gently on decaf so extra fines don't choke your V60 or espresso shot." },
        },
      ],
      vocab: ["Solubility in Coffee", "Grind Distribution", "Agitation in Brewing"],
    },
  ],
};
