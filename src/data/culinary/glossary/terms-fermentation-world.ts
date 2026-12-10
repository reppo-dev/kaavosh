/**
 * DATA FILE — Culinary Glossary Part 4: Fermentation, Preservation, Persian & World Cuisines (35 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const fermentationAndWorldTerms: GlossaryTerm[] = [
  {
    term: "Lacto-Fermentation",
    fa: "تخمیر لاکتیکی (آب‌نمکی)",
    category: "fermentation-preservation",
    definition: {
      fa: "تخمیر بی‌هوازی سبزیجات (خیارشور تخمیری، کیمچی، ساوئرکرات) در محلول ۲ تا ۳٪ نمک بدون سرکه، که در آن باکتری‌های مفید لاکتوباسیلوس قندها را به اسید لاکتیک تبدیل می‌کنند.",
      en: "Anaerobic vegetable fermentation (kimchi, sauerkraut, dill pickles) in a 2–3% salt brine without vinegar, where Lactobacillus bacteria convert sugars into tangy lactic acid.",
    },
    analogy: {
      fa: "ترشیِ زنده و طبیعی که باکتری‌های مفید خود سبزی، به‌جای سرکهٔ صنعتی، اسیدش را می‌سازند.",
      en: "Self-pickling vegetables—friendly lactic bacteria brew their own preservative acidity.",
    },
    inConversation: {
      fa: "«در تخمیر لاکتیکی، ۲٪ نمک نسبت به وزن کل سبزی و آب، جلوی باکتری‌های مضر را می‌گیرد.»",
      en: "“Use a 2% salt-by-weight brine and keep vegetables submerged beneath the surface for clean lacto-fermentation.”",
    },
    related: ["Kimchi Fermentation", "Sourdough Starter", "Osmosis in Cooking", "pH in Cooking"],
  },
  {
    term: "Koji",
    fa: "کوجی (قارچ آنزیمی آشپزی ژاپنی)",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "برنج، جو یا سویای پخته‌شده که با کپک خوراکی Aspergillus oryzae کشت داده شده و سرشار از آنزیم‌های آمیلاز و پروتئاز است؛ موتور اصلی ساخت سس سویا، میسو، ساکی و آمازاکه.",
      en: "Cooked rice, barley, or soy inoculated with beneficial Aspergillus oryzae mold, packed with enzymes that turn starches sweet and proteins into pure umami—the engine of miso and soy sauce.",
    },
    analogy: {
      fa: "کارخانهٔ میکروسکوپی آنزیم که نشاسته را شیرین و پروتئین را تبدیل به بمب اومامی می‌کند.",
      en: "A microscopic enzyme factory converting bland grains and beans into savory umami gold.",
    },
    inConversation: {
      fa: "«مالیدن کمی شیو-کوجی روی گوشت ۲۴ ساعت قبل از پخت، آن را ترد و فوق‌العاده برشته می‌کند.»",
      en: "“Marinating steak in shio koji breaks down proteins and accelerates Maillard browning.”",
    },
    related: ["Miso", "Garum", "Umami", "Glutamate Synergy"],
  },
  {
    term: "Miso",
    fa: "میسو (خمیر سویای تخمیری)",
    category: "fermentation-preservation",
    definition: {
      fa: "چاشنی تخمیری ژاپنی ساخته‌شده از دانهٔ سویا، نمک و کوجی که از چند هفته (میسو سفید شیرین) تا چند سال (میسو قرمز عمیق) کهنه می‌شود.",
      en: "Traditional Japanese fermented paste of soybeans, salt, and koji, aged anywhere from weeks (sweet white miso) to years (deep robust red miso).",
    },
    analogy: {
      fa: "در آشپزی ژاپنی نقش رب گوجه، عصارهٔ گوشت و نمک طعم‌دار را هم‌زمان بازی می‌کند.",
      en: "Japan's savory seasoning paste—white miso is mild and sweet, red miso is intensely umami.",
    },
    inConversation: {
      fa: "«میسو را در آب در حال قل‌زدن نجوشان؛ شعله را کم کن و در آب ۷۰ درجه حل کن تا عطرش زنده بماند.»",
      en: "“Dissolve miso off the boil so delicate aromatics and beneficial cultures stay intact.”",
    },
    related: ["Koji", "Dashi", "Umami", "Lacto-Fermentation"],
  },
  {
    term: "Garum",
    fa: "گاروم (عصارهٔ پروتئینی تخمیری)",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "سس مایع سرشار از اومامی که از تخمیر آنزیمی طولانی پروتئین (ماهی در روم باستان یا گوشت، مخمر و قارچ در آشپزی مدرن نوردیک با کوجی) همراه نمک تولید می‌شود.",
      en: "An ultra-savory liquid amino sauce produced by enzymatic fermentation of fish (ancient Rome) or meat/mushrooms with koji (modern Nordic kitchens).",
    },
    analogy: {
      fa: "پدربزرگ رومی سس ماهی تایلندی و سس ووسترشایر؛ چند قطرهٔ آن هر خورشتی را سه‌بعدی می‌کند.",
      en: "The ancient Roman ancestor of fish sauce—just a few drops amplify savory depth.",
    },
    inConversation: {
      fa: "«آشپزخانهٔ نوما با کمک کوجی حتی از قارچ و مخمر هم گاروم گیاهی می‌سازد.»",
      en: "“Modern test kitchens ferment beef or mushroom garums using koji in warm chambers.”",
    },
    related: ["Koji", "Umami", "Glutamate Synergy", "Curing"],
  },
  {
    term: "Vinegar Mother",
    fa: "مادر سرکه (تخمیر استیک)",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "تودهٔ ژلاتینی زنده از باکتری‌های Acetobacter که در حضور اکسیژن، الکل موجود در آبمیوهٔ تخمیرشده را به اسید استیک (سرکهٔ طبیعی) تبدیل می‌کند.",
      en: "A gelatinous cellulose biofilm of Acetobacter bacteria that oxidizes alcohol in fermented cider or wine into natural acetic acid (vinegar).",
    },
    analogy: {
      fa: "موتور دو مرحله‌ای سرکه‌سازی: اول مخمرها قند را تخمیر می‌کنند، بعد مادر سرکه با هوا آن را ترش و معطر می‌سازد.",
      en: "Stage two of vinegar-making: unlike anaerobic wine, vinegar mother needs oxygen to work.",
    },
    inConversation: {
      fa: "«تور یا پارچهٔ نخی روی دهانهٔ شیشهٔ سرکه ببند تا مادر سرکه بتواند نفس بکشد.»",
      en: "“Cover homemade vinegar with breathable cloth—Acetobacter needs oxygen to build acidity.”",
    },
    related: ["SCOBY", "Lacto-Fermentation", "Acid Adjustment"],
  },
  {
    term: "SCOBY",
    fa: "اسکوبی (کشت همزیست کامبوچا)",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "مخفف کشت همزیست باکتری‌ها و مخمرها؛ لایهٔ سلولزی زنده‌ای که چای شیرین‌شده را به نوشیدنی گازدار و ملس کامبوچا تخمیر می‌کند.",
      en: "Symbiotic Culture of Bacteria and Yeast—a living cellulose mat that ferments sweetened tea into crisp, tangy, lightly effervescent kombucha.",
    },
    analogy: {
      fa: "یک کافهٔ میکروسکوپی شناور که شکر چای را می‌خورد و اسیدهای ملایم و گاز طبیعی تحویل می‌دهد.",
      en: "A floating living pancake of yeast and bacteria turning sweet tea into sparkling kombucha.",
    },
    inConversation: {
      fa: "«برای کامبوچای گازدار، بعد از تخمیر اول نوشیدنی را با کمی آب میوه در بطری دربسته تخمیر دوم بده.»",
      en: "“Bottle kombucha with fruit juice for a 3-day secondary fermentation to trap natural fizz.”",
    },
    related: ["Vinegar Mother", "Lacto-Fermentation", "Tea Oxidation"],
  },
  {
    term: "Kimchi Fermentation",
    fa: "تخمیر کیمچی",
    category: "fermentation-preservation",
    definition: {
      fa: "روش کره‌ای نمک‌سودکردن کلم ناپا و آغشته‌کردن آن به خمیر فلفل گوچوگارو، سیر، زنجبیل و سس ماهی، سپس تخمیر لاکتیکی تدریجی برای ایجاد طعم تند، ترش و گازدار.",
      en: "The Korean method of salting napa cabbage, coating it in gochugaru chili paste, garlic, ginger, and seafood seasoning, then lacto-fermenting into complex fizz.",
    },
    analogy: {
      fa: "کیمچی تازه سالادی و ترد است، کیمچی سه‌هفته‌ای ترش و گازدار، و کیمچی کهنه بهترین پایه برای خورشت کیمچی-جیگه است.",
      en: "Young kimchi is crisp salad; aged tangy kimchi becomes the ultimate stew base.",
    },
    inConversation: {
      fa: "«وقتی کیمچی خیلی ترش شد، برای خورشت یا برنج سرخ‌شده فوق‌العاده می‌شود.»",
      en: "“Once kimchi ferments deeply sour, stir-fry it with day-old rice or simmer into jjigae.”",
    },
    related: ["Lacto-Fermentation", "Umami", "Osmosis in Cooking"],
  },
  {
    term: "Curing",
    fa: "عمل‌آوری با نمک و شکر (کیورینگ)",
    category: "fermentation-preservation",
    definition: {
      fa: "حفظ و طعم‌دارکردن گوشت یا ماهی (مثل گراولاکس سالمون یا بیکن) با مخلوط نمک، شکر، ادویه و گاهی نیتریت برای کاهش فعالیت آبی، سفت‌شدن بافت و ماندگاری.",
      en: "Preserving and flavoring meat or fish (like salmon gravlax or pancetta) with salt, sugar, spices, and sometimes curing salts to lower water activity and firm texture.",
    },
    analogy: {
      fa: "نمک آب را بیرون می‌کشد و پروتئین‌ها را بدون شعله «می‌پزد» و بافتی مخملی و برش‌پذیر می‌سازد.",
      en: "Salt draws out free moisture and firms fish into silky sliceable gravlax without heat.",
    },
    inConversation: {
      fa: "«سالمون کیورشده با نمک، شکر و شوید بعد از ۳۶ ساعت در یخچال آمادهٔ برش‌های نازک است.»",
      en: "“Cure salmon in equal parts salt and sugar with fresh dill for 36 hours to make gravlax.”",
    },
    related: ["Osmosis in Cooking", "Water Activity", "Dry Brining", "Botulism Safety"],
  },
  {
    term: "Hot vs Cold Smoking",
    fa: "دودی‌کردن گرم در برابر دودی‌کردن سرد",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "در دودی‌کردن گرم (۶۵ تا ۱۲۰ درجه) غذا هم طعم دود می‌گیرد هم می‌پزد (مثل بریسکت باربیکیو)، اما در دودی‌کردن سرد (زیر ۳۰ درجه) غذای ازپیش کیورشده فقط عطر دود می‌گیرد بدون آنکه بپزد (مثل ماهی دودی سنتی).",
      en: "Hot smoking (65–120°C) both cooks and smokes food (like BBQ brisket), whereas cold smoking (<30°C) infuses pure smoke aroma into already-cured foods like lox or cheese without cooking.",
    },
    analogy: {
      fa: "دودی سرد مثل عطرزدن به پنیر و ماهی کیورشده در اتاق خنک است؛ دودی گرم مثل تنور دودی آرام‌پز.",
      en: "Cold smoking perfumes cured salmon without heat; hot smoking slowly cooks meat in woodsmoke.",
    },
    inConversation: {
      fa: "«در دودی‌کردن، دود نازک و آبی‌رنگ طعم تمیز می‌دهد؛ دود سفید و غلیظ غذا را تلخ و دوده‌ای می‌کند.»",
      en: "“Aim for thin blue woodsmoke—thick billowy white smoke coats meat in bitter creosote.”",
    },
    related: ["Curing", "Botulism Safety", "Danger Zone", "Braising"],
  },
  {
    term: "Quick Pickling",
    fa: "ترشی سریع سرکه‌ای (پیکل فوری)",
    category: "fermentation-preservation",
    definition: {
      fa: "غوطه‌ورکردن سبزیجات تازه (پیاز قرمز، تربچه، خیار) در محلول گرم سرکه، آب، نمک و کمی شکر برای رسیدن به تردی و ترشی آمادهٔ مصرف ظرف ۳۰ دقیقه در یخچال — بدون تخمیر میکروبی.",
      en: "Submerging fresh vegetables in a warm brine of vinegar, water, salt, and a pinch of sugar for bright, crisp refrigerator pickles in 30 minutes—no fermentation involved.",
    },
    analogy: {
      fa: "میانبر آشپزخانه‌های حرفه‌ای برای ساخت چاشنی صورتی و ترد پیاز قرمز روی تاکو و ساندویچ.",
      en: "The restaurant shortcut for electric-pink pickled red onions that brighten rich dishes.",
    },
    inConversation: {
      fa: "«یک شیشه پیاز قرمز پیکل‌شده با نسبت ۱:۱ آب و سرکه همیشه در یخچال داشته باش.»",
      en: "“Keep quick-pickled shallots on hand—a 1:1 vinegar-to-water brine transforms bowls and tacos.”",
    },
    related: ["Lacto-Fermentation", "Acid Adjustment", "Osmosis in Cooking"],
  },
  {
    term: "Dry Aging",
    fa: "کهنه‌سازی خشک گوشت (درای ایج)",
    category: "fermentation-preservation",
    spotlight: "niche",
    definition: {
      fa: "نگهداری برش‌های بزرگ گوشت گاو در اتاقک با دما (۱ تا ۳ درجه)، رطوبت (۸۰٪) و جریان هوای دقیق به مدت ۲۱ تا ۶۰ روز تا آب تبخیر شود و آنزیم‌های طبیعی گوشت را فوق‌العاده ترد و آجیلی کنند.",
      en: "Holding large beef primals in a precision climate chamber (1–3°C, ~80% humidity, steady airflow) for 21–60 days so moisture concentrates and native enzymes tenderize fibers into nutty depth.",
    },
    analogy: {
      fa: "همان‌طور که پنیر چدار کهنه پیچیده‌تر از پنیر تازه است، درای ایج طعم گوشت را فشرده و پنیرگونه می‌کند.",
      en: "Like aging cheddar or Parmigiano—controlled evaporation concentrates flavor and softens muscle.",
    },
    inConversation: {
      fa: "«استیک ۴۵ روز درای‌ایج‌شده حدود ۲۰٪ آب از دست داده، پس بسیار سریع‌تر از گوشت تازه می‌پزد.»",
      en: "“A 45-day dry-aged ribeye has less moisture, so it browns faster and cooks sooner than wet-aged beef.”",
    },
    related: ["Water Activity", "Searing", "Maillard Reaction", "Collagen Hydrolysis"],
  },
  {
    term: "Tahdig",
    fa: "ته‌دیگ (علم برشته‌شدن کف قابلمه)",
    category: "world-persian-cuisine",
    definition: {
      fa: "لایهٔ طلایی، ترد و کاراملی کف قابلمهٔ برنج ایرانی که از ترکیب نشاستهٔ ژلاتینی‌شده، چربی گرم (روغن یا کرهٔ تصفیه‌شده) و حرارت رسانشی یکنواخت کف قابلمه شکل می‌گیرد.",
      en: "The iconic golden, shattering-crisp crust at the bottom of Persian rice pots, formed where gelatinized starch meets warm fat and steady conductive heat.",
    },
    analogy: {
      fa: "در واقع شاهکار هم‌زمان انتقال حرارت رسانشی، واکنش مایارد و تردشدن نشاسته در کف قابلمه است.",
      en: "A culinary triumph combining conduction, starch crisping, and golden Maillard browning.",
    },
    inConversation: {
      fa: "«برای ته‌دیگ یکنواخت، ۵ دقیقهٔ اول حرارت متوسط باشد تا بخار بپیچد و بعد ۴۵ دقیقه روی شعلهٔ ملایم بماند.»",
      en: "“Use moderate heat until steam fills the pot, then drop low for 40 minutes for even saffron tahdig.”",
    },
    related: ["Chelow", "Kateh", "Clarified Butter", "Maillard Reaction"],
  },
  {
    term: "Chelow",
    fa: "چلو (برنج آبکش و دم‌کشیدهٔ ایرانی)",
    category: "world-persian-cuisine",
    definition: {
      fa: "تکنیک سه‌مرحله‌ای آشپزی ایرانی: خیساندن برنج بلند در آب‌نمک، جوشاندن کوتاه تا نیم‌پزشدن (آبکش برای خروج نشاستهٔ سطحی)، و دم‌کردن آرام با بخار تا دانه‌ها قد بکشند و کاملاً از هم جدا بمانند.",
      en: "Iran's signature three-stage rice technique—soaking long-grain rice in salted water, parboiling to rinse surface starch, then steaming gently into elongated, fluffy separate grains over tahdig.",
    },
    analogy: {
      fa: "در ریزوتو نشاسته را نگه می‌داریم تا کرمی شود، اما در چلو نشاستهٔ اضافه را می‌شوییم تا هر دانه مثل پر سبک و جدا بماند.",
      en: "The mirror opposite of risotto—rinsing surface starch so every saffron-scented grain stays feather-light.",
    },
    inConversation: {
      fa: "«خیساندن برنج با نمک باعث می‌شود دانه هنگام جوشیدن کمتر بشکند و بهتر قد بکشد.»",
      en: "“Soaking aged basmati or Hashemi rice in salted water strengthens grains so they elongate without snapping.”",
    },
    related: ["Kateh", "Tahdig", "Starch Gelatinization", "Risotto Mantecatura"],
  },
  {
    term: "Kateh",
    fa: "کته (برنج دمیِ حفظ‌کنندهٔ عطر و نشاسته)",
    category: "world-persian-cuisine",
    definition: {
      fa: "روش پخت برنج ایرانی بدون آبکش‌کردن که در آن تمام آب، عطر و مواد مغذی جذب دانه می‌شود و بافتی کمی نرم‌تر و چسبناک‌تر همراه با ته‌دیگ طلایی ضخیم می‌دهد.",
      en: "Persian absorption-method rice cooked without draining, retaining every aromatic compound and nutrient inside a tender, rich-tasting cake with a thick golden crust.",
    },
    analogy: {
      fa: "نسخهٔ اصیل و پرعطر خانگی برنج شمال؛ هیچ چیز با آبکش دور ریخته نمی‌شود.",
      en: "No starch or aroma goes down the drain—just pure absorption, butter, and crispy bottom crust.",
    },
    inConversation: {
      fa: "«برای برنج دودی یا طارم درجه یک، کته عطر واقعی برنج را دو برابر بیشتر از آبکش حفظ می‌کند.»",
      en: "“Cook fragrant northern Iranian Tarom rice as kateh to preserve all its floral aroma.”",
    },
    related: ["Chelow", "Tahdig", "Starch Gelatinization"],
  },
  {
    term: "Saffron Blooming",
    fa: "دم‌کردن اصولی زعفران (روش یخ یا آب گرم)",
    category: "world-persian-cuisine",
    definition: {
      fa: "ساییدن دقیق کلاله‌های خشک زعفران (معمولاً با کمی قند برای سایش بهتر) و استخراج رنگ‌دانهٔ کروسین و عطر سافرانال با آب ۷۰–۸۰ درجه یا تکهٔ یخ، بدون جوشاندن مستقیم.",
      en: "Finely grinding dried saffron threads and steeping them in 70–80°C water or melting ice cubes to extract golden crocin color and safranal aroma without boiling off volatiles.",
    },
    analogy: {
      fa: "جوشاندن مستقیم زعفران مثل جوشاندن عطر است؛ ذوب آرام یخ یا دم ملایم رنگ و بو را کامل استخراج می‌کند.",
      en: "Boiling saffron flashes away delicate safranal—gentle steeping releases deep ruby-gold color.",
    },
    inConversation: {
      fa: "«زعفران را نیم ساعت قبل با دو تکه یخ یا آب داغِ غیرجوش دم کن و در ۱۰ دقیقهٔ آخر به خورشت بزن.»",
      en: "“Bloom ground saffron over an ice cube or hot water for 20 minutes, and add near the end of cooking.”",
    },
    related: ["Blooming Spices", "Retronasal Olfaction", "Chelow", "Khoresh"],
  },
  {
    term: "Khoresh",
    fa: "خورشت (هنر جاافتادن در آشپزی ایرانی)",
    category: "world-persian-cuisine",
    definition: {
      fa: "دستهٔ اصیل آرام‌پزهای ایرانی (قورمه‌سبزی، فسنجان، قیمه، بادمجان) که بر تعادل دقیق چربی، اسیدهای میوه‌ای (لیمو عمانی، غوره، رب انار)، سبزی سرخ‌شده و «جاافتادن» طولانی با روغن‌انداختن استوار است.",
      en: "Iran's canonical slow-simmered stews built around patient balance of aromatics, fruit acids (dried lime, verjuice, pomegranate), and long gentle simmering until flavors marry and oil surfaces.",
    },
    analogy: {
      fa: "«جاافتادن» یعنی تبدیل یک قابلمه آب و مواد جداگانه به یک سس یکپارچه و براق که مزهٔ همهٔ اجزا در هم تنیده است.",
      en: "‘Ja-oftadan’ is the alchemy where separate ingredients fuse into a unified, glossy stew.",
    },
    inConversation: {
      fa: "«قورمه‌سبزی تا ۳ ساعت روی شعلهٔ شمعی نماند و روغن نیندازد، واقعی جا نیفتاده است.»",
      en: "“A true khoresh needs patient low simmering so acids mellow and oils gently rise.”",
    },
    related: ["Stewing", "Advieh", "Saffron Blooming", "Acid Adjustment"],
  },
  {
    term: "Advieh",
    fa: "ادویه (ترکیب‌های عطری آشپزی ایرانی)",
    category: "world-persian-cuisine",
    definition: {
      fa: "خانوادهٔ ترکیبات ادویه‌ای معطر ایرانی (ادویهٔ پلو، ادویهٔ خورشت، ادویهٔ ترشی) که بسته به غذا از گل‌محمدی، هل، دارچین، جوز هندی، زیره و زردچوبه متعادل می‌شوند.",
      en: "Iranian bespoke spice blends—varied for rice (polow), stews, or pickles—balancing rose petals, cardamom, cinnamon, nutmeg, cumin, and turmeric.",
    },
    analogy: {
      fa: "مثل گارام ماسالای هند یا رأس‌الحانوت مراکش؛ امضای عطری هر آشپز و هر منطقهٔ ایران.",
      en: "Iran's fragrant counterpart to garam masala—floral, warm, and tailored to each dish.",
    },
    inConversation: {
      fa: "«گل‌محمدی و هل در ادویهٔ پلو، عطر گرم و گلی بدون تندی فلفل ایجاد می‌کنند.»",
      en: "“Polow advieh layers dried rose petals and green cardamom for warmth without fiery heat.”",
    },
    related: ["Toasting Whole Spices", "Blooming Spices", "Khoresh", "Saffron Blooming"],
  },
  {
    term: "Risotto Mantecatura",
    fa: "مانتکاتورای ریزوتو",
    category: "world-persian-cuisine",
    definition: {
      fa: "گام نهایی و جادویی ریزوتوی ایتالیایی: برداشتن قابلمه از روی حرارت و هم‌زدن پرانرژی کرهٔ سرد و پنیر پارمزان رنده‌شده با نشاستهٔ آزادشدهٔ برنج آربوریو یا کارنارولی تا موج‌دار (All'onda) و کرمی شود.",
      en: "The vital off-heat finale of Italian risotto—vigorously beating cold butter and Parmigiano into starchy Arborio/Carnaroli rice until wave-like ('all'onda') and velvety.",
    },
    analogy: {
      fa: "بدون یک قطره خامه، فقط با نشاستهٔ برنج و امولسیون کرهٔ سرد، بافتی شبیه سس خامه‌ای ساخته می‌شود.",
      en: "Creating rich creaminess with zero cream—pure starch-butter emulsion whipped off the flame.",
    },
    inConversation: {
      fa: "«بگذار ریزوتو ۱ دقیقه آرام بگیرد، بعد کرهٔ یخ‌زده و پارمزان را با قدرت مانتکاتورا کن.»",
      en: "“Kill the heat and whip in chilled butter and Parmigiano for silky mantecatura.”",
    },
    related: ["Monte au Beurre", "Starch Gelatinization", "Emulsion", "Al Dente"],
  },
  {
    term: "Al Dente",
    fa: "آل دنته (پخت تردِ پاستا و غلات)",
    category: "world-persian-cuisine",
    definition: {
      fa: "درجهٔ ایده‌آل پخت پاستا و ریزوتو که در آن سطح بیرونی نرم است اما مغز دانه مقاومت لطیفی زیر دندان دارد (نه خامِ آردی و نه له و خمیری).",
      en: "Literally 'to the tooth'—pasta or risotto cooked tender outside with a slight resilient bite at the core, never crunchy raw and never mushy.",
    },
    analogy: {
      fa: "چون پاستا در پایان ۱ تا ۲ دقیقه داخل سس داغ تمام می‌شود، همیشه ۱ دقیقه زودتر از روی آب جوش بردار.",
      en: "Pull pasta 1–2 minutes shy of done so it finishes absorbing sauce right at al dente.",
    },
    inConversation: {
      fa: "«پاستا را ۲ دقیقه مانده به آل دنته مستقیم داخل تابهٔ سس منتقل کن و با آب پاستا امولسیون بساز.»",
      en: "“Transfer pasta slightly under al dente into the skillet with starchy pasta water to finish.”",
    },
    related: ["Risotto Mantecatura", "Emulsion", "Starch Gelatinization"],
  },
  {
    term: "Velveting",
    fa: "مخملی‌کردن گوشت (ولوتینگ چینی)",
    category: "world-persian-cuisine",
    spotlight: "niche",
    definition: {
      fa: "تکنیک آشپزی چینی برای لطیف‌ماندن سینهٔ مرغ یا گوشت در استیرفرای: مرینیت برش‌های نازک در سفیدهٔ تخم‌مرغ، نشاستهٔ ذرت و کمی جوش‌شیرین (یا شراب برنج) و سپس گذر کوتاه از آب یا روغن ملایم.",
      en: "A Chinese technique coating thin meat slices in cornstarch, egg white, and a pinch of baking soda before brief blanching or stir-frying so lean cuts stay extraordinarily silky.",
    },
    analogy: {
      fa: "راز اینکه چرا مرغ در غذاهای رستوران چینی هیچ‌وقت خشک و ریش‌ریش نمی‌شود و بافتی مخملی دارد.",
      en: "The reason restaurant stir-fry chicken feels velvety instead of dry and stringy.",
    },
    inConversation: {
      fa: "«یک‌چهارم قاشق جوش‌شیرین و یک قاشق نشاسته ذرت برای ۱۵ دقیقه، گوشت گوساله را مثل فیله نرم می‌کند.»",
      en: "“Velveting flank steak with baking soda and cornstarch keeps every slice tender in a hot wok.”",
    },
    related: ["Stir-Frying", "pH in Cooking", "Slurry", "Wok Hei"],
  },
  {
    term: "Nixtamalization",
    fa: "نیکستامالیزاسیون (قلیایی‌کردن ذرت)",
    category: "world-persian-cuisine",
    spotlight: "niche",
    definition: {
      fa: "تکنیک باستانی مکزیکی پختن و خیساندن ذرت خشک در محلول قلیایی آب و آهک خوراکی (هیدروکسید کلسیم) که پوست دانه را جدا، عطر تورتیلا را آزاد و ویتامین B3 (نیاسین) را قابل جذب می‌کند.",
      en: "The ancient Mesoamerican process of cooking dried corn in alkaline calcium hydroxide water—loosening hulls, creating signature masa aroma, and unlocking bioavailable niacin (B3).",
    },
    analogy: {
      fa: "بدون این شیمی باستانی نه تورتیلای واقعی شکل می‌گیرد نه بدن می‌تواند ویتامین B3 ذرت را جذب کند.",
      en: "Ancient food chemistry that makes authentic corn tortillas pliable, fragrant, and nutritious.",
    },
    inConversation: {
      fa: "«تفاوت آرد ذرت معمولی با ماسا هارینا همین فرآیند نیکستامالیزاسیون است.»",
      en: "“Regular cornmeal won't bind into tortillas—you need nixtamalized masa harina.”",
    },
    related: ["pH in Cooking", "Starch Gelatinization", "Sofrito"],
  },
  {
    term: "Ceviche",
    fa: "سویچه (پخت اسیدی بدون حرارت)",
    category: "world-persian-cuisine",
    definition: {
      fa: "غذای اصیل پرویی از ماهی تازهٔ برش‌خورده که در آب لیموترش تازه خوابانده می‌شود؛ اسید سیتریک پروتئین ماهی را شبیه حرارت دناتوره و سفید می‌کند اما انگل‌ها را نمی‌کشد (پس ماهی باید گرید سوشی باشد).",
      en: "Peruvian dish where fresh raw fish marinates in citrus juice—citric acid denatures proteins opaque like heat, though it does NOT kill parasites (sushi-grade fish is mandatory).",
    },
    analogy: {
      fa: "شیمی اسید همان کار حرارت را با بافت پروتئین می‌کند، ولی جایگزین ایمنی حرارتی برای ماهی معمولی نیست.",
      en: "Acid 'cooks' texture chemically, not thermally—only ultra-fresh parasite-frozen fish is safe.",
    },
    inConversation: {
      fa: "«ماهی سویچه را فقط ۱۰ تا ۱۵ دقیقه در آب‌لیمو نگه دار؛ اگر ساعت‌ها بماند سفت و گچی می‌شود.»",
      en: "“Marinate ceviche briefly—ten minutes keeps the center tender while the exterior firms up.”",
    },
    related: ["Denaturation", "Acid Adjustment", "pH in Cooking", "Pasteurization"],
  },
  {
    term: "Mole",
    fa: "موله (سس چندلایهٔ مکزیکی)",
    category: "world-persian-cuisine",
    definition: {
      fa: "خانوادهٔ سس‌های پیچیده و عمیق مکزیکی (از موله نگرو با ۲۰+ ماده تا موله ورده) که از تفت فلفل‌های خشک، مغزها، ادویه، میوه و گاهی کمی شکلات تلخ ساخته می‌شود.",
      en: "Mexico's storied family of complex layered sauces combining toasted dried chilies, nuts, seeds, spices, aromatics, and sometimes dark chocolate.",
    },
    analogy: {
      fa: "در پیچیدگی و صبر شبیه فسنجان ایرانی است؛ ترکیب مغزهای بوداده، ادویه و عمق تلخ-شیرین.",
      en: "A symphony of toasted chilies, seeds, and warm spices—comparable in depth to Persian fesenjan.",
    },
    inConversation: {
      fa: "«در موله پوبلانو شکلات سس را شیرین نمی‌کند، بلکه تلخی و تندی فلفل‌ها را گرد و مخملی می‌کند.»",
      en: "“Dark chocolate in mole poblano rounds out smoky chili bitterness without turning it into dessert.”",
    },
    related: ["Toasting Whole Spices", "Khoresh", "Taste vs Flavor"],
  },
  {
    term: "Tempura Batter Science",
    fa: "علم خمیر ترد تمپورا",
    category: "world-persian-cuisine",
    definition: {
      fa: "استفاده از آب بسیار سردِ گازدار (یا ودکا)، آرد کم‌پروتئین و مخلوط‌کردن بسیار کوتاه و گلوله‌دار تا هیچ گلوتنی تشکیل نشود و در روغن داغ پوسته‌ای شیشه‌ای و بی‌نهایت ترد بسازد.",
      en: "Mixing low-protein flour very briefly with ice-cold sparkling water (leaving lumps) to prevent gluten formation, creating a lacy, shatteringly crisp fried crust.",
    },
    analogy: {
      fa: "برعکس نانوایی! اینجا گلوتن دشمن ماست؛ هرچه کمتر هم بزنی و آب یخ‌تر باشد، پوسته تردتر می‌شود.",
      en: "Anti-bread chemistry: zero kneading, ice-cold bubbles, and instant high-heat crunch.",
    },
    inConversation: {
      fa: "«مایهٔ تمپورا را با چاپستیک فقط چند دور بزن؛ گلوله‌های ریز آرد همان راز تردی هستند.»",
      en: "“Never whisk tempura smooth—lumpy ice-cold batter fries light and lacy instead of heavy.”",
    },
    related: ["Gluten Network", "Smoke Point", "Shortening & Fat Coating"],
  },
  {
    term: "Pâte à Choux vs Puff Pastry",
    fa: "تفاوت خمیر شو و هزارلا",
    category: "world-persian-cuisine",
    definition: {
      fa: "هر دو با نیروی بخار آب پف می‌کنند، اما خمیر شو تک‌لایه و پرآب است و یک حفرهٔ توخالی می‌سازد، درحالی‌که هزارلا با لمینیت کره ده‌ها لایهٔ ورقه‌ای و ترد تولید می‌کند.",
      en: "Both rely purely on steam for lift, yet choux pastry uses high moisture to inflate one hollow shell whereas puff pastry laminates butter into dozens of crisp flaky sheets.",
    },
    analogy: {
      fa: "شو مثل یک بالن توخالی برای پرکردن خامه است و هزارلا مثل یک کتاب صدبرگیِ برشته.",
      en: "Choux builds a hollow balloon for cream; puff pastry builds a hundred-page crisp book.",
    },
    inConversation: {
      fa: "«برای پاریس-برست خمیر شو و برای ناپلئونی خمیر هزارلای لمینیت‌شده انتخاب می‌شود.»",
      en: "“Reach for choux for éclairs and profiteroles, and laminated puff pastry for mille-feuille.”",
    },
    related: ["Choux Pastry", "Lamination", "Leavening Agents"],
  },
  {
    term: "French Brigade System",
    fa: "سیستم بریگاد آشپزخانه",
    category: "world-persian-cuisine",
    definition: {
      fa: "ساختار سازمانی ابداع‌شده توسط آگوست اسکوفیه که آشپزخانهٔ حرفه‌ای را به ایستگاه‌های تخصصی (سس‌ساز، کباب‌پز، قنادی، سو-شف، سرآشپز اجرایی) تقسیم می‌کند تا سرویس بدون خطا پیش برود.",
      en: "Auguste Escoffier's kitchen hierarchy dividing stations by specialty (saucier, grillardin, pâtissier, sous-chef, executive chef) so high-volume service runs with precision.",
    },
    analogy: {
      fa: "ارکستر سمفونیک آشپزخانه؛ هر ایستگاه ساز خودش را می‌نوازد و سرآشپز روی میز پاس (Pass) رهبری می‌کند.",
      en: "A symphony orchestra in chef coats—every station hits its cue at the pass.",
    },
    inConversation: {
      fa: "«در بریگاد سنتی، ایستگاه سوسیر (Saucier) یکی از بالاترین و حساس‌ترین پست‌هاست.»",
      en: "“In a classical brigade, the saucier oversees sauces, sautés, and braises.”",
    },
    related: ["Mise en Place", "Mother Sauces", "HACCP"],
  },
  {
    term: "Pasta Water Emulsion",
    fa: "امولسیون آب نشاسته‌ای پاستا",
    category: "world-persian-cuisine",
    definition: {
      fa: "استفاده از یک ملاقه آب پخت پاستا (سرشار از نشاستهٔ محلول) هنگام ترکیب پاستا با روغن زیتون، کره یا پنیر رنده‌شده (مانند کاچو ئه پپه) تا سس بدون خامه به رشته‌ها بچسبد.",
      en: "Using a ladle of starchy pasta cooking water to bind oil, butter, or grated cheese (as in cacio e pepe) into a silky, clinging sauce without heavy cream.",
    },
    analogy: {
      fa: "آب پاستا «طلای مایع» آشپزی ایتالیایی است؛ هرگز قبل از برداشتن یک فنجان، آبکشش نکن!",
      en: "Liquid gold—always scoop out a mug of starchy pasta water before draining the pot.",
    },
    inConversation: {
      fa: "«در کاچو ئه پپه، آب پاستای کمی خنک‌شده (۶۵ درجه) جلوی گلوله‌شدن پنیر پکورینو را می‌گیرد.»",
      en: "“Let starchy pasta water cool slightly before mixing with Pecorino so cacio e pepe never clumps.”",
    },
    related: ["Emulsion", "Al Dente", "Starch Gelatinization", "Broken Sauce"],
  },
  {
    term: "Maceration",
    fa: "خیساندن میوه با شکر یا اسید (ماسراسیون)",
    category: "fermentation-preservation",
    definition: {
      fa: "مخلوط‌کردن میوهٔ تازه با شکر، گلاب یا آب مرکبات و استراحت ۲۰ تا ۶۰ دقیقه‌ای تا با نیروی اسمز عصارهٔ میوه بیرون بیاید و شربتی طبیعی و خوش‌عطر بسازد.",
      en: "Tossing fresh fruit with sugar, citrus, or rosewater so osmosis draws out natural juices into a glossy, aromatic syrup while softening the fruit.",
    },
    analogy: {
      fa: "آماده‌کردن توت‌فرنگی با شکر و کمی پوست لیمو روی پای یا بستنی؛ بدون ذره‌ای پخت، سس طبیعی شکل می‌گیرد.",
      en: "Turning sliced berries and a spoon of sugar into ruby-red syrup without touching the stove.",
    },
    inConversation: {
      fa: "«توت‌فرنگی‌ها را ۳۰ دقیقه با شکر و چند قطره آبلیمو ماسره کن تا طعمشان عمیق‌تر شود.»",
      en: "“Macerate strawberries with sugar and lemon zest for 30 minutes before spooning over shortcake.”",
    },
    related: ["Osmosis in Cooking", "Pectin Gelation", "Acid Adjustment"],
  },
  {
    term: "Infusion vs Decoction",
    fa: "دم‌کردن (انفوزیون) در برابر جوشاندن (دکوکشن)",
    category: "world-persian-cuisine",
    definition: {
      fa: "دم‌کردن یعنی استخراج عطر مواد لطیف (برگ چای، زعفران، گل‌محمدی، نعناع) در مایع داغِ غیرجوش، اما جوشاندن برای ریشه‌ها، چوب دارچین و دانه‌های سفت به کار می‌رود تا عصاره‌شان آزاد شود.",
      en: "Infusion steeps delicate leaves, petals, or saffron in hot off-boil liquid; decoction simmers woody roots, bark, or hard seeds (like ginger and cinnamon) to extract deeper compounds.",
    },
    analogy: {
      fa: "چای سبز و گل‌گاوزبان را دم می‌کنیم تا تلخ نشوند، اما چوب دارچین و زنجبیل تازه را برای چای ماسالا کمی می‌جوشانیم.",
      en: "Steep fragile green tea leaves gently, but simmer tough ginger root and cardamom pods.",
    },
    inConversation: {
      fa: "«برای چای کرک، اول ادویه‌ها را ۵ دقیقه دکوکشن (جوشاندن آرام) کن و بعد برگ چای را اضافه کن.»",
      en: "“Decoct crushed cardamom and ginger in water first, then infuse black tea leaves gently.”",
    },
    related: ["Saffron Blooming", "Tea Brewing Temperature", "Dashi"],
  },
  {
    term: "Kashk & Fermented Dairy",
    fa: "کشک و لبنیات تخمیری",
    category: "world-persian-cuisine",
    definition: {
      fa: "فرآوردهٔ تخمیری و غلیظ‌شدهٔ دوغ/ماست در آشپزی ایرانی و خاورمیانه که سرشار از اسید لاکتیک، پروتئین و اومامی طبیعی است و در آش رشته و کشک بادمجان عمق بی‌نظیر می‌سازد.",
      en: "Traditional Persian fermented, drained, and dried yogurt/whey paste packed with tangy lactic acid, protein, and savory umami depth.",
    },
    analogy: {
      fa: "پارمزانِ دنیای آشپزی ایرانی؛ کمی از آن، سبزیجات و حبوبات ساده را تبدیل به غذایی غنی و عمیق می‌کند.",
      en: "The Parmigiano of Persian kitchens—tangy fermented umami that transforms eggplant and soups.",
    },
    inConversation: {
      fa: "«کشک مایع را برای ایمنی کامل قبل از مصرف حتماً ۱۵ تا ۲۰ دقیقه با کمی آب بجوشان.»",
      en: "“Always simmer traditional liquid kashk thoroughly before serving to ensure food safety.”",
    },
    related: ["Umami", "Lacto-Fermentation", "Pasteurization", "Botulism Safety"],
  },
  {
    term: "Pickled Citrus & Preserved Lemons",
    fa: "لیمو عمانی و لیموی نمک‌سود تخمیری",
    category: "fermentation-preservation",
    definition: {
      fa: "نگهداری مرکبات با خشک‌کردن (لیمو عمانی ایرانی با نت‌های خاکی و ملس) یا تخمیر در نمک و آبِ خود میوه (لیموی مراکشی) که عطر پوست لیمو را بدون تیزی خام آبلیمو به خورشت می‌دهد.",
      en: "Preserving limes and lemons either by sun-drying (Iranian limoo amani with earthy citrus depth) or salt-curing (Moroccan preserved lemons) to deliver floral rind flavor without sharp raw sourness.",
    },
    analogy: {
      fa: "لیمو عمانی به قورمه‌سبزی عطر مرکباتی-دودی می‌دهد که آبلیموی تازه هرگز نمی‌تواند تقلیدش کند.",
      en: "Dried limes bring deep smoky citrus musk that fresh lime juice can never replicate.",
    },
    inConversation: {
      fa: "«هسته و پوست تلخ لیمو عمانی را جدا کن یا پیش از انداختن در خورشت ۱۰ دقیقه در آب داغ خیس کن.»",
      en: "“Remove bitter seeds from dried limes or steep them briefly in warm water before adding to khoresh.”",
    },
    related: ["Khoresh", "Acid Adjustment", "Lacto-Fermentation", "Curing"],
  },
  {
    term: "Noodle Alkaline Bounce (Kansui)",
    fa: "کشسانی قلیایی نودل رامن (کانسویی)",
    category: "world-persian-cuisine",
    spotlight: "niche",
    definition: {
      fa: "افزودن نمک‌های قلیایی (کربنات سدیم و پتاسیم) به خمیر نودل که هم رنگ زرد طبیعی بدون تخم‌مرغ می‌دهد و هم پیوندهای گلوتن را محکم و فنری می‌کند تا در آبگوشت داغ له نشود.",
      en: "Adding alkaline mineral salts (kansui) to wheat noodle dough—turning ramen naturally yellow without eggs while tightening gluten into springy, chewy bounce.",
    },
    analogy: {
      fa: "تفاوت نودل رامنِ فنری با اسپاگتی معمولی دقیقاً در یک‌درصد نمک قلیایی است.",
      en: "Just 1% alkaline salt is what separates bouncy ramen noodles from ordinary wheat pasta.",
    },
    inConversation: {
      fa: "«در خانه می‌توانی جوش‌شیرین را ۱ ساعت در فر ۱۲۰ درجه بپزی تا به کربنات سدیم برای نودل رامن تبدیل شود.»",
      en: "“Baking ordinary baking soda at 120°C turns it into alkaline sodium carbonate for homemade ramen.”",
    },
    related: ["pH in Cooking", "Gluten Network", "Al Dente"],
  },
  {
    term: "Char & Smoke Balance",
    fa: "تعادل برشتگی و دود در کباب و گریل",
    category: "world-persian-cuisine",
    definition: {
      fa: "مدیریت دو منطقهٔ حرارتی روی منقل (منطقهٔ پرحرارت مستقیم برای برشته‌شدن مایارد و منطقهٔ غیرمستقیم برای مغزپخت‌شدن) تا چربی روی زغال شعله نکشد و تلخی دوده ایجاد نشود.",
      en: "Managing a two-zone fire—direct scorching heat for Maillard sear and indirect gentle heat for thorough interior cooking—so dripping fat never flares into acrid soot.",
    },
    analogy: {
      fa: "مثل داشتن دو دندهٔ تند و کند روی منقل؛ اگر فقط زغال داغ زیر گوشت باشد، بیرون می‌سوزد و مغز خام می‌ماند.",
      en: "A two-zone grill gives you both a sports gear for crust and cruise control for juicy interiors.",
    },
    inConversation: {
      fa: "«برای جوجه کباب با استخوان، اول روی منطقهٔ ملایم مغزپخت کن و ۲ دقیقهٔ آخر روی زغال داغ رنگ بده.»",
      en: "“Cook bone-in chicken over the cooler indirect zone first, then sear crisp over direct embers.”",
    },
    related: ["Radiation Heat", "Maillard Reaction", "Reverse Sear", "Hot vs Cold Smoking"],
  },
  {
    term: "Flavor Pairing Principles",
    fa: "اصول جفت‌سازی طعم‌ها",
    category: "world-persian-cuisine",
    definition: {
      fa: "دو راهبرد کلاسیک ترکیب مواد: هم‌پوشانی مولکول‌های عطری مشترک (مثل زعفران و هل، یا شکلات و قهوه) و تضاد متعادل‌کننده (چربی + اسید، شیرینی + نمک، تردی + کرمی‌بودن).",
      en: "Two pairing strategies: bridging shared aromatic volatiles (saffron + cardamom, coffee + cocoa) or balancing contrasts (rich fat + bright acid, sweet + salty, crisp + creamy).",
    },
    analogy: {
      fa: "چرا انار و گردو در فسنجان، یا کرهٔ بادام‌زمینی و مربا، یا زرشک ترش و مرغ زعفرانی جادویی می‌شوند.",
      en: "Why tart barberries lift saffron chicken and salty feta completes sweet watermelon.",
    },
    inConversation: {
      fa: "«هر بشقاب عالی معمولاً هم یک تضاد طعمی (مثل اسید کنار چربی) دارد و هم تضاد بافتی (ترد کنار نرم).»",
      en: "“Great dishes balance both flavor contrast (acid cutting fat) and textural contrast (crunch over creamy).”",
    },
    related: ["Acid Adjustment", "Taste vs Flavor", "Gastrique", "Umami"],
  },
  {
    term: "Browning vs Burning",
    fa: "مرز طلایی‌شدن و سوختن",
    category: "world-persian-cuisine",
    definition: {
      fa: "واکنش مایارد و کارامل تا حدود ۱۸۰–۱۹۰ درجه عطرهای دلپذیر، آجیلی و شیرین می‌سازند، اما عبور از ۲۰۰+ درجه پیرولیز (کربن‌شدن) را آغاز می‌کند که صرفاً تلخی سوزاننده و ترکیبات نامطلوب دارد.",
      en: "Maillard and caramelization generate rich nutty complexity up to ~185°C; crossing 200°C+ triggers pyrolysis (charring into pure carbon), replacing sweetness with harsh acrid bitterness.",
    },
    analogy: {
      fa: "در قورمه‌سبزی یا پیازداغ، رنگ قهوه‌ایِ تیرهٔ شکلاتی اوج طعم است اما رنگ سیاه یعنی سوختگی برگشت‌ناپذیر.",
      en: "Deep mahogany brown is peak flavor; matte black is burnt carbon you can't fix.",
    },
    inConversation: {
      fa: "«اگر سیر در روغن داغ حتی ۱۰ ثانیه زیاد بماند می‌سوزد و کل سس را تلخ می‌کند؛ همیشه سیر را بعد از پیاز اضافه کن.»",
      en: "“Garlic burns in seconds at high heat—add it after onions have cooled the pan slightly.”",
    },
    related: ["Maillard Reaction", "Caramelization", "Fond", "Smoke Point"],
  },
];
