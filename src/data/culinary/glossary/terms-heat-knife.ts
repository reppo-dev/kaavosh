/**
 * DATA FILE — Culinary Glossary Part 1: Heat, Cooking Methods & Knife Prep (37 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const heatAndKnifeTerms: GlossaryTerm[] = [
  {
    term: "Maillard Reaction",
    fa: "واکنش مایارد",
    category: "heat-methods",
    definition: {
      fa: "واکنش شیمیایی بین اسیدهای آمینه و قندهای احیاکننده در دمای حدود ۱۴۰ تا ۱۶۵ درجهٔ سانتی‌گراد که رنگ طلایی-قهوه‌ای و صدها ترکیب عطری پیچیده در سطح غذا می‌سازد.",
      en: "A chemical reaction between amino acids and reducing sugars around 140–165°C that builds golden-brown color and hundreds of complex savory aromas.",
    },
    analogy: {
      fa: "دلیل اینکه نان تست‌شده یا ته‌دیگ برشته ده‌ها برابر خوش‌عطرتر از نسخهٔ بخارپز آن است.",
      en: "Why toasted bread and seared steak taste exponentially richer than steamed versions.",
    },
    inConversation: {
      fa: "«قبل از سرخ‌کردن، سطح گوشت را با دستمال خشک کن تا واکنش مایارد سریع شروع شود.»",
      en: "“Pat the meat completely dry first so the Maillard reaction kicks in instead of steaming.”",
    },
    related: ["Caramelization", "Searing", "Fond", "Carryover Cooking"],
  },
  {
    term: "Caramelization",
    fa: "کاراملی‌شدن",
    category: "heat-methods",
    definition: {
      fa: "تجزیهٔ حرارتی صرفاً قندها (بدون نیاز به پروتئین) معمولاً در دمای بالای ۱۶۰ درجه که طعم‌های آجیلی، تلخ-شیرین و رنگ کهربایی تولید می‌کند.",
      en: "The thermal breakdown of sugars alone (no proteins required), usually above 160°C, producing nutty, bittersweet, amber flavors.",
    },
    analogy: {
      fa: "تبدیل شکر سفید بی‌عطر روی شعلهٔ ملایم به شربت طلایی معطر در سوهان یا پیاز داغ طلایی.",
      en: "Turning odorless white sugar in a pan into deep amber caramel with toasted notes.",
    },
    inConversation: {
      fa: "«برای کاراملی‌شدن واقعی پیاز حداقل ۳۵ دقیقه شعلهٔ ملایم لازم است، نه ۵ دقیقه تفت سریع.»",
      en: "“True onion caramelization takes 35–45 minutes over gentle heat, not five minutes on high.”",
    },
    related: ["Maillard Reaction", "Searing", "Sweating", "Deglazing"],
  },
  {
    term: "Conduction",
    fa: "انتقال حرارت رسانشی",
    category: "heat-methods",
    definition: {
      fa: "انتقال مستقیم گرما از طریق تماس فیزیکی دو سطح، مانند تماس کف ماهیتابهٔ چدنی داغ با سطح استیک.",
      en: "Direct heat transfer through physical contact, such as a hot cast-iron skillet touching the surface of a steak.",
    },
    analogy: {
      fa: "گرفتن یک فنجان چای داغ با دست؛ گرما مستقیم از دیواره به کف دست منتقل می‌شود.",
      en: "Holding a hot mug—heat flows straight from the ceramic into your palm.",
    },
    inConversation: {
      fa: "«چدن گرما را خوب ذخیره می‌کند و رسانش یکنواختی برای برشته‌کردن می‌دهد.»",
      en: "“Cast iron holds heat mass so conduction stays steady when cold food hits the pan.”",
    },
    related: ["Convection", "Radiation Heat", "Searing", "Wok Hei"],
  },
  {
    term: "Convection",
    fa: "انتقال حرارت همرفتی",
    category: "heat-methods",
    definition: {
      fa: "انتقال گرما از طریق گردش سیال (هوا، آب یا روغن) در اطراف غذا؛ فرهای فن‌دار با تسریع همرفت، پخت را سریع‌تر و یکنواخت‌تر می‌کنند.",
      en: "Heat transfer through circulating fluid (air, water, or oil) around food; fan ovens accelerate convection for faster, evener browning.",
    },
    analogy: {
      fa: "باد گرم سشوار که بسیار سریع‌تر از هوای ساکن یک اتاق گرم، رطوبت را خشک می‌کند.",
      en: "A hair dryer drying moisture far faster than standing in a still warm room.",
    },
    inConversation: {
      fa: "«در فر فن‌دار (کانوکشن) معمولاً دمای دستور را ۱۵ درجه کمتر تنظیم می‌کنیم.»",
      en: "“With convection fan on, drop the oven temperature by about 15°C so crusts don't over-brown.”",
    },
    related: ["Conduction", "Roasting", "Oven Spring", "Broiling"],
  },
  {
    term: "Radiation Heat",
    fa: "انتقال حرارت تابشی",
    category: "heat-methods",
    definition: {
      fa: "انتقال انرژی حرارتی با امواج فروسرخ بدون تماس مستقیم یا سیال میانی، مانند گرمای زغال گداخته یا المنت بالای فر.",
      en: "Heat transfer via infrared waves without direct contact or moving air, such as glowing charcoal embers or an overhead broiler.",
    },
    analogy: {
      fa: "گرمای خورشید روی پوست در یک روز سرد زمستانی؛ هوا سرد است اما تابش صورت را گرم می‌کند.",
      en: "Feeling the sun warm your face on a crisp winter morning even when the air is cold.",
    },
    inConversation: {
      fa: "«کباب کوبیده روی منقل بیشتر با حرارت تابشی زغال می‌پزد، نه هوای داغ.»",
      en: "“Charcoal grilling relies primarily on intense infrared radiation from glowing coals.”",
    },
    related: ["Conduction", "Broiling", "Smoke Point", "Searing"],
  },
  {
    term: "Searing",
    fa: "شوک حرارتی و برشته‌کردن سطح",
    category: "heat-methods",
    definition: {
      fa: "تفت‌دادن سریع سطح گوشت یا سبزیجات در دمای بسیار بالا برای ایجاد پوستهٔ طلایی و عطر مایارد، نه «حبس‌کردن آب گوشت» که یک باور نادرست قدیمی است.",
      en: "Browning food rapidly over very high heat to build a Maillard crust—contrary to myth, searing creates flavor rather than sealing in juices.",
    },
    analogy: {
      fa: "نقاشی‌کردن یک لایهٔ طعمی پررنگ روی بوم قبل از آنکه پخت آرام مغز غذا را کامل کند.",
      en: "Painting a bold flavor crust onto the outside before gentle heat finishes the interior.",
    },
    inConversation: {
      fa: "«اول گوشت خورشت را جداگانه سیر کن و بعد با پیاز و آب بار بگذار.»",
      en: "“Sear the stew beef in batches first so the pan never drops temperature and steams.”",
    },
    related: ["Maillard Reaction", "Fond", "Reverse Sear", "Braising"],
  },
  {
    term: "Reverse Sear",
    fa: "سیر معکوس",
    category: "heat-methods",
    definition: {
      fa: "پختن برش‌های ضخیم گوشت ابتدا در فر با دمای پایین تا رسیدن به دمای داخلی دلخواه، و سپس برشته‌کردن سریع روی تابهٔ بسیار داغ در پایان.",
      en: "Slowly roasting a thick cut in a low oven until near target internal temperature, then finishing with a blazing-hot pan sear.",
    },
    analogy: {
      fa: "اول سطح خشک و گرم می‌شود و مغز یکنواخت می‌پزد؛ بعد فقط در ۶۰ ثانیه پوستهٔ طلایی بسته می‌شود.",
      en: "Warming the interior evenly first dries the surface so the final 60-second sear crusts instantly.",
    },
    inConversation: {
      fa: "«برای استیک بالای ۴ سانتی‌متر، ریورس سیر کمترین نوار خاکستری دور گوشت را می‌دهد.»",
      en: "“Reverse searing a thick ribeye gives edge-to-edge pink with a razor-thin crust.”",
    },
    related: ["Searing", "Carryover Cooking", "Sous Vide", "Maillard Reaction"],
  },
  {
    term: "Sautéing",
    fa: "تفت‌دادن سریع (سوته)",
    category: "heat-methods",
    definition: {
      fa: "پختن تکه‌های کوچک غذا در مقدار کمی روغن روی حرارت نسبتاً بالا با حرکت مداوم تابه تا سریع برشته و ترد بمانند.",
      en: "Cooking small pieces of food quickly in a thin film of oil over medium-high heat with frequent tossing.",
    },
    analogy: {
      fa: "واژهٔ فرانسوی sauter یعنی «پریدن»؛ مواد مدام در تابه جابه‌جا می‌شوند تا نسوزند و بخارپز هم نشوند.",
      en: "From the French for 'to jump'—keeping pieces moving so every face browns without stewing.",
    },
    inConversation: {
      fa: "«قارچ‌ها را در تابهٔ پهن سوته کن تا آب نیندازند و لبه‌شان طلایی شود.»",
      en: "“Sauté the mushrooms in a wide skillet with plenty of room so moisture evaporates fast.”",
    },
    related: ["Sweating", "Searing", "Stir-Frying", "Wok Hei"],
  },
  {
    term: "Sweating",
    fa: "عرق‌انداختن آرام سبزیجات",
    category: "heat-methods",
    definition: {
      fa: "پختن آرام سبزیجات معطر (پیاز، کرفس، هویج) در چربی کم با شعلهٔ ملایم و کمی نمک برای نرم‌شدن و آزادسازی عطر بدون تغییر رنگ و قهوه‌ای‌شدن.",
      en: "Gently cooking aromatics in a little fat over low heat with a pinch of salt to soften them and release moisture without browning.",
    },
    analogy: {
      fa: "نرم‌کردن آرام پیاز تا شیشه‌ای و شیرین شود، پیش از آنکه اصلاً به مرحلهٔ سرخ‌شدن برسد.",
      en: "Coaxing sweetness out of translucent onions before any browning begins.",
    },
    inConversation: {
      fa: "«پیاز و سیر ریزوتو را فقط عرق بینداز؛ نباید رنگ بگیرند.»",
      en: "“Sweat the shallots gently until translucent—don't let them take on color.”",
    },
    related: ["Mirepoix", "Sautéing", "Caramelization", "Sofrito"],
  },
  {
    term: "Braising",
    fa: "آرام‌پز ترکیبی (بریزینگ)",
    category: "heat-methods",
    definition: {
      fa: "تکنیک دو مرحله‌ای: ابتدا برشته‌کردن تکه‌های بزرگ گوشت سفت در حرارت بالا، سپس پخت طولانی با درِ بسته در مایع اندک تا کلاژن به ژلاتین تبدیل شود.",
      en: "A two-step method: searing tough cuts at high heat, then slowly simmering partially submerged in a covered pot until collagen melts into gelatin.",
    },
    analogy: {
      fa: "پختن ماهیچه یا گردن با پیازداغ و کمی عصاره روی شعلهٔ شمعی تا با چنگال از هم باز شود.",
      en: "Turning tough chuck or lamb shank into fork-tender richness with gentle moist heat.",
    },
    inConversation: {
      fa: "«برای ماهیچه و دنده، بریزینگ با حرارت ۹۰ تا ۹۵ درجه بهتر از قل‌زدن شدید است.»",
      en: "“Braise short ribs at a bare simmer—hard boiling squeezes the meat fibers dry.”",
    },
    related: ["Stewing", "Collagen Hydrolysis", "Searing", "Simmering"],
  },
  {
    term: "Stewing",
    fa: "خورشت‌پزی (غوطه‌ور در مایع)",
    category: "heat-methods",
    definition: {
      fa: "پخت آرام تکه‌های کوچک و هم‌اندازهٔ گوشت و سبزیجات به‌طور کامل غوطه‌ور در مایع طعمدار تا سسی غلیظ و یکپارچه شکل بگیرد.",
      en: "Slowly simmering uniform bite-sized pieces completely submerged in flavorful liquid to create a unified sauce.",
    },
    analogy: {
      fa: "همهٔ خورشت‌های اصیل ایرانی مانند قورمه‌سبزی و قیمه که مواد ریز با هم جا می‌افتند.",
      en: "Like a classic slow-simmered stew where every cube shares the same rich gravy.",
    },
    inConversation: {
      fa: "«تفاوت استو با بریز این است که در استو مواد ریزترند و کاملاً زیر مایع قرار می‌گیرند.»",
      en: "“Stewing uses smaller pieces fully submerged, while braising uses larger cuts partially submerged.”",
    },
    related: ["Braising", "Simmering", "Collagen Hydrolysis", "Khoresh"],
  },
  {
    term: "Blanching",
    fa: "بلانچ‌کردن (جوشاندن کوتاه)",
    category: "heat-methods",
    definition: {
      fa: "انداختن کوتاه سبزیجات در آب جوش بسیار نمکی (۳۰ ثانیه تا چند دقیقه) برای تثبیت رنگ سبز روشن، غیرفعال‌کردن آنزیم‌ها یا پوست‌گیری آسان گوجه‌فرنگی.",
      en: "Briefly plunging vegetables into heavily salted boiling water to lock bright green color, deactivate enzymes, or loosen skins.",
    },
    analogy: {
      fa: "یک حمام سریع آب جوش که سبزی را زنده و ترد نگه می‌دارد، نه پخت کامل تا له‌شدن.",
      en: "A quick hot-water flash that brightens green beans without cooking them mushy.",
    },
    inConversation: {
      fa: "«لوبیاسبز را ۲ دقیقه بلانچ کن و بلافاصله شوک یخ بده تا زمردی بماند.»",
      en: "“Blanch the green beans for two minutes, then shock them in ice water to lock the color.”",
    },
    related: ["Shocking", "Poaching", "Simmering", "Enzymatic Browning"],
  },
  {
    term: "Shocking",
    fa: "شوک یخ",
    category: "heat-methods",
    definition: {
      fa: "انتقال فوری غذای بلانچ‌شده یا آب‌پزشده به ظرف آب و یخ برای توقف لحظه‌ای پخت باقی‌مانده و حفظ رنگ و بافت ترد.",
      en: "Immediately plunging hot blanched food into an ice bath to halt carryover cooking and preserve crisp texture and bright color.",
    },
    analogy: {
      fa: "کشیدن ترمز دستیِ پخت درست در ثانیه‌ای که سبزی به بهترین بافت رسیده است.",
      en: "Pulling the emergency brake on heat the exact second vegetables turn crisp-tender.",
    },
    inConversation: {
      fa: "«بدون شوک یخ، گرمای داخلی ریحان باعث می‌شود سس پستو تیره و کدر شود.»",
      en: "“Without shocking blanched basil in ice water, chlorophyll degrades and pesto turns dull.”",
    },
    related: ["Blanching", "Carryover Cooking", "Poaching"],
  },
  {
    term: "Poaching",
    fa: "آرام‌پخت در مایع زیر جوش (پوچینگ)",
    category: "heat-methods",
    definition: {
      fa: "پختن مواد لطیف مانند تخم‌مرغ، ماهی یا گلابی در مایعی با دمای حدود ۷۰ تا ۸۲ درجهٔ سانتی‌گراد که هیچ حباب جوشان ندارد.",
      en: "Gently cooking delicate foods like eggs, fish, or pears submerged in liquid at 70–82°C with zero vigorous bubbles.",
    },
    analogy: {
      fa: "وان آب گرم آرام به‌جای آبشار جوشان؛ پروتئین‌های ظریف بدون لاستیکی‌شدن سفت می‌شوند.",
      en: "A calm warm bath instead of a violent boil, keeping delicate proteins silky.",
    },
    inConversation: {
      fa: "«ماهی سالمون را در روغن زیتون ۷۵ درجه پوچ کن تا بافتش مثل کره نرم بماند.»",
      en: "“Oil-poach the salmon at 75°C so it stays buttery instead of squeezing out albumin.”",
    },
    related: ["Simmering", "Denaturation", "Confit", "Sous Vide"],
  },
  {
    term: "Simmering",
    fa: "قل‌زدن بسیار ملایم (سیمر)",
    category: "heat-methods",
    definition: {
      fa: "پختن مایعات در دمای حدود ۸۵ تا ۹۵ درجهٔ سانتی‌گراد که فقط حباب‌های ریز و آرام به سطح می‌آیند؛ کلید عصاره‌های شفاف و خورشت‌های جاافتاده.",
      en: "Cooking liquid between 85–95°C where tiny lazy bubbles barely break the surface—essential for clear stocks and tender stews.",
    },
    analogy: {
      fa: "همان «شعلهٔ شمعی» آشپزی ایرانی که اجازه می‌دهد طعم‌ها آرام ترکیب شوند و چربی به هم نخورد.",
      en: "A whisper of heat where bubbles rise gently instead of churning fat into cloudy broth.",
    },
    inConversation: {
      fa: "«استاک مرغ نباید قل شدید بزند؛ روی سیمر بگذار تا شفاف و طلایی بماند.»",
      en: "“Never hard-boil chicken stock—hold a gentle simmer so it stays crystal clear.”",
    },
    related: ["Stock", "Braising", "Stewing", "Poaching"],
  },
  {
    term: "Roasting",
    fa: "رُست‌کردن / تنوری‌کردن",
    category: "heat-methods",
    definition: {
      fa: "پختن غذا با حرارت خشک و فراگیر داخل فر (معمولاً ۱۸۰ تا ۲۳۰ درجه) برای طلایی‌شدن سطح و تغلیظ طعم از طریق تبخیر آب.",
      en: "Cooking uncovered in dry oven heat (typically 180–230°C) to evaporate moisture, concentrate flavor, and brown surfaces.",
    },
    analogy: {
      fa: "وقتی گل‌کلم یا هویج در فر داغ لبه‌هایش کاراملی می‌شود و طعمی شبیه مغزهای برشته پیدا می‌کند.",
      en: "How high oven heat turns bland cauliflower into sweet, nutty, caramelized florets.",
    },
    inConversation: {
      fa: "«سینی فر را شلوغ نکن؛ فاصله بین سبزیجات شرط رُست‌شدن به‌جای بخارپز شدن است.»",
      en: "“Spread vegetables in a single spaced layer so they roast instead of steaming.”",
    },
    related: ["Convection", "Maillard Reaction", "Caramelization", "Broiling"],
  },
  {
    term: "Broiling",
    fa: "گریل از بالا (برویل)",
    category: "heat-methods",
    definition: {
      fa: "استفاده از حرارت تابشی شدید المنت بالایی فر (۲۶۰+ درجه) در فاصلهٔ کم برای برشته‌کردن سریع سطح، آب‌کردن پنیر یا کبابی‌کردن فلفل.",
      en: "Exposing food to intense overhead radiant heat (260°C+) from the top oven element for rapid charring or bubbling crusts.",
    },
    analogy: {
      fa: "مثل یک منقل وارونه که از سقف فر به سطح غذا می‌تابد.",
      en: "An upside-down charcoal grill blasting radiant heat downward from the oven ceiling.",
    },
    inConversation: {
      fa: "«۲ دقیقهٔ آخر لازانیا را زیر برویل بگذار تا پنیر لکه‌های طلایی بگیرد، اما چشم ازش برندار.»",
      en: "“Slide the gratin under the broiler for two minutes—watch closely because it chars fast.”",
    },
    related: ["Radiation Heat", "Roasting", "Searing"],
  },
  {
    term: "Confit",
    fa: "کنفی (آرام‌پخت در چربی)",
    category: "heat-methods",
    definition: {
      fa: "پختن بسیار آرام گوشت (به‌ویژه ران اردک) یا سبزیجات (سیر، گوجه‌گیلاسی) کاملاً غوطه‌ور در چربی با دمای پایین (۸۵ تا ۹۵ درجه) تا نرم و معطر شوند.",
      en: "Slowly cooking salted meat or aromatics completely submerged in fat at low temperature (85–95°C) until meltingly tender.",
    },
    analogy: {
      fa: "سیر کنفی که پس از یک ساعت پخت آرام در روغن زیتون ملایم، مثل کره روی نان مالیده می‌شود.",
      en: "Garlic cloves simmered gently in olive oil until they spread like sweet butter.",
    },
    inConversation: {
      fa: "«چون روغن نقطهٔ جوش ندارد، کنفی دمای ثابتی زیر ۱۰۰ درجه نگه می‌دارد و گوشت را خشک نمی‌کند.»",
      en: "“Confit uses gentle fat immersion to tenderize duck legs while keeping moisture locked in.”",
    },
    related: ["Poaching", "Braising", "Curing", "Botulism Safety"],
  },
  {
    term: "Stir-Frying",
    fa: "تفت پرحرارت در ووک",
    category: "heat-methods",
    definition: {
      fa: "تکنیک چینی پخت فوق‌سریع مواد هم‌اندازه در تابهٔ ووک بسیار داغ با روغن کم و هم‌زدن پیوسته تا بافت ترد بماند.",
      en: "Rapid Chinese high-heat cooking of evenly sliced ingredients in a blazing-hot wok with constant motion.",
    },
    analogy: {
      fa: "دوی سرعت در آشپزی؛ تمام کار از آماده‌سازی کامل قبل از روشن‌شدن شعله (Mise en Place) می‌گذرد.",
      en: "Sprinting at the stove—everything must be prepped beforehand because cooking takes 90 seconds.",
    },
    inConversation: {
      fa: "«در استیرفرای، گوشت و سبزیجات را به نوبت تفت بده و آخر کار با سس ترکیب کن.»",
      en: "“Cook aromatics, protein, and greens in quick stages so the wok never loses blazing heat.”",
    },
    related: ["Wok Hei", "Mise en Place", "Smoke Point", "Sautéing"],
  },
  {
    term: "Wok Hei",
    fa: "وُک هی (نَفَس ووک)",
    category: "heat-methods",
    definition: {
      fa: "عطر دودی-برشتهٔ منحصربه‌فردی که در استیرفرای پرحرارت بر اثر کاراملی‌شدن، واکنش مایارد و سوختن لحظه‌ای قطرات ریز روغن در هوای بالای ووک شکل می‌گیرد.",
      en: "Literally 'breath of the wok'—the complex smoky-seared aroma created when micro-droplets of oil vaporize and singe over extreme wok heat.",
    },
    analogy: {
      fa: "همان راز طعم رستورانی نودل و برنج سرخ‌شده که با شعلهٔ ملایم خانگی به دست نمی‌آید.",
      en: "The unmistakable smoky restaurant signature in fried rice that low-heat skillets can't mimic.",
    },
    inConversation: {
      fa: "«برای رسیدن به وُک هی در خانه، مواد را در دسته‌های کوچک داخل ووک فولادی داغ تفت بده.»",
      en: "“To coax real wok hei at home, use carbon steel and cook tiny batches at maximum heat.”",
    },
    related: ["Stir-Frying", "Maillard Reaction", "Smoke Point", "Conduction"],
  },
  {
    term: "Carryover Cooking",
    fa: "پختِ پس‌ماند (ادامهٔ پخت پس از برداشتن از حرارت)",
    category: "heat-methods",
    definition: {
      fa: "ادامهٔ بالارفتن دمای مرکز غذا (معمولاً ۳ تا ۷ درجه) پس از برداشتن آن از روی حرارت، چون گرمای لایهٔ بیرونی همچنان به مرکز منتقل می‌شود.",
      en: "The continued rise in internal temperature (often 3–7°C) after removing food from heat as outer heat migrates inward.",
    },
    analogy: {
      fa: "ترمزگرفتن دوچرخه؛ حتی بعد از رهاکردن پدال، چند متر جلوتر می‌رود.",
      en: "Coasting on a bike after you stop pedaling—heat momentum carries the center higher.",
    },
    inConversation: {
      fa: "«استیک را ۵ درجه پایین‌تر از دمای هدف بردار تا با پخت پس‌ماند دقیقاً مدیوم-رِیر شود.»",
      en: "“Pull the roast 5°C below target so carryover cooking lands it right on the mark.”",
    },
    related: ["Resting Meat", "Reverse Sear", "Thermal Mass", "Searing"],
  },
  {
    term: "Resting Meat",
    fa: "استراحت‌دادن گوشت",
    category: "heat-methods",
    definition: {
      fa: "صبرکردن ۵ تا ۱۵ دقیقه پس از پخت گوشت پیش از برش‌زدن تا رشته‌های منقبض‌شده کمی آرام شوند و عصارهٔ غلیظ‌شده با دمای متعادل‌تر داخل گوشت بماند.",
      en: "Waiting 5–15 minutes after cooking meat before slicing so muscle fibers relax slightly and juices thicken instead of flooding the cutting board.",
    },
    analogy: {
      fa: "بازنکردن بطری نوشابهٔ تکان‌خورده در همان ثانیه؛ کمی صبر کنی همه‌چیز سر جایش می‌ماند.",
      en: "Letting a shaken bottle settle before opening so everything stays inside.",
    },
    inConversation: {
      fa: "«اگر استیک را بلافاصله ببُری، نیمی از آب خوش‌طعمش روی تخته می‌ریزد.»",
      en: "“Slice a steak too soon and half its juices spill onto the board instead of staying in the bite.”",
    },
    related: ["Carryover Cooking", "Denaturation", "Searing", "Reverse Sear"],
  },
  {
    term: "Smoke Point",
    fa: "نقطهٔ دود روغن",
    category: "heat-methods",
    definition: {
      fa: "دمایی که در آن یک روغن یا چربی شروع به تجزیهٔ حرارتی و تولید دود آبی‌رنگ و ترکیبات تلخ و اکسیدشده می‌کند.",
      en: "The temperature at which an oil or fat begins to break down thermally, emitting visible smoke and acrid off-flavors.",
    },
    analogy: {
      fa: "خط قرمز دور موتور؛ هر روغن برای یک محدودهٔ سرعت و حرارت طراحی شده است.",
      en: "The engine redline—each cooking oil has a safe heat ceiling before it scorches.",
    },
    inConversation: {
      fa: "«برای سیرکردن با حرارت خیلی بالا از روغن آووکادو یا روغن تصفیه‌شده استفاده کن، نه کرهٔ خالص.»",
      en: "“Use refined avocado or grapeseed oil for high-heat searing—whole butter's milk solids burn fast.”",
    },
    related: ["Clarified Butter", "Searing", "Stir-Frying", "Wok Hei"],
  },
  {
    term: "Thermal Mass",
    fa: "جرم حرارتی (ظرفیت ذخیرهٔ گرما)",
    category: "heat-methods",
    definition: {
      fa: "توانایی یک تابه یا سنگ پیتزا در ذخیرهٔ مقدار زیادی انرژی گرمایی به‌طوری‌که با ورود غذای سرد، دمایش ناگهان افت نکند.",
      en: "A pan or baking steel's ability to store abundant heat energy so its temperature doesn't plummet when cold food hits it.",
    },
    analogy: {
      fa: "تفاوت برخورد یک سنگریزه با یک قطار در حال حرکت در برابر یک دوچرخه؛ تابهٔ ضخیم افت دما نمی‌دهد.",
      en: "A heavy cast-iron skillet acts like a flywheel—cold steak barely slows its heat down.",
    },
    inConversation: {
      fa: "«سنگ پیتزا یا فولاد پخت به دلیل جرم حرارتی بالا، کف نان را در چند دقیقه ترد می‌کند.»",
      en: "“A heavy baking steel has huge thermal mass, giving instant oven spring and crisp pizza crusts.”",
    },
    related: ["Conduction", "Oven Spring", "Searing", "Carryover Cooking"],
  },
  {
    term: "Deglazing",
    fa: "دی‌گلیزکردن (حل‌کردن ته‌تابه)",
    category: "heat-methods",
    definition: {
      fa: "ریختن مایع (عصاره، آب، آبغوره یا سرکه) داخل تابهٔ داغ پس از تفت‌دادن و تراشیدن تکه‌های برشتهٔ کف تابه (فوند) برای ساخت پایهٔ سس.",
      en: "Pouring liquid into a hot pan after browning and scraping up the caramelized bits (fond) to form a deeply flavorful sauce base.",
    },
    analogy: {
      fa: "برداشتن گنج طعمیِ چسبیده به کف تابه قبل از آنکه بسوزد یا در سینک شسته شود.",
      en: "Unlocking the flavor gold stuck to the pan floor instead of leaving it for the dishwasher.",
    },
    inConversation: {
      fa: "«وقتی کف تابه طلایی شد، نصف پیمانه استاک بریز و با قاشق چوبی دی‌گلیز کن.»",
      en: "“Splash in half a cup of stock and scrape the brown bits to deglaze the pan.”",
    },
    related: ["Fond", "Pan Sauce", "Reduction", "Maillard Reaction"],
  },
  {
    term: "Fond",
    fa: "فوند (ته‌گرفتگی طلاییِ طعمی)",
    category: "heat-methods",
    definition: {
      fa: "لایه‌های قهوه‌ای-طلایی سرشار از ترکیبات مایارد و کاراملی که پس از تفت‌دادن گوشت یا سبزیجات به کف تابهٔ استیل یا چدن می‌چسبند.",
      en: "The deeply browned, flavor-packed proteins and sugars left clinging to a skillet after searing meat or vegetables.",
    },
    analogy: {
      fa: "طلای خالص آشپزخانه؛ تا وقتی قهوه‌ای شکلاتی است گنج است و وقتی سیاه شود سوخته است.",
      en: "Liquid flavor gold in solid form—mahogany brown is perfection, black is burnt.",
    },
    inConversation: {
      fa: "«تابهٔ نچسب فوند نمی‌سازد؛ برای سس تابه‌ای، استیل ضدزنگ بهترین فوند را می‌دهد.»",
      en: "“Stainless steel builds rich fond for pan sauces, whereas nonstick releases before it forms.”",
    },
    related: ["Deglazing", "Pan Sauce", "Maillard Reaction", "Searing"],
  },
  {
    term: "Mise en Place",
    fa: "میزان‌پلاس (چیدمان پیش از پخت)",
    category: "knife-prep",
    definition: {
      fa: "فلسفه و نظم حرفه‌ای آشپزخانه: شستن، خردکردن، وزن‌کردن و چیدن تمام مواد و ابزارها قبل از روشن‌کردن شعله.",
      en: "Literally 'everything in its place'—washing, chopping, weighing, and staging all ingredients and tools before turning on the heat.",
    },
    analogy: {
      fa: "چیدن سینی ابزار جراحی پیش از عمل تا وسط کار با تابهٔ داغ دنبال نمک یا چاقو نگردی.",
      en: "A cockpit pre-flight check so nothing burns while you scramble for garlic.",
    },
    inConversation: {
      fa: "«۱۰ دقیقه میزان‌پلاس کل استرس آشپزی سریع را از بین می‌برد.»",
      en: "“Ten minutes of calm mise en place eliminates chaos once the pan gets hot.”",
    },
    related: ["Stir-Frying", "Brunoise", "Mirepoix", "Pinch Grip"],
  },
  {
    term: "Pinch Grip",
    fa: "گرفتن چاقو به روش پینچ",
    category: "knife-prep",
    definition: {
      fa: "گرفتن چاقوی سرآشپز با قراردادن شست و انگشت اشاره روی دو طرف تیغه (جلوی دسته) و حلقه کردن سه انگشت دیگر دور دسته برای کنترل و تعادل حداکثری.",
      en: "Holding a chef's knife by pinching the blade just ahead of the bolster with thumb and index finger while wrapping the remaining fingers around the handle.",
    },
    analogy: {
      fa: "مثل گرفتن قلم‌مو نزدیک به نوک به‌جای انتهای چوب؛ لرزش حذف می‌شود و دقت چند برابر می‌گردد.",
      en: "Choking up on a paintbrush for crisp precision instead of waving it from the tail end.",
    },
    inConversation: {
      fa: "«با پینچ گریپ دیگر مچ دستت خسته نمی‌شود و تیغه به چپ و راست کج نمی‌رود.»",
      en: "“Switch to a pinch grip—the blade balances at your thumb instead of wobbling.”",
    },
    related: ["Claw Grip", "Mise en Place", "Honing vs Sharpening", "Julienne"],
  },
  {
    term: "Claw Grip",
    fa: "حالت پنجه برای دست نگه‌دارنده",
    category: "knife-prep",
    definition: {
      fa: "خم‌کردن نوک انگشتان دستِ نگه‌دارندهٔ مادهٔ غذایی به سمت داخل و تکیه‌دادن پهلوی تیغهٔ چاقو به بند دوم انگشتان برای برش ایمن و یکنواخت.",
      en: "Curling the fingertips of your guiding hand inward so the flat side of the knife glides safely against your knuckles.",
    },
    analogy: {
      fa: "استفاده از بند انگشت به‌عنوان خط‌کش محافظ تا نوک انگشت هرگز زیر لبهٔ چاقو نرود.",
      en: "Turning your knuckles into a built-in fence that guides the blade away from fingertips.",
    },
    inConversation: {
      fa: "«سرعت خردکردن از تندتکان‌دادن چاقو نیست، از عادت‌کردن به دست پنجه‌ای می‌آید.»",
      en: "“Speed comes safely once the claw grip becomes automatic muscle memory.”",
    },
    related: ["Pinch Grip", "Julienne", "Brunoise", "Chiffonade"],
  },
  {
    term: "Julienne",
    fa: "برش خلالی (ژولین)",
    category: "knife-prep",
    definition: {
      fa: "برش چوب‌کبریتی بسیار منظم سبزیجات با ضخامت حدود ۲ تا ۳ میلی‌متر و طول ۴ تا ۵ سانتی‌متر برای پخت هم‌زمان و یکنواخت.",
      en: "Cutting vegetables into uniform matchsticks roughly 2–3 mm thick and 4–5 cm long so they cook evenly and look crisp.",
    },
    analogy: {
      fa: "تراشیدن خلال هویج یا پوست پرتقالِ مرصع‌پلو به‌اندازهٔ چوب‌کبریت‌های یکدست.",
      en: "Turning carrots or bell peppers into identical slender matchsticks.",
    },
    inConversation: {
      fa: "«هویج و کدو را ژولین کن تا در کمتر از ۲ دقیقه داخل ووک نرم و ترد شوند.»",
      en: "“Julienne the carrots first—thin matchsticks stir-fry cleanly in under two minutes.”",
    },
    related: ["Brunoise", "Batonnet", "Claw Grip", "Stir-Frying"],
  },
  {
    term: "Brunoise",
    fa: "برش نگینی بسیار ریز (برونواز)",
    category: "knife-prep",
    definition: {
      fa: "خردکردن مکعبی بسیار ظریف (حدود ۲ تا ۳ میلی‌متر) که با برش عرضی روی رشته‌های ژولین به دست می‌آید.",
      en: "A ultra-fine uniform dice (about 2–3 mm cubes) made by cross-cutting julienne strips.",
    },
    analogy: {
      fa: "نگین‌های ریز و هم‌اندازهٔ هویج و کرفس که در سس یا سوپ شفاف مثل جواهر دیده می‌شوند.",
      en: "Tiny confetti-sized cubes that melt evenly into sauces or garnish clear consommé.",
    },
    inConversation: {
      fa: "«پیازچه و هویج را برونواز کن تا در سس سرکه‌ای یکنواخت پخش شوند.»",
      en: "“Cut the shallots into a fine brunoise so they dissolve gently into the vinaigrette.”",
    },
    related: ["Julienne", "Batonnet", "Mise en Place", "Mirepoix"],
  },
  {
    term: "Batonnet",
    fa: "برش چوبی متوسط (باتونه)",
    category: "knife-prep",
    definition: {
      fa: "برش مستطیلی منظم حدود ۶ میلی‌متر در ۶ میلی‌متر به طول ۵ تا ۶ سانتی‌متر؛ پایهٔ کلاسیک سیب‌زمینی سرخ‌کرده و مکعب‌های متوسط.",
      en: "A uniform rectangular stick cut about 6 mm × 6 mm × 5–6 cm—the classic French-fry shape and starting point for medium dice.",
    },
    analogy: {
      fa: "نسخهٔ ضخیم‌تر ژولین، درست به ابعاد یک تکه سیب‌زمینی سرخ‌کردهٔ استاندارد.",
      en: "A sturdier cousin of julienne—exact classic French-fry proportions.",
    },
    inConversation: {
      fa: "«برای سیب‌زمینی دوپخت، ابتدا برش باتونهٔ یکنواخت بزن تا همه هم‌زمان طلایی شوند.»",
      en: "“Cut the potatoes into even batonnets so thin pieces don't burn while thick ones stay raw.”",
    },
    related: ["Julienne", "Brunoise", "Claw Grip"],
  },
  {
    term: "Chiffonade",
    fa: "برش نواری ظریف سبزی برگی (شیفوناد)",
    category: "knife-prep",
    definition: {
      fa: "روی هم چیدن برگ‌های لطیف (مثل ریحان یا نعناع)، لوله‌کردن آرام و برش عرضی بسیار نازک بدون له‌کردن و سیاه‌شدن برگ.",
      en: "Stacking tender leafy herbs (like basil or mint), rolling them gently like a cigar, and slicing fine ribbons without bruising.",
    },
    analogy: {
      fa: "مثل رول‌کردن برگ‌های ریحان و بریدن روبان‌های سبز نازک با یک حرکت نرم کشویی چاقو.",
      en: "Rolling herb leaves into a loose cigar to slice feathery green ribbons.",
    },
    inConversation: {
      fa: "«ریحان را با چاقوی تیز شیفوناد کن؛ فشار چاقوی کند لبه‌ها را سیاه می‌کند.»",
      en: "“Use a sharp slicing motion for chiffonade so basil doesn't bruise and turn black.”",
    },
    related: ["Enzymatic Browning", "Claw Grip", "Honing vs Sharpening"],
  },
  {
    term: "Honing vs Sharpening",
    fa: "ترازکردن لبه (مسقل) در برابر تیزکردن (سنگ‌زنی)",
    category: "knife-prep",
    definition: {
      fa: "مسقل‌زدن (Honing) صرفاً لبهٔ خمیدهٔ میکروسکوپی تیغه را صاف می‌کند (قبل از هر کار)، اما تیزکردن (Sharpening) روی سنگ چاقوتیزکنی لایهٔ نازکی از فولاد را می‌ساید تا لبهٔ نو بسازد.",
      en: "Honing realigns a microscopically rolled edge (frequently), whereas sharpening grinds away steel on a whetstone to forge a brand-new edge (periodically).",
    },
    analogy: {
      fa: "مسقل مثل شانه‌زدن موهای به‌هم‌ریخته است و سنگ‌زدن مثل کوتاه‌کردن و مدل‌دادن دوباره.",
      en: "Honing straightens a bent edge like combing hair; whetstone sharpening cuts a fresh edge.",
    },
    inConversation: {
      fa: "«اگر چاقو بعد از مسقل‌زدن هنوز گوجه‌فرنگی را له می‌کند، وقت سنگ تیزکردن رسیده است.»",
      en: "“If honing no longer restores clean tomato slices, it's time for the whetstone.”",
    },
    related: ["Pinch Grip", "Chiffonade", "Mise en Place"],
  },
  {
    term: "Mirepoix",
    fa: "میرپوآ (سه‌گانهٔ معطر فرانسوی)",
    category: "knife-prep",
    definition: {
      fa: "پایهٔ عطری کلاسیک فرانسوی شامل ۲ قسمت پیاز، ۱ قسمت هویج و ۱ قسمت کرفس که به‌آرامی در کره یا روغن تفت می‌خورد تا ستون طعم سوپ و سس شود.",
      en: "The classic French aromatic base of 2 parts onion, 1 part carrot, and 1 part celery, cooked gently to underpin stocks, soups, and braises.",
    },
    analogy: {
      fa: "مثل «پیازداغ و زردچوبه» در آشپزی ایرانی؛ شالودهٔ پنهانی که طعم غذا را سه‌بعدی می‌کند.",
      en: "The hidden bassline of French cooking that gives soups and braises resonant depth.",
    },
    inConversation: {
      fa: "«قبل از ریختن استاک، میرپوآ را ۱۰ دقیقه با شعلهٔ ملایم نرم کن.»",
      en: "“Sweat the mirepoix slowly before adding wine and stock.”",
    },
    related: ["Sofrito", "Sweating", "Stock", "Bouquet Garni"],
  },
  {
    term: "Sofrito",
    fa: "سوفریتو (پایهٔ معطر مدیترانه‌ای و لاتین)",
    category: "knife-prep",
    definition: {
      fa: "پایهٔ طعمی آرام‌پزشده در روغن زیتون شامل پیاز، سیر، فلفل و گوجه‌فرنگی (یا سبزیجات معطر محلی) که ستون خورشت‌ها و برنج‌های اسپانیایی، ایتالیایی و کارائیبی است.",
      en: "A slowly cooked aromatic base in olive oil—typically onion, garlic, pepper, and tomato—anchoring Spanish, Italian, and Latin American dishes.",
    },
    analogy: {
      fa: "همتای آفتابی و گوجه‌دارِ میرپوآ که به پائیا و خورشت‌ها جان می‌دهد.",
      en: "The sun-drenched Mediterranean and Latin counterpart to French mirepoix.",
    },
    inConversation: {
      fa: "«راز عطر پائیا، صبر برای تغلیظ سوفریتو تا جایی است که روغن جدا بیفتد.»",
      en: "“Cook the sofrito down until jammy and the olive oil separates before adding rice.”",
    },
    related: ["Mirepoix", "Sweating", "Caramelization", "Blooming Spices"],
  },
  {
    term: "Bouquet Garni",
    fa: "بوکه گارنی (دستهٔ سبزیجات معطر)",
    category: "knife-prep",
    definition: {
      fa: "دستهٔ بسته‌شدهٔ گیاهان معطر (معمولاً ساقهٔ جعفری، آویشن و برگ بو) که هنگام پخت داخل سوپ یا خورشت انداخته و در پایان به‌راحتی خارج می‌شود.",
      en: "A tied bundle of fresh herbs (classically parsley stems, thyme, and bay leaf) simmered in stocks or stews and removed cleanly before serving.",
    },
    analogy: {
      fa: "تی‌بگِ گیاهی برای قابلمه؛ تمام عطرش را می‌دهد بی‌آنکه ساقه‌های سفت در بشقاب بماند.",
      en: "An herbal tea bag for your stockpot—infuses aroma cleanly and lifts right out.",
    },
    inConversation: {
      fa: "«ساقه‌های جعفری را دور نریز؛ با برگ بو و آویشن ببند و بوکه گارنی بساز.»",
      en: "“Tie parsley stems with thyme and bay leaf into a bouquet garni for the braise.”",
    },
    related: ["Mirepoix", "Stock", "Braising", "Simmering"],
  },
];
