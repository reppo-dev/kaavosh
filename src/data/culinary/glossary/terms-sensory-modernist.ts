/**
 * DATA FILE — Culinary Glossary Part 6: Sensory Science, Water Chemistry, Tea, Modernist & Food Safety (33 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const sensoryAndModernistTerms: GlossaryTerm[] = [
  {
    term: "Cupping",
    fa: "کاپینگ (ارزیابی حسی استاندارد قهوه)",
    category: "sensory-water-tea",
    definition: {
      fa: "پروتکل استاندارد و بی‌طرف ارزیابی قهوه در سراسر جهان: دم‌کردن غوطه‌وری قهوه در کاسه‌های یکسان، شکستن پوسته (Crust) در دقیقهٔ ۴، و هورت‌کشیدن (Slurping) برای پخش عطر روی زبان و فضای پس‌بینی.",
      en: "The universal standardized protocol for tasting coffees side-by-side: immersion steeping in identical bowls, breaking the crust at 4 minutes, and loud slurping to atomize aroma retronasally.",
    },
    analogy: {
      fa: "چشیدن مقایسه‌ای دو یا سه قهوه کنار هم؛ مغز انسان تفاوت را ۱۰ برابر دقیق‌تر از چشیدن تکی تشخیص می‌دهد.",
      en: "Side-by-side triangulation—your palate notices flavor nuances ten times clearer by comparison.",
    },
    inConversation: {
      fa: "«در کاپینگ، قهوه را هم داغ و هم ولرم بچش؛ شیرینی و اسیدیته وقتی دما به ۵۵ درجه می‌رسد شکوفا می‌شوند.»",
      en: "“Taste the cupping bowls again as they cool—acidity and sweetness open up vividly around 55°C.”",
    },
    related: ["Flavor Wheel", "Retronasal Olfaction", "Specialty Coffee", "Percolation vs Immersion"],
  },
  {
    term: "Flavor Wheel",
    fa: "چرخ طعم (SCA Flavor Wheel)",
    category: "sensory-water-tea",
    definition: {
      fa: "نقشهٔ دایره‌ای استاندارد برای نام‌گذاری ادراک‌های حسی در قهوه، چای یا شکلات که از دسته‌های کلی در مرکز (میوه‌ای، گلی، برشته) به توصیف‌گرهای دقیق در لبه (هلو، یاس، فندق) حرکت می‌کند.",
      en: "A concentric sensory map moving from broad categories at the center (Fruity, Floral, Roasted) out to precise descriptors on the rim (Peach, Jasmine, Hazelnut).",
    },
    analogy: {
      fa: "قطب‌نمای واژگان چشایی؛ کمک می‌کند به‌جای گفتن «خوشمزه است» دقیقاً مشخص کنی چه حسی روی زبانت است.",
      en: "A compass for your palate—moving from 'fruity' to 'berry' to 'ripe blackberry'.",
    },
    inConversation: {
      fa: "«در چرخ طعم از مرکز شروع کن: اول بپرس شیرین است یا میوه‌ای، بعد سراغ میوهٔ خاص برو.»",
      en: "“Read the flavor wheel from the inside out: broad family first, specific fruit note second.”",
    },
    related: ["Cupping", "Retronasal Olfaction", "Taste vs Flavor"],
  },
  {
    term: "Water Hardness (GH)",
    fa: "سختی کل آب (کلسیم و منیزیم / GH)",
    category: "sensory-water-tea",
    spotlight: "niche",
    definition: {
      fa: "میزان یون‌های منیزیم و کلسیم محلول در آب؛ در قهوه و چای، این یون‌ها مثل قلاب به مولکول‌های عطری و میوه‌ای می‌چسبند (به‌ویژه منیزیم برای نت‌های میوه‌ای و کلسیم برای بادی کرمی).",
      en: "General Hardness—dissolved magnesium and calcium ions in water; in coffee and tea, Mg²⁺ binds bright fruity aromatics while Ca²⁺ enhances creamy body (distilled water tastes flat).",
    },
    analogy: {
      fa: "آب مقطر بدون مواد معدنی مثل قلاب ماهیگیری بدون طعمه است؛ یون‌های منیزیم عطر قهوه را از دانه بیرون می‌کشند.",
      en: "Distilled water has no molecular hooks—magnesium ions act like magnets pulling bright fruit flavors out.",
    },
    inConversation: {
      fa: "«بیش از ۹۸٪ فنجان قهوه آب است؛ آب با سختی متعادل (۵۰ تا ۱۰۰ ppm) طعم را از زمین تا آسمان عوض می‌کند.»",
      en: "“Filter coffee is 98.5% water—aim for 50–100 ppm GH so magnesium lifts flavor without scaling boilers.”",
    },
    related: ["Water Alkalinity & Buffer", "Extraction Yield", "Acidity in Coffee", "Tea Brewing Temperature"],
  },
  {
    term: "Water Alkalinity & Buffer",
    fa: "قلیاییت و ظرفیت بافری آب (KH / بی‌کربنات)",
    category: "sensory-water-tea",
    spotlight: "niche",
    definition: {
      fa: "میزان بی‌کربنات (HCO₃⁻) در آب که اسیدهای قهوه را خنثی می‌کند: قلیاییت بسیار بالا (>۸۰ ppm) اسیدیتهٔ جذاب قهوه را می‌کُشد و فنجان را گچی و بی‌روح می‌کند، و قلیاییت خیلی پایین (<۱۵ ppm) قهوه را بیش‌ازحد ترش و تیز می‌سازد.",
      en: "Carbonate hardness (bicarbonate buffer) that neutralizes coffee acids: too high (>80 ppm) flattens vibrant fruit into chalky dullness; too low (<15 ppm) leaves acidity sharp and unbalanced.",
    },
    analogy: {
      fa: "مثل ولوم کنترل اسیدیته در آب؛ در بازهٔ طلایی ۳۰ تا ۴۵ ppm، اسیدیتهٔ قهوه هم زنده است هم شیرین.",
      en: "Your water's acidity dimmer switch—around 30–45 ppm KH keeps fruit bright without turning sour.",
    },
    inConversation: {
      fa: "«اگر در خانه با همان قهوهٔ کافه طعم تخت و گچی می‌گیری، مقصر اصلی بی‌کربنات بالای آب لوله‌کشی است.»",
      en: "“If your café beans taste flat and chalky at home, high tap-water alkalinity is neutralizing the acids.”",
    },
    related: ["Water Hardness (GH)", "Acidity in Coffee", "pH in Cooking"],
  },
  {
    term: "Tea Oxidation",
    fa: "اکسیداسیون برگ چای (سبز تا سیاه)",
    category: "sensory-water-tea",
    definition: {
      fa: "تفاوت اصلی چای سفید، سبز، اولونگ و سیاه در «گونهٔ گیاه» نیست (همه از Camellia sinensis هستند) بلکه در میزان اکسیداسیون آنزیمی برگ پس از چیدن و مالش است: ۰٪ در چای سبز، نیمه‌اکسید در اولونگ، و ۱۰۰٪ در چای سیاه.",
      en: "White, green, oolong, and black teas all come from the same Camellia sinensis plant—their flavor differences come from enzymatic oxidation level: ~0% green, partial oolong, ~100% black.",
    },
    analogy: {
      fa: "دقیقاً مثل برش سیب که در تماس با هوا قهوه‌ای می‌شود؛ در چای سبز با حرارت سریع این فرآیند را متوقف می‌کنند.",
      en: "Like a sliced apple browning in air—green tea is heat-fixed immediately while black tea oxidizes fully.",
    },
    inConversation: {
      fa: "«چای اولونگ تایوانی بسته به میزان اکسیداسیون می‌تواند عطر گل یاس یا طعم کارامل و هلو برشته بدهد.»",
      en: "“Oolong bridges green and black tea, spanning 15% floral oxidation up to 80% roasted stone-fruit.”",
    },
    related: ["Tea Brewing Temperature", "Enzymatic Browning", "Astringency", "Gongfu Brewing"],
  },
  {
    term: "Tea Brewing Temperature",
    fa: "دمای دم‌آوری انواع چای",
    category: "sensory-water-tea",
    definition: {
      fa: "برگ‌های اکسیدنشده (چای سبز و سفید) کاتچین‌های تلخی دارند که در آب جوش سریع آزاد می‌شوند؛ بنابراین چای سبز در ۷۰–۸۰ درجه، اولونگ در ۸۵–۹۲ درجه و چای سیاه/گیاهی در ۹۵–۱۰۰ درجه بهترین طعم شیرین و بی‌گسی را می‌دهد.",
      en: "Unoxidized green and white teas release bitter catechins in boiling water—steep green at 70–80°C, oolong at 85–92°C, and black or herbal infusions at 95–100°C.",
    },
    analogy: {
      fa: "بسیاری فکر می‌کنند «چای سبز تلخ است» درحالی‌که فقط آن را با آب ۱۰۰ درجه سوزانده‌اند!",
      en: "Most people who dislike green tea have only ever tasted it scorched in 100°C boiling water.",
    },
    inConversation: {
      fa: "«چای سبز سنچای ژاپنی را با آب ۷۵ درجه و فقط ۶۰ ثانیه دم کن تا شیرین و اومامی شود.»",
      en: "“Steep Japanese sencha at 75°C for 60 seconds to coax sweet umami instead of astringency.”",
    },
    related: ["Tea Oxidation", "Astringency", "Gongfu Brewing", "Infusion vs Decoction"],
  },
  {
    term: "Gongfu Brewing",
    fa: "دم‌آوری گونگ‌فو (چای با نسبت بالا و زمان کوتاه)",
    category: "sensory-water-tea",
    spotlight: "niche",
    definition: {
      fa: "سبک سنتی چینی دم‌کردن چای در قوری کوچک یا گایوان (~۱۰۰ میلی‌لیتر) با مقدار زیادی برگ چای (۵–۷ گرم) و دم‌کشیدن‌های متعدد و بسیار کوتاه (۱۰ تا ۳۰ ثانیه) که لایه‌های عطر چای را در هر نوبت باز می‌کند.",
      en: "Traditional Chinese brewing using a high leaf-to-water ratio in a small gaiwan or clay pot with multiple 10–30 second flash infusions that evolve across 6–10 steepings.",
    },
    analogy: {
      fa: "تماشای یک فیلم در ۸ سکانس متوالی به‌جای خلاصه‌کردن همهٔ طعم‌ها در یک لیوان بزرگ.",
      en: "Unfolding a fine oolong across eight distinct tasting chapters instead of one long mug steep.",
    },
    inConversation: {
      fa: "«در گونگ‌فو، دم اول ۵ ثانیه‌ای برای شستن و بیدارکردن برگ‌هاست و از دم دوم تا هشتم عطرها تغییر می‌کنند.»",
      en: "“In gongfu style, a quick 5-second rinse wakes rolled oolong leaves before the first tasting steep.”",
    },
    related: ["Tea Oxidation", "Tea Brewing Temperature", "Water Hardness (GH)"],
  },
  {
    term: "Sensory Adaptation",
    fa: "سازگاری حسی (خستگی چشایی و بویایی)",
    category: "sensory-water-tea",
    definition: {
      fa: "کاهش حساسیت موقت گیرنده‌های بویایی و چشایی پس از مواجههٔ طولانی با یک عطر یا مزه (مثلاً وقتی ساعت‌ها پای قابلمه ایستاده‌ای، دیگر نمک یا عطر غذا را به تیزی مهمان‌ها حس نمی‌کنی).",
      en: "Temporary desensitization of smell and taste receptors during prolonged exposure—why a cook standing over a pot for hours stops noticing aromas guests smell instantly.",
    },
    analogy: {
      fa: "چرا بعد از ۱۰ دقیقه ماندن در کافه دیگر بوی قهوه را حس نمی‌کنی؛ دو دقیقه هوای تازه و کمی آب ولرم حواس را ریست می‌کند.",
      en: "Walking out of the kitchen for 60 seconds of fresh air resets your nose before final seasoning.",
    },
    inConversation: {
      fa: "«در آشپزی طولانی، قبل از تنظیم نهایی نمک کمی آب بنوش و یک دقیقه از بخار قابلمه فاصله بگیر.»",
      en: "“Step away from the stove and sip plain water to clear sensory adaptation before final tasting.”",
    },
    related: ["Retronasal Olfaction", "Seasoning in Layers", "Cupping"],
  },
  {
    term: "Supertasters & Palate Calibration",
    fa: "کالیبراسیون کام و حساسیت چشایی",
    category: "sensory-water-tea",
    spotlight: "niche",
    definition: {
      fa: "تفاوت ژنتیکی افراد در تراکم پرزهای چشایی (به‌ویژه حساسیت به تلخی) در کنار مهارت اکتسابی «کالیبراسیون» یعنی چشیدن هم‌زمان محلول‌های مرجع (شیرین، شور، ترش، تلخ) برای توافق روی زبان مشترک حسی.",
      en: "Genetic variation in taste-bud density (especially bitter sensitivity) paired with learned palate calibration—tasting reference solutions together so teams speak the same sensory language.",
    },
    analogy: {
      fa: "داشتن گوش مطلق کمک می‌کند، اما بیشتر مهارت باریستاها و سرآشپزها از تمرین آگاهانه و مقایسهٔ منظم به دست می‌آید.",
      en: "Great palates aren't born—they're trained through deliberate reference tasting and comparison.",
    },
    inConversation: {
      fa: "«تیم‌های رُست هر هفته جلسهٔ کالیبراسیون کاپینگ می‌گذارند تا تعریفشان از اسیدیتهٔ بالا یکسان بماند.»",
      en: "“Roastery teams run weekly calibration cuppings so everyone scores acidity and sweetness consistently.”",
    },
    related: ["Cupping", "Flavor Wheel", "Taste vs Flavor"],
  },
  {
    term: "Matcha Preparation",
    fa: "علم آماده‌سازی ماچا (چای پودری سایه‌رشد)",
    category: "sensory-water-tea",
    definition: {
      fa: "برگ چای سبز ژاپنی که پیش از برداشت ۳ هفته در سایه رشد می‌کند تا کلروفیل و آمینواسید L-theanine (شیرینی و اومامی) به اوج برسد و با سنگ به پودر تبدیل می‌شود؛ باید الک شده و با آب ۷۵–۸۰ درجه و چاسن (هم‌زن بامبو) سوسپانسیون کف‌دار شود.",
      en: "Shade-grown Japanese green tea stone-milled into micro-powder rich in chlorophyll and sweet-umami L-theanine—sifted and whisked vigorously at 75–80°C into a jade-green suspension.",
    },
    analogy: {
      fa: "ماچا در آب حل نمی‌شود بلکه معلق می‌ماند؛ اگر الک نکنی یا آب جوش بریزی، گلوله و تلخ می‌شود.",
      en: "Matcha forms a suspension, not a solution—sifting and 78°C water prevent clumps and bitterness.",
    },
    inConversation: {
      fa: "«چاسن را با حرکت سریع W (نه دایره‌ای) به مدت ۲۰ ثانیه بزن تا لایهٔ فوم ظریف یشمی تشکیل شود.»",
      en: "“Whisk briskly in a W-motion with a bamboo chasen to build velvety jade microfoam.”",
    },
    related: ["Tea Brewing Temperature", "Tea Oxidation", "Umami"],
  },
  {
    term: "Sous Vide",
    fa: "سو-وید (پخت دقیق در حمام آبِ خلأ)",
    category: "modernist-food-safety",
    definition: {
      fa: "پختن غذای وکیوم‌شده در حمام آب با کنترل دمای دقیق تا ۰٫۱ درجهٔ سانتی‌گراد؛ غذا هرگز از دمای هدف بالاتر نمی‌رود، در نتیجه استیک از لبه تا مرکز یکدست و سینهٔ مرغ فوق‌العاده آبدار و پاستوریزه می‌شود.",
      en: "Cooking vacuum-sealed food in a precision temperature-controlled water bath (±0.1°C)—impossible to overcook past target temperature, delivering edge-to-edge perfection and safe low-temp pasteurization.",
    },
    analogy: {
      fa: "به‌جای پختن استیک در فر ۲۰۰ درجه و دعا برای برداشتن در ثانیهٔ درست، حمام آب را دقیقاً روی ۵۵ درجه می‌گذاری.",
      en: "Setting the thermostat directly to 55°C so the steak can never overshoot medium-rare.",
    },
    inConversation: {
      fa: "«استیک سو-ویدشده را پس از خروج از کیسه کاملاً خشک کن و ۴۵ ثانیه در تابهٔ چدنی داغ سیر کن تا پوستهٔ مایارد بگیرد.»",
      en: "“Pat sous vide steak bone-dry out of the bag before a blazing 45-second sear for crust.”",
    },
    related: ["Pasteurization", "Reverse Sear", "Carryover Moisture Loss", "Maillard Reaction"],
  },
  {
    term: "Danger Zone",
    fa: "منطقهٔ خطر دمایی غذا (۴ تا ۶۰ درجه)",
    category: "modernist-food-safety",
    definition: {
      fa: "بازهٔ دمایی ۴ تا ۶۰ درجهٔ سانتی‌گراد (به‌ویژه ۲۱ تا ۵۲ درجه) که در آن باکتری‌های بیماری‌زا مانند سالمونلا و استافیلوکوک می‌توانند هر ۲۰ دقیقه دو برابر شوند؛ غذای پخته‌شده نباید بیش از ۲ ساعت در این بازه بماند.",
      en: "The 4°C to 60°C (40°F–140°F) temperature window where foodborne bacteria double as fast as every 20 minutes—perishable cooked food should never linger here beyond 2 hours total.",
    },
    analogy: {
      fa: "قانون طلایی آشپزخانه: غذای داغ را داغ (>۶۰°C) و غذای سرد را سرد (<۴°C) نگه دار و سریع از بین این دو عبور کن.",
      en: "Keep hot food hot (>60°C), cold food cold (<4°C), and sprint rapidly across the middle.",
    },
    inConversation: {
      fa: "«قابلمهٔ بزرگ سوپ داغ را مستقیم در یخچال نگذار؛ اول در ظروف کم‌عمق یا حمام یخ سریع خنک کن تا از منطقهٔ خطر رد شود.»",
      en: "“Chill hot stock in shallow pans or an ice bath so it drops through the danger zone fast.”",
    },
    related: ["Pasteurization", "Two-Hour Rule", "Botulism Safety", "HACCP"],
  },
  {
    term: "Pasteurization",
    fa: "پاستوریزاسیون (رابطهٔ دما و زمان)",
    category: "modernist-food-safety",
    definition: {
      fa: "کاهش پاتوژن‌های بیماری‌زا به سطح ایمن که تنها به «دما» وابسته نیست بلکه تابعی از «دما + زمان» است: مثلاً سینهٔ مرغ در ۷۴ درجه در چند ثانیه، اما در ۶۵ درجه با نگهداشتن حدود ۴ دقیقه همان ایمنی میکروبی را دارد.",
      en: "Reducing pathogens to safe levels is a function of BOTH temperature AND holding time—for instance, chicken reaches instant safety at 74°C, or the exact same 7-log safety held at 65°C for ~4 minutes.",
    },
    analogy: {
      fa: "دلیل اینکه روش سو-وید می‌تواند تخم‌مرغ یا مرغ را در دمای پایین‌تر هم کاملاً ایمن و هم بسیار آبدارتر تحویل دهد.",
      en: "Why sous vide chicken at 65°C for an hour is both completely safe and vastly juicier than 74°C.",
    },
    inConversation: {
      fa: "«ایمنی پخت فقط یک عدد ثابت نیست؛ یک منحنی لگاریتمی از دما در برابر مدت‌زمان ماندگاری در آن دماست.»",
      en: "“Food safety isn't a single magic number—it's a time-temperature pasteurization curve.”",
    },
    related: ["Sous Vide", "Danger Zone", "Carryover Moisture Loss", "Internal Temperature Probes"],
  },
  {
    term: "Botulism Safety",
    fa: "ایمنی در برابر بوتولیسم (سم بی‌هوازی)",
    category: "modernist-food-safety",
    definition: {
      fa: "باکتری Clostridium botulinum در محیط‌های کم‌اسید (pH>4.6)، بدون اکسیژن (کنسرو خانگی، سیر خوابانده در روغن در دمای اتاق، کشک نجوشیده) رشد کرده و سم بسیار خطرناک و بی‌بو تولید می‌کند.",
      en: "Clostridium botulinum thrives in low-acid (pH > 4.6), oxygen-free environments like room-temp garlic-in-oil or improperly canned foods, producing deadly odorless toxin—stopped by refrigeration (<3°C), acidity, or pressure canning.",
    },
    analogy: {
      fa: "نکتهٔ حیاتی: سم بوتولیسم نه بو دارد نه مزه؛ بنابراین روغن سیر خانگی را همیشه در یخچال نگه دار و ظرف چند روز مصرف کن.",
      en: "You can't smell or taste botulinum toxin—always refrigerate garlic-in-oil and acidify pickles properly.",
    },
    inConversation: {
      fa: "«برای کنسروکردن سبزیجات کم‌اسید مثل لوبیا و گوشت، دیگ زودپز کنسروسازی (۱۲۱ درجه) لازم است نه حمام آب جوش.»",
      en: "“Low-acid foods need pressure canning at 121°C to destroy botulinum spores—boiling water isn't enough.”",
    },
    related: ["Danger Zone", "Water Activity", "Confit", "Kashk & Fermented Dairy"],
  },
  {
    term: "Cross-Contamination",
    fa: "آلودگی متقاطع در آشپزخانه",
    category: "modernist-food-safety",
    definition: {
      fa: "انتقال باکتری‌ها یا آلرژن‌ها از مادهٔ خام (به‌ویژه مرغ خام، گوشت چرخ‌کرده و تخم‌مرغ) به غذای آمادهٔ مصرف (سالاد، نان، سبزی) از طریق تختهٔ برش، چاقو، دستمال یا چکه در یخچال.",
      en: "The transfer of pathogens or allergens from raw ingredients (especially raw poultry) to ready-to-eat foods via shared cutting boards, knives, hands, or fridge drips.",
    },
    analogy: {
      fa: "مرغ خام را همیشه در پایین‌ترین طبقهٔ یخچال داخل سینی بگذار و هرگز زیر شیر آب نشوی تا قطرات باکتری در سینک پخش نشوند.",
      en: "Store raw meat on the bottom fridge shelf and skip rinsing raw chicken—splashes spread Campylobacter everywhere.",
    },
    inConversation: {
      fa: "«از تختهٔ جدا برای گوشت خام و سبزیجات سالاد استفاده کن و بلافاصله با آب داغ و مایع ظرفشویی بشوی.»",
      en: "“Use dedicated cutting boards for raw proteins and ready-to-eat produce to block cross-contamination.”",
    },
    related: ["HACCP", "Danger Zone", "Two-Hour Rule"],
  },
  {
    term: "HACCP",
    fa: "سیستم ایمنی غذا (HACCP)",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "چارچوب جهانی پیشگیری از خطر در رستوران‌ها و صنایع غذایی: شناسایی نقاط کنترل بحرانی (CCP) مانند دمای پخت، دمای یخچال و زمان سردکردن، و پایش مستمر آن‌ها پیش از وقوع آلودگی.",
      en: "Hazard Analysis and Critical Control Points—a proactive food-safety system monitoring critical checkpoints (cooking temps, chilling speed, cold storage) before hazards occur.",
    },
    analogy: {
      fa: "به‌جای تست‌کردن محصول نهایی وقتی دیر شده، در گلوگاه‌های کلیدی دما و زمان را چک و ثبت می‌کنی.",
      en: "Preventing foodborne illness at critical temperature checkpoints instead of hoping for the best.",
    },
    inConversation: {
      fa: "«ثبت دمای یخچال زیر ۴ درجه و کنترل دمای مغز گوشت مرغ، دو نقطهٔ کنترل بحرانی در HACCP هستند.»",
      en: "“Logging fridge temps below 4°C and verifying core poultry temps are classic HACCP critical control points.”",
    },
    related: ["Danger Zone", "Cross-Contamination", "Internal Temperature Probes", "French Brigade System"],
  },
  {
    term: "Two-Hour Rule",
    fa: "قانون دو ساعت (و یک ساعت در گرما)",
    category: "modernist-food-safety",
    definition: {
      fa: "غذای پخته یا فسادپذیر نباید بیش از ۲ ساعت در دمای اتاق (و در هوای بالای ۳۲ درجه بیش از ۱ ساعت) بماند؛ برخی سموم باکتریایی (مثل باسیلوس سرئوس در برنج مانده) حتی با گرم‌کردن مجدد از بین نمی‌روند!",
      en: "Perishable food shouldn't sit at room temperature over 2 hours (1 hour above 32°C)—heat-resistant toxins like Bacillus cereus in warm rice survive reheating.",
    },
    analogy: {
      fa: "گرم‌کردن مجدد برنج یا خورشتِ شب‌مانده روی گاز، باکتری را می‌کشد اما سمِ مقاوم‌به‌گرمایش را نابود نمی‌کند.",
      en: "Reheating food left out overnight kills live bacteria yet leaves heat-stable toxins behind.",
    },
    inConversation: {
      fa: "«برنج پخته را به محض ولرم‌شدن در ظرف کم‌عمق به یخچال منتقل کن تا اسپور باسیلوس سرئوس فرصت رشد پیدا نکند.»",
      en: "“Refrigerate leftover cooked rice promptly in shallow containers to prevent Bacillus cereus toxin.”",
    },
    related: ["Danger Zone", "Botulism Safety", "HACCP"],
  },
  {
    term: "Internal Temperature Probes",
    fa: "دماسنج فوری دیجیتال (پروب مرکزی)",
    category: "modernist-food-safety",
    definition: {
      fa: "دقیق‌ترین ابزار آشپزخانه برای سنجش پخت واقعی گوشت، نان، شربت شکر و ایمنی غذا در ضخیم‌ترین نقطهٔ مرکز، به‌جای تکیه بر زمان تقریبی یا بریدن و هدر دادن عصاره.",
      en: "An instant-read digital probe thermometer measuring true core temperature in seconds—far more reliable than kitchen timers or slicing meat open to peek.",
    },
    analogy: {
      fa: "ترازو برای نانوایی و قهوه، و دماسنج فوری برای گوشت و شکلات؛ دو ابزاری که حدس و شانس را از آشپزی حذف می‌کنند.",
      en: "A digital scale and an instant-read thermometer turn kitchen guesswork into repeatable precision.",
    },
    inConversation: {
      fa: "«مرغ در ۷۴ درجه، استیک مدیوم-رِیر در ۵۴ درجه و نان ترش پخته در ۹۶ درجه آماده است؛ دماسنج دروغ نمی‌گوید.»",
      en: "“Pull medium-rare steak around 52°C, check chicken at 74°C, and verify crusty sourdough hits 96°C inside.”",
    },
    related: ["Carryover Cooking", "Pasteurization", "Sous Vide", "Danger Zone"],
  },
  {
    term: "Hydrocolloids",
    fa: "هیدروکلوئیدها (ژل‌سازها و پایدارکننده‌های مدرن)",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "پلیمرهای گیاهی یا دریایی (آگار-آگار، صمغ زانتان، پکتین، ثعلب، ژلاتین) که با مقادیر ناچیز (۰٫۱ تا ۱٪) آب را به دام می‌اندازند تا سس را بدون نشاسته غلیظ، امولسیون را پایدار یا ژل‌های مقاوم‌به‌گرما بسازند.",
      en: "Plant, seaweed, or protein polymers (agar-agar, xanthan gum, pectin, gelatin, salep) that bind water at tiny 0.1–1% dosages to thicken cold sauces, stabilize emulsions, or form heat-stable gels.",
    },
    analogy: {
      fa: "ثعلبِ بستنی سنتی و نشاستهٔ مسقطی قدیمی‌ترین هیدروکلوئیدهای ما هستند؛ نسخهٔ مدرنشان زانتان و آگار است.",
      en: "Ancient Persian salep and modern xanthan gum both work the same magic: structuring water cleanly.",
    },
    inConversation: {
      fa: "«۰٫۱۵٪ صمغ زانتان در سس سالاد باعث می‌شود روغن و سرکه ساعت‌ها جدا نشوند و بافت سبک بماند.»",
      en: "“Just 0.15% xanthan gum stabilizes a vinaigrette permanently without dulling fresh flavors.”",
    },
    related: ["Agar-Agar vs Gelatin", "Xanthan Gum", "Spherification", "Crystallization Control"],
  },
  {
    term: "Agar-Agar vs Gelatin",
    fa: "تفاوت آگار-آگار و ژلاتین",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "ژلاتین حیوانی در دمای بدن (~۳۵ درجه) در دهان آب می‌شود و بافتی نرم و کشسان دارد؛ آگار-آگار جلبکی گیاهی است، باید بجوشد تا فعال شود، در ۴۰ درجه می‌بندد و تا ۸۵ درجه ذوب نمی‌شود (ژل‌های گرم و بافت شکننده‌تر).",
      en: "Animal gelatin melts silky at body temperature (~35°C); plant-based agar-agar requires boiling to hydrate, sets crisp and brittle at 40°C, and stays solid up to 85°C for hot gels.",
    },
    analogy: {
      fa: "ژلاتین مثل پنکوتا در دهان ذوب می‌شود؛ آگار مثل ژله‌های گرم یا فالوده و دسرهای آسیایی، بافت ترد و ایستایی بالا دارد.",
      en: "Gelatin melts luxuriously on the tongue; agar creates clean-breaking gels that survive hot plating.",
    },
    inConversation: {
      fa: "«آگار-آگار در آبِ سرد حل نمی‌شود؛ حتماً ۲ دقیقه بجوشانش تا شبکهٔ ژلش فعال شود.»",
      en: "“Hydrate agar-agar at a full boil for two minutes—unlike gelatin, warm water won't activate it.”",
    },
    related: ["Hydrocolloids", "Collagen Hydrolysis", "Fluid Gel"],
  },
  {
    term: "Xanthan Gum",
    fa: "صمغ زانتان",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "هیدروکلوئید حاصل تخمیر قند که بدون نیاز به حرارت و در هر pH مایعات را غلیظ و امولسیون‌ها را پایدار می‌کند و خاصیت «رقیق‌شوندگی برشی» دارد (در کاسه غلیظ است اما در دهان سبک جریان می‌یابد).",
      en: "A fermented hydrocolloid that thickens cold or hot liquids across any pH and exhibits shear-thinning—clinging nicely on the plate yet flowing lightly in the mouth.",
    },
    analogy: {
      fa: "در مقدار ۰٫۲٪ جادو می‌کند و سس را براق نگه می‌دارد، اما اگر زیادی بریزی (>۰٫۸٪) بافتش لزج و نامطبوع می‌شود.",
      en: "A pinch (0.2%) gives restaurant gloss; heavy-handed scooping turns sauces slimy fast.",
    },
    inConversation: {
      fa: "«زانتان را حتماً با ترازوی ۰٫۱ گرمی وزن کن و با بلندر پرسرعت پخش کن تا گلوله نشود.»",
      en: "“Weigh xanthan gum on a jeweler's scale—0.2% by weight sheared in a blender is all you need.”",
    },
    related: ["Hydrocolloids", "Emulsion", "Emulsifier"],
  },
  {
    term: "Spherification",
    fa: "کروی‌سازی (خاویار مایع مدرن)",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "تکنیک آشپزی مولکولی که در آن واکنش آلژینات سدیم با یون‌های کلسیم، غشای ژل نازکی دور قطرهٔ آبمیوه یا عصاره می‌سازد به‌طوری‌که بیرونش جامد است و داخلش در دهان می‌ترکد.",
      en: "A modernist technique where sodium alginate reacts with calcium ions to wrap a delicate gel membrane around liquid juice or broth so spheres burst cleanly on the palate.",
    },
    analogy: {
      fa: "ساختن دانه‌های انار یا خاویار مصنوعی از هر عصارهٔ مایع؛ با گاز گرفتن، انفجار طعم مایع آزاد می‌شود.",
      en: "Building edible liquid pearls that pop like caviar the moment they touch your tongue.",
    },
    inConversation: {
      fa: "«برای مایعات دارای کلسیم مثل شیر یا ماست، از کروی‌سازی معکوس (Reverse Spherification) استفاده می‌شود.»",
      en: "“Use reverse spherification for calcium-rich liquids like yogurt so the gel stops setting inward.”",
    },
    related: ["Hydrocolloids", "Fluid Gel", "Agar-Agar vs Gelatin"],
  },
  {
    term: "Fluid Gel",
    fa: "ژل سیال (پوره‌های ابریشمی رستورانی)",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "تکنیک مدرن: ساختن ژل سفت با آگار-آگار از عصارهٔ میوه یا سبزی و سپس میکس‌کردن پرسرعت آن پس از سردشدن تا به پوره‌ای کاملاً صاف، براق و بدون شُره‌کردن آب (Syneresis) تبدیل شود.",
      en: "Setting a flavorful juice or puree firmly with agar-agar, chilling it solid, then shearing it in a high-speed blender into an ultra-glossy, pipeable puree that never weeps water.",
    },
    analogy: {
      fa: "راز نقطه‌های رنگی براق و تمیز کنار بشقاب‌های فاین‌داینینگ که ساعت‌ها شکلشان را حفظ می‌کنند.",
      en: "How fine-dining kitchens pipe vibrant, glossy sauce dots that hold sharp peaks on hot plates.",
    },
    inConversation: {
      fa: "«برای ژل سیال انار، ۱٪ آگار را در آب انار بجوشان، بگذار ببندد و بعد در بلندر به کرم براق تبدیل کن.»",
      en: "“Set fruit juice with 0.8–1% agar, chill solid, then blitz smooth into a weeping-free fluid gel.”",
    },
    related: ["Agar-Agar vs Gelatin", "Hydrocolloids", "Mouthfeel"],
  },
  {
    term: "Clarification (Consommé & Agar)",
    fa: "شفاف‌سازی عصاره و آبمیوه",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "جداسازی ذرات کدر معلق از سوپ (کنسومهٔ کلاسیک با قایق سفیدهٔ تخم‌مرغ) یا از آبمیوه (شفاف‌سازی انجماد-ذوب با ژلاتین یا آگار) تا مایعی شفاف مثل آب ولی با ۱۰۰٪ عطر و طعم به دست آید.",
      en: "Stripping suspended cloudy solids from broth (classic egg-white raft consommé) or fruit juice (gelatin/agar freeze-thaw filtration) to yield crystal-clear liquid bursting with pure flavor.",
    },
    analogy: {
      fa: "تبدیل آب گوجه‌فرنگی قرمز و کدر به مایعی شفاف شبیه آب معدنی که مزهٔ خالص گوجه‌فرنگی تابستانی می‌دهد.",
      en: "Turning cloudy red tomato puree into crystal-clear golden 'tomato water' packed with pure essence.",
    },
    inConversation: {
      fa: "«در روش شفاف‌سازی انجمادی، ژلاتین یخ‌زده مثل تور میکروسکوپی ذرات کدر را نگه می‌دارد و عصارهٔ شفاف چکه می‌کند.»",
      en: "“Freeze-thaw gelatin clarification traps cloudy pulp in a sponge while crystal-clear juice drips out.”",
    },
    related: ["Agar-Agar vs Gelatin", "Stock", "Coagulation"],
  },
  {
    term: "Culinary Foams & Espuma",
    fa: "فوم‌ها و اسپومای آشپزی (سیفون N₂O)",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "تبدیل سس‌ها، عصاره‌ها یا پوره‌ها به کف‌های بسیار سبک و پرعطر با استفاده از لسیتین سویا (فوم هوایی) یا سیفون گاز اکسید نیتروژن (اسپوما) بدون سنگین‌کردن بشقاب با خامهٔ زیاد.",
      en: "Turning broths, juices, or purées into airy, aromatic foams using soy lecithin or a nitrous-oxide whipping siphon (espuma), delivering intense aroma without heavy cream.",
    },
    analogy: {
      fa: "حباب‌های سبک عطر را سریع‌تر به بینی می‌رسانند و حس لطیف بدون سنگینی روی غذا می‌گذارند.",
      en: "Suspending pure flavor in weightless bubbles so aromatics hit your nose instantaneously.",
    },
    inConversation: {
      fa: "«اسپومای سیب‌زمینی با سیفون، همان طعم پورهٔ کره را با نصف سنگینی و بافتی ابری می‌دهد.»",
      en: "“Charging warm potato purée in an iSi siphon creates a cloud-light espuma.”",
    },
    related: ["Emulsifier", "Hydrocolloids", "Retronasal Olfaction"],
  },
  {
    term: "Pressure Cooking Science",
    fa: "علم زودپز (پخت در ۱۲۰ درجه)",
    category: "modernist-food-safety",
    definition: {
      fa: "بالابردن فشار داخل دیگ (~۱ بار اضافه) نقطهٔ جوش آب را از ۱۰۰ به حدود ۱۲۱ درجه می‌رساند؛ در نتیجه هیدرولیز کلاژن، پخت حبوبات و واکنش مایارد در مایع تا ۳–۴ برابر سریع‌تر انجام می‌شود و عطرها فرار نمی‌کنند.",
      en: "Sealing steam at ~15 psi raises water's boiling point from 100°C to ~121°C, accelerating collagen breakdown, bean cooking, and even wet Maillard flavors 3–4× faster while trapping volatiles.",
    },
    analogy: {
      fa: "در قابلمهٔ باز، آب هرگز بالای ۱۰۰ درجه نمی‌رود؛ زودپز سقف دما را ۲۱ درجه بالا می‌برد و ۴ ساعت پخت را به ۴۵ دقیقه می‌رساند.",
      en: "Raising water's boiling ceiling by 21°C turns a 4-hour bone stock or bean stew into 45 minutes.",
    },
    inConversation: {
      fa: "«در پایان پخت گوشت در زودپز، بگذار فشار به‌صورت طبیعی (Natural Release) بخوابد تا مایعات داخل گوشت نجوشند و خشک نشوند.»",
      en: "“Always use natural pressure release for meats—quick-venting boils juices violently out of fibers.”",
    },
    related: ["Collagen Hydrolysis", "Stock", "Braising", "Botulism Safety"],
  },
  {
    term: "Induction vs Gas Heat",
    fa: "تفاوت اجاق القایی (اینداکشن) و گازی",
    category: "modernist-food-safety",
    definition: {
      fa: "اجاق القایی با میدان مغناطیسی، گرما را مستقیم داخل خود کف فلزی ظرف (فولاد یا چدن مغناطیسی) تولید می‌کند؛ بازده انرژی ~۸۵٪ (در برابر ~۴۰٪ گاز)، کنترل دمای آنی و ایمنی بیشتر دارد.",
      en: "Induction cooktops use electromagnetic fields to heat ferrous cookware directly (~85% efficiency vs ~40% gas), delivering instant heat-up, ultra-low simmer precision, and cooler kitchens.",
    },
    analogy: {
      fa: "گاز اول هوا و اطراف ظرف را گرم می‌کند، اما اینداکشن خود تابه را به منبع گرما تبدیل می‌کند.",
      en: "Gas heats the air around the pan; induction turns the pan itself into the heating element.",
    },
    inConversation: {
      fa: "«اگر آهنربا به کف قابلمه‌ات بچسبد، روی اجاق القایی کار می‌کند؛ مس و آلومینیوم خالص جواب نمی‌دهند.»",
      en: "“If a magnet sticks firmly to the base, it works on induction—cast iron and tri-ply steel shine.”",
    },
    related: ["Conduction", "Thermal Mass", "Simmering"],
  },
  {
    term: "Cast Iron & Carbon Steel Seasoning",
    fa: "آب‌بندی (سیزنینگ) چدن و فولاد کربنی",
    category: "modernist-food-safety",
    definition: {
      fa: "پلیمری‌شدن یک لایهٔ بسیار نازک روغن گیاهی در دمای نزدیک به نقطهٔ دود روی سطح چدن یا فولاد کربنی، که پوششی سیاه، ضدزنگ و به‌طور طبیعی نچسب و مقاوم در برابر حرارت‌های بسیار بالا می‌سازد.",
      en: "Polymerizing whisper-thin layers of oil near smoke point onto cast iron or carbon steel, forging a hard, dark, naturally nonstick, rust-proof surface that improves with use.",
    },
    analogy: {
      fa: "برعکس تفلون که با گذر زمان خراب می‌شود، سیزنینگ یک سپر زنده است که با هر بار پخت بهتر و قابل بازسازی است.",
      en: "Unlike disposable nonstick coatings, polymerized oil seasoning is self-healing and built to last generations.",
    },
    inConversation: {
      fa: "«راز سیزنینگ خوب این است که روغن را چنان با دستمال پاک کنی که انگار اصلاً روغنی نمانده؛ لایهٔ کلفت چسبناک می‌شود.»",
      en: "“Wipe oil off until the skillet looks almost dry before baking—thick oil turns gummy instead of glassy.”",
    },
    related: ["Smoke Point", "Thermal Mass", "Searing", "Wok Hei"],
  },
  {
    term: "Food Allergen Controls",
    fa: "مدیریت آلرژن‌های غذایی",
    category: "modernist-food-safety",
    definition: {
      fa: "شناسایی و جداسازی کامل ۸–۹ آلرژن اصلی (بادام‌زمینی، مغزها، شیر، تخم‌مرغ، گندم/گلوتن، سویا، ماهی، صدف، کنجد) در آماده‌سازی، زیرا برخلاف باکتری، حرارت پخت آلرژن‌ها را از بین نمی‌برد.",
      en: "Strict separation and labeling of major allergens (peanuts, tree nuts, dairy, egg, wheat, soy, fish, shellfish, sesame)—unlike bacteria, cooking heat does NOT destroy allergenic proteins.",
    },
    analogy: {
      fa: "پختن غذا باکتری را می‌کشد، اما حتی ذرهٔ بسیار ریز بادام‌زمینی روی تختهٔ شسته‌نشده برای فرد حساس خطرناک است.",
      en: "Heat kills microbes, not allergens—dedicated clean utensils and clear labels save lives.",
    },
    inConversation: {
      fa: "«برای مهمان حساس به گلوتن یا مغزها، تابهٔ کاملاً شسته و روغن تازه ضروری است.»",
      en: "“Never reuse frying oil or unwashed pans when preparing an allergen-free dish.”",
    },
    related: ["Cross-Contamination", "HACCP", "Gluten Network"],
  },
  {
    term: "Vacuum Sealing & Freeze Quality",
    fa: "وکیوم و جلوگیری از سوختگی فریزر",
    category: "modernist-food-safety",
    definition: {
      fa: "خارج‌کردن هوا از بسته قبل از انجماد برای جلوگیری از تصعید یخ سطحی (سوختگی فریزر / Freezer Burn)، اکسیدشدن چربی‌ها و حفظ بافت؛ همچنین انجماد سریع بلورهای یخ ریزتری می‌سازد که سلول غذا را پاره نمی‌کنند.",
      en: "Removing air before freezing prevents surface moisture sublimation (freezer burn) and rancid oxidation, while rapid freezing forms tiny ice crystals that protect cellular texture.",
    },
    analogy: {
      fa: "سوختگی فریزر یعنی خشک‌شدن سطح غذا در سرما؛ وکیوم مثل پالتوی کیپ، هم رطوبت را حفظ می‌کند هم بوی فریزر را راه نمی‌دهد.",
      en: "Freezer burn is actually freeze-dehydration—vacuum sealing locks moisture in and stale odors out.",
    },
    inConversation: {
      fa: "«مواد را قبل از وکیوم کاملاً سرد و در بسته‌های تخت فریز کن تا ظرف نیم ساعت منجمد شوند و هنگام یخ‌زدایی آب نیندازند.»",
      en: "“Flatten vacuum bags thin so meat freezes rapidly with minimal cell damage on thawing.”",
    },
    related: ["Crystallization Control", "Sous Vide", "Water Activity"],
  },
  {
    term: "Safe Thawing Methods",
    fa: "روش‌های ایمن یخ‌زدایی",
    category: "modernist-food-safety",
    definition: {
      fa: "سه روش استاندارد یخ‌زدایی بدون ورود به منطقهٔ خطر: در یخچال (بهترین)، غوطه‌ور در آب سردِ در حال تعویض (سریع و ایمن)، یا با مایکروویو در صورت پخت فوری — هرگز روی کابینت در دمای اتاق نگذارید.",
      en: "Three safe thawing methods: slowly in the fridge (best), sealed in cold water changed every 30 minutes, or microwave followed by immediate cooking—never thaw meat on the kitchen counter.",
    },
    analogy: {
      fa: "روی کابینت، لایهٔ بیرونی گوشت ساعت‌ها در ۲۵ درجه باکتری می‌سازد درحالی‌که مغزش هنوز سنگ یخ است.",
      en: "Countertop thawing leaves the exterior breeding bacteria for hours while the core stays frozen.",
    },
    inConversation: {
      fa: "«گذاشتن سینهٔ مرغ وکیوم‌شده روی سینی آلومینیومی در یخچال، سرعت یخ‌زدایی ایمن را دو برابر می‌کند.»",
      en: "“Thawing sealed meat on an aluminum sheet pan conducts cold out faster while keeping it safe.”",
    },
    related: ["Danger Zone", "Cross-Contamination", "Conduction", "HACCP"],
  },
  {
    term: "Smoking Gun & Aroma Capture",
    fa: "دوددهی سریع و کنترل عطر",
    category: "modernist-food-safety",
    spotlight: "niche",
    definition: {
      fa: "افزودن عطر ملایم دود سرد (چوب سیب، گیلاس، برگ چای) زیر سرپوش شیشه‌ای درست پیش از سرو برای لایه‌گذاری حسی بدون تغییر بافت یا پختن غذا.",
      en: "Infusing delicate cold wood or tea smoke under a glass cloche right before serving to layer aroma without heating or drying delicate foods.",
    },
    analogy: {
      fa: "پاشیدن یک نت عطری دودی روی کره، پنیر یا نوشیدنی در ۳۰ ثانیه، درست مثل عطر نهایی یک سرآشپز.",
      en: "A 30-second aromatic perfume finish for butter, tartare, or mocktails without touching the grill.",
    },
    inConversation: {
      fa: "«دود را همیشه سبک و کوتاه نگه دار؛ دود سنگین مثل خاکستر همهٔ عطرهای لطیف دیگر را می‌پوشاند.»",
      en: "“Use a brief whisper of applewood smoke—heavy smoke overwhelms delicate aromatics.”",
    },
    related: ["Hot vs Cold Smoking", "Retronasal Olfaction", "Char & Smoke Balance"],
  },
  {
    term: "Refractometer & Brix",
    fa: "رفراکتومتر و مقیاس بریکس (سنجش قند و عصاره)",
    category: "sensory-water-tea",
    spotlight: "niche",
    definition: {
      fa: "ابزار نوری که با اندازه‌گیری شکست نور در یک قطره مایع، درصد قند میوه و شربت (Brix) یا درصد مواد محلول قهوه (TDS) را دقیقاً نشان می‌دهد.",
      en: "An optical instrument measuring light refraction through a drop of liquid to quantify sugar percentage in fruit/syrups (Brix) or dissolved coffee solids (TDS).",
    },
    analogy: {
      fa: "عینک آزمایشگاهی باریستا و قناد؛ در دو ثانیه می‌گوید میوه چقدر شیرین است یا قهوه‌ات دقیقاً چند درصد عصاره‌گیری شده.",
      en: "A barista and pastry chef's optical gauge—turning a single drop into precise sweetness or extraction data.",
    },
    inConversation: {
      fa: "«در کاشت قهوهٔ تخصصی، کشاورز با رفراکتومتر بریکس گیلاس را بالای ۲۰٪ چک می‌کند و بعد دستور برداشت می‌دهد.»",
      en: "“Specialty coffee farms check cherry Brix above 20% with a refractometer before harvesting.”",
    },
    related: ["TDS in Coffee", "Extraction Yield", "Specialty Coffee", "Sugar Syrup Stages"],
  },
];
