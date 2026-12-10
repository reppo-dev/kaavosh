/**
 * DATA FILE — Culinary Questions Track 03: Meat, Eggs, Starches & Kitchen Chemistry (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const meatEggsStarchesScienceField: InterviewField = {
  slug: "meat-eggs-starches-science",
  title: { fa: "علم گوشت، تخم‌مرغ، نشاسته و pH", en: "Meat, Eggs, Starches & Food Chemistry" },
  description: {
    fa: "چرایی علمی آبداری سینهٔ مرغ، عسلی‌شدن تخم‌مرغ، بیات‌شدن نان در یخچال، سفت‌ماندن حبوبات و کنترل اسمز.",
    en: "Why chicken breast dries out, how egg white vs yolk temperatures work, why fridges stale bread, and how pH governs beans.",
  },
  icon: "flask-conical",
  accent: "violet",
  questions: [
    {
      id: "cul-sci-01",
      difficulty: "junior",
      question: { fa: "چرا سینهٔ مرغ خیلی راحت خشک و ریش‌ریش می‌شود و چطور همیشه آبدار بپزیمش؟", en: "Why does chicken breast dry out so easily, and how do you keep it juicy?" },
      tags: ["Poultry", "Denaturation", "Temperature"],
      quickAnswer: {
        fa: "سینهٔ مرغ چربی و کلاژن کمی دارد و بالای ۷۰ درجه پروتئین‌هایش مثل اسفنج فشرده شده و آب را بیرون می‌رانند؛ یکدست‌کردن ضخامت (کوبیدن آرام)، درای براین با نمک و استفاده از دماسنج فوری مشکل را کامل حل می‌کند.",
        en: "Lean chicken breast has almost no fat or collagen, and past 70°C its actin fibers squeeze moisture out; pounding to even thickness, dry brining, and pulling right at safe core temperature keeps it juicy.",
      },
      steps: [
        {
          title: { fa: "هم‌ضخامت کردن پیش از پخت", en: "Even out thickness" },
          detail: { fa: "اگر یک سر سینه نازک و سر دیگر کلفت باشد، تا قسمت کلفت بپزد، قسمت نازک از ۸۵ درجه رد شده و گچی می‌شود.", en: "Without flattening the thick end, the tapered tip shoots past 85°C before the center is safe." },
        },
        {
          title: { fa: "پاستوریزاسیون هوشمند یا برداشتن در ۷۰ درجه", en: "Pull cleanly with carryover" },
          detail: { fa: "در تابه حوالی ۷۰–۷۱ درجه بردار تا با پخت پس‌ماند روی ۷۴ برسد، یا در سو-وید روی ۶۵ درجه به‌مدت ۱ ساعت پاستوریزه و فوق‌العاده آبدار بپز.", en: "Pull at 71°C to carry over to 74°C, or sous vide at 65°C for an hour for safe, remarkably juicy meat." },
        },
      ],
      visual: "food-safety-danger-zone",
      vocab: ["Carryover Moisture Loss", "Dry Brining", "Pasteurization", "Internal Temperature Probes"],
    },
    {
      id: "cul-sci-02",
      difficulty: "junior",
      question: { fa: "چرا سفیدهٔ تخم‌مرغ می‌بندد درحالی‌که زرده هنوز عسلی و روان می‌ماند؟", en: "How is it physically possible to set an egg white completely while keeping the yolk runny?" },
      tags: ["Eggs", "Denaturation", "Coagulation"],
      quickAnswer: {
        fa: "چون پروتئین‌های سفیده در دمای پایین‌تری (حدود ۶۲–۶۵ درجه) دناتوره و منعقد می‌شوند، درحالی‌که چربی بالای زرده دمای بستن آن را تا حدود ۶۸–۷۰ درجه بالاتر می‌برد.",
        en: "Egg white proteins coagulate at a lower temperature (~62–65°C), whereas yolk fats raise its setting threshold to ~68–70°C—creating a natural 5-degree culinary window.",
      },
      steps: [
        {
          title: { fa: "زمان‌بندی دقیق تخم‌مرغ آب‌پز عسلی", en: "Foolproof jammy boiled eggs" },
          detail: { fa: "تخم‌مرغ را مستقیم در آب جوش (یا بخار) بگذار: ۶٫۵ دقیقه برای زردهٔ عسلی روان، ۸ دقیقه برای زردهٔ ژله‌ای، و بلافاصله شوک یخ بده.", en: "Steam or boil gently for 6.5 minutes for runny yolks or 8 minutes for jammy centers, then shock in ice water." },
        },
        {
          title: { fa: "پیشگیری از حلقهٔ سبز دور زرده", en: "Prevent green yolk rings" },
          detail: { fa: "پخت طولانی بیش‌ازحد باعث واکنش گوگرد سفیده با آهن زرده و ایجاد حلقهٔ خاکستری-سبز می‌شود.", en: "Overcooking forces sulfur in whites to react with yolk iron into harmless but unappealing gray-green rings." },
        },
      ],
      vocab: ["Denaturation", "Coagulation", "Shocking"],
    },
    {
      id: "cul-sci-03",
      difficulty: "junior",
      question: { fa: "چرا گذاشتن نان تازه در یخچال آن را ظرف یک شب سفت و بیات می‌کند؟", en: "Why does refrigerating fresh bread make it go stale overnight?" },
      tags: ["Bread", "Starch", "Retrogradation"],
      quickAnswer: {
        fa: "بیات‌شدن نان فقط «خشک‌شدن» نیست؛ پدیدهٔ شیمیایی «بازبلورشدن نشاسته» (Retrogradation) است که درست در دمای یخچال (۲ تا ۷ درجه) با بیشترین سرعت (حدود ۶ برابر دمای اتاق) رخ می‌دهد.",
        en: "Staling isn't just drying out—it is starch retrogradation (recrystallization), which runs roughly 6× faster at refrigerator temperatures (2–7°C) than at room temperature.",
      },
      steps: [
        {
          title: { fa: "روش درست نگهداری نان", en: "Store at room temp or freeze" },
          detail: { fa: "نان مصرفی ۲ روز آینده را در دمای اتاق (کیسهٔ کاغذی یا نخی) نگه دار و بقیه را اسلایس کرده و فریز کن (در انجماد این واکنش متوقف می‌شود).", en: "Keep 1–2 days of bread at room temperature and freeze sliced extras—freezing pauses retrogradation." },
        },
        {
          title: { fa: "احیای نان بیات با گرما", en: "Revive stale bread with heat" },
          detail: { fa: "گرم‌کردن نان بالای ۶۰ درجه (تستر یا فر مرطوب) پیوندهای نشاسته را دوباره ذوب می‌کند و نرمی را موقتاً برمی‌گرداند.", en: "Reheating bread above 60°C melts recrystallized starch back into softness." },
        },
      ],
      vocab: ["Starch Retrogradation", "Starch Gelatinization", "Crumb Structure"],
    },
    {
      id: "cul-sci-04",
      difficulty: "junior",
      question: { fa: "چرا قبل از سرخ‌کردن بادمجان روی آن نمک می‌پاشند؟", en: "Why do cooks salt sliced eggplant 30 minutes before frying?" },
      tags: ["Osmosis", "Eggplant", "Frying"],
      quickAnswer: {
        fa: "بادمجان بافتی شبیه اسفنج پر از حفره‌های هوا دارد که در روغن مثل جاروبرقی روغن می‌مکد؛ نمک با نیروی اسمز آب سلول‌ها را بیرون می‌کشد، حفره‌های هوا را فرو می‌ریزد و جذب روغن را به‌شدت کاهش می‌دهد.",
        en: "Raw eggplant is a sponge full of air pockets that soak up frying oil; salting triggers osmosis to draw out water and collapse those air cells so slices brown cleanly with far less oil.",
      },
      steps: [
        {
          title: { fa: "خشک‌کردن قطرات آب قبل از تابه", en: "Blot away drawn moisture" },
          detail: { fa: "بعد از ۳۰ دقیقه قطرات قهوه‌ای روی سطح را با دستمال کاملاً خشک کن و بعد با روغن کم تفت بده یا در فر رُست کن.", en: "Pat away the beaded moisture with a towel before searing or roasting." },
        },
      ],
      vocab: ["Osmosis in Cooking", "Maillard Reaction"],
    },
    {
      id: "cul-sci-05",
      difficulty: "junior",
      question: { fa: "چرا سیب یا آووکادوی بریده‌شده سریع قهوه‌ای می‌شود و چطور جلویش را بگیریم؟", en: "Why do cut apples, potatoes, or avocados brown so fast, and how do you stop it?" },
      tags: ["Enzymatic Browning", "Acid", "Produce"],
      quickAnswer: {
        fa: "برش چاقو دیواره‌های سلولی را می‌شکند و آنزیم پلی‌فنول اکسیداز در تماس با اکسیژن هوا رنگدانهٔ قهوه‌ای می‌سازد؛ افزودن اسید (آبلیمو برای کاهش pH)، غوطه‌وری در آب سرد یا بلانچ سریع آنزیم را متوقف می‌کند.",
        en: "Slicing ruptures cell walls so polyphenol oxidase reacts with oxygen to form brown pigments; lemon juice (lowering pH), cold-water submersion, or brief blanching halts the enzyme.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از له‌شدن سبزیجات برگی", en: "Sharp knife for herbs" },
          detail: { fa: "برای ریحان و نعناع، استفاده از چاقوی بسیار تیز (شیفوناد) آسیب سلولی و سیاه‌شدن لبهٔ برگ را به حداقل می‌رساند.", en: "A razor-sharp knife reduces bruised cells and blackening on delicate basil ribbons." },
        },
      ],
      vocab: ["Enzymatic Browning", "Acid Adjustment", "Chiffonade"],
    },
    {
      id: "cul-sci-06",
      difficulty: "mid",
      question: { fa: "چرا اگر رب گوجه یا آبلیمو را زود به قابلمهٔ لوبیا یا عدس اضافه کنیم، حبوبات هرگز نرم نمی‌شوند؟", en: "Why do dried beans stay stubbornly hard if you add tomatoes or vinegar too early?" },
      tags: ["pH", "Legumes", "Pectin"],
      quickAnswer: {
        fa: "محیط اسیدی پیوندهای پکتین و همی‌سلولز در دیوارهٔ سلولی حبوبات را قفل و تقویت می‌کند؛ همیشه حبوبات را ابتدا در آب خنثی یا کمی قلیایی (حتی یک پینچ جوش‌شیرین) کاملاً بپز و چاشنی‌های اسیدی را بعد از نرم‌شدن اضافه کن.",
        en: "Acid strengthens and locks pectin cross-links in bean cell walls; always simmer dried legumes tender in neutral or slightly alkaline water first, then stir in tomatoes, lime, or vinegar.",
      },
      steps: [
        {
          title: { fa: "ترفند جوش‌شیرین برای هوموس ابریشمی", en: "Baking soda for silky chickpeas" },
          detail: { fa: "نصف قاشق چای‌خوری جوش‌شیرین در آب پخت نخود، pH را بالا می‌برد و پوست نخود را آن‌قدر نرم می‌کند که هوموس مثل ابریشم شود.", en: "Half a teaspoon of baking soda raises water pH, breaking down chickpea skins for ultra-smooth hummus." },
        },
        {
          title: { fa: "آیا نمک در آب پخت حبوبات را سفت می‌کند؟", en: "Does salt toughen beans?" },
          detail: { fa: "خیر — برعکس باور قدیمی، خیساندن و پخت حبوبات در آب کمی نمک‌دار (۱٪) یون کلسیم پوست را با سدیم جایگزین می‌کند و لوبیا را کرمی‌تر و خوش‌طعم‌تر می‌پزد.", en: "No—contrary to myth, modest salt (~1%) replaces toughening calcium ions in skins with sodium, making beans creamier." },
        },
      ],
      vocab: ["pH in Cooking", "Pectin Gelation", "Osmosis in Cooking"],
    },
    {
      id: "cul-sci-07",
      difficulty: "mid",
      question: { fa: "تفاوت درای براین (نمک‌سود خشک) و وت براین (آب‌نمک) برای مرغ و بوقلمون چیست؟", en: "Why do most modern test kitchens prefer dry brining over wet brining for roast poultry?" },
      tags: ["Brining", "Poultry", "Skin"],
      quickAnswer: {
        fa: "وت براین آب اضافه وارد گوشت می‌کند که طعم را کمی رقیق و پوست را خیس و لاستیکی می‌سازد؛ اما درای براین با نمکِ تنها در یخچالِ روباز، هم مغز گوشت را خوش‌نمک و آبدار نگه می‌دارد و هم پوست را برای تردشدن کاملاً خشک می‌کند.",
        en: "Wet brining injects water that dilutes meat flavor and leaves poultry skin waterlogged, whereas uncovered dry brining seasons deeply via salt diffusion while drying the skin for shattering crispness.",
      },
      steps: [
        {
          title: { fa: "دوز استاندارد نمک برای درای براین", en: "Standard dry-brine ratio" },
          detail: { fa: "حدود ۱ تا ۱٫۵٪ وزن گوشت نمک بزن (مثلاً ۱۵ گرم برای مرغ ۱٫۵ کیلویی) و ۱۲ تا ۲۴ ساعت روی توری در یخچال بگذار.", en: "Use ~1–1.5% salt by meat weight and rest uncovered on a wire rack overnight." },
        },
        {
          title: { fa: "افزودن کمی بیکینگ‌پودر روی پوست مرغ", en: "Baking powder skin hack" },
          detail: { fa: "مخلوط‌کردن نصف قاشق چای‌خوری بیکینگ‌پودر با نمک، pH پوست را کمی بالا می‌برد و تاول‌های ترد و طلایی می‌سازد.", en: "Mixing a little baking powder with the salt slightly raises skin pH for blistered, extra-crisp browning." },
        },
      ],
      vocab: ["Dry Brining", "Wet Brining", "pH in Cooking", "Maillard Reaction"],
    },
    {
      id: "cul-sci-08",
      difficulty: "mid",
      question: { fa: "چرا کرم‌کارامل یا کاستارد گاهی «دَلَمه» می‌شود یا بافت اسفنجیِ پر از حفره می‌گیرد؟", en: "Why does custard curdle or develop rubbery holes instead of staying silky?" },
      tags: ["Custard", "Coagulation", "Eggs"],
      quickAnswer: {
        fa: "وقتی دمای مخلوط تخم‌مرغ و شیر از حدود ۸۲–۸۵ درجه بالاتر برود (یا آب داخلش بجوشد)، پروتئین‌های تخم‌مرغ بیش‌ازحد منعقد شده، منقبض می‌شوند و آب را پس می‌دهند.",
        en: "Pushing egg-dairy mixtures past ~82–85°C causes proteins to over-coagulate, tighten violently, and squeeze water out into grainy curds or steam-pocked spongy holes.",
      },
      steps: [
        {
          title: { fa: "حمام آب گرم (بن‌ماری)", en: "Always use a water bath" },
          detail: { fa: "آبِ دور قالب نمی‌گذارد دیوارهٔ ظرف بالای ۱۰۰ درجه برود و انتقال گرما را ملایم و یکنواخت نگه می‌دارد.", en: "A hot water bath insulates the ramekins so heat enters gently from all sides." },
        },
        {
          title: { fa: "برداشتن هنگام لرزش ژله‌ای مرکز", en: "Pull while the center jiggles" },
          detail: { fa: "کرم‌کارامل را وقتی مرکزش حدود ۵ سانتی‌متر هنوز کمی لرزان است از فر بیرون بیاور تا با پخت پس‌ماند کامل ببندد.", en: "Remove when the center still wobbles slightly—carryover heat finishes the set without curdling." },
        },
      ],
      vocab: ["Coagulation", "Denaturation", "Nappe", "Carryover Cooking"],
    },
    {
      id: "cul-sci-09",
      difficulty: "mid",
      question: { fa: "چرا مربای خانگی گاهی خیلی آبکی می‌ماند یا پس از سردشدن شکرک می‌زند؟", en: "Why do homemade jams sometimes fail to set or turn grainy with sugar crystals?" },
      tags: ["Jam", "Pectin", "Invert Sugar"],
      quickAnswer: {
        fa: "بستن مربا به مثلث «پکتین + اسید + شکر کافی + دمای ۱۰۵ درجه» نیاز دارد؛ کمبود اسید در میوه‌های کم‌پکتین مانع ژل‌شدن می‌شود، و نبود اسید (آبلیمو) یا هم‌زدن بلورهای دیوارهٔ قابلمه باعث شکرک‌زدن می‌گردد.",
        en: "Jam gels only when pectin, sugar, acid, and ~105°C heat align; too little acid prevents pectin strands from linking and also lets sucrose recrystallize into grainy crunch.",
      },
      steps: [
        {
          title: { fa: "نقش دوگانهٔ آبلیمو", en: "Lemon juice's double duty" },
          detail: { fa: "آبلیمو هم pH را پایین می‌آورد تا رشته‌های پکتین به هم وصل شوند و هم بخشی از ساکارز را به شکر اینورت (ضد شکرک) می‌شکند.", en: "Lemon lowers pH to set pectin and converts some sucrose into crystal-blocking invert sugar." },
        },
        {
          title: { fa: "تست بشقاب فریزری", en: "The frozen plate wrinkle test" },
          detail: { fa: "قطره‌ای مربا روی نعلبکیِ سردشده در فریزر بگذار؛ اگر پس از ۳۰ ثانیه با هل‌دادن انگشت سطحش چروک افتاد، قوام آماده است.", en: "Drop jam on a chilled saucer—if it wrinkles cleanly when nudged after 30 seconds, it's set." },
        },
      ],
      vocab: ["Pectin Gelation", "Invert Sugar", "Sugar Syrup Stages"],
    },
    {
      id: "cul-sci-10",
      difficulty: "mid",
      question: { fa: "چرا مرینیت گوشت با کیوی یا آناناس تازه اگر بیش‌ازحد بماند، بافت کباب را خمیری و پودری می‌کند؟", en: "Why does marinating meat overnight in fresh kiwi or pineapple turn the surface mushy?" },
      tags: ["Enzymes", "Marinade", "Meat"],
      quickAnswer: {
        fa: "کیوی (اکتینیدین) و آناناس تازه (بروملین) آنزیم‌های پروتئاز بسیار قوی دارند که پیوند پروتئین‌های سطح گوشت را می‌شکنند؛ ۳۰ تا ۹۰ دقیقه گوشت سفت را ترد می‌کند اما زمان طولانی سطح آن را به خمیر تبدیل می‌سازد.",
        en: "Fresh kiwi (actinidin) and pineapple (bromelain) contain potent protease enzymes that digest surface proteins; 30–90 minutes tenderizes nicely, while overnight exposure breaks fibers into paste.",
      },
      steps: [
        {
          title: { fa: "تفاوت آناناس تازه و کنسروی", en: "Fresh vs canned fruit" },
          detail: { fa: "پاستوریزاسیون حرارتی در کمپوت آناناس این آنزیم را غیرفعال کرده است، بنابراین فقط میوهٔ خام این اثر را دارد.", en: "Canning heat deactivates bromelain—only raw fruit or unpasteurized juice tenderizes enzymatically." },
        },
        {
          title: { fa: "مرینیت‌های عادی فقط ۲–۳ میلی‌متر نفوذ می‌کنند", en: "Marinades stay mostly on the surface" },
          detail: { fa: "برخلاف نمک که عمیق نفوذ می‌کند، بیشتر مولکول‌های ادویه و اسید روی سطح گوشت می‌مانند؛ پس برش نازک یا شیارزدن بیشترین طعم را می‌دهد.", en: "Only salt diffuses deeply; spice aromatics coat the surface, so thinner cuts or scoring maximize flavor." },
        },
      ],
      vocab: ["Enzymatic Tenderizing", "Denaturation", "Dry Brining"],
    },
    {
      id: "cul-sci-11",
      difficulty: "senior",
      question: { fa: "چرا پورهٔ سیب‌زمینی اگر در غذاساز یا بلندر میکس شود، چسبناک و کش‌دار (مثل چسب چوب) می‌گردد؟", en: "Why does blending potatoes in a food processor turn mashed potatoes gluey and gummy?" },
      tags: ["Starch", "Potatoes", "Texture"],
      quickAnswer: {
        fa: "تیغه‌های پرسرعت دیوارهٔ سلول‌های پخته‌شدهٔ سیب‌زمینی را پاره می‌کنند و مقادیر عظیمی آمیلوزِ آزاد و ژلاتینی‌شده را رها می‌سازند که فوراً شبکه‌ای چسبناک می‌سازد.",
        en: "High-speed blades rupture cooked potato cell walls, flooding the mash with free gelatinized amylose starch that binds into elastic wallpaper paste.",
      },
      steps: [
        {
          title: { fa: "ابزار درست: پرس سیب‌زمینی (Ricer) یا الک", en: "Use a ricer or gentle masher" },
          detail: { fa: "عبور دادن سیب‌زمینی داغ از پرس یا گوشت‌کوب دستی سلول‌ها را سالم جدا می‌کند و بافتی ابری و لطیف می‌دهد.", en: "Pushing hot potatoes through a ricer separates intact cells for cloud-light texture." },
        },
        {
          title: { fa: "اول کره، بعد شیر گرم", en: "Coat with butter before milk" },
          detail: { fa: "افزودن کرهٔ زیاد پیش از شیر، ذرات نشاسته را با چربی می‌پوشاند و جلوی چسبندگی اضافه را می‌گیرد.", en: "Folding in melted butter before warm milk coats starch granules against gumminess." },
        },
      ],
      vocab: ["Starch Gelatinization", "Shortening & Fat Coating", "Mouthfeel"],
    },
    {
      id: "cul-sci-12",
      difficulty: "senior",
      question: { fa: "چگونه بدون دستگاه بستنی‌ساز صنعتی، بستنی خانگی را از یخ‌زدن و بلوری‌شدن (یخمکی‌شدن) نجات دهیم؟", en: "What food-science levers keep homemade ice cream velvety instead of icy and rock-hard?" },
      tags: ["Ice Cream", "Crystallization", "Invert Sugar"],
      quickAnswer: {
        fa: "نرمی بستنی یعنی ریزنگه‌داشتن بلورهای یخ (زیر ۵۰ میکرون) و پایین‌آوردن نقطهٔ انجماد آب؛ ترکیب چربی (خامه/زرده)، جایگزینی ۲۰–۳۰٪ شکر با شکر اینورت (عسل/گلوکز)، یک پایدارکننده (ثعلب یا ۰٫۱٪ زانتان) و انجماد سریع بهترین نتیجه را می‌دهد.",
        en: "Silky scoopability requires keeping ice crystals below ~50 microns and depressing freezing point via dairy fat, replacing 20–30% sucrose with invert sugar (honey/corn syrup), tiny hydrocolloids (salep/xanthan), and fast freezing.",
      },
      steps: [
        {
          title: { fa: "سردکردن کامل پایه پیش از هم‌زدن", en: "Age the base cold overnight" },
          detail: { fa: "پایهٔ بستنی را یک شب در یخچال (۴ درجه) بگذار تا پروتئین‌ها هیدراته شوند و هنگام ورود به دستگاه، زمان انجماد به حداقل برسد.", en: "Chill the custard base overnight at 4°C so it freezes rapidly into tiny crystals." },
        },
        {
          title: { fa: "جلوگیری از شوک دمایی در فریزر", en: "Prevent thaw-refreeze cycles" },
          detail: { fa: "هر بار درِ فریزر باز می‌شود بلورهای ریز ذوب شده و دوباره به بلورهای درشت و دندان‌گیر تبدیل می‌شوند؛ بستنی را در عمق فریزر و با لایهٔ چسبیده به سطح نگه دار.", en: "Store deep in the freezer with parchment pressed directly onto the surface to limit crystal coarsening." },
        },
      ],
      vocab: ["Crystallization Control", "Invert Sugar", "Hydrocolloids", "Xanthan Gum"],
    },
    {
      id: "cul-sci-13",
      difficulty: "senior",
      question: { fa: "در روش ولوتینگ چینی (Velveting) یک‌چهارم قاشق جوش‌شیرین چه کاری با بافت گوشت می‌کند؟", en: "How does a tiny pinch of baking soda in Chinese velveting transform tough beef into silky restaurant texture?" },
      tags: ["Velveting", "pH", "Chinese Cuisine"],
      quickAnswer: {
        fa: "جوش‌شیرین pH سطح گوشت را بالا می‌برد؛ در محیط قلیایی بار الکتریکی رشته‌های پروتئین یکدیگر را دفع می‌کنند و نمی‌توانند هنگام پخت شدید در ووک به هم بچسبند و آبشان را بیرون برانند.",
        en: "Baking soda raises surface pH, giving muscle proteins stronger net electrical repulsion so fibers can't tighten together and squeeze out moisture over blistering wok heat.",
      },
      steps: [
        {
          title: { fa: "دوز و زمان دقیق", en: "Respect dose and time" },
          detail: { fa: "برای ۵۰۰ گرم گوشت برش‌نازک، فقط نیم قاشق چای‌خوری جوش‌شیرین برای ۱۵ تا ۲۰ دقیقه کافی است و بعد با نشاسته و سس مخلوط می‌شود.", en: "Use ~½ tsp baking soda per 500g sliced beef for 15–20 minutes—too much leaves a soapy flavor." },
        },
      ],
      vocab: ["Velveting", "pH in Cooking", "Stir-Frying", "Carryover Moisture Loss"],
    },
    {
      id: "cul-sci-14",
      difficulty: "senior",
      question: { fa: "چرا در نودل رامن، نمک قلیایی (کانسویی) هم رنگ زرد می‌دهد و هم بافت فنری می‌سازد؟", en: "Why do ramen noodles turn yellow and springy without eggs when kansui alkaline salts are added?" },
      tags: ["Ramen", "Kansui", "Gluten"],
      quickAnswer: {
        fa: "آرد گندم رنگدانه‌های فلاونوئیدِ بی‌رنگ دارد که در محیط قلیاییِ کانسویی به زرد روشن تغییر رنگ می‌دهند؛ هم‌زمان قلیاییت پیوندهای دی‌سولفیدی شبکهٔ گلوتن را مستحکم می‌کند تا نودل در آبگوشت داغ له نشود.",
        en: "Alkaline kansui shifts naturally colorless wheat flavonoids to bright yellow while tightening gluten cross-links so thin noodles stay bouncy in steaming broth.",
      },
      steps: [
        {
          title: { fa: "ساخت کربنات سدیم خانگی از جوش‌شیرین", en: "DIY baked baking soda" },
          detail: { fa: "پختن جوش‌شیرین (بی‌کربنات سدیم) به مدت ۱ ساعت در فر ۱۲۰ درجه، آب و CO₂ آن را خارج کرده و به کربنات سدیمِ قلیایی‌تر تبدیل می‌کند.", en: "Baking sodium bicarbonate at 120°C for an hour drives off water and CO₂, creating stronger alkaline sodium carbonate." },
        },
      ],
      vocab: ["Noodle Alkaline Bounce (Kansui)", "pH in Cooking", "Gluten Network"],
    },
    {
      id: "cul-sci-15",
      difficulty: "senior",
      question: { fa: "چرا پخت گوشت در زودپز گاهی آن را با وجود زمان طولانی، خشک و ریش‌ریش می‌کند؟", en: "Why can pressure-cooked pot roast sometimes come out dry and stringy even when cooked in broth?" },
      tags: ["Pressure Cooking", "Collagen", "Natural Release"],
      quickAnswer: {
        fa: "دو دلیل اصلی: اول «تخلیهٔ سریع فشار» (Quick Release) که ناگهان نقطهٔ جوش آبِ درون گوشت ۱۲۰ درجه‌ای را به ۱۰۰ برمی‌گرداند و مایعات داخل رشته‌ها را به جوش و خروج وادار می‌کند؛ دوم استفاده از گوشت کم‌کلاژن و کم‌چرب.",
        en: "Two culprits: hitting quick-release drops the boiling point suddenly from 120°C to 100°C, violently flash-boiling moisture out of meat fibers; or using lean low-collagen cuts instead of chuck or shank.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی: رهاسازی طبیعی (Natural Release)", en: "Always natural-release meats" },
          detail: { fa: "پس از پایان تایمر، بگذار ۱۵ تا ۲۰ دقیقه فشار خودبه‌خود بخوابد تا دمای داخلی زیر ۱۰۰ درجه بیاید و آب درون گوشت بماند.", en: "Let pressure drop naturally for 15–20 minutes so liquids stay calmly inside muscle fibers." },
        },
        {
          title: { fa: "انتخاب برش پرکلاژن", en: "Pick collagen-rich cuts" },
          detail: { fa: "سردست، ماهیچه، گردن و دنده در زودپز ابریشمی می‌شوند اما فیله و راسته خشک می‌گردند.", en: "Chuck, shank, oxtail, and short ribs turn velvety under pressure; lean tenderloin dries out." },
        },
      ],
      vocab: ["Pressure Cooking Science", "Collagen Hydrolysis", "Carryover Moisture Loss"],
    },
  ],
};
