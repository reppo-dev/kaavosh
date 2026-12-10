/**
 * DATA FILE — Culinary Questions Track 02: Flavor Balance, Salt, Acid & Emulsions (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const flavorSaltAcidEmulsionsField: InterviewField = {
  slug: "flavor-salt-acid-emulsions",
  title: { fa: "طعم‌سازی، سس‌ها و نجات امولسیون", en: "Flavor Balance, Sauces & Emulsions" },
  description: {
    fa: "تشخیص کمبود نمک یا اسید، هم‌افزایی اومامی، شکوفاسازی ادویه، ساخت سس‌های مادر و نجات سس‌های بریده.",
    en: "Diagnosing flat dishes, layering salt and acid, umami synergy, glossy pan sauces, and rescuing split emulsions.",
  },
  icon: "soup",
  accent: "rose",
  questions: [
    {
      id: "cul-flav-01",
      difficulty: "junior",
      question: { fa: "وقتی غذا نمک کافی دارد اما هنوز «تخت و کسل‌کننده» به نظر می‌رسد، احتمالاً چه چیزی کم دارد؟", en: "When a dish has plenty of salt yet still tastes flat and heavy, what is usually missing?" },
      tags: ["Acid", "Balance", "Seasoning"],
      quickAnswer: {
        fa: "معمولاً یک جرقهٔ «اسید» (آبلیمو، سرکه، آبغوره یا سماق) در پایان پخت! اسید بدون آنکه غذا را ترش کند، سنگینی چربی را می‌شکند و عطرهای پنهان را روی زبان بیدار می‌کند.",
        en: "Almost always a touch of bright acid (lemon juice, vinegar, verjuice, sumac) right at the end—it cuts richness and lifts muted flavors without tasting sour.",
      },
      steps: [
        {
          title: { fa: "تست قاشق پیش از قابلمه", en: "Test on a single spoon" },
          detail: { fa: "یک قاشق از سوپ یا خورشت بردار و ۲ قطره آبلیمو رویش بچکان؛ اگر ناگهان زنده شد، به کل قابلمه اضافه کن.", en: "Drip two drops of lemon onto one tasting spoon first—if it wakes up, season the whole pot." },
        },
        {
          title: { fa: "اضافه‌کردن در پایان پخت", en: "Add delicate acids late" },
          detail: { fa: "عطر آبلیمو و سرکه‌های لطیف با جوشیدن طولانی می‌پرد، پس نزدیک سرو اضافه کن.", en: "Fresh citrus aromatics evaporate during long simmers, so finish right before plating." },
        },
      ],
      visual: "salt-fat-acid-heat",
      vocab: ["Acid Adjustment", "Seasoning in Layers", "Taste vs Flavor"],
    },
    {
      id: "cul-flav-02",
      difficulty: "junior",
      question: { fa: "چرا باید نمک را «لایه‌لایه» در طول پخت اضافه کرد نه یکجا در پایان؟", en: "Why should you season in layers throughout cooking instead of salting only at the end?" },
      tags: ["Salt", "Seasoning", "Layers"],
      quickAnswer: {
        fa: "نمک در ابتدای پخت به نرم‌شدن پیاز و نفوذ مزه به مغز گوشت و سبزیجات کمک می‌کند؛ اگر همهٔ نمک را آخر کار بریزی، مایع روی سطح شور می‌شود درحالی‌که مغز مواد هنوز بی‌مزه است.",
        en: "Early salt draws moisture from aromatics and diffuses deep into proteins and vegetables; dumping salt only at the finish creates salty broth around bland interiors.",
      },
      steps: [
        {
          title: { fa: "احتیاط هنگام تغلیظ", en: "Hold back if reducing" },
          detail: { fa: "اگر قرار است سس یا استاک تا نصف حجم تبخیر شود، در ابتدا سبک نمک بزن چون آب بخار می‌شود اما نمک باقی می‌ماند.", en: "Salt lightly whenever a sauce will reduce heavily—water evaporates, salt stays behind." },
        },
        {
          title: { fa: "تنظیم نهایی با چشیدن", en: "Final dial-in at the pass" },
          detail: { fa: "یک پینچ نمک تکمیلی (فلیک) روی سطح غذا درست قبل از سرو بافت و تضاد جذابی می‌سازد.", en: "Finish with flaky salt right before serving for crisp micro-bursts of salinity." },
        },
      ],
      visual: "salt-fat-acid-heat",
      vocab: ["Seasoning in Layers", "Finishing Salt", "Reduction"],
    },
    {
      id: "cul-flav-03",
      difficulty: "junior",
      question: { fa: "چرا سس سالادِ وینیگرت همیشه جدا می‌شود و چطور غلیظ و یکدست نگهش داریم؟", en: "Why does homemade vinaigrette separate, and how do you keep it creamy?" },
      tags: ["Emulsion", "Vinaigrette", "Mustard"],
      quickAnswer: {
        fa: "روغن و سرکه به‌طور طبیعی از هم متنفرند؛ افزودن یک قاشق خردل دیژون (امولسیفایر) و ریختن قطره‌قطرهٔ روغن حین هم‌زدن سریع، قطرات ریز روغن را با لایهٔ محافظ می‌پوشاند تا سس غلیظ بماند.",
        en: "Oil and vinegar naturally repel each other; adding an emulsifier like Dijon mustard and drizzling oil slowly while whisking wraps microscopic droplets so they stay suspended.",
      },
      steps: [
        {
          title: { fa: "اول نمک را در سرکه حل کن", en: "Dissolve salt in acid first" },
          detail: { fa: "نمک در روغن حل نمی‌شود؛ اول نمک، فلفل و خردل را در سرکه یا آبلیمو حل کن و سپس روغن را اضافه کن.", en: "Salt doesn't dissolve in oil—whisk salt and mustard into vinegar first." },
        },
        {
          title: { fa: "نسبت کلاسیک ۳:۱ را مطابق اسید تنظیم کن", en: "Adapt the 3:1 ratio" },
          detail: { fa: "سرکه‌های تند نسبت ۳:۱ و آب‌مرکبات ملایم‌تر نسبت ۲:۱ روغن به اسید می‌خواهند.", en: "Sharp vinegar loves 3:1 oil-to-acid; milder lemon or balsamic shines around 2:1." },
        },
      ],
      visual: "emulsion-stability",
      vocab: ["Vinaigrette", "Emulsion", "Emulsifier"],
    },
    {
      id: "cul-flav-04",
      difficulty: "junior",
      question: { fa: "تفاوت واقعی استاک (Stock) و براث (Broth) چیست؟", en: "What is the real culinary difference between stock and broth?" },
      tags: ["Stock", "Broth", "Sauces"],
      quickAnswer: {
        fa: "استاک عمدتاً از استخوان و غضروف به‌مدت طولانی و «بدون نمک» پخته می‌شود تا پر از ژلاتین و آمادهٔ تغلیظ در سس باشد؛ براث بیشتر با گوشت، زمان کوتاه‌تر و با نمک و ادویه برای سرو مستقیم در کاسه تهیه می‌شود.",
        en: "Stock is simmered long and unsalted primarily from bones and cartilage for rich gelatin and sauce reductions; broth is simmered shorter with meat and seasoned ready to eat.",
      },
      steps: [
        {
          title: { fa: "تست ژله‌ای‌شدن در یخچال", en: "The fridge jiggle test" },
          detail: { fa: "استاک استخوان واقعی پس از سردشدن در یخچال به دلیل ژلاتین طبیعی مثل ژله سفت می‌شود و به سس حس دهانی مخملی می‌دهد.", en: "Great bone stock gels firmly when cold—that gelatin gives pan sauces silky mouthfeel." },
        },
        {
          title: { fa: "بی‌نمک نگه‌داشتن استاک", en: "Keep stock unsalted" },
          detail: { fa: "چون در سس‌سازی استاک تا ۷۰٪ تبخیر می‌شود، بی‌نمک‌بودنش کنترل شوری را در دست تو نگه می‌دارد.", en: "Leaving stock unsalted prevents over-salting when reducing down to a glaze." },
        },
      ],
      vocab: ["Stock", "Broth", "Collagen Hydrolysis", "Mouthfeel"],
    },
    {
      id: "cul-flav-05",
      difficulty: "junior",
      question: { fa: "چرا ادویه‌های خشک (مثل زردچوبه و زیره) را باید در روغن گرم تفت کوتاه داد؟", en: "Why do chefs bloom spices in warm oil instead of dumping them into boiling water?" },
      tags: ["Spices", "Blooming", "Aroma"],
      quickAnswer: {
        fa: "بخش عمدهٔ مولکول‌های عطری ادویه‌ها «چربی‌دوست» هستند و در آب حل نمی‌شوند؛ ۲۰ تا ۴۵ ثانیه تماس با روغن گرم، این اسانس‌ها را آزاد و در کل غذا پخش می‌کند و طعم خامی پودری را از بین می‌برد.",
        en: "Most aromatic spice compounds are fat-soluble, not water-soluble; warming them 20–45 seconds in oil unlocks deep perfume and cooks away raw dusty harshness.",
      },
      steps: [
        {
          title: { fa: "مراقب سوختن باش", en: "Never scorch spices" },
          detail: { fa: "ادویه‌های آسیاب‌شده ظرف ثانیه‌ها می‌سوزند و تلخ می‌شوند؛ روی شعلهٔ ملایم و همراه پیازداغ یا روغن ولرم شکوفا کن.", en: "Ground spices burn fast—bloom over gentle heat and add liquid or aromatics quickly." },
        },
        {
          title: { fa: "ادویهٔ درستهٔ تازه‌آسیاب", en: "Toast whole seeds first" },
          detail: { fa: "بودادن خشک دانهٔ کامل زیره یا گشنیز پیش از کوبیدن، عطرش را چندبرابر می‌کند.", en: "Dry-toasting whole seeds before grinding multiplies volatile aromatics." },
        },
      ],
      vocab: ["Blooming Spices", "Toasting Whole Spices", "Tadka"],
    },
    {
      id: "cul-flav-06",
      difficulty: "mid",
      question: { fa: "اگر سس مایونز یا هولندیز بُرید (روغن جدا شد)، چطور در ۶۰ ثانیه نجاتش دهیم؟", en: "How do you rescue a broken mayonnaise or hollandaise sauce in 60 seconds?" },
      tags: ["Broken Sauce", "Emulsion", "Rescue"],
      quickAnswer: {
        fa: "هرگز دور نریز! در یک کاسهٔ تمیز ۱ قاشق چای‌خوری آب داغ (برای هولندیز) یا آب ولرم/زرده (برای مایونز) بریز و سس بریده را مثل روغن خام، قطره‌قطره با هم‌زدن پیوسته داخل آن برگردان تا امولسیون دوباره بسته شود.",
        en: "Never throw it out! Put 1 teaspoon of warm water (or fresh yolk) in a clean bowl and whisk the broken sauce back into it drop by drop like raw oil until the emulsion reforms.",
      },
      steps: [
        {
          title: { fa: "چرا سس برید؟", en: "Why it broke" },
          detail: { fa: "یا روغن سریع‌تر از ظرفیت امولسیفایر ریخته شده، یا آبِ فاز پیوسته بر اثر گرما تبخیر شده و قطرات روغن به هم چسبیده‌اند.", en: "Either oil entered too fast, heat got too high, or the water phase shrank too far to keep oil droplets separated." },
        },
        {
          title: { fa: "بازسازی فاز آبی", en: "Rebuild the water phase" },
          detail: { fa: "قاشق آب جدید دوباره بستر آبی می‌سازد تا قطرات روغنِ سس بریده به‌آرامی محصور شوند.", en: "The fresh spoon of water re-establishes the continuous phase for oil droplets to suspend smoothly." },
        },
      ],
      visual: "emulsion-stability",
      vocab: ["Broken Sauce", "Emulsion", "Hollandaise", "Emulsifier"],
    },
    {
      id: "cul-flav-07",
      difficulty: "mid",
      question: { fa: "چگونه بدون یک قطره خامه، سس پاستا را غلیظ، براق و کاملاً چسبان به رشته‌ها کنیم؟", en: "How do Italian kitchens make glossy, clinging pasta sauces without heavy cream?" },
      tags: ["Pasta", "Emulsion", "Starch"],
      quickAnswer: {
        fa: "با امولسیون آب نشاسته‌ای پاستا! پاستا را در آبِ نسبتاً کم (تا غلظت نشاسته‌اش بالا باشد) بپز، ۲ دقیقه مانده به آل دنته داخل تابهٔ سس منتقل کن و با نصف لیوان آب پاستا و کره/روغن زیتون تند هم بزن.",
        en: "By emulsifying starchy pasta cooking water with fat! Boil pasta in modest water for richer starch, transfer 2 minutes shy of al dente into the sauce pan, and toss vigorously with a splash of pasta water.",
      },
      steps: [
        {
          title: { fa: "نشاسته به‌عنوان امولسیفایر", en: "Starch binds oil and water" },
          detail: { fa: "نشاستهٔ محلول در آب پاستا هم غلظت می‌دهد و هم روغن زیتون یا پنیر را در تعلیق یکدست نگه می‌دارد.", en: "Dissolved starch thickens the sauce and keeps olive oil or butter bound smoothly." },
        },
        {
          title: { fa: "دما در کاچو ئه پپه", en: "Control heat for cheese sauces" },
          detail: { fa: "برای سس‌های پنیری مثل پارمزان و پکورینو، تابه را از روی شعله بردار تا پنیر روی ۶۵ درجه ذوب و امولسیون شود نه کش‌دار و گلوله.", en: "Take cheese-heavy sauces off direct heat (~65°C) so Pecorino melts creamy instead of clumping." },
        },
      ],
      visual: "emulsion-stability",
      vocab: ["Pasta Water Emulsion", "Al Dente", "Starch Gelatinization", "Emulsion"],
    },
    {
      id: "cul-flav-08",
      difficulty: "mid",
      question: { fa: "چرا در غذاهای گیاهی گاهی حس «کم‌عمقی» داریم و هم‌افزایی اومامی چطور آن را حل می‌کند؟", en: "Why can plant-based dishes sometimes feel thin, and how does glutamate synergy solve it?" },
      tags: ["Umami", "Synergy", "Plant-Based"],
      quickAnswer: {
        fa: "جفت‌کردن مواد سرشار از گلوتامات (گوجه‌فرنگی، میسو، سس سویا، جلبک کومبو) با مواد دارای نوکلئوتید گوانیلات (قارچ خشک شیتاکه یا پورچینی) شدت درک اومامی روی زبان را تا ۸ برابر بالا می‌برد.",
        en: "Pairing glutamate-rich ingredients (tomato paste, miso, soy sauce, kombu) with guanylate-rich dried mushrooms (shiitake, porcini) multiplies umami perception up to 8×.",
      },
      steps: [
        {
          title: { fa: "کاراملی‌کردن رب گوجه و قارچ", en: "Brown tomato paste and mushrooms" },
          detail: { fa: "تفت‌دادن رب گوجه تا رنگش آجری تیره شود، شیرینی و اومامی را متمرکز می‌کند.", en: "Caramelizing tomato paste in oil until brick-red deepens both sweetness and savoriness." },
        },
        {
          title: { fa: "ساخت داشی گیاهی ۱۵ دقیقه‌ای", en: "15-minute plant dashi" },
          detail: { fa: "دم‌کردن یک نوار کومبو با ۳ قارچ شیتاکهٔ خشک در آب ۸۰ درجه یک عصارهٔ فوق‌العاده غنی بدون گوشت می‌دهد.", en: "Steeping kombu kelp and dried shiitake at 80°C yields a deeply savory meatless base." },
        },
      ],
      visual: "salt-fat-acid-heat",
      vocab: ["Umami", "Glutamate Synergy", "Dashi", "Miso"],
    },
    {
      id: "cul-flav-09",
      difficulty: "mid",
      question: { fa: "در غلیظ‌کردن سس، چه زمانی از رو (Roux)، چه زمانی از اسلاری نشاسته و چه زمانی از کرهٔ سرد (Monte au Beurre) استفاده کنیم؟", en: "When should you thicken a sauce with roux vs a cornstarch slurry vs cold butter?" },
      tags: ["Sauces", "Roux", "Slurry"],
      quickAnswer: {
        fa: "رو برای سس‌های کلاسیکِ گرم و پایدار (بشامل، گامبو) عالی است؛ اسلاری نشاستهٔ ذرت برای سس‌های سریع، شفاف و براق (استیرفرای)؛ و کرهٔ سرد خارج از شعله برای درخشش و لطافت آنی سس‌های تابه‌ای بدون تغییر طعم.",
        en: "Use roux for hearty classic sauces (béchamel, gravy), cornstarch slurry for fast translucent stir-fry glazes, and cold butter off-heat (monte au beurre) for instant silky gloss in pan sauces.",
      },
      steps: [
        {
          title: { fa: "اثر رنگ رو بر قدرت غلظت‌دهی", en: "Darker roux thickens less" },
          detail: { fa: "هرچه آرد در رو بیشتر تفت بخورد، نشاسته‌اش بیشتر می‌شکند؛ پس روِ سفید بیشترین غلظت و روِ شکلاتی بیشترین عطر آجیلی را دارد.", en: "White roux delivers maximum thickening power; dark chocolate roux trades thickness for deep nutty aroma." },
        },
        {
          title: { fa: "جوشاندن اسلاری فقط ۱ دقیقه", en: "Don't overboil cornstarch" },
          detail: { fa: "اسلاری به محض قل کوتاه غلیظ می‌شود اما جوشاندن طولانی یا محیط خیلی اسیدی دوباره رقیقش می‌کند.", en: "Cornstarch thickens right at a simmer, but prolonged boiling or heavy acid breaks it back down." },
        },
      ],
      vocab: ["Roux", "Slurry", "Monte au Beurre", "Pan Sauce"],
    },
    {
      id: "cul-flav-10",
      difficulty: "mid",
      question: { fa: "چرا در ساخت سس تابه‌ای (Pan Sauce) تابهٔ نچسب انتخاب ضعیفی است و روش درست چیست؟", en: "Why does nonstick cookware sabotage pan sauces, and what is the 5-minute pan-sauce workflow?" },
      tags: ["Pan Sauce", "Fond", "Deglazing"],
      quickAnswer: {
        fa: "سطح نچسب اجازهٔ تشکیل فوند (ته‌گرفتگی طلاییِ سرشار از مایارد) را نمی‌دهد؛ در تابهٔ استیل یا فولاد، پس از برداشتن گوشت، موسیر را تفت بده، با استاک یا سرکه دی‌گلیز کن، تا نصف تغلیظ کن و خارج از شعله با کرهٔ سرد مونته کن.",
        en: "Nonstick surfaces prevent savory browned fond from sticking; in stainless steel, sweat shallots after removing meat, deglaze fond with stock/acid, reduce by half, and swirl in cold butter off-heat.",
      },
      steps: [
        {
          title: { fa: "خارج‌کردن چربی اضافه پیش از دی‌گلیز", en: "Pour off excess grease first" },
          detail: { fa: "فقط یک قاشق غذاخوری چربی نگه دار تا سس نهایی چرب و بریده نشود.", en: "Leave only about one tablespoon of fat so the finished emulsion stays balanced." },
        },
        {
          title: { fa: "بررسی غلظت نَپه", en: "Check for nappe" },
          detail: { fa: "وقتی سس پشت قاشق ماند و خط انگشت رویش ثابت شد، شعله را خاموش کن و کرهٔ سرد را بچرخان.", en: "Once reduced to coat a spoon, kill the flame and swirl cold butter in steadily." },
        },
      ],
      vocab: ["Pan Sauce", "Fond", "Deglazing", "Nappe"],
    },
    {
      id: "cul-flav-11",
      difficulty: "senior",
      question: { fa: "تفاوت دقیق «مزه» (Taste) و «طعم» (Flavor) چیست و بویایی پس‌بینی چه نقشی در طراحی غذا دارد؟", en: "How do taste and flavor differ neuroscientifically, and how does retronasal olfaction shape recipe design?" },
      tags: ["Sensory", "Retronasal", "Flavor"],
      quickAnswer: {
        fa: "مزه فقط ۵ سیگنال شیمیایی روی زبان است (شور، شیرین، ترش، تلخ، اومامی)، اما بیش از ۸۰٪ آنچه «طعم» حس می‌کنیم از مولکول‌های عطری فرّار است که هنگام جویدن از پشت حلق به بینی (بویایی پس‌بینی) می‌رسند.",
        en: "Taste is limited to five tongue receptors, while over 80% of 'flavor' comes from volatile aromas wafting up the back of the throat to olfactory receptors during chewing and exhalation.",
      },
      steps: [
        {
          title: { fa: "اثر دما و چربی بر عطر فرّار", en: "Warmth and fat carry volatiles" },
          detail: { fa: "غذاهای خیلی یخ‌زده عطر کمی آزاد می‌کنند (برای همین بستنی شکر بیشتری از نوشیدنی گرم می‌خواهد)، و چربی مولکول‌های عطری را طولانی‌تر روی زبان نگه می‌دارد.", en: "Cold suppresses volatility (why ice cream needs extra sugar), while fat releases fat-soluble aromas steadily." },
        },
        {
          title: { fa: "لایه‌گذاری عطرهای فرّار در پایان", en: "Layer fragile aromatics last" },
          detail: { fa: "سبزیجات تازه، پوست مرکبات، زعفران و روغن زیتون خوب را درست لحظهٔ سرو اضافه کن تا عطرشان پیش از رسیدن به میز نبپرد.", en: "Add fresh herbs, citrus zest, saffron, and finishing oil at the end so delicate top notes reach the diner." },
        },
      ],
      vocab: ["Taste vs Flavor", "Retronasal Olfaction", "Flavor Pairing Principles"],
    },
    {
      id: "cul-flav-12",
      difficulty: "senior",
      question: { fa: "چرا پس از ساعت‌ها آشپزی، خود آشپز طعم و نمک غذا را درست حس نمی‌کند (سازگاری حسی)؟", en: "Why do cooks misjudge seasoning after standing over a simmering pot for hours?" },
      tags: ["Sensory Adaptation", "Tasting", "Kitchen"],
      quickAnswer: {
        fa: "مواجههٔ مداوم با بخارهای معطر باعث «سازگاری حسی» (خستگی گیرنده‌های بویایی) می‌شود و مغز آن عطرها را فیلتر می‌کند؛ در نتیجه آشپز ممکن است به‌اشتباه نمک یا ادویهٔ بیش‌ازحد اضافه کند.",
        en: "Continuous exposure to cooking aromas triggers sensory adaptation—your brain tunes out persistent volatiles, tempting you to over-salt or over-spice at the finish.",
      },
      steps: [
        {
          title: { fa: "ریست سریع حواس", en: "Reset your palate" },
          detail: { fa: "۲ دقیقه از آشپزخانه بیرون برو، چند نفس هوای تازه بکش و کمی آب ولرم بنوش، سپس غذا را در دمای واقعی سرو بچش.", en: "Step into fresh air for 60–90 seconds, sip plain water, and taste a spoonful cooled slightly to serving temperature." },
        },
        {
          title: { fa: "تست دمای سرو", en: "Taste at serving temperature" },
          detail: { fa: "سوپ داغِ سوزان شوری و شیرینی را کمتر از واقع نشان می‌دهد؛ قاشق را کمی فوت کن و بعد قضاوت کن.", en: "Scalding hot food mutes taste buds—let your tasting spoon cool slightly before judging salt." },
        },
      ],
      vocab: ["Sensory Adaptation", "Retronasal Olfaction", "Seasoning in Layers"],
    },
    {
      id: "cul-flav-13",
      difficulty: "senior",
      question: { fa: "چرا در کرهٔ فندقی (Beurre Noisette) فاصلهٔ عطر بهشتی تا سوختن فقط چند ثانیه است و چطور کنترلش کنیم؟", en: "Why does brown butter turn from nutty perfection to burnt specks in seconds, and how do you control it?" },
      tags: ["Butter", "Maillard", "Pastry"],
      quickAnswer: {
        fa: "تا وقتی آب کره در حال جوش و تبخیر است دما روی ۱۰۰ درجه می‌ماند؛ به محض اتمام آب، دما ناگهان جهش می‌کند و پروتئین‌های شیر وارد واکنش مایارد سریع (~۱۵۰°C) و بلافاصله سوختن می‌شوند.",
        en: "Water boiling off pins butter near 100°C; the instant water finishes evaporating, temperature spikes rapidly so milk solids zip straight through Maillard browning (~150°C) into scorching.",
      },
      steps: [
        {
          title: { fa: "تابهٔ روشن و هم‌زدن پیوسته", en: "Light-colored pan & constant swirling" },
          detail: { fa: "تابهٔ استیل روشن اجازه می‌دهد تغییر رنگ ذرات شیر به کهربایی را دقیق ببینی؛ از تابهٔ سیاه استفاده نکن.", en: "A pale stainless skillet lets you track golden milk solids instead of guessing on dark nonstick." },
        },
        {
          title: { fa: "توقف فوری با انتقال ظرف یا تکهٔ یخ", en: "Halt carryover immediately" },
          detail: { fa: "به محض شنیدن آرام‌شدن صدای جلزولز و استشمام بوی فندق، فوراً در کاسهٔ خنک خالی کن (یا اگر دستور اجازه داد یک تکه کرهٔ سرد بینداز).", en: "The second sizzling quiets and hazelnut aroma peaks, pour immediately into a cool bowl to stop carryover burning." },
        },
      ],
      vocab: ["Beurre Noisette", "Clarified Butter", "Maillard Reaction", "Carryover Cooking"],
    },
    {
      id: "cul-flav-14",
      difficulty: "senior",
      question: { fa: "چرا در غذاهای تند، آب خوردن سوزش فلفل را بدتر می‌کند و بهترین راه متعادل‌کردن غذای بیش‌ازحد تند چیست؟", en: "Why does drinking water worsen chili heat, and how do you rescue an overly spicy stew?" },
      tags: ["Capsaicin", "Balance", "Troubleshooting"],
      quickAnswer: {
        fa: "کپسایسین مولکولی چربی‌دوست و آب‌گریز است؛ آب فقط آن را در دهان پخش می‌کند، اما پروتئین کازئین در لبنیات (ماست/شیر)، چربی، و تعادل شیرینی+اسید هم سوزش را می‌شویند و هم شدت تندی را نرم می‌کنند.",
        en: "Capsaicin is fat-soluble and hydrophobic—water merely spreads it across more receptors, whereas dairy casein, fat, and a touch of sweetness plus acid bind and mellow the burn.",
      },
      steps: [
        {
          title: { fa: "نجات قابلمهٔ بیش‌ازحد تند", en: "Fix an overly spicy pot" },
          detail: { fa: "افزودن چربی (خامه، شیر نارگیل، کرهٔ مغزها یا روغن)، کمی اسید (آبلیمو/سرکه) و یک پینچ شیرینی حجم و تعادل را برمی‌گرداند.", en: "Add rich fat (coconut milk, cream, nut butter), bright acid, a pinch of sweetness, and extra bulk." },
        },
        {
          title: { fa: "چرا سیب‌زمینی تندی یا شوری را «جذب» نمی‌کند؟", en: "The potato myth" },
          detail: { fa: "انداختن سیب‌زمینی خام در خورشت فقط مقداری از کل آب و مزه را هم‌زمان می‌گیرد؛ رقیق‌کردن با استاک بی‌نمک و تنظیم مجدد اسید و چربی راه‌حل علمی است.", en: "A raw potato absorbs liquid and salt proportionally rather than selectively—diluting with unsalted stock actually works." },
        },
      ],
      vocab: ["Capsaicin & Scoville", "Acid Adjustment", "Flavor Pairing Principles"],
    },
    {
      id: "cul-flav-15",
      difficulty: "senior",
      question: { fa: "گاستریک (Gastrique) چگونه چربی گوشت‌های سنگین مثل اردک یا خورشت‌های مغزدار را متعادل می‌کند؟", en: "How does a gastrique balance rich fatty meats or nut-based stews?" },
      tags: ["Gastrique", "Caramelization", "Acid"],
      quickAnswer: {
        fa: "گاستریک با کاراملی‌کردن شکر تا آستانهٔ تلخی ملایم و سپس دی‌گلیزکردن آن با سرکه و آب میوه، سه محور «شیرینی پیچیده + تلخی ظریف + اسیدیتهٔ تیز» را یکجا می‌سازد تا چربی روی کام را تمیز کند.",
        en: "By taking sugar to deep bittersweet caramel and deglazing with vinegar and fruit, a gastrique pairs sharp acidity with complex caramelized sweetness to cut cleanly through rich fat.",
      },
      steps: [
        {
          title: { fa: "پرهیز از کاراملِ زیادی شیرین", en: "Take the caramel deep" },
          detail: { fa: "بگذار شکر به رنگ کهربایی تیره برسد تا بخشی از شیرینی خام به عمق تلخ-آجیلی تبدیل شود، سپس با احتیاط سرکه اضافه کن.", en: "Push sugar to deep amber so bitter nuance tempers sweetness before adding vinegar off-heat." },
        },
        {
          title: { fa: "شباهت با ملس‌سازی ایرانی", en: "Parallel with Persian sweet-sour balance" },
          detail: { fa: "تعادل رب انار و کمی شکر در فسنجان یا شربت سکنجبین دقیقاً روی همین اصل گاستریک استوار است.", en: "Persian pomegranate molasses paired with subtle sweetness follows the exact same culinary logic." },
        },
      ],
      vocab: ["Gastrique", "Caramelization", "Acid Adjustment", "Deglazing"],
    },
  ],
};
