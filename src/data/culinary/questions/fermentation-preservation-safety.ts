/**
 * DATA FILE — Culinary Questions Track 05: Fermentation, Koji, Preservation & Food Safety (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const fermentationPreservationSafetyField: InterviewField = {
  slug: "fermentation-preservation-safety",
  title: { fa: "تخمیر، کوجی، نگهداری و ایمنی غذا", en: "Fermentation, Preservation & Food Safety" },
  description: {
    fa: "اصول تخمیر لاکتیکی ایمن، کوجی و میسو، منطقهٔ خطر دمایی، پاستوریزاسیون، قانون دو ساعت و پیشگیری از بوتولیسم.",
    en: "Safe lacto-fermentation ratios, koji and miso craft, the danger zone, pasteurization curves, and botulism prevention.",
  },
  icon: "clock",
  accent: "emerald",
  questions: [
    {
      id: "cul-ferm-01",
      difficulty: "junior",
      question: { fa: "«منطقهٔ خطر دمایی» (Danger Zone) چیست و چرا غذای پخته نباید بیش از ۲ ساعت روی میز بماند؟", en: "What is the food-safety Danger Zone, and why does the two-hour rule matter?" },
      tags: ["Danger Zone", "Food Safety", "Bacteria"],
      quickAnswer: {
        fa: "بازهٔ ۴ تا ۶۰ درجهٔ سانتی‌گراد بهشت رشد باکتری‌های بیماری‌زاست (می‌توانند هر ۲۰ دقیقه دو برابر شوند)؛ ماندن غذای پخته بیش از ۲ ساعت (یا ۱ ساعت در گرمای بالای ۳۲ درجه) ریسک تولید سم‌های مقاوم‌به‌گرما را به شدت بالا می‌برد.",
        en: "Between 4°C and 60°C, pathogenic bacteria double as fast as every 20 minutes; leaving cooked food out over 2 hours (1 hour above 32°C) allows heat-resistant toxins to build up.",
      },
      steps: [
        {
          title: { fa: "سم برنج مانده با گرم‌کردن نمی‌رود!", en: "Reheating won't kill all toxins" },
          detail: { fa: "اسپور باکتری Bacillus cereus در برنج پختهٔ مانده روی گاز سم تولید می‌کند که حتی با جوشاندن مجدد از بین نمی‌رود.", en: "Bacillus cereus in warm leftover rice makes a heat-stable toxin that survives reheating." },
        },
        {
          title: { fa: "سردکردن سریع در ظرف کم‌عمق", en: "Chill fast in shallow containers" },
          detail: { fa: "غذا را در ظرف‌های کم‌عمق تقسیم کن تا در یخچال سریع از ۶۰ به زیر ۴ درجه سقوط کند.", en: "Split big pots into shallow pans so food cools rapidly through the danger zone." },
        },
      ],
      visual: "food-safety-danger-zone",
      vocab: ["Danger Zone", "Two-Hour Rule", "HACCP"],
    },
    {
      id: "cul-ferm-02",
      difficulty: "junior",
      question: { fa: "چرا نباید گوشت یا مرغ یخ‌زده را روی کابینت در دمای اتاق یخ‌زدایی کرد؟", en: "Why is thawing frozen meat on the kitchen counter unsafe?" },
      tags: ["Thawing", "Food Safety", "Danger Zone"],
      quickAnswer: {
        fa: "لایهٔ بیرونی گوشت ظرف ۳۰ دقیقه گرم شده و ساعت‌ها در منطقهٔ خطر (۴–۶۰ درجه) باکتری تولید می‌کند، درحالی‌که مرکزش هنوز یخ‌زده است؛ همیشه در یخچال یا در بستهٔ وکیوم زیر آب سرد یخ‌زدایی کن.",
        en: "The outer surface warms into the 4–60°C danger zone for hours while the center stays frozen; thaw safely in the fridge or sealed in cold water changed every 30 minutes.",
      },
      steps: [
        {
          title: { fa: "ترفند سینی آلومینیومی در یخچال", en: "Aluminum tray shortcut" },
          detail: { fa: "قراردادن بستهٔ گوشت روی سینی فلزی رسانای گرما داخل یخچال سرعت یخ‌زدایی ایمن را بسیار بیشتر می‌کند.", en: "Resting wrapped meat on an aluminum pan speeds safe cold thawing via thermal conduction." },
        },
      ],
      visual: "food-safety-danger-zone",
      vocab: ["Safe Thawing Methods", "Danger Zone", "Conduction"],
    },
    {
      id: "cul-ferm-03",
      difficulty: "junior",
      question: { fa: "چرا کارشناسان ایمنی غذا می‌گویند مرغ خام را پیش از پخت زیر شیر آب نشوییم؟", en: "Why do food-safety agencies strongly advise against washing raw chicken in the sink?" },
      tags: ["Cross-Contamination", "Poultry", "Hygiene"],
      quickAnswer: {
        fa: "شستن مرغ خام باکتری‌ها را پاک نمی‌کند، بلکه قطرات ریز آلوده به کامپیلوباکتر و سالمونلا را تا شعاع یک متری روی سینک، ظرف‌ها و تختهٔ سالاد پخش می‌کند؛ حرارت پخت (۷۴ درجه) تمام باکتری‌ها را کاملاً نابود می‌کند.",
        en: "Rinsing raw poultry splashes microscopic Campylobacter and Salmonella droplets across counters and sinks up to a meter away; cooking to safe core temperature kills them completely.",
      },
      steps: [
        {
          title: { fa: "اگر رطوبت سطحی دارد چه کنیم؟", en: "How to prep instead" },
          detail: { fa: "فقط با دستمال کاغذی یک‌بارمصرف سطحش را خشک کن و مستقیم دور بینداز، سپس دست‌ها و تخته را با آب گرم و صابون بشوی.", en: "Simply pat dry with disposable paper towels, discard immediately, and wash hands and boards with hot soapy water." },
        },
      ],
      vocab: ["Cross-Contamination", "HACCP", "Pasteurization"],
    },
    {
      id: "cul-ferm-04",
      difficulty: "junior",
      question: { fa: "تفاوت خیارشور تخمیری (لاکتو-فرمانتاسیون) با ترشی فوری سرکه‌ای چیست؟", en: "What is the difference between lacto-fermented pickles and quick vinegar pickles?" },
      tags: ["Lacto-Fermentation", "Pickling", "Salt"],
      quickAnswer: {
        fa: "در ترشی فوری، اسید آماده (سرکه) روی سبزی ریخته می‌شود و ظرف ۳۰ دقیقه بدون تخمیر آماده است؛ در تخمیر لاکتیکی اصلاً سرکه نمی‌ریزی، بلکه ۲ تا ۳٪ نمک به باکتری‌های مفید لاکتوباسیلوس اجازه می‌دهد خودشان طی چند روز اسید لاکتیک، گاز ظریف و طعم پیچیده تولید کنند.",
        en: "Quick pickles rely on added vinegar for instant crunch in 30 minutes; lacto-fermentation uses zero vinegar—2–3% salt lets native Lactobacillus bacteria brew complex tangy lactic acid and natural effervescence over days.",
      },
      steps: [
        {
          title: { fa: "قانون حیاتی غوطه‌وری زیر آب‌نمک", en: "Under the brine, all is fine" },
          detail: { fa: "تمام تکه‌های سبزی باید با وزنه زیر سطح آب‌نمک بمانند؛ تماس با اکسیژن هوا عامل رشد کپک روی سطح است.", en: "Keep every vegetable piece weighted completely beneath the brine so surface mold can't colonize." },
        },
      ],
      vocab: ["Lacto-Fermentation", "Quick Pickling", "Osmosis in Cooking"],
    },
    {
      id: "cul-ferm-05",
      difficulty: "junior",
      question: { fa: "چرا نباید شیشهٔ سیر خوابانده در روغن زیتون خانگی را در دمای اتاق نگه داشت؟", en: "Why is storing homemade garlic-in-oil at room temperature a serious botulism hazard?" },
      tags: ["Botulism", "Food Safety", "Oil"],
      quickAnswer: {
        fa: "سیر ریشه‌ای خاکی است و می‌تواند اسپور Clostridium botulinum داشته باشد؛ غوطه‌ورشدن در روغن اکسیژن را قطع می‌کند و در محیط کم‌اسید و دمای اتاق، این باکتری سم بسیار مرگبار و کاملاً بی‌بوی بوتولیسم می‌سازد.",
        en: "Garlic grows in soil carrying Clostridium botulinum spores; submerging raw cloves in oil creates an oxygen-free, low-acid incubator at room temperature that produces deadly, odorless botulinum toxin.",
      },
      steps: [
        {
          title: { fa: "روش کاملاً ایمن روغن سیر", en: "Safe garlic oil protocol" },
          detail: { fa: "روغن سیر خانگی را بلافاصله در یخچال (زیر ۴ درجه) نگه دار و حداکثر ظرف ۴ روز مصرف کن یا فریز نما (نمونه‌های کارخانه‌ای با اسید سیتریک pH زیر ۴٫۶ تنظیم می‌شوند).", en: "Refrigerate homemade garlic oil immediately below 4°C and use within 4 days, or freeze it." },
        },
      ],
      visual: "food-safety-danger-zone",
      vocab: ["Botulism Safety", "Confit", "Danger Zone", "Water Activity"],
    },
    {
      id: "cul-ferm-06",
      difficulty: "mid",
      question: { fa: "چرا در تخمیر لاکتیکی (کیمچی و خیارشور) درصد نمک را باید بر اساس «وزن کل سبزی + آب» حساب کرد؟", en: "Why should lacto-fermentation salt be calculated as 2–3% of TOTAL weight (vegetables + water)?" },
      tags: ["Salt Math", "Kimchi", "Fermentation"],
      quickAnswer: {
        fa: "چون سبزیجات بیش از ۹۰٪ آب دارند و در طول اسمز، نمک در کل حجم آب داخل شیشه پخش می‌شود؛ اگر فقط ۲٪ وزن آب را حساب کنی، غلظت نهایی به زیر ۱٪ سقوط می‌کند و باکتری‌های نامطلوب فرصت رشد می‌یابند.",
        en: "Vegetables are ~90% water and equilibrate with the brine; salting only the water cuts final salinity in half (below 1%), risking spoilage or mushy ferments.",
      },
      steps: [
        {
          title: { fa: "فرمول ساده و دقیق", en: "Exact foolproof formula" },
          detail: { fa: "شیشه را روی ترازو صفر کن، سبزی و آب را بریز تا غوطه‌ور شوند، وزن کل را بخوان و دقیقاً ۲٪ آن (مثلاً ۲۰ گرم برای ۱۰۰۰ گرم کل) نمک بدون ید اضافه کن.", en: "Tare the jar, add veggies and water, weigh the total mass, and multiply by 0.02–0.025 for non-iodized salt." },
        },
      ],
      vocab: ["Lacto-Fermentation", "Kimchi Fermentation", "Osmosis in Cooking"],
    },
    {
      id: "cul-ferm-07",
      difficulty: "mid",
      question: { fa: "پاستوریزاسیون چطور اجازه می‌دهد مرغ در ۶۵ درجه یا تخم‌مرغ در ۵۸ درجه کاملاً ایمن باشد؟", en: "How does time-temperature pasteurization make 65°C sous vide chicken just as safe as 74°C chicken?" },
      tags: ["Pasteurization", "Sous Vide", "Safety"],
      quickAnswer: {
        fa: "مرگ باکتری‌ها در یک نقطهٔ جادویی ناگهانی نیست، بلکه تابعی از «دما × زمان» است: در ۷۴ درجه سالمونلا در چند ثانیه نابود می‌شود، اما در ۶۵ درجه با نگهداشتن حدود ۴ تا ۵ دقیقه دقیقاً همان کاهش ۷-لگاریتمی (۹۹٫۹۹۹۹۹٪) ایمنی به دست می‌آید.",
        en: "Pathogen reduction is a time-temperature curve, not a single switch: Salmonella dies instantaneously at 74°C, and hits the exact same 7-log (99.99999%) safety held at 65°C for ~4–5 minutes.",
      },
      steps: [
        {
          title: { fa: "حساب‌کردن زمان رسیدن مغز به دما", en: "Account for core heat-up time" },
          detail: { fa: "در سو-وید، علاوه بر زمان نگهداری، باید زمان نفوذ گرما به مرکز ضخامت گوشت (حدود ۱ تا ۱٫۵ ساعت برای سینهٔ مرغ) را لحاظ کرد.", en: "In sous vide, add core heating time (~1 hour for chicken breast) before counting the pasteurization hold." },
        },
      ],
      visual: "food-safety-danger-zone",
      vocab: ["Pasteurization", "Sous Vide", "Carryover Moisture Loss", "Internal Temperature Probes"],
    },
    {
      id: "cul-ferm-08",
      difficulty: "mid",
      question: { fa: "کوجی (Koji) چیست و چرا سرآشپزهای مدرن از شیو-کوجی روی گوشت و سبزیجات استفاده می‌کنند؟", en: "What is koji, and why do chefs rub shio koji onto steak, chicken, and roasted vegetables?" },
      tags: ["Koji", "Umami", "Enzymes"],
      quickAnswer: {
        fa: "کوجی برنج یا جوی تلقیح‌شده با کپک مفید Aspergillus oryzae است که آنزیم‌های آمیلاز و پروتئاز دارد؛ وقتی به‌شکل شیو-کوجی روی گوشت مالیده می‌شود، پروتئین‌ها را به اسیدهای آمینهٔ اومامی و نشاسته‌ها را به قند ساده می‌شکند و هم گوشت را ترد می‌کند و هم واکنش مایارد را منفجر می‌سازد.",
        en: "Koji (Aspergillus oryzae grown on rice/barley) packs amylase and protease enzymes; rubbed on meat as shio koji, it generates free savory amino acids and simple sugars that tenderize texture and turbocharge Maillard browning.",
      },
      steps: [
        {
          title: { fa: "حرارت کمی ملایم‌تر هنگام پخت با کوجی", en: "Lower pan heat slightly" },
          detail: { fa: "چون کوجی قندهای آزاد سطح گوشت را بسیار بالا می‌برد، بسیار سریع‌تر برشته می‌شود؛ شعله را کمی پایین‌تر بگیر تا نسوزد.", en: "Because koji boosts free surface sugars, watch closely and drop pan heat slightly so it browns golden rather than charring." },
        },
      ],
      vocab: ["Koji", "Miso", "Umami", "Maillard Reaction"],
    },
    {
      id: "cul-ferm-09",
      difficulty: "mid",
      question: { fa: "چرا در پخت سوپ میسو هرگز نباید میسو را در آب در حال جوش شدید بریزیم؟", en: "Why do Japanese cooks dissolve miso off the boil instead of simmering it hard?" },
      tags: ["Miso", "Dashi", "Aroma"],
      quickAnswer: {
        fa: "جوشاندن مستقیم میسو هم عطرهای لطیف و پیچیدهٔ تخمیری آن را تبخیر می‌کند و بافتش را گچی می‌سازد، و هم میکروارگانیسم‌های مفید پروبیوتیک آن را از بین می‌برد.",
        en: "Boiling drives off delicate fermented aroma volatiles, muddies flavor, turns texture grainy, and kills live probiotic cultures.",
      },
      steps: [
        {
          title: { fa: "تکنیک ملاقه در ۷۰ درجه", en: "The ladle-dissolve method" },
          detail: { fa: "شعله را زیر داشی خاموش کن، کمی از عصارهٔ داغ را داخل ملاقه با میسو حل کن و به قابلمه برگردان.", en: "Turn off the heat under your dashi, whisk miso smoothly inside a ladle of warm broth, and stir it in." },
        },
      ],
      vocab: ["Miso", "Dashi", "Koji", "Retronasal Olfaction"],
    },
    {
      id: "cul-ferm-10",
      difficulty: "mid",
      question: { fa: "تفاوت کلیدی دودی‌کردن گرم (Hot Smoking) و دودی‌کردن سرد (Cold Smoking) از نظر ایمنی و بافت چیست؟", en: "How do hot smoking and cold smoking differ in temperature, texture, and food safety?" },
      tags: ["Smoking", "Curing", "Safety"],
      quickAnswer: {
        fa: "دودی‌کردن گرم (۶۵–۱۲۰ درجه) غذا را هم می‌پزد هم دودی می‌کند (مثل باربیکیو و مرغ دودی)؛ دودی‌کردن سرد (زیر ۲۸ درجه) غذا را نمی‌بُرد و نمی‌پزد و حتماً باید روی ماهی یا گوشت ازپیش کیورشده (نمک‌سود با فعالیت آبی پایین) اجرا شود تا خطر بوتولیسم نداشته باشد.",
        en: "Hot smoking (65–120°C) cooks while smoking (BBQ brisket); cold smoking (<28°C) sits inside the danger zone and adds pure smoke aroma without cooking, so meat/fish MUST be properly cured beforehand.",
      },
      steps: [
        {
          title: { fa: "رنگ دود معیار کیفیت است", en: "Thin blue smoke only" },
          detail: { fa: "احتراق تمیز با جریان هوای کافی دود نازک و آبی‌رنگ با عطر شیرین می‌دهد؛ خفه‌کردن آتش دود سفید غلیظ و تلخ می‌سازد.", en: "Clean airflow yields sweet thin blue smoke; starved fires smother food in bitter white soot." },
        },
      ],
      vocab: ["Hot vs Cold Smoking", "Curing", "Botulism Safety", "Water Activity"],
    },
    {
      id: "cul-ferm-11",
      difficulty: "senior",
      question: { fa: "تفاوت «درصد رطوبت کل» و «فعالیت آبی» (Water Activity / aw) چیست و چرا عسل هرگز فاسد نمی‌شود؟", en: "How does water activity (aw) differ from total moisture content, and why does honey never spoil?" },
      tags: ["Water Activity", "Preservation", "Science"],
      quickAnswer: {
        fa: "فعالیت آبی (۰ تا ۱) میزان آبِ «آزاد و در دسترس برای میکروب‌ها» را می‌سنجد نه کل آب موجود را؛ عسل حدود ۱۸٪ آب دارد اما قند متراکم تمام مولکول‌های آب را قفل کرده و aw را به زیر ۰٫۶۰ می‌رساند که هیچ باکتری و کپکی در آن زنده نمی‌ماند.",
        en: "Water activity (0–1) measures unbound 'free' water microbes can actually drink—honey holds ~18% water, yet dense sugars lock it down to aw < 0.60, below the growth floor of all bacteria and molds.",
      },
      steps: [
        {
          title: { fa: "آستانهٔ بحرانی ۰٫۸۵", en: "The 0.85 safety threshold" },
          detail: { fa: "بیشتر باکتری‌های بیماری‌زا زیر aw = 0.85 متوقف می‌شوند؛ نمک‌سودکردن، شکرپاشیدن، خشک‌کردن و درای ایج همه برای کاهش aw طراحی شده‌اند.", en: "Pathogenic bacteria halt below aw 0.85—curing, drying, and jams all work by lowering aw." },
        },
      ],
      vocab: ["Water Activity", "Osmosis in Cooking", "Curing", "Dry Aging"],
    },
    {
      id: "cul-ferm-12",
      difficulty: "senior",
      question: { fa: "چرا در ساخت سرکهٔ خانگی (تخمیر استیک) درِ شیشه باید با پارچهٔ نخی پوشانده شود اما در تخمیر لاکتیکی هوا باید حذف شود؟", en: "Why does natural vinegar fermentation require oxygen while lacto-fermentation must be anaerobic?" },
      tags: ["Vinegar Mother", "Acetobacter", "Fermentation"],
      quickAnswer: {
        fa: "باکتری‌های لاکتوباسیلوس بی‌هوازی‌اند و اکسیژن در شیشهٔ ترشی فقط به کپک و مخمر کهام (Kahm) اجازهٔ رشد می‌دهد؛ برعکس، باکتری‌های مادر سرکه (Acetobacter) هوازی اجباری‌اند و برای اکسیدکردن الکل به اسید استیک به تنفس اکسیژن نیاز دارند.",
        en: "Lactobacillus thrives anaerobically (oxygen invites mold), whereas Acetobacter in vinegar mother is strictly aerobic and needs constant oxygen flow through breathable cloth to oxidize ethanol into acetic acid.",
      },
      steps: [
        {
          title: { fa: "دو مرحلهٔ ساخت سرکه از میوه", en: "Two sequential stages" },
          detail: { fa: "اول مخمرها قند آبمیوه را بی‌هوازی به الکل تبدیل می‌کنند، و سپس مادر سرکه با هوا الکل را به سرکهٔ معطر تبدیل می‌کند.", en: "Stage 1: yeast ferments fruit sugar to alcohol; Stage 2: Acetobacter oxidizes alcohol to crisp vinegar." },
        },
      ],
      vocab: ["Vinegar Mother", "SCOBY", "Lacto-Fermentation"],
    },
    {
      id: "cul-ferm-13",
      difficulty: "senior",
      question: { fa: "چرا در سویچه (Ceviche) «پخته‌شدن» ماهی در آب‌لیمو جایگزین ایمنی حرارتی برای کشتن انگل‌ها نیست؟", en: "Why doesn't citrus juice in ceviche make ordinary raw fish safe from parasites?" },
      tags: ["Ceviche", "Denaturation", "Food Safety"],
      quickAnswer: {
        fa: "اسید سیتریک پروتئین‌های ماهی را دناتوره و سفید می‌کند و بافتی شبیه ماهی پخته می‌سازد، اما pH آب‌لیمو قادر به کشتن انگل‌هایی مانند آنیزاکیس نیست؛ بنابراین ماهی سویچه حتماً باید پیش‌تر در انجماد عمیق صنعتی (گرید سوشی) انگل‌زدایی شده باشد.",
        en: "Citric acid denatures fish proteins opaque like heat, but acid does NOT kill parasites such as Anisakis; ceviche must always be prepared from properly deep-frozen sushi-grade fish.",
      },
      steps: [
        {
          title: { fa: "قانون انجماد انگل‌زدایی FDA", en: "Deep-freeze parasite rule" },
          detail: { fa: "انجماد در دمای منفی ۲۰ درجه برای ۷ روز (یا منفی ۳۵ درجه برای ۱۵ ساعت) استاندارد ایمنی ماهی خام است.", en: "Commercial parasite destruction requires -20°C for 7 days (or -35°C for 15 hours) prior to raw service." },
        },
      ],
      vocab: ["Ceviche", "Denaturation", "Pasteurization", "HACCP"],
    },
    {
      id: "cul-ferm-14",
      difficulty: "senior",
      question: { fa: "درای ایج (Dry Aging) طی ۲۸ تا ۴۵ روز چه تغییراتی در گوشت ایجاد می‌کند و چرا نباید در یخچال خانگی عادی انجام شود؟", en: "What happens biochemically during 30–45 day beef dry aging, and why is a regular home fridge risky?" },
      tags: ["Dry Aging", "Enzymes", "Safety"],
      quickAnswer: {
        fa: "دو اتفاق هم‌زمان: تبخیر ۱۵ تا ۲۰٪ آب (فشرده‌شدن طعم) و عملکرد آنزیم‌های طبیعی کالپائین و کاتپسین که فیبرهای عضلانی را نرم و طعم آجیلی-پنیری می‌سازند؛ این فرآیند به دمای ثابت ۱–۳ درجه، رطوبت کنترل‌شدهٔ ۸۰٪ و گردش هوای پیوسته نیاز دارد تا کپک مضر و فساد رخ ندهد.",
        en: "Controlled evaporation concentrates beef flavor by 15–20% while native calpain/cathepsin enzymes tenderize fibers into nutty depth—requiring strict 1–3°C temp, ~80% humidity, and constant airflow a standard fridge can't hold safely.",
      },
      steps: [
        {
          title: { fa: "برش کامل پوستهٔ خشک‌شده (Pellicle)", en: "Trim the tough pellicle" },
          detail: { fa: "پیش از پخت، لایهٔ بیرونی خشک و تیره کاملاً جدا می‌شود (که برای عصاره و استاک عالی است) و مغز یاقوتی و ترد باقی می‌ماند.", en: "Trim off the dehydrated outer pellicle before searing the ruby-red tender interior." },
        },
      ],
      vocab: ["Dry Aging", "Water Activity", "Maillard Reaction"],
    },
    {
      id: "cul-ferm-15",
      difficulty: "senior",
      question: { fa: "چرا مدیریت آلرژن‌ها در آشپزخانه از کنترل باکتری‌ها سخت‌تر است؟", en: "Why is allergen control in a kitchen fundamentally harder than bacterial sanitization?" },
      tags: ["Allergens", "HACCP", "Cross-Contamination"],
      quickAnswer: {
        fa: "باکتری‌ها با حرارت ۷۴ درجه یا مواد ضدعفونی‌کننده نابود می‌شوند، اما پروتئین‌های آلرژن (بادام‌زمینی، گلوتن، شیر، صدف، کنجد) در برابر حرارت پخت کاملاً مقاوم‌اند و حتی مقادیر میکروسکوپی در روغن سرخ‌کردنی مشترک یا تختهٔ برش می‌تواند شوک آنافیلاکسی ایجاد کند.",
        en: "Cooking heat and sanitizers kill bacteria, but allergenic proteins (peanuts, gluten, dairy, shellfish, sesame) survive high heat intact—trace residue in shared fryer oil or on a board can trigger severe reactions.",
      },
      steps: [
        {
          title: { fa: "پروتکل شست‌وشوی فیزیکی کامل", en: "Physical removal, not just heat" },
          detail: { fa: "برای غذای فاقد آلرژن باید تابه، تخته، چاقو و دستکش کاملاً تمیز و شسته‌شده با شوینده و روغن تازه به کار رود.", en: "Only physical washing with soap and dedicated clean pans, utensils, and fresh oil remove allergens." },
        },
      ],
      vocab: ["Food Allergen Controls", "Cross-Contamination", "HACCP"],
    },
  ],
};
