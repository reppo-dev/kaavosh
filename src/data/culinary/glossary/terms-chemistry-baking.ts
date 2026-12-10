/**
 * DATA FILE — Culinary Glossary Part 3: Food Chemistry, Baking, Sourdough & Pastry (38 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const chemistryAndBakingTerms: GlossaryTerm[] = [
  {
    term: "Denaturation",
    fa: "دناتوره‌شدن پروتئین (بازشدن ساختار)",
    category: "food-chemistry",
    definition: {
      fa: "بازشدن رشته‌های پیچ‌خوردهٔ پروتئین بر اثر گرما، اسید (مثل آبلیمو در سویچه)، نمک یا هم‌زدن مکانیکی که پیش‌نیاز تغییر بافت و بستن غذاست.",
      en: "The unfolding of coiled protein chains triggered by heat, acid (as in ceviche), salt, or whisking—the first step in cooking eggs, meat, or meringue.",
    },
    analogy: {
      fa: "مثل بازشدن کلاف‌های نخ به‌هم‌پیچیده؛ بعد از بازشدن، رشته‌ها به هم گره می‌خورند و سفیدهٔ شفاف تخم‌مرغ سفید و سفت می‌شود.",
      en: "Unwinding tightly coiled yarn balls so the strands can tangle into a firm net.",
    },
    inConversation: {
      fa: "«سفیدهٔ تخم‌مرغ در ۶۲ درجه و زرده در ۶۸ درجه دناتوره و منعقد می‌شود؛ دلیل عسلی‌شدن همین تفاوت ۶ درجه‌ای است.»",
      en: "“Egg whites set around 62°C while yolks thicken near 68°C—that narrow gap gives runny yolks.”",
    },
    related: ["Coagulation", "Collagen Hydrolysis", "Poaching", "Resting Meat"],
  },
  {
    term: "Coagulation",
    fa: "انعقاد پروتئین (بستن بافت)",
    category: "food-chemistry",
    definition: {
      fa: "مرحلهٔ پس از دناتوره‌شدن که در آن رشته‌های بازشدهٔ پروتئین به هم پیوند می‌خورند و شبکهٔ ژل‌مانند یا جامد می‌سازند؛ اگر گرما زیاد شود، شبکه بیش‌ازحد منقبض شده و آب پس می‌دهد (دَلَمه‌شدن).",
      en: "The bonding of unfolded proteins into a firm gel or solid mesh; overheating squeezes the mesh too tightly, forcing water out into curds.",
    },
    analogy: {
      fa: "در کرم‌کارامل لطیف شبکهٔ پروتئینی آب را در آغوش گرفته، اما در کرم بریده شبکه مثل اسفنج فشرده آب را بیرون رانده است.",
      en: "Gentle coagulation hugs moisture into silky custard; overheating wrings it out like a sponge.",
    },
    inConversation: {
      fa: "«برای جلوگیری از انعقاد شدید و سوراخ‌شدن کرم‌کارامل، آن را حتماً در حمام آب گرم بپز.»",
      en: "“Bake custard in a water bath so gentle heat prevents over-coagulation and weeping.”",
    },
    related: ["Denaturation", "Nappe", "Sous Vide", "Broken Sauce"],
  },
  {
    term: "Collagen Hydrolysis",
    fa: "تبدیل کلاژن به ژلاتین",
    category: "food-chemistry",
    definition: {
      fa: "شکستن آهستهٔ بافت همبند سفت گوشت (کلاژن) به ژلاتینِ نرم و آبدار در حضور رطوبت و دمای حدود ۷۰ تا ۹۰ درجه طی چند ساعت.",
      en: "The slow breakdown of tough connective tissue (collagen) into lush, silky gelatin in moist heat around 70–90°C over hours.",
    },
    analogy: {
      fa: "کلاژن مثل طناب سفت است که در پخت سریع لاستیکی می‌ماند، اما با صبر و حرارت ملایم تبدیل به سس مخملی می‌شود.",
      en: "Tough rope-like fibers slowly melting into rich, lip-smacking silk with time and gentle heat.",
    },
    inConversation: {
      fa: "«گوشت سردست و ماهیچه تا وقتی کلاژنش هیدرولیز نشود سفت است؛ به آن زمان بده.»",
      en: "“Tough shoulder cuts only turn tender once collagen hydrolyzes into gelatin.”",
    },
    related: ["Braising", "Stewing", "Stock", "Mouthfeel"],
  },
  {
    term: "Starch Gelatinization",
    fa: "ژلاتینی‌شدن نشاسته",
    category: "food-chemistry",
    definition: {
      fa: "جذب آب و متورم‌شدن دانه‌های نشاسته در حضور گرما (معمولاً ۵۵ تا ۸۵ درجه) که باعث پخت برنج، سیب‌زمینی و غلیظ‌شدن سس‌ها و فرنی می‌شود.",
      en: "Starch granules absorbing water and swelling under heat (~55–85°C), cooking rice and potatoes tender and thickening sauces.",
    },
    analogy: {
      fa: "مثل اسفنج‌های میکروسکوپی خشک که در آب گرم باد می‌کنند و مایع اطراف را غلیظ و یکدست می‌سازند.",
      en: "Microscopic sponges plumping up in hot water to lock liquids into a glossy sauce.",
    },
    inConversation: {
      fa: "«آب برنج را وقتی کمی نرم شد می‌کشند تا نشاسته کامل ژلاتینی شده باشد ولی له نشود.»",
      en: "“Cornstarch doesn't thicken until it nears boiling and full starch gelatinization occurs.”",
    },
    related: ["Starch Retrogradation", "Roux", "Slurry", "Chelow"],
  },
  {
    term: "Starch Retrogradation",
    fa: "بیات‌شدن نشاسته (بازبلورشدن)",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "بازآرایی و سفت‌شدن دوبارهٔ زنجیره‌های نشاسته پس از سردشدن نان یا برنج — علت اصلی بیات‌شدن نان در یخچال (نه صرفاً خشک‌شدن) و راز تردشدن برنج مانده برای برنج سرخ‌شده.",
      en: "The recrystallization of cooked starch chains upon cooling—why bread stales fastest in the fridge (not just drying out) and why day-old rice fries cleanly.",
    },
    analogy: {
      fa: "به همین دلیل گذاشتن نان تازه در یخچال آن را ظرف یک شب سفت می‌کند، اما فریزر یا گرم‌کردن مجدد پیوندها را موقتاً می‌شکند.",
      en: "Why the refrigerator is bread's worst enemy—fridge temperatures speed up starch staling.",
    },
    inConversation: {
      fa: "«نان سنگک را یا در دمای اتاق بخور یا فریز کن؛ یخچال بازبلورشدن نشاسته را ۶ برابر سریع‌تر می‌کند.»",
      en: "“Never store artisan bread in the fridge—cold starch retrogradation turns it leathery overnight.”",
    },
    related: ["Starch Gelatinization", "Crumb Structure", "Sourdough Starter"],
  },
  {
    term: "Enzymatic Browning",
    fa: "قهوه‌ای‌شدن آنزیمی",
    category: "food-chemistry",
    definition: {
      fa: "تیره‌شدن سریع سطح بریده‌شدهٔ سیب، آووکادو، سیب‌زمینی یا ریحان در تماس با اکسیژن به دلیل فعالیت آنزیم پلی‌فنول اکسیداز؛ با اسید (آبلیمو)، آب سرد یا بلانچ متوقف می‌شود.",
      en: "Rapid darkening of cut apples, avocados, potatoes, or herbs exposed to oxygen via polyphenol oxidase—halted by lemon acid, cold water, or blanching.",
    },
    analogy: {
      fa: "زنگ‌زدنِ فوری میوه در هوای آزاد؛ چند قطره آبلیمو مثل لایهٔ ضدزنگ عمل می‌کند.",
      en: "Nature's instant rust on sliced apples—lemon juice lowers pH to shut the enzyme off.",
    },
    inConversation: {
      fa: "«بادمجان و سیب‌زمینی خردشده را در آب و کمی نمک یا آبلیمو بگذار تا قهوه‌ای‌شدن آنزیمی رخ ندهد.»",
      en: "“Toss sliced pears in lemon water to block enzymatic browning.”",
    },
    related: ["Blanching", "Chiffonade", "Acid Adjustment"],
  },
  {
    term: "Osmosis in Cooking",
    fa: "اسمز در آشپزی",
    category: "food-chemistry",
    definition: {
      fa: "حرکت آب از داخل سلول‌های غذا به سمت محیط غلیظ‌تر از نمک یا شکر در بیرون؛ پایهٔ گرفتن تلخی و آب اضافی بادمجان، مرباسازی، ترشی‌انداختن و براینینگ.",
      en: "Water migrating across cell membranes toward higher salt or sugar concentrations—used to draw moisture from eggplant, macerate berries, and cure meats.",
    },
    analogy: {
      fa: "وقتی روی توت‌فرنگی شکر می‌پاشی، نیم ساعت بعد بی‌آنکه آبی ریخته باشی داخل شربت غوطه‌ور می‌شود.",
      en: "Sprinkling sugar on strawberries and watching them create their own ruby syrup in 20 minutes.",
    },
    inConversation: {
      fa: "«بادمجان را ۳۰ دقیقه قبل از سرخ‌کردن نمک بزن تا با اسمز آب اضافه‌اش خارج شود و کمتر روغن بکشد.»",
      en: "“Salt sliced eggplant beforehand—osmosis draws out moisture and collapses air pockets so it absorbs less oil.”",
    },
    related: ["Dry Brining", "Wet Brining", "Curing", "Water Activity"],
  },
  {
    term: "Pectin Gelation",
    fa: "ژل‌شدن پکتین",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "تشکیل شبکهٔ ژله‌ای در مربا و مارمالاد زمانی که پکتین طبیعی میوه (به‌ویژه به، سیب و پوست مرکبات) با میزان کافی شکر و اسید به دمای حدود ۱۰۵ درجه می‌رسد.",
      en: "Fruit pectin forming a jammy gel network when balanced with sufficient sugar, acid, and heat around 105°C.",
    },
    analogy: {
      fa: "چرا مربای به و سیب خودبه‌خود قوام می‌آید، اما مربای توت‌فرنگی برای بستن به کمی آبلیمو نیاز دارد.",
      en: "Why quince and apples set effortlessly while low-pectin berries need lemon juice to gel.",
    },
    inConversation: {
      fa: "«چند قطره آبلیمو در پایان مربا هم از شکرک‌زدن جلوگیری می‌کند هم پکتین را برای ژل‌شدن فعال می‌کند.»",
      en: "“Acid lowers pH so pectin strands stop repelling each other and set the jam.”",
    },
    related: ["Water Activity", "Caramelization", "Acid Adjustment"],
  },
  {
    term: "Milk Protein Coagulation",
    fa: "بستن پروتئین شیر (کازئین و وِی)",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "تجمع پروتئین‌های کازئین شیر بر اثر اسید (سرکه/آبلیمو در پنیر خانگی و ماست) یا آنزیم مایهٔ پنیر، درحالی‌که پروتئین‌های وِی در آب‌پنیر باقی می‌مانند.",
      en: "Casein proteins in milk clumping into curds via acid (yogurt, paneer) or rennet enzyme, separating from liquid whey.",
    },
    analogy: {
      fa: "تبدیل شیر روان به پنیر تازهٔ خانگی یا ریکوتا فقط با یک قاشق سرکه در شیر داغ.",
      en: "Turning warm milk into fresh ricotta or paneer in seconds with a splash of vinegar.",
    },
    inConversation: {
      fa: "«اگر شیر داغ به سس گوجه‌فرنگیِ خیلی اسیدی اضافه شود، کازئین می‌بُرد؛ خامهٔ پرچرب مقاوم‌تر است.»",
      en: "“High-fat cream resists curdling in acidic tomato sauces far better than skim milk.”",
    },
    related: ["Coagulation", "Lacto-Fermentation", "Microfoam"],
  },
  {
    term: "Baker's Percentage",
    fa: "درصد نانوایی",
    category: "baking-pastry",
    definition: {
      fa: "سیستم استاندارد فرمول‌نویسی نانوایی که در آن وزن کل آرد همیشه ۱۰۰٪ فرض می‌شود و وزن آب، نمک و مخمر بر حسب درصدی از وزن آرد بیان می‌گردد (مثلاً ۷۰٪ آب، ۲٪ نمک).",
      en: "The universal baking ratio system where total flour weight is always 100%, and every other ingredient is expressed as a percentage of flour weight (e.g., 70% water, 2% salt).",
    },
    analogy: {
      fa: "با این روش در دو ثانیه می‌فهمی یک خمیر خشک است یا شل، و می‌توانی دستور را از ۱ نان به ۱۰۰ نان مقیاس بدهی.",
      en: "Lets bakers read dough texture at a glance and scale recipes from one loaf to a hundred instantly.",
    },
    inConversation: {
      fa: "«درصد نانوایی این خمیر ۷۵٪ هیدراتاسیون، ۲۰٪ خمیرترش و ۲٪ نمک است.»",
      en: "“That country loaf uses baker's percentages: 100% flour, 75% water, 20% levain, 2% salt.”",
    },
    related: ["Hydration", "Gluten Network", "Sourdough Starter", "Autolyse"],
  },
  {
    term: "Hydration",
    fa: "هیدراتاسیون خمیر (نسبت آب به آرد)",
    category: "baking-pastry",
    definition: {
      fa: "نسبت وزنی آب به آرد در خمیر؛ هیدراتاسیون پایین (۵۵–۶۰٪) بافت متراکم‌تر مثل بگل می‌دهد و هیدراتاسیون بالا (۷۵–۸۵٪) حفره‌های بزرگ و باز مثل چاباتا و فوکاچیا می‌سازد.",
      en: "The weight ratio of water to flour in dough: low hydration (55–60%) yields dense bagels, while high hydration (75–85%) builds open, lacy ciabatta crumb.",
    },
    analogy: {
      fa: "آب بیشتر یعنی بخار بیشتر در فر و حفره‌های هوای درشت‌تر، البته کار با خمیر چسبناک‌تر و حساس‌تر می‌شود.",
      en: "More water generates more oven steam and bigger air pockets—at the cost of stickier handling.",
    },
    inConversation: {
      fa: "«اگر تازه‌کاری با هیدراتاسیون ۶۸٪ شروع کن و بعد سراغ خمیرهای ۸۰ درصدی برو.»",
      en: "“Start at 68% hydration while learning shaping before tackling 80% open-crumb dough.”",
    },
    related: ["Baker's Percentage", "Gluten Network", "Crumb Structure", "Oven Spring"],
  },
  {
    term: "Gluten Network",
    fa: "شبکهٔ گلوتن",
    category: "baking-pastry",
    definition: {
      fa: "شبکهٔ کشسان ساخته‌شده از پیوند دو پروتئین آرد گندم (گلیادین و گلوتنین) در حضور آب و ورزدادن یا زمان، که حباب‌های گاز تخمیر را مثل بادکنک در خود حبس می‌کند.",
      en: "An elastic protein mesh formed when wheat's gliadin and glutenin hydrate and link through kneading or time, trapping fermentation gas like tiny balloons.",
    },
    analogy: {
      fa: "اسکلت کشسان نان؛ در نان باگت به آن نیاز داریم تا پف کند، اما در کیک و پای از تشکیل زیادش فرار می‌کنیم تا لطیف بماند.",
      en: "Bread's stretchy scaffolding—essential for chewy loaves, minimized in tender cakes and pie crusts.",
    },
    inConversation: {
      fa: "«آرد قوی با پروتئین ۱۲ تا ۱۳ درصد شبکهٔ گلوتن محکم‌تری برای پیتزا و نان ترش می‌سازد.»",
      en: "“High-protein bread flour builds a stronger gluten network to hold high hydration.”",
    },
    related: ["Windowpane Test", "Autolyse", "Hydration", "Bulk Fermentation"],
  },
  {
    term: "Autolyse",
    fa: "اتولیز (استراحت آرد و آب)",
    category: "baking-pastry",
    definition: {
      fa: "مخلوط‌کردن فقط آرد و آب و استراحت ۳۰ تا ۶۰ دقیقه‌ای پیش از افزودن نمک و خمیرترش تا آنزیم‌های طبیعی آرد بدون نیاز به ورز سنگین، شبکهٔ گلوتن را شروع کنند.",
      en: "Mixing only flour and water and resting 30–60 minutes before adding salt or starter so natural enzymes kick-start gluten extensibility with less kneading.",
    },
    analogy: {
      fa: "اجازه‌دادن به زمان و آب که نصف کارِ ورزدادن را رایگان و بدون خستگی دست انجام دهند.",
      en: "Letting water and time do half the kneading for you before salt tightens the dough.",
    },
    inConversation: {
      fa: "«۴۵ دقیقه اتولیز باعث می‌شود خمیر به راحتی شکل بگیرد و در فر پف بهتری بدهد.»",
      en: "“A 45-minute autolyse makes high-hydration dough noticeably smoother and easier to stretch.”",
    },
    related: ["Gluten Network", "Hydration", "Bulk Fermentation", "Baker's Percentage"],
  },
  {
    term: "Windowpane Test",
    fa: "تست پنجره (کشسانی گلوتن)",
    category: "baking-pastry",
    definition: {
      fa: "کشیدن آرام یک تکه کوچک از خمیر بین انگشتان؛ اگر آن‌قدر نازک شود که نور از پشتش رد شود بدون اینکه پاره گردد، شبکهٔ گلوتن به‌خوبی توسعه یافته است.",
      en: "Gently stretching a small piece of dough between your fingers—if it thins into a translucent membrane without tearing, gluten is well-developed.",
    },
    analogy: {
      fa: "آزمایش مقاومت بادکنک پیش از بادکردن؛ اگر زود پاره شود گاز تخمیر فرار می‌کند.",
      en: "Checking if your dough balloon is strong enough to inflate without popping in the oven.",
    },
    inConversation: {
      fa: "«وقتی خمیر بریوش تست پنجره را پاس کرد، وقت شروع تخمیر اولیه است.»",
      en: "“Knead brioche until it passes the windowpane test before resting it for bulk rise.”",
    },
    related: ["Gluten Network", "Autolyse", "Oven Spring"],
  },
  {
    term: "Sourdough Starter",
    fa: "خمیرترش (استارتر وحشی)",
    category: "baking-pastry",
    definition: {
      fa: "کشت زنده و همزیست مخمرهای وحشی و باکتری‌های اسید لاکتیک در مخلوط آرد و آب که هم نان را پف می‌دهد و هم عطر پیچیده، ماندگاری بالا و هضم راحت‌تر ایجاد می‌کند.",
      en: "A living symbiotic culture of wild yeast and lactic acid bacteria in flour and water that leavens bread while creating complex tang and longer shelf life.",
    },
    analogy: {
      fa: "حیوان خانگی میکروسکوپی نانوا؛ با تغذیهٔ منظم آرد و آب می‌تواند دهه‌ها زنده بماند.",
      en: "A baker's living ecosystem—wild yeast inflates the loaf while lactobacilli compose the flavor.",
    },
    inConversation: {
      fa: "«خمیرترش را وقتی به اوج پف و حباب‌دارشدن رسید (دو تا سه برابر حجم) به خمیر اضافه کن.»",
      en: "“Mix your sourdough starter into the dough right at peak dome when bubbles are lively.”",
    },
    related: ["Levain", "Bulk Fermentation", "Cold Retardation", "Lacto-Fermentation"],
  },
  {
    term: "Levain",
    fa: "لِوَن (پیش‌خمیر فعال)",
    category: "baking-pastry",
    definition: {
      fa: "بخشی از خمیرترش مادر که با نسبت مشخص آرد و آب (مثلاً ۱:۲:۲) چند ساعت پیش از پخت تغذیه می‌شود تا در اوج فعالیت برای یک نوبت نانوایی آماده باشد.",
      en: "An offshoot built from your mother sourdough starter with a tailored flour/water ratio hours before baking to control acidity and rising power.",
    },
    analogy: {
      fa: "استارتر بانک مرکزی است و لِوَن شعبهٔ عملیاتیِ تازه‌نفسی است که برای همان نان امروز ساخته می‌شود.",
      en: "Your starter is the mother archive; levain is the fresh batch primed specifically for today's bake.",
    },
    inConversation: {
      fa: "«اگر لِوَن را جوان‌تر مصرف کنی، نان شیرین‌تر و کم‌ترش‌تر می‌شود.»",
      en: "“Using a young levain yields milder lactic sweetness instead of sharp vinegar tang.”",
    },
    related: ["Sourdough Starter", "Bulk Fermentation", "Baker's Percentage"],
  },
  {
    term: "Bulk Fermentation",
    fa: "تخمیر اولیه (بالک)",
    category: "baking-pastry",
    definition: {
      fa: "مهم‌ترین مرحلهٔ نانوایی پس از ترکیب خمیر تا پیش از فرم‌دهی، که در آن کل تودهٔ خمیر با تاکردن‌های دوره‌ای (Stretch & Fold) گاز تولید کرده و ساختار و طعم می‌سازد.",
      en: "The primary rise of the entire dough mass before shaping, during which yeast generates gas and periodic stretch-and-folds build strength.",
    },
    analogy: {
      fa: "قلب تپندهٔ نان ترش؛ اگر کوتاه باشد نان متراکم و گُنده می‌شود و اگر زیادی بگذرد خمیر وارفته و تخت می‌گردد.",
      en: "The make-or-break stage: cut it short for gummy dense loaves, push too far and dough collapses.",
    },
    inConversation: {
      fa: "«به‌جای نگاه‌کردن به ساعت، در بالک به درصد افزایش حجم (۵۰ تا ۷۵٪) و دمای خمیر توجه کن.»",
      en: "“Judge bulk fermentation by dough volume rise and temperature, not by a rigid kitchen clock.”",
    },
    related: ["Proofing", "Cold Retardation", "Gluten Network", "Sourdough Starter"],
  },
  {
    term: "Proofing",
    fa: "تخمیر نهایی (پروفینگ)",
    category: "baking-pastry",
    definition: {
      fa: "استراحت و پف‌کردن نهایی خمیر پس از فرم‌دهی داخل سبد (بنتون) یا قالب پیش از رفتن به فر؛ تست فشار انگشت نشان می‌دهد خمیر آمادهٔ پخت است یا نه.",
      en: "The final rise after shaping loaves into proofing baskets or pans right before baking—checked with the gentle poke test.",
    },
    analogy: {
      fa: "اگر با فشار آرام انگشت، گودی به‌آرامی و ناقص برگردد، نان آمادهٔ فر است.",
      en: "Press gently with a floured finger: a slow partial spring-back signals peak proofing.",
    },
    inConversation: {
      fa: "«آندرپروف‌شدن باعث ترک‌های ناهموار و بافت سفت می‌شود؛ اورپروف نان را در فر تخت می‌کند.»",
      en: "“Under-proofed dough bursts unevenly with dense tunnels; over-proofed dough flattens.”",
    },
    related: ["Bulk Fermentation", "Cold Retardation", "Oven Spring", "Crumb Structure"],
  },
  {
    term: "Cold Retardation",
    fa: "تخمیر سرد در یخچال",
    category: "baking-pastry",
    definition: {
      fa: "نگهداری خمیر فرم‌داده‌شده در یخچال (۴ درجه) به مدت ۱۲ تا ۱۸ ساعت؛ مخمرها تقریباً متوقف می‌شوند اما باکتری‌ها طعم پیچیده می‌سازند و خمیر سرد بسیار تمیزتر تیغ می‌خورد.",
      en: "Chilling shaped dough at ~4°C for 12–18 hours: yeast slows almost to a halt while lactic bacteria deepen flavor and cold dough scores effortlessly.",
    },
    analogy: {
      fa: "دکمهٔ اسلوموشن نانوایی؛ بدون استرس زمان‌بندی، صبح نان را مستقیم از یخچال داخل فر داغ می‌گذاری.",
      en: "Slow-motion fermentation that unlocks complex blistered crusts and flexible baking schedules.",
    },
    inConversation: {
      fa: "«یک شب تخمیر سرد باعث ایجاد حباب‌های طلایی ریز روی پوسته و عطر عمیق‌تر نان می‌شود.»",
      en: "“Overnight cold retardation builds blistered crusts and clean razor-blade scoring.”",
    },
    related: ["Proofing", "Bulk Fermentation", "Scoring", "Sourdough Starter"],
  },
  {
    term: "Scoring",
    fa: "تیغ‌زدن خمیر (اسکورینگ)",
    category: "baking-pastry",
    definition: {
      fa: "ایجاد برش هدفمند با تیغ نانوایی (لِیم) روی سطح خمیر درست پیش از پخت تا بخار و گازهای در حال انبساط مسیر کنترل‌شده‌ای برای بازشدن («گوش نان») داشته باشند.",
      en: "Slashing the top of proofed dough with a razor lame right before baking to give expanding gases a controlled vent—creating a crisp 'ear'.",
    },
    analogy: {
      fa: "دریچهٔ اطمینان روی دیگ بخار؛ بدون آن خمیر از ضعیف‌ترین نقطهٔ پهلویش به‌طور نامنظم می‌ترکد.",
      en: "A planned expansion joint so the loaf blooms upward instead of blowing out its sides.",
    },
    inConversation: {
      fa: "«تیغ را با زاویهٔ ۴۵ درجه و حرکت سریع بکش تا لبه‌ای زیبا بالا بیاید.»",
      en: "“Hold the lame at a shallow 45° angle in one confident stroke to raise a crisp ear.”",
    },
    related: ["Oven Spring", "Cold Retardation", "Proofing", "Crumb Structure"],
  },
  {
    term: "Oven Spring",
    fa: "جهش پف در فر (اُووِن اسپرینگ)",
    category: "baking-pastry",
    definition: {
      fa: "انبساط سریع و چشمگیر نان در ۱۰ تا ۱۵ دقیقهٔ اول پخت بر اثر انبساط گازها، تبخیر آب و فعالیت نهایی مخمر قبل از سفت‌شدن پوسته؛ وجود بخار در فر شرط کلیدی آن است.",
      en: "The dramatic burst of loaf expansion during the first 10–15 minutes of baking as gases expand and water turns to steam before the crust sets.",
    },
    analogy: {
      fa: "بخار اولیه پوسته را مثل ژاکت نرم نگه می‌دارد تا نان قد بکشد؛ بعد درِ قابلمه را برمی‌داری تا برشته شود.",
      en: "Initial steam keeps the crust supple while the loaf leaps upward, then dry heat browns it.",
    },
    inConversation: {
      fa: "«پخت در قابلمهٔ چدنی درِ بسته بخار خود خمیر را حبس می‌کند و جهش پف عالی می‌دهد.»",
      en: "“Baking inside a preheated Dutch oven traps steam for dramatic oven spring.”",
    },
    related: ["Scoring", "Thermal Mass", "Hydration", "Crumb Structure"],
  },
  {
    term: "Crumb Structure",
    fa: "ساختار مغز نان (کرامب)",
    category: "baking-pastry",
    definition: {
      fa: "الگو و بافت حفره‌های داخلی نان پس از برش (از بافت یکدست و نرم نان تست تا حفره‌های درشت، باز و براق نان ترش با هیدراتاسیون بالا).",
      en: "The interior pore pattern and texture of baked bread—ranging from tight tender sandwich crumb to open, custardy, irregular sourdough holes.",
    },
    analogy: {
      fa: "اثر انگشت تخمیر؛ با یک نگاه به مغز نان، نانوای باتجربه می‌فهمد تخمیر کم بوده یا دقیق.",
      en: "Fermentation's fingerprint—a quick glance at the slice tells whether proofing was spot-on.",
    },
    inConversation: {
      fa: "«حفره‌های بزرگ زیر سقف همراه با بافت خمیری در کف معمولاً نشانهٔ آندرپروف است.»",
      en: "“Giant cavern holes above a gummy dense base usually signal under-fermentation.”",
    },
    related: ["Hydration", "Bulk Fermentation", "Proofing", "Oven Spring"],
  },
  {
    term: "Lamination",
    fa: "لمینیت‌کردن خمیر (لایه‌سازی با کره)",
    category: "baking-pastry",
    definition: {
      fa: "تاکردن مکرر ورقه‌های نازک کرهٔ سرد در میان لایه‌های خمیر (مثل کروسان و خمیر هزارلا) تا صدها لایهٔ مجزا شکل بگیرد و در فر با بخار آب کره، لایه‌لایه و پفکی شوند.",
      en: "Repeatedly folding cold butter sheets inside dough (croissants, puff pastry) to build dozens of thin alternating layers that steam-lift into flaky honeycomb.",
    },
    analogy: {
      fa: "ساختن یک کتاب صدبرگی از خمیر و کره؛ در فر بخار هر صفحه را از صفحهٔ بعدی بلند می‌کند.",
      en: "Building a multi-page book of dough and butter that inflates into airy flaky sheets.",
    },
    inConversation: {
      fa: "«در لمینیت کروسان اگر کره گرم شود و به خورد آرد برود، به‌جای بافت لایه‌ای، نان معمولی می‌شود.»",
      en: "“Keep butter cold and pliable during lamination—melted butter merges into bready dough.”",
    },
    related: ["Gluten Network", "Oven Spring", "Tempering Chocolate"],
  },
  {
    term: "Creaming Method",
    fa: "روش کرم‌زدن کره و شکر",
    category: "baking-pastry",
    definition: {
      fa: "هم‌زدن کرهٔ نرم‌شده (دمای حدود ۱۸ تا ۲۰ درجه) با شکر تا روشن و پفکی شود؛ لبه‌های تیز بلورهای شکر میلیون‌ها حباب هوای ریز در کره ایجاد می‌کنند که پایهٔ پف کیک است.",
      en: "Beating cool-soft butter (18–20°C) with sugar until pale and fluffy so sharp sugar crystals carve millions of microscopic air pockets that leaven cakes.",
    },
    analogy: {
      fa: "شکر در اینجا فقط شیرین‌کننده نیست، هزاران بیلچهٔ ریز است که هوا را درون کره دفن می‌کند.",
      en: "Sugar crystals act like tiny shovels digging air pockets into cool butter.",
    },
    inConversation: {
      fa: "«کره نباید آبکی یا خیلی گرم باشد؛ دمای ۱۸ درجه بهترین هوادهی را در کرم‌زدن می‌دهد.»",
      en: "“Butter warmer than 21°C can't trap air bubbles cleanly during the creaming method.”",
    },
    related: ["Leavening Agents", "Meringue", "Baking Powder vs Soda"],
  },
  {
    term: "Baking Powder vs Soda",
    fa: "تفاوت بیکینگ‌پودر و جوش‌شیرین",
    category: "baking-pastry",
    definition: {
      fa: "جوش‌شیرین یک باز خالص است و برای تولید گاز CO₂ حتماً به اسید (ماست، کاکائو طبیعی، شکر قهوه‌ای) نیاز دارد؛ بیکینگ‌پودر هم جوش‌شیرین و هم اسید خشک را یکجا در خود دارد.",
      en: "Baking soda is pure alkali requiring an acidic ingredient (yogurt, buttermilk, natural cocoa) to fizz; baking powder already packages soda plus dry acid inside.",
    },
    analogy: {
      fa: "جوش‌شیرین مثل قفل بدون کلید است که منتظر اسید می‌ماند؛ بیکینگ‌پودر کلیدش را همراه خودش دارد.",
      en: "Baking soda needs an acid partner in the batter; baking powder brings its own acid.",
    },
    inConversation: {
      fa: "«در کیک بدون ماست یا آبلیمو اگر فقط جوش‌شیرین بریزی، پف نمی‌کند و مزهٔ صابونی می‌دهد.»",
      en: "“Using baking soda without enough acid leaves a soapy metallic aftertaste.”",
    },
    related: ["Leavening Agents", "Creaming Method", "Maillard Reaction"],
  },
  {
    term: "Leavening Agents",
    fa: "عوامل پف‌دهنده (بیولوژیک، شیمیایی، مکانیکی)",
    category: "baking-pastry",
    definition: {
      fa: "هر عاملی که حباب گاز در خمیر یا مایهٔ کیک تولید و منبسط کند: بیولوژیک (مخمر و خمیرترش)، شیمیایی (بیکینگ‌پودر/جوش‌شیرین) و فیزیکی-مکانیکی (هوای هم‌زده و بخار آب).",
      en: "Anything that introduces and expands gas in baked goods: biological (yeast, sourdough), chemical (baking powder/soda), or physical (whipped air and steam).",
    },
    analogy: {
      fa: "سه موتور مختلف برای بادکردن خمیر: میکروب‌های صبور، واکنش سریع اسید-باز، یا بخار و هوای محبوس.",
      en: "Three engines of lift: living yeast, instant acid-base chemistry, or trapped air and steam.",
    },
    inConversation: {
      fa: "«نان خامه‌ای بدون ذره‌ای مخمر یا بیکینگ‌پودر، فقط با نیروی بخار آب پف می‌کند.»",
      en: "“Choux pastry puffs hollow using steam alone—zero yeast or baking powder needed.”",
    },
    related: ["Baking Powder vs Soda", "Sourdough Starter", "Meringue", "Creaming Method"],
  },
  {
    term: "Meringue",
    fa: "مرنگ (فوم سفیدهٔ تخم‌مرغ و شکر)",
    category: "baking-pastry",
    definition: {
      fa: "کف پایدار ساخته‌شده از هم‌زدن سفیدهٔ تخم‌مرغ و شکر در سه سبک اصلی: فرانسوی (سرد)، سوئیسی (گرم‌شده روی بخار) و ایتالیایی (با شربت شکر داغ ۱۱۸ درجه).",
      en: "A whipped foam of egg whites and sugar made in three classic styles: French (raw), Swiss (warmed over steam), and Italian (stabilized with 118°C sugar syrup).",
    },
    analogy: {
      fa: "چربی دشمن قسم‌خوردهٔ مرنگ است؛ حتی یک قطره زرده یا کاسهٔ چرب اجازه نمی‌دهد سفیده کف کند.",
      en: "Even a speck of fat or yolk pops meringue bubbles—clean dry bowls are non-negotiable.",
    },
    inConversation: {
      fa: "«مرنگ ایتالیایی به خاطر شربت داغ پایدارترین نوع برای کرم کره و پای لیمو است.»",
      en: "“Italian meringue is rock-stable because hot sugar syrup cooks and sets the egg foam.”",
    },
    related: ["Denaturation", "Leavening Agents", "Creaming Method"],
  },
  {
    term: "Tempering Chocolate",
    fa: "تمپرکردن شکلات",
    category: "baking-pastry",
    spotlight: "niche",
    definition: {
      fa: "کنترل دقیق چرخهٔ ذوب، خنک‌کردن و گرمایش مجدد شکلات واقعی (مثلاً ۵۰ ← ۲۷ ← ۳۱ درجه برای شکلات تلخ) تا کرهٔ کاکائو صرفاً در ساختار بلوری پایدار Form V ببندد.",
      en: "Guiding real chocolate through a precise melt-cool-rewarm curve (e.g., 50 → 27 → 31°C for dark) so cocoa butter crystallizes cleanly into stable Form V crystals.",
    },
    analogy: {
      fa: "مثل چیدن منظم آجرها به‌جای ریختن فله‌ای؛ نتیجه شکلاتی براق است که هنگام شکستن صدای ترد «تِق» می‌دهد و در دست آب نمی‌شود.",
      en: "Stacking cocoa-butter crystals like neat bricks for mirror shine, crisp snap, and zero white bloom.",
    },
    inConversation: {
      fa: "«بدون تمپرکردن، شکلات بعد از سردشدن کدر می‌شود و لکه‌های سفید چربی (Fat Bloom) می‌زند.»",
      en: "“Untempered chocolate sets dull, soft, and streaky with cocoa-butter bloom.”",
    },
    related: ["Ganache", "Caramelization", "Water Activity"],
  },
  {
    term: "Ganache",
    fa: "گاناش (امولسیون شکلات و خامه)",
    category: "baking-pastry",
    definition: {
      fa: "امولسیون صاف و غنی شکلات و خامهٔ داغ؛ با تغییر نسبت شکلات به خامه (از ۱:۲ برای سس روان تا ۲:۱ برای ترافل و روکش کیک) کاربردهای متنوع می‌سازد.",
      en: "A silky emulsion of chocolate and warm cream whose texture shifts with ratio—from 1:2 pourable glaze to 2:1 firm truffles.",
    },
    analogy: {
      fa: "در حقیقت یک امولسیون چربی در آب است؛ اگر زیادی داغ یا بدون هم‌زدن میانی مخلوط شود مثل سس می‌بُرد.",
      en: "Secretly a fat-in-water emulsion—stir gently from the center outward to keep it glossy.",
    },
    inConversation: {
      fa: "«برای گاناشِ فرم‌گرفته جهت کاور کیک، نسبت ۲ قسمت شکلات تلخ به ۱ قسمت خامه را انتخاب کن.»",
      en: "“Use a 2:1 dark chocolate-to-cream ratio for firm cake ganache, or 1:1 for soft frosting.”",
    },
    related: ["Emulsion", "Tempering Chocolate", "Broken Sauce"],
  },
  {
    term: "Sugar Syrup Stages",
    fa: "مراحل قوام شربت شکر",
    category: "baking-pastry",
    spotlight: "niche",
    definition: {
      fa: "رابطهٔ مستقیم بین دمای جوش شربت شکر و درصد آب باقی‌مانده: از نخ‌شدن (۱۱۰°C) و توپ نرم (۱۱۵°C) برای مرنگ و فاج، تا ترک سخت (۱۵۰°C) و کارامل (۱۷۰°C).",
      en: "The direct link between boiling sugar syrup temperature and water evaporation—from soft-ball (115°C) for fudge to hard-crack (150°C) for brittle and 170°C caramel.",
    },
    analogy: {
      fa: "دماسنج شکر در واقع رطوبت‌سنج است؛ هرچه آب بیشتر بخار شود، دمای جوش بالاتر می‌رود و شیرینی نهایی سفت‌تر می‌شود.",
      en: "A candy thermometer actually measures water left in the pot—higher temp means harder crunch.",
    },
    inConversation: {
      fa: "«در باقلوا و زولبیا-بامیه، شربت باید کمی قبل از مرحلهٔ توپ نرم بماند تا شکرک نزند.»",
      en: "“Pull Italian meringue syrup right at soft-ball stage (118°C) before it turns brittle.”",
    },
    related: ["Caramelization", "Meringue", "Pectin Gelation"],
  },
  {
    term: "Invert Sugar",
    fa: "شکر اینورت (ضد شکرک)",
    category: "baking-pastry",
    spotlight: "niche",
    definition: {
      fa: "مخلوط گلوکز و فروکتوز حاصل از شکستن ساکارز با اسید (آبلیمو) یا آنزیم، که مانع بازبلورشدن و شکرک‌زدن در شربت باقلوا، مربا و بستنی می‌شود.",
      en: "Sucrose split into glucose and fructose via acid or enzyme—preventing grainy crystallization in syrups, jams, caramel, and sorbets.",
    },
    analogy: {
      fa: "دلیل اینکه یک قاشق آبلیمو یا گلوکز مایع در شربت باقلوا نمی‌گذارد شربت مثل شن شکرک ببندد.",
      en: "Why a squeeze of lemon or spoon of honey stops caramel and baklava syrup from turning grainy.",
    },
    inConversation: {
      fa: "«عسل یک شکر اینورت طبیعی است؛ افزودن کمی از آن به بستنی خانگی، بافتش را نرم‌تر نگه می‌دارد.»",
      en: "“Honey acts as natural invert sugar, keeping sorbets scoopable and syrups crystal-free.”",
    },
    related: ["Sugar Syrup Stages", "Caramelization", "Pectin Gelation"],
  },
  {
    term: "Choux Pastry",
    fa: "خمیر شو (نان خامه‌ای و اکلر)",
    category: "baking-pastry",
    definition: {
      fa: "خمیر دوپختِ پررطوبت از آب، کره، آرد و تخم‌مرغ که ابتدا روی اجاق پخته می‌شود و سپس در فر تنها با فشار بخار آبِ محبوس، توخالی و پفکی می‌گردد.",
      en: "A twice-cooked, high-moisture pastry (water, butter, flour, eggs) cooked on the stove first, then puffed hollow in the oven solely by trapped steam.",
    },
    analogy: {
      fa: "یک بادکنک خوراکی که بخارِ داخلش آن را باد می‌کند تا جا برای پرشدن با خامه باز شود.",
      en: "An edible balloon inflated purely by steam to create a hollow cavity for pastry cream.",
    },
    inConversation: {
      fa: "«تا ۲۰ دقیقهٔ اول درِ فر را روی نان خامه‌ای باز نکن، وگرنه بخار می‌افتد و پفش می‌خوابد.»",
      en: "“Never crack the oven door early on choux pastry or the steam collapses before the shell sets.”",
    },
    related: ["Leavening Agents", "Starch Gelatinization", "Oven Spring"],
  },
  {
    term: "Shortening & Fat Coating",
    fa: "کوتاه‌کردن گلوتن با چربی",
    category: "baking-pastry",
    definition: {
      fa: "پوشاندن ذرات آرد با چربی سرد (کره یا روغن جامد) در خمیر پای و بیسکویت تا مانع تماس آب با پروتئین‌ها و تشکیل شبکهٔ گلوتن کشسان شود و بافتی ترد و شکننده (پودری) بسازد.",
      en: "Coating flour particles with fat in pie crusts and shortbread to block water from forming stretchy gluten, yielding tender, crumbly ('short') texture.",
    },
    analogy: {
      fa: "چربی مثل بارانی روی آرد می‌نشیند و نمی‌گذارد آب به آن برسد؛ از همین‌جا نام Shortening آمده است.",
      en: "Waterproofing flour grains with butter so gluten strands stay 'short' and flaky.",
    },
    inConversation: {
      fa: "«در خمیر تارت، کرهٔ سرد را فقط تا اندازهٔ نخود با آرد مخلوط کن تا بافت ترد و ورقه‌ای بدهد.»",
      en: "“Cut cold butter into pea-sized bits so pie crust stays flaky instead of tough.”",
    },
    related: ["Gluten Network", "Lamination", "Creaming Method"],
  },
  {
    term: "Water Activity",
    fa: "فعالیت آبی (aw)",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "معیار میزان «آبِ آزاد و در دسترس» برای رشد میکروب‌ها در غذا (بین ۰ تا ۱) — متفاوت از درصد کل رطوبت؛ نمک و شکر آب را قفل کرده و فعالیت آبی را پایین می‌آورند.",
      en: "A measure (0 to 1) of unbound, 'free' water available for microbial growth—distinct from total moisture; salt and sugar bind water to lower aw.",
    },
    analogy: {
      fa: "عسل و مربا رطوبت دارند اما چون شکر تمام آب را قفل کرده، باکتری‌ها در آن تشنه می‌مانند و فاسدش نمی‌کنند.",
      en: "Honey contains water, yet sugar locks it up so tightly that bacteria can't drink or multiply.",
    },
    inConversation: {
      fa: "«پایین‌آوردن فعالیت آبی زیر ۰٫۸۵ با خشک‌کردن یا نمک‌سودکردن، پایهٔ ماندگاری طولانی مواد غذایی است.»",
      en: "“Dropping water activity below 0.85 via curing or drying prevents pathogenic bacteria from growing.”",
    },
    related: ["Osmosis in Cooking", "Curing", "Botulism Safety", "Danger Zone"],
  },
  {
    term: "Enzymatic Tenderizing",
    fa: "تردکردن آنزیمی گوشت",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "استفاده از آنزیم‌های پروتئاز میوه‌هایی مانند کیوی (اکتینیدین)، آناناس (بروملین) یا انجیر (فیسین) برای شکستن رشته‌های سفت گوشت در مرینیت؛ زمان طولانی سطح گوشت را خمیری می‌کند.",
      en: "Using fruit protease enzymes—kiwi (actinidin), pineapple (bromelain), or fig (ficin)—to cleave tough meat fibers; over-marinating turns the surface mushy.",
    },
    analogy: {
      fa: "مثل قیچی‌های میکروسکوپی که رشته‌های سفت کباب را کوتاه می‌کنند؛ اگر زیاد بماند بیش‌ازحد خردشان می‌کند.",
      en: "Microscopic scissors snipping tough muscle fibers—30 minutes tenderizes, overnight turns meat pasty.",
    },
    inConversation: {
      fa: "«برای کباب برگ، نصف کیوی برای ۲ ساعت عالی است اما اگر تا فردا بماند گوشت له می‌شود.»",
      en: "“Use fresh kiwi or pineapple for only 30–60 minutes so the protease doesn't turn steak mushy.”",
    },
    related: ["Denaturation", "Dry Brining", "Collagen Hydrolysis"],
  },
  {
    term: "pH in Cooking",
    fa: "نقش pH (اسیدی و قلیایی) در پخت",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "درجهٔ اسیدی یا قلیایی بودن محیط پخت که سرعت واکنش مایارد، رنگ سبزیجات و نرمی حبوبات را کنترل می‌کند: محیط کمی قلیایی (جوش‌شیرین) پیاز را سریع‌تر کاراملی و نخود را نرم‌تر می‌کند، اما اسید نرم‌شدن حبوبات را کند می‌سازد.",
      en: "Acidity vs alkalinity directly governs browning speed, vegetable pigment, and legume tenderness: alkaline baking soda speeds Maillard and softens chickpeas, while acid firms pectin.",
    },
    analogy: {
      fa: "دلیل اینکه رب گوجه و آبلیمو را بعد از پخته‌شدن کامل لوبیا در خورشت اضافه می‌کنند تا لوبیا سفت نماند!",
      en: "Why adding tomatoes too early keeps dried beans stubbornly crunchy—acid locks cell walls.",
    },
    inConversation: {
      fa: "«نصف قاشق چای‌خوری جوش‌شیرین در آب پخت نخود، هوموس را به‌طرز عجیبی مخملی می‌کند.»",
      en: "“A pinch of baking soda raises water pH so chickpea skins break down into ultra-smooth hummus.”",
    },
    related: ["Acid Adjustment", "Maillard Reaction", "Pectin Gelation", "Baking Powder vs Soda"],
  },
  {
    term: "Carryover Moisture Loss",
    fa: "تلفات رطوبت در پخت بیش‌ازحد",
    category: "food-chemistry",
    definition: {
      fa: "فشرده‌شدن شدید رشته‌های میوزین و اکتین گوشت در دمای بالای ۶۵ تا ۷۰ درجه که آب درون سلولی را به بیرون می‌راند و علت اصلی خشک‌شدن سینهٔ مرغ و استیک است.",
      en: "Severe contraction of meat's actin and myosin proteins above 65–70°C that physically squeezes out intracellular juices—the true cause of dry chicken breast.",
    },
    analogy: {
      fa: "فشردن یک اسفنج خیس با تمام قدرت؛ بعد از ۷۵ درجه دیگر هیچ سسی نمی‌تواند آب ازدست‌رفته را به بافت برگرداند.",
      en: "Wringing out a wet sponge—push chicken breast past 74°C and actin coils squeeze it chalky.",
    },
    inConversation: {
      fa: "«سینهٔ مرغ را در ۶۸ درجه با روش سو-وید یا تفت کنترل‌شده بردار تا آبدار بماند.»",
      en: "“Hold chicken breast around 65–68°C (with safe pasteurization time) to avoid actin squeeze-out.”",
    },
    related: ["Denaturation", "Resting Meat", "Sous Vide", "Pasteurization"],
  },
  {
    term: "Crystallization Control",
    fa: "کنترل بلورسازی (یخ و شکر)",
    category: "food-chemistry",
    spotlight: "niche",
    definition: {
      fa: "تکنیک‌های جلوگیری از تشکیل بلورهای درشت و دندان‌گیر در بستنی (انجماد سریع، چربی، هم‌زدن پیوسته) یا در شربت و شکلات (شکر اینورت و تمپرینگ).",
      en: "Controlling crystal size so ice cream stays velvety (tiny ice crystals via rapid churning) and caramel or chocolate stays glossy instead of grainy.",
    },
    analogy: {
      fa: "تفاوت بستنی کرمی با یخمکِ یخ‌زده فقط در اندازهٔ میکروسکوپی بلورهای یخ است.",
      en: "The entire gap between silky gelato and icy sorbet is microscopic ice-crystal size.",
    },
    inConversation: {
      fa: "«در بستنی سنتی، ثعلب با جذب آب آزاد جلوی رشد بلورهای درشت یخ را می‌گیرد.»",
      en: "“Salep, egg yolks, and fast freezing keep ice crystals too tiny for your tongue to detect.”",
    },
    related: ["Invert Sugar", "Tempering Chocolate", "Hydrocolloids"],
  },
];
