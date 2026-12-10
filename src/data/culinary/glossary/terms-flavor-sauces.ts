/**
 * DATA FILE — Culinary Glossary Part 2: Flavor Science, Seasoning, Stocks & Sauces (37 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const flavorAndSaucesTerms: GlossaryTerm[] = [
  {
    term: "Umami",
    fa: "اومامی (طعم پنجم)",
    category: "flavor-seasoning",
    definition: {
      fa: "پنجمین مزهٔ اصلی (در کنار شوری، شیرینی، ترشی و تلخی) ناشی از گلوتامات و نوکلئوتیدهایی مانند اینوزینات در گوجه‌فرنگی رسیده، قارچ، پنیر کهنه، کشک و سس سویا.",
      en: "The fifth basic taste—deep savory fullness driven by glutamates and nucleotides found in ripe tomatoes, mushrooms, aged cheese, kashk, and soy sauce.",
    },
    analogy: {
      fa: "مثل صدای باس در یک قطعه موسیقی؛ شاید تنها نباشد، اما نبودش غذا را تخت و بی‌عمق می‌کند.",
      en: "The bass guitar of flavor—when missing, a dish feels flat even if salted.",
    },
    inConversation: {
      fa: "«یک قاشق رب گوجهٔ تفت‌داده یا کمی قارچ خشک، اومامی خورشت گیاهی را دو برابر می‌کند.»",
      en: "“A spoon of tomato paste or dried porcini boosts umami synergy dramatically.”",
    },
    related: ["Glutamate Synergy", "Koji", "Miso", "Garum"],
  },
  {
    term: "Glutamate Synergy",
    fa: "هم‌افزایی اومامی",
    category: "flavor-seasoning",
    definition: {
      fa: "اثر شیمیایی که در آن ترکیب گلوتامات (گوجه‌فرنگی، جلبک کومبو، پنیر) با نوکلئوتیدها (قارچ شیتاکه، گوشت، ماهی دودی) شدت درک اومامی را تا ۸ برابر افزایش می‌دهد.",
      en: "The biochemical multiplier where pairing glutamate (tomatoes, kombu, Parmesan) with nucleotides (shiitake, meat, bonito) amplifies savory intensity up to 8×.",
    },
    analogy: {
      fa: "چرا داشی ژاپنی (کومبو + بونیتو) یا پیتزا (گوجه + پنیر + قارچ) از مجموع اجزایشان بسیار خوشمزه‌ترند.",
      en: "Why tomato + Parmesan + mushroom tastes wildly more savory than each ingredient alone.",
    },
    inConversation: {
      fa: "«کومبو و قارچ شیتاکه کنار هم هم‌افزایی اومامی می‌سازند و آبگوشت گیاهی را غنی می‌کنند.»",
      en: "“Kombu plus dried shiitake triggers glutamate synergy for a rich plant-based broth.”",
    },
    related: ["Umami", "Dashi", "Koji", "Stock"],
  },
  {
    term: "Retronasal Olfaction",
    fa: "بویایی پس‌بینی (درک عطر از دهان)",
    category: "flavor-seasoning",
    definition: {
      fa: "حرکت مولکول‌های فرّار عطر غذا از پشت حلق به سوی گیرنده‌های بویایی بینی هنگام جویدن و بلعیدن؛ بیش از ۸۰٪ آنچه «طعم» می‌نامیم حاصل همین مسیر است.",
      en: "Volatile aroma molecules traveling up the back of the throat to olfactory receptors while chewing—accounting for over 80% of what we perceive as 'flavor'.",
    },
    analogy: {
      fa: "اگر بینی‌ات را بگیری و دارچین یا قهوه بچشی، فقط شیرینی/تلخی زبان را حس می‌کنی؛ به محض رهاکردن بینی، انفجار طعم می‌آید.",
      en: "Plug your nose while tasting vanilla—you only feel sweetness until you breathe out.",
    },
    inConversation: {
      fa: "«طعم واقعی زعفران و هل از طریق بویایی پس‌بینی در لحظهٔ بازدم درک می‌شود.»",
      en: "“Cardamom and coffee florals register mostly via retronasal olfaction on the exhale.”",
    },
    related: ["Taste vs Flavor", "Cupping", "Astringency", "Blooming Spices"],
  },
  {
    term: "Taste vs Flavor",
    fa: "تفاوت مزه و طعم",
    category: "flavor-seasoning",
    definition: {
      fa: "مزه (Taste) فقط پنج حس روی پرزهای زبان است (شوری، شیرینی، ترشی، تلخی، اومامی)، اما طعم (Flavor) ترکیب مزه + عطر بویایی + بافت + دما و حس‌های سه‌قلو (تندی/خنکی) است.",
      en: "Taste is strictly the five tongue sensations (salt, sweet, sour, bitter, umami), while flavor fuses taste, retronasal aroma, texture, temperature, and trigeminal heat/coolness.",
    },
    analogy: {
      fa: "مزه مثل ۵ نت پایهٔ پیانو است و طعم مثل کل ارکستر با سازهای بادی و زهی.",
      en: "Taste is five primary keys; flavor is the full symphony of aroma, texture, and warmth.",
    },
    inConversation: {
      fa: "«غذایت مزهٔ شوری کافی دارد، اما چون ادویه‌ها بو نداده‌اند طعمش عمق ندارد.»",
      en: "“The taste is salted fine, but blooming the spices will unlock the real flavor.”",
    },
    related: ["Retronasal Olfaction", "Umami", "Acid Adjustment", "Mouthfeel"],
  },
  {
    term: "Seasoning in Layers",
    fa: "طعم‌دارکردن لایه‌لایه",
    category: "flavor-seasoning",
    definition: {
      fa: "اضافه‌کردن تدریجی نمک، ادویه و اسید در مراحل مختلف پخت (ابتدا، میانه و پایان) به‌جای ریختن یکجا در آخر، تا مزه به مغز مواد نفوذ کند و عمق بگیرد.",
      en: "Adding salt, aromatics, and acid incrementally across cooking stages rather than dumping everything at the end, creating deep, integrated seasoning.",
    },
    analogy: {
      fa: "مثل رنگ‌آمیزی یک دیوار با آستر و دو دست رنگ نازک به‌جای یک لایهٔ غلیظ شره‌دار.",
      en: "Building thin coats of seasoning so flavor penetrates the core rather than sitting only on top.",
    },
    inConversation: {
      fa: "«نمک را لایه‌لایه اضافه کن: کمی روی پیاز، کمی روی گوشت و تنظیم نهایی درست قبل از سرو.»",
      en: "“Season in layers—salt the onions to draw water, season the meat, then balance at the pass.”",
    },
    related: ["Acid Adjustment", "Dry Brining", "Blooming Spices", "Finishing Salt"],
  },
  {
    term: "Acid Adjustment",
    fa: "تنظیم اسیدیته در پایان پخت",
    category: "flavor-seasoning",
    definition: {
      fa: "افزودن مقدار کمی چاشنی ترش (آبلیموی تازه، آبغوره، سماق، سرکه یا رب انار) در پایان پخت برای «روشن‌کردن» طعم غذای سنگین یا چرب بی‌آنکه خود غذا ترش شود.",
      en: "Adding a bright splash of acid (lemon, verjuice, vinegar, sumac) right before serving to lift flat or heavy dishes without making them taste sour.",
    },
    analogy: {
      fa: "مثل بالابردن کنتراست در یک عکس کدر؛ ناگهان همهٔ رنگ‌ها و طعم‌های دیگر زنده می‌شوند.",
      en: "Turning up the contrast slider on a dull photo—suddenly every flavor pops into focus.",
    },
    inConversation: {
      fa: "«اگر نمک غذا کافی است ولی هنوز کسل‌کننده به نظر می‌رسد، احتمالاً یک قاشق آبلیمو یا سرکه کم دارد.»",
      en: "“When a dish has enough salt yet still feels flat, a squeeze of lemon wakes everything up.”",
    },
    related: ["Seasoning in Layers", "Taste vs Flavor", "Searing", "Vinaigrette"],
  },
  {
    term: "Blooming Spices",
    fa: "شکوفاسازی ادویه‌ها در چربی گرم (تَدکا)",
    category: "flavor-seasoning",
    definition: {
      fa: "تفت‌دادن کوتاه ادویه‌های خشک (زردچوبه، زیره، دارچین، فلفل) در روغن یا کرهٔ گرم به مدت ۲۰ تا ۴۵ ثانیه برای حل‌کردن ترکیبات عطریِ چربی‌دوست و حذف بوی خامی.",
      en: "Briefly heating whole or ground spices in warm oil or ghee for 20–45 seconds to dissolve fat-soluble aromatics and eliminate raw dustiness.",
    },
    analogy: {
      fa: "بیدارکردن عطرهای خفته داخل ادویه؛ آب نمی‌تواند این اسانس‌ها را آزاد کند اما روغن گرم قفلشان را باز می‌کند.",
      en: "Unlocking fat-soluble perfumes that water alone can't dissolve.",
    },
    inConversation: {
      fa: "«زردچوبه را ۳۰ ثانیه در روغن داغِ پیازداغ شکوفا کن و مراقب باش نسوزد و تلخ نشود.»",
      en: "“Bloom the cumin and turmeric in warm oil for 30 seconds until fragrant, never scorching.”",
    },
    related: ["Tadka", "Toasting Whole Spices", "Advieh", "Retronasal Olfaction"],
  },
  {
    term: "Toasting Whole Spices",
    fa: "بودادن خشک ادویه‌های درسته",
    category: "flavor-seasoning",
    definition: {
      fa: "حرارت‌دادن دانه‌های کامل ادویه (زیره، گشنیز، هل، فلفل سیاه) در تابهٔ خشک روی شعلهٔ ملایم تا کمی برشته و معطر شوند، سپس آسیاب‌کردن تازهٔ آن‌ها.",
      en: "Dry-heating whole spice seeds (cumin, coriander, cardamom, peppercorns) in a skillet until fragrant before grinding fresh.",
    },
    analogy: {
      fa: "تفاوت قهوهٔ تازه رُست و آسیاب‌شده با پودر کهنهٔ چندماه مانده در کابینت.",
      en: "Like grinding freshly roasted coffee beans instead of scooping stale pre-ground dust.",
    },
    inConversation: {
      fa: "«دانهٔ زیره و گشنیز را ۲ دقیقه خشک بوداده کن و بعد بکوب؛ عطرش کل آشپزخانه را پر می‌کند.»",
      en: "“Dry-toast whole coriander and cumin until they crackle, then grind in a mortar.”",
    },
    related: ["Blooming Spices", "Advieh", "Maillard Reaction"],
  },
  {
    term: "Dry Brining",
    fa: "نمک‌سودکردن خشک (درای براین)",
    category: "flavor-seasoning",
    definition: {
      fa: "پاشیدن نمک روی گوشت یا مرغ و قراردادن آن به‌صورت روباز در یخچال برای چند ساعت تا ۲۴ ساعت؛ نمک ابتدا آب را می‌کشد، در آن حل می‌شود و سپس دوباره به عمق گوشت برمی‌گردد درحالی‌که سطح کاملاً خشک می‌ماند.",
      en: "Salting meat or poultry uncovered in the fridge for hours ahead of cooking—salt dissolves in drawn moisture, diffuses deep inside, and leaves the exterior bone-dry for crisping.",
    },
    analogy: {
      fa: "یک تیر و دو نشان: هم مغز گوشت خوش‌نمک و آبدار می‌شود، هم پوست مرغ در فر مثل چیپس ترد می‌شود.",
      en: "Two wins at once: seasoned juicy meat inside and blistered crispy skin outside.",
    },
    inConversation: {
      fa: "«مرغ را شب قبل درای براین کن تا بدون نیاز به آب‌نمک، هم آبدار بماند هم پوستش طلایی شود.»",
      en: "“Dry-brine the chicken overnight uncovered so the skin crisps effortlessly in the oven.”",
    },
    related: ["Wet Brining", "Osmosis in Cooking", "Maillard Reaction", "Seasoning in Layers"],
  },
  {
    term: "Wet Brining",
    fa: "خواباندن در آب‌نمک (وت براین)",
    category: "flavor-seasoning",
    definition: {
      fa: "غوطه‌ورکردن گوشت‌های کم‌چرب (مثل سینهٔ بوقلمون یا مرغ) در محلول آب و نمک (معمولاً ۵ تا ۶٪ نمک) برای افزایش ظرفیت نگهداری آب در پروتئین‌ها هنگام پخت.",
      en: "Submerging lean meats in a 5–6% salt-water solution so dissolved proteins trap extra moisture during roasting.",
    },
    analogy: {
      fa: "شارژکردن اسفنج گوشت با آب‌نمک پیش از ورود به گرمای فر تا خشک نشود.",
      en: "Pre-hydrating lean muscle fibers so they stay tender even if slightly overcooked.",
    },
    inConversation: {
      fa: "«برای سینهٔ بوقلمون، وت براین ۶ درصدی ریسک خشک‌شدن را کم می‌کند، اما پوست را کمتر ترد می‌کند.»",
      en: "“Wet brining protects lean turkey breast from drying, though dry brining gives crisper skin.”",
    },
    related: ["Dry Brining", "Osmosis in Cooking", "Denaturation"],
  },
  {
    term: "Finishing Salt",
    fa: "نمک تکمیلی (فلیک)",
    category: "flavor-seasoning",
    definition: {
      fa: "نمک‌های کریستالی و پرک (مثل مالدون یا فلور دو سل) که به‌دلیل بافت ترد و نامنظم فقط درست لحظهٔ سرو روی استیک، سالاد یا شکلات پاشیده می‌شوند، نه داخل قابلمه.",
      en: "Delicate flaky salt crystals (like Maldon or fleur de sel) sprinkled at the very end for subtle crunch and tiny bursts of salinity.",
    },
    analogy: {
      fa: "نقطه‌گذاری پایانی روی یک جملهٔ خوب؛ اگر داخل آب جوش بریزی، همهٔ جادوی بافتش حل و هدر می‌شود.",
      en: "Punctuation at the finish line—dissolving pricey flaky salt in soup wastes its crunch.",
    },
    inConversation: {
      fa: "«داخل غذا نمک معمولی بریز و چند پرک نمک تکمیلی روی استیک برش‌خورده بپاش.»",
      en: "“Cook with kosher salt and save flaky finishing salt for a crunchy pop right before serving.”",
    },
    related: ["Seasoning in Layers", "Mouthfeel", "Searing"],
  },
  {
    term: "Astringency",
    fa: "گَسی (جمع‌کنندگی دهان)",
    category: "flavor-seasoning",
    definition: {
      fa: "حس خشکی و انقباض روی زبان و لثه ناشی از پیوند تانن‌ها یا پلی‌فنول‌ها (در چای پررنگ، پوست انار، قهوهٔ بیش‌عصاره‌گیری‌شده یا خرمالوی نارس) با پروتئین‌های بزاق.",
      en: "A dry, puckering tactile sensation caused by tannins or polyphenols binding salivary proteins—common in over-steeped tea, pomegranate pith, or over-extracted coffee.",
    },
    analogy: {
      fa: "حس خوردن خرمالوی کال یا چای مانده که دهان را خشک و گس می‌کند — این یک حس لمسی است نه مزه!",
      en: "The dry chalky feel of biting an unripe persimmon—it's tactile friction, not a taste.",
    },
    inConversation: {
      fa: "«این قهوه تلخِ خوشایند نیست، گَسی دارد؛ یعنی آسیاب خیلی ریز بوده و کانال‌زنی شده.»",
      en: "“That dry puckering finish is astringency from channeling and over-extraction.”",
    },
    related: ["Over-Extraction", "Channeling", "Mouthfeel", "Tea Oxidation"],
  },
  {
    term: "Mouthfeel",
    fa: "حس دهانی (بافت و غلظت)",
    category: "flavor-seasoning",
    definition: {
      fa: "مجموع ادراک‌های لمسی غذا یا نوشیدنی در دهان: غلظت، کرمی‌بودن، تردی، چسبندگی، روغنی‌بودن یا سبکی (بادی در قهوه و چای).",
      en: "The physical tactile experience of food or drink in the mouth—creamy, syrupy, crisp, velvety, oily, or tea-like.",
    },
    analogy: {
      fa: "تفاوت نوشیدن شیر کامل با آب، یا تفاوت قهوهٔ فرنچ‌پرس روغنی با V60 شفاف و سبک.",
      en: "The difference between heavy cream and skim milk, or French press body vs crisp V60 clarity.",
    },
    inConversation: {
      fa: "«ژلاتین طبیعی استاک استخوان به سس حس دهانی مخملی و لب‌چسبان می‌دهد.»",
      en: "“Natural gelatin gives homemade stock a silky, lip-coating mouthfeel.”",
    },
    related: ["Emulsion", "Collagen Hydrolysis", "Body in Coffee", "Astringency"],
  },
  {
    term: "Capsaicin & Scoville",
    fa: "کپسایسین و مقیاس اسکویل",
    category: "flavor-seasoning",
    definition: {
      fa: "کپسایسین مولکول چربی‌دوست فلفل تند است که گیرنده‌های درد و گرما (TRPV1) را فعال می‌کند و شدت آن با واحد اسکویل (SHU) سنجیده می‌شود.",
      en: "Capsaicin is the fat-soluble chili compound that triggers TRPV1 heat-pain receptors, measured in Scoville Heat Units (SHU).",
    },
    analogy: {
      fa: "چون چربی‌دوست است، آب خوردن تندی را پخش می‌کند اما ماست، شیر یا چربی آن را می‌شوید.",
      en: "Because it's fat-soluble, water spreads the burn while dairy fat or casein washes it off.",
    },
    inConversation: {
      fa: "«اگر تندی خورشت زیاد شد، کمی لبنیات چرب یا اسید و شیرینی ملایم تعادلش را برمی‌گرداند.»",
      en: "“Balance excess capsaicin heat with dairy fat and a touch of acid or sweetness.”",
    },
    related: ["Taste vs Flavor", "Blooming Spices", "Acid Adjustment"],
  },
  {
    term: "Emulsion",
    fa: "امولسیون (پیوند آب و چربی)",
    category: "sauces-stocks",
    definition: {
      fa: "پراکندگی پایدار قطرات ریز یک مایع در مایعی دیگر که به‌طور طبیعی مخلوط نمی‌شوند (مثل روغن و آب)، با کمک هم‌زدن و یک امولسیفایر مانند لسیتین زردهٔ تخم‌مرغ یا خردل.",
      en: "A smooth dispersion of two immiscible liquids (oil and water) stabilized by shear force and an emulsifier such as egg-yolk lecithin or mustard.",
    },
    analogy: {
      fa: "مثل مترجمی که یک دستش در دست آب و دست دیگرش در دست روغن است تا مایونز و سس پاستا یکدست بمانند.",
      en: "A diplomatic bridge holding water in one hand and oil in the other so sauces never split.",
    },
    inConversation: {
      fa: "«روغن را قطره‌قطره اضافه کن تا امولسیون مایونز نبُرد.»",
      en: "“Drizzle the oil slowly while whisking so the mayonnaise emulsion locks together.”",
    },
    related: ["Emulsifier", "Broken Sauce", "Vinaigrette", "Hollandaise"],
  },
  {
    term: "Emulsifier",
    fa: "امولسیفایر (عامل پیونددهنده)",
    category: "sauces-stocks",
    definition: {
      fa: "مولکول دوگانه‌دوست (یک سر آبدوست و یک سر چربی‌دوست) مانند لسیتین زردهٔ تخم‌مرغ، خردل، سیر له‌شده یا پروتئین‌های کره که دور قطرات روغن لایهٔ محافظ می‌کشد تا دوباره به هم نچسبند.",
      en: "An amphiphilic molecule (one water-loving end, one oil-loving end) like yolk lecithin or mustard that coats oil droplets so they can't coalesce.",
    },
    analogy: {
      fa: "مانند صابون در شست‌وشو؛ در آشپزی، یک قاشق خردل دیژون همین نقش را برای پایداری سس سالاد بازی می‌کند.",
      en: "Like tiny bumpers around every oil droplet keeping them suspended smoothly in water.",
    },
    inConversation: {
      fa: "«یک قاشق چای‌خوری خردل در وینیگرت نقش امولسیفایر دارد و سس را غلیظ نگه می‌دارد.»",
      en: "“A teaspoon of Dijon mustard acts as an emulsifier so your vinaigrette stays creamy.”",
    },
    related: ["Emulsion", "Broken Sauce", "Vinaigrette", "Monte au Beurre"],
  },
  {
    term: "Broken Sauce",
    fa: "بریدن سس (شکست امولسیون)",
    category: "sauces-stocks",
    definition: {
      fa: "جداشدن فاز چربی از فاز آب در سس‌هایی مانند مایونز، هولندیز یا سس کره به دلیل گرمای بیش‌ازحد، ریختن سریع روغن یا کمبود آب؛ معمولاً با هم‌زدن مجدد با یک قاشق آب گرم یا زرده قابل نجات است.",
      en: "When oil separates into greasy puddles from water in sauces like hollandaise or mayo due to overheating or adding oil too fast—usually fixable by whisking into a spoon of warm water.",
    },
    analogy: {
      fa: "وقتی قطرات روغن سپر امولسیفایر را می‌شکنند و دوباره جمع شده و یک استخر روغن می‌سازند.",
      en: "Oil droplets escaping their shields and pooling back into a greasy slick.",
    },
    inConversation: {
      fa: "«اگر سس هولندیز بُرید، دورش نریز؛ یک قاشق آب داغ در کاسهٔ تمیز بریز و سس بریده را آرام در آن هم بزن.»",
      en: "“Don't toss a broken hollandaise—whisk it drop by drop into a teaspoon of warm water to rescue it.”",
    },
    related: ["Emulsion", "Emulsifier", "Hollandaise", "Monte au Beurre"],
  },
  {
    term: "Roux",
    fa: "رو (آرد و کرهٔ تفت‌داده)",
    category: "sauces-stocks",
    definition: {
      fa: "مخلوط هم‌وزن چربی (معمولاً کره) و آرد که روی حرارت تفت می‌خورد تا بوی خامی آرد برود و پایهٔ غلظت‌دهندهٔ سس‌های مادر (سفید، بلوند، قهوه‌ای) شود.",
      en: "Equal parts fat and flour cooked together to remove raw flour taste and thicken sauces—ranging from white and blond to nutty dark brown.",
    },
    analogy: {
      fa: "هرچه رو تیره‌تر شود (مثل آرد حلوا)، عطر آجیلی‌تر و قدرت غلظت‌دهی کمتری پیدا می‌کند.",
      en: "The darker you toast a roux, the nuttier it tastes—and the less thickening power it keeps.",
    },
    inConversation: {
      fa: "«برای بشامل از روِ سفید استفاده کن و شیر سرد را کم‌کم بریز تا گلوله نشود.»",
      en: "“Whisk cold milk gradually into a white roux for a lump-free béchamel.”",
    },
    related: ["Béchamel", "Velouté", "Espagnole", "Starch Gelatinization"],
  },
  {
    term: "Slurry",
    fa: "اسلاری (دوغاب نشاسته)",
    category: "sauces-stocks",
    definition: {
      fa: "مخلوط نشاستهٔ ذرت یا سیب‌زمینی در آب سرد که در دقایق آخر به مایع داغ اضافه می‌شود تا بدون کدرکردن طعم، سس را سریع و براق غلیظ کند.",
      en: "A cold-water suspension of cornstarch or potato starch stirred into simmering liquid at the end for instant glossy thickening.",
    },
    analogy: {
      fa: "اگر نشاسته را مستقیم در غذای داغ بریزی فوراً گلوله می‌شود؛ آب سرد دانه‌ها را از هم جدا نگه می‌دارد.",
      en: "Cold water separates starch granules first so they don't clump on contact with hot liquid.",
    },
    inConversation: {
      fa: "«در استیرفرای یک قاشق اسلاری نشاستهٔ ذرت سس را براق و چسبان به سبزیجات می‌کند.»",
      en: "“Swirl in a cornstarch slurry at the end so the stir-fry glaze clings to every bite.”",
    },
    related: ["Starch Gelatinization", "Roux", "Stir-Frying", "Reduction"],
  },
  {
    term: "Mother Sauces",
    fa: "سس‌های مادر کلاسیک",
    category: "sauces-stocks",
    definition: {
      fa: "پنج سس پایه در آشپزی کلاسیک فرانسوی (بشامل، ولوته، اسپانیول، هولندیز و سس گوجه) که ده‌ها سس فرعی با افزودن چاشنی و پنیر از آن‌ها ساخته می‌شوند.",
      en: "The five foundational sauces of classical French cuisine (Béchamel, Velouté, Espagnole, Hollandaise, Tomato) from which dozens of derivative sauces branch.",
    },
    analogy: {
      fa: "مثل ۵ آکورد اصلی موسیقی که اگر بلد باشی، می‌توانی صدها آهنگ و سس تازه بسازی.",
      en: "Five master chord shapes that unlock hundreds of classic and modern sauces.",
    },
    inConversation: {
      fa: "«با افزودن پنیر گرویر و جوز هندی به بشامل، سس مورنه ساخته می‌شود.»",
      en: "“Master the five mother sauces and you can improvise dozens of derivatives effortlessly.”",
    },
    related: ["Béchamel", "Velouté", "Espagnole", "Hollandaise"],
  },
  {
    term: "Béchamel",
    fa: "سس بشامل",
    category: "sauces-stocks",
    definition: {
      fa: "سس مادر سفید ساخته‌شده از شیر غلیظ‌شده با روِ سفید و طعم‌دارشده با پیاز، برگ بو و جوز هندی؛ پایهٔ لازانیا و گراتن.",
      en: "A creamy white mother sauce made by whisking milk into a white roux and infusing with onion, bay leaf, and nutmeg.",
    },
    analogy: {
      fa: "بوم سفید و مخملی سس‌ها که پایهٔ سس پنیر ماکارونی و لازانیاست.",
      en: "The velvety blank canvas behind lasagna, mac and cheese, and croque-monsieur.",
    },
    inConversation: {
      fa: "«بشامل را ۵ دقیقه روی شعلهٔ ملایم بپز تا طعم خامی آرد کاملاً محو شود.»",
      en: "“Simmer béchamel gently for five minutes so every trace of raw flour disappears.”",
    },
    related: ["Mother Sauces", "Roux", "Starch Gelatinization", "Velouté"],
  },
  {
    term: "Velouté",
    fa: "سس ولوته",
    category: "sauces-stocks",
    definition: {
      fa: "سس مادر سبک و مخملی ساخته‌شده از عصارهٔ روشن (مرغ، ماهی یا گوسالهٔ برشته‌نشده) که با روِ بلوند غلیظ شده است.",
      en: "A silky light mother sauce made by thickening pale chicken, fish, or veal stock with a blond roux.",
    },
    analogy: {
      fa: "خواهر سبک‌تر بشامل که به‌جای شیر، از عصارهٔ استخوان شفاف استفاده می‌کند.",
      en: "Béchamel's lighter sibling—using clear savory stock in place of milk.",
    },
    inConversation: {
      fa: "«ولوتهٔ مرغ با کمی خامه و لیمو به سس سوپریم تبدیل می‌شود.»",
      en: "“Finish chicken velouté with cream and lemon for a classic suprême sauce.”",
    },
    related: ["Mother Sauces", "Roux", "Stock", "Béchamel"],
  },
  {
    term: "Espagnole",
    fa: "سس اسپانیول (پایهٔ قهوه‌ای)",
    category: "sauces-stocks",
    definition: {
      fa: "سس مادر قهوه‌ای غنی ساخته‌شده از استاک استخوان برشته‌شده، روِ قهوه‌ای، میرپوآی کاراملی و کمی رب گوجه؛ پایهٔ دمی‌گلاس.",
      en: "A rich brown mother sauce built from roasted brown stock, dark roux, caramelized mirepoix, and tomato paste—the base of demi-glace.",
    },
    analogy: {
      fa: "عصارهٔ متراکم و براق رستوران‌های فرانسوی که همراه استیک سرو می‌شود.",
      en: "The deep mahogany foundation behind restaurant-grade demi-glace.",
    },
    inConversation: {
      fa: "«ترکیب مساوی اسپانیول و استاک قهوه‌ای و تغلیظ آن تا نصف، دمی‌گلاس می‌دهد.»",
      en: "“Reducing espagnole with equal parts brown stock yields glossy demi-glace.”",
    },
    related: ["Mother Sauces", "Demi-Glace", "Roux", "Stock"],
  },
  {
    term: "Hollandaise",
    fa: "سس هولندیز",
    category: "sauces-stocks",
    definition: {
      fa: "امولسیون گرم و لطیف زردهٔ تخم‌مرغ، آبلیمو و کرهٔ آب‌شده که با حرارت بسیار کنترل‌شده (بن‌ماری) بدون بستن زرده غلیظ می‌شود.",
      en: "A warm emulsified mother sauce of egg yolks, lemon juice, and melted butter whisked over gentle heat until thick and glossy.",
    },
    analogy: {
      fa: "عموزادهٔ گرم و کره‌ایِ مایونز؛ رازش حفظ دما زیر ۶۵ درجه است تا تخم‌مرغ نیمرو نشود.",
      en: "Mayonnaise's warm buttery cousin—keep it gentle so yolks thicken without scrambling.",
    },
    inConversation: {
      fa: "«برای هولندیز بی‌دردسر، از روش بلندر دستی و ریختن کرهٔ داغِ آب‌شده استفاده کن.»",
      en: "“An immersion blender turns hot melted butter and yolks into foolproof hollandaise in 30 seconds.”",
    },
    related: ["Mother Sauces", "Emulsion", "Broken Sauce", "Clarified Butter"],
  },
  {
    term: "Demi-Glace",
    fa: "دمی‌گلاس",
    category: "sauces-stocks",
    definition: {
      fa: "سس قهوه‌ای فوق‌غلیظ و آینه‌ای که از جوشاندن و تغلیظ طولانی استاک استخوان غنی از ژلاتین و اسپانیول تا نصف حجم به دست می‌آید.",
      en: "A deeply concentrated, mirror-glossy brown sauce formed by reducing rich gelatinous brown stock and espagnole by half.",
    },
    analogy: {
      fa: "اسپرسوی دنیای سس‌ها؛ یک قاشقش طعم یک قابلمه عصاره را در خود فشرده دارد.",
      en: "The espresso shot of sauces—one spoon packs hours of roasted-bone depth.",
    },
    inConversation: {
      fa: "«دمی‌گلاس واقعی وقتی سرد می‌شود به دلیل ژلاتین طبیعی مثل ژله سفت می‌بندد.»",
      en: "“True demi-glace sets into a firm jelly in the fridge from natural bone gelatin.”",
    },
    related: ["Espagnole", "Stock", "Reduction", "Collagen Hydrolysis"],
  },
  {
    term: "Stock",
    fa: "استاک (عصارهٔ پایهٔ بی‌نمک)",
    category: "sauces-stocks",
    definition: {
      fa: "مایع طعمی و سرشار از ژلاتین حاصل از آرام‌پخت استخوان‌ها، غضروف و سبزیجات معطر بدون نمک (تا هنگام تغلیظ بیش‌ازحد شور نشود).",
      en: "Unsalted, gelatin-rich cooking liquid simmered slowly from bones, cartilage, and aromatics so it can be reduced without over-salting.",
    },
    analogy: {
      fa: "آبِ خالی در آشپزی حرفه‌ای تقریباً ممنوع است؛ استاک همان آبی است که با استخوان و زمان جان گرفته.",
      en: "Flavorful building-block water enriched with dissolved collagen and aromatics.",
    },
    inConversation: {
      fa: "«استاک را بدون نمک بپز تا وقتی در سس به یک‌سوم حجم رسید شور نشود.»",
      en: "“Leave stock unsalted so reducing it by 70% for a pan sauce won't make it inedibly salty.”",
    },
    related: ["Broth", "Simmering", "Collagen Hydrolysis", "Mirepoix"],
  },
  {
    term: "Broth",
    fa: "براث (آبگوشتِ آمادهٔ سرو)",
    category: "sauces-stocks",
    definition: {
      fa: "عصارهٔ طعم‌دار و نمک‌زده‌ای که بیشتر از گوشت (و نه فقط استخوان) در زمان کوتاه‌تر تهیه می‌شود و به‌تنهایی برای خوردن آماده است.",
      en: "A seasoned, ready-to-sip savory liquid simmered primarily with meat rather than heavy bones, lighter in body than stock.",
    },
    analogy: {
      fa: "استاک مادهٔ خام آشپز برای سس‌سازی است، اما براث غذای آماده و خوش‌نمک در کاسه است.",
      en: "Stock is an unsalted gelatin-rich ingredient; broth is seasoned and ready to ladle into a bowl.",
    },
    inConversation: {
      fa: "«برای سوپ رشته‌فرنگی سبک از براث مرغ استفاده کن، اما برای سس براق استاک استخوان لازم است.»",
      en: "“Sip seasoned chicken broth on its own, but reach for unsalted stock when reducing sauces.”",
    },
    related: ["Stock", "Dashi", "Simmering", "Umami"],
  },
  {
    term: "Dashi",
    fa: "داشی (عصارهٔ پایهٔ ژاپنی)",
    category: "sauces-stocks",
    definition: {
      fa: "عصارهٔ فوق‌سریع و شفاف ژاپنی که تنها در ۱۵ تا ۲۰ دقیقه با دم‌کردن جلبک کومبو (گلوتامات) و پرک ماهی بونیتو یا قارچ شیتاکه (نوکلئوتید) ساخته می‌شود.",
      en: "Japan's ultra-fast, crystal-clear umami stock infused in 15–20 minutes from kombu kelp (glutamate) and bonito flakes or shiitake (nucleotides).",
    },
    analogy: {
      fa: "وقتی استاک فرانسوی ۶ ساعت زمان می‌خواهد، داشی با مهندسی اومامی در ۱۵ دقیقه همان عمق طعمی را می‌آفریند.",
      en: "A 15-minute umami shortcut powered by glutamate-nucleotide synergy.",
    },
    inConversation: {
      fa: "«کومبو را قبل از جوش‌آمدن آب بیرون بیاور تا داشی تلخ و لعاب‌دار نشود.»",
      en: "“Pull the kombu right before boiling—boiling extracts bitter mucilage into your dashi.”",
    },
    related: ["Glutamate Synergy", "Umami", "Broth", "Miso"],
  },
  {
    term: "Reduction",
    fa: "تغلیظ با تبخیر (ریداکشن)",
    category: "sauces-stocks",
    definition: {
      fa: "جوشاندن آرام یک مایع (عصاره، آبمیوه یا سس) در قابلمهٔ روباز برای تبخیر آب، متراکم‌کردن طعم‌ها و افزایش غلظت طبیعی.",
      en: "Simmering a liquid uncovered to evaporate water, concentrating both flavor intensity and natural viscosity.",
    },
    analogy: {
      fa: "تبدیل آب انار رقیق به رب انار غلیظ و ملس با صبر و تبخیر آب.",
      en: "Turning watery pomegranate juice into syrupy pomegranate molasses by boiling off water.",
    },
    inConversation: {
      fa: "«عصاره را تا نصف حجم ریداکشن کن تا به حالت نَپه (پشت قاشق را بپوشاند) برسد.»",
      en: "“Reduce the sauce by half until it coats the back of a spoon cleanly.”",
    },
    related: ["Nappe", "Pan Sauce", "Demi-Glace", "Deglazing"],
  },
  {
    term: "Nappe",
    fa: "غلظت نَپه (پوشش پشت قاشق)",
    category: "sauces-stocks",
    definition: {
      fa: "استاندارد غلظت سس یا کرم آنگلز در آشپزی حرفه‌ای: وقتی قاشق را از سس بیرون می‌آوری و انگشتت را پشت آن می‌کشی، خط تمیز باقی می‌ماند و سس شره نمی‌کند.",
      en: "The ideal sauce or custard consistency where a finger swiped across the back of a coated spoon leaves a crisp, non-running track.",
    },
    analogy: {
      fa: "تست سادهٔ بدون دماسنج برای اینکه بفهمی سس نه آبکی است و نه مثل فرنی سفت شده.",
      en: "The no-thermometer spoon test proving your custard or sauce has hit silky thickness.",
    },
    inConversation: {
      fa: "«به محض اینکه کرم وانیلی به نَپه رسید، از روی حرارت بردار و از صافی رد کن.»",
      en: "“Pull the crème anglaise off the heat the moment it hits nappe so the eggs don't curdle.”",
    },
    related: ["Reduction", "Monte au Beurre", "Denaturation", "Pan Sauce"],
  },
  {
    term: "Monte au Beurre",
    fa: "مونته او بُر (امولسیون با کرهٔ سرد)",
    category: "sauces-stocks",
    definition: {
      fa: "تکنیک نهایی فرانسوی: چرخاندن تکه‌های کرهٔ بسیار سرد داخل سس داغ (خارج از شعلهٔ مستقیم) تا کره به جای آب‌شدن و روغنی‌شدن، امولسیون براق و مخملی بسازد.",
      en: "Swirling cubes of cold butter into a hot sauce off direct heat so the butter's milk solids and fat emulsify into a glossy, velvety sheen.",
    },
    analogy: {
      fa: "راز درخشش سس‌های رستورانی؛ کرهٔ سرد آرام ذوب می‌شود و به سس جلا می‌دهد بدون آنکه روغن بیندازد.",
      en: "The restaurant secret that turns a thin pan reduction into a mirror-glossy glaze.",
    },
    inConversation: {
      fa: "«شعله را خاموش کن و دو تکه کرهٔ یخ‌زده را مدام در سس بچرخان تا مونته شود.»",
      en: "“Kill the heat and swirl in cold butter cubes to mount the pan sauce without breaking it.”",
    },
    related: ["Emulsion", "Pan Sauce", "Broken Sauce", "Nappe"],
  },
  {
    term: "Pan Sauce",
    fa: "سس تابه‌ای سریع",
    category: "sauces-stocks",
    definition: {
      fa: "سسی که در ۳ تا ۵ دقیقه در همان تابهٔ پخت گوشت (هنگام استراحت گوشت) با تفت موسیر، دی‌گلیزکردن فوند، تغلیظ استاک و امولسیون کرهٔ سرد ساخته می‌شود.",
      en: "A 5-minute sauce built in the exact skillet used to sear meat—sweating shallots, deglazing fond, reducing stock, and mounting with cold butter.",
    },
    analogy: {
      fa: "استفادهٔ هوشمندانه از ۵ دقیقه زمان استراحت استیک برای تبدیل ته‌گرفتگی تابه به یک سس رستورانی.",
      en: "Turning the five-minute meat-resting window and pan fond into instant restaurant sauce.",
    },
    inConversation: {
      fa: "«تا استیک ۵ دقیقه استراحت می‌کند، در همان تابه یک پن‌سس با موسیر و فلفل سیاه بساز.»",
      en: "“While the chicken rests, build a quick pan sauce right off the skillet's fond.”",
    },
    related: ["Fond", "Deglazing", "Monte au Beurre", "Resting Meat"],
  },
  {
    term: "Vinaigrette",
    fa: "وینیگرت (سس روغن و اسید)",
    category: "sauces-stocks",
    definition: {
      fa: "امولسیون موقت یا نیمه‌پایدار از چربی (معمولاً روغن زیتون) و اسید (سرکه یا آبلیمو) با نسبت کلاسیک ۳ به ۱، همراه با نمک و کمی خردل به‌عنوان پایدارکننده.",
      en: "A classic emulsion of oil and acid—traditionally 3 parts oil to 1 part vinegar or citrus—stabilized with mustard and seasoned with salt.",
    },
    analogy: {
      fa: "به‌جای غرق‌کردن سالاد در سس سنگین، یک لایهٔ سبک و براق که مزهٔ سبزیجات را بیدار می‌کند.",
      en: "A bright coat that clings to greens rather than pooling sourly at the bottom of the bowl.",
    },
    inConversation: {
      fa: "«اول نمک را در سرکه حل کن، بعد روغن را آرام بریز و هم بزن چون نمک در روغن حل نمی‌شود.»",
      en: "“Dissolve salt in the vinegar first—salt won't dissolve once oil coats the crystals.”",
    },
    related: ["Emulsion", "Emulsifier", "Acid Adjustment"],
  },
  {
    term: "Clarified Butter",
    fa: "کرهٔ تصفیه‌شده (روغن حیوانی / گی)",
    category: "sauces-stocks",
    definition: {
      fa: "کره‌ای که آب آن تبخیر و ذرات پروتئینی شیر آن جدا شده تا چربی خالص با نقطهٔ دود بسیار بالا (حدود ۲۳۰ تا ۲۵۰ درجه) باقی بماند؛ در «گی» ذرات شیر قبل از صاف‌کردن کمی بوداده می‌شوند.",
      en: "Butter melted to evaporate water and skim off milk solids, leaving pure butterfat with a high smoke point (~230–250°C); ghee toasts the milk solids first for nuttiness.",
    },
    analogy: {
      fa: "عطر کرهٔ واقعی بدون خطر سوختن و سیاه‌شدن سریع در حرارت بالا؛ دقیقاً مثل روغن زرد کرمانشاهی.",
      en: "Pure buttery aroma without scorching milk solids—built for high-heat searing and crispy tahdig.",
    },
    inConversation: {
      fa: "«برای ته‌دیگ طلایی یا سرخ‌کردن استیک، کرهٔ تصفیه‌شده بسیار بهتر از کرهٔ معمولی جواب می‌دهد.»",
      en: "“Use clarified butter or ghee when you want butter flavor at searing temperatures.”",
    },
    related: ["Smoke Point", "Beurre Noisette", "Hollandaise", "Tahdig"],
  },
  {
    term: "Beurre Noisette",
    fa: "کرهٔ فندقی (کرهٔ قهوه‌ای)",
    category: "sauces-stocks",
    definition: {
      fa: "کره‌ای که روی حرارت ملایم آن‌قدر حرارت می‌بیند تا آبش تبخیر شده و پروتئین‌های شیر داخلش در واکنش مایارد به رنگ طلایی-فندقی با عطر کارامل و فندق بو داده شوند.",
      en: "Whole butter gently cooked until its water boils off and milk solids toast via Maillard browning into aromatic, hazelnut-scented brown butter.",
    },
    analogy: {
      fa: "فاصلهٔ کرهٔ فندقی بهشتی تا کرهٔ سوختهٔ تلخ فقط ۱۵ ثانیه است؛ به محض بوی فندق ظرف را عوض کن!",
      en: "Fifteen seconds separates heavenly toasted-hazelnut butter from burnt black specks.",
    },
    inConversation: {
      fa: "«با جایگزین‌کردن کرهٔ معمولی کوکی با کرهٔ فندقی، طعم شیرینی چند سطح حرفه‌ای‌تر می‌شود.»",
      en: "“Browning the butter first transforms simple chocolate chip cookies or sage pasta.”",
    },
    related: ["Clarified Butter", "Maillard Reaction", "Smoke Point"],
  },
  {
    term: "Gastrique",
    fa: "گاستریک (سس ملس کارامل و سرکه)",
    category: "sauces-stocks",
    definition: {
      fa: "سس غلیظ و ملس فرانسوی از کاراملی‌کردن شکر و دی‌گلیزکردن آن با سرکه (و گاهی آب میوه) برای ایجاد تعادل شیرین-ترش در کنار گوشت‌های چرب مثل اردک.",
      en: "A sweet-and-sour sauce made by caramelizing sugar and deglazing with vinegar (and often fruit) to cut through rich meats like duck.",
    },
    analogy: {
      fa: "همتای فرانسوی شربت سکنجبین یا سس ملس فسنجان؛ شیرینی کارامل و تیزی سرکه چربی غذا را متعادل می‌کند.",
      en: "A culinary tightrope between dark caramel sweetness and sharp vinegar brightness.",
    },
    inConversation: {
      fa: "«یک گاستریک انار و سرکهٔ بالزامیک، چربی سینهٔ اردک را کاملاً متعادل می‌کند.»",
      en: "“A pomegranate gastrique cuts right through the richness of seared duck breast.”",
    },
    related: ["Caramelization", "Deglazing", "Acid Adjustment", "Reduction"],
  },
  {
    term: "Tadka",
    fa: "تَدکا (روغن‌داغ ادویه‌ای)",
    category: "flavor-seasoning",
    definition: {
      fa: "تکنیک آشپزی هندی و جنوب آسیا در حرارت‌دادن ادویه‌های کامل (دانهٔ خردل، زیره، برگ کاری، سیر) در روغن یا گیِ داغ و ریختن آن با صدای جلزولز روی دال یا خورشت در پایان پخت.",
      en: "The South Asian technique of blooming whole spices and aromatics in hot ghee or oil and pouring the sizzling infusion over cooked lentils or curries.",
    },
    analogy: {
      fa: "دقیقاً شبیه «نعنا‌داغ و سیرداغ» روی آش رشتهٔ ایرانی که در لحظهٔ آخر عطر غذا را منفجر می‌کند.",
      en: "Like sizzling mint-and-garlic oil spooned over Persian ash right before serving.",
    },
    inConversation: {
      fa: "«تدکای آخر کار روی عدسی، عطر تازه و زنده می‌دهد که در پخت طولانی از بین می‌رفت.»",
      en: "“Finishing dal with a hot tadka preserves bright volatile spice aromas.”",
    },
    related: ["Blooming Spices", "Clarified Butter", "Toasting Whole Spices"],
  },
];
