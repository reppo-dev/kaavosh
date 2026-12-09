import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Medicine Glossary (Part 4/6): Metabolism, Hormones & Nutrition (18) + Clinical Trials & EBM (18) = 36 terms.
 * Consumed by: src/data/medicine/glossary/index.ts & /domains/medicine/glossary.
 */
export const medicineTermsMetabEbm: GlossaryTerm[] = [
  /* ───────────── Metabolism, Hormones & Nutrition (18) ───────────── */
  {
    term: "Metabolism",
    fa: "متابولیسم (سوخت‌وساز بدن)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "مجموع تمام واکنش‌های شیمیایی در سلول‌ها برای تبدیل غذا به انرژی (کاتابولیسم) و ساخت‌و‌ترمیم بافت‌ها، پروتئین‌ها و هورمون‌ها (آنابولیسم).",
      en: "The complete sum of chemical reactions in cells that break down nutrients for energy (catabolism) and build or repair tissues (anabolism).",
    },
    analogy: {
      fa: "مثل کل اقتصاد یک شهر: هم بخش تولید برق و سوخت (تجزیه) و هم بخش ساخت‌وساز و بازسازی ساختمان‌ها (ساخت).",
      en: "Like a city's entire economy—both generating power from fuel and constructing or repairing infrastructure.",
    },
    inConversation: {
      fa: "«بخش عمدهٔ انرژی متابولیسم روزانه صرف زنده نگه داشتن اندام‌های حیاتی در حالت استراحت می‌شود، نه فقط ورزش.»",
      en: "“Most of your daily metabolism goes to keeping vital organs alive at rest, not just gym workouts.”",
    },
    related: ["Basal Metabolic Rate (BMR)", "Mitochondria", "Thyroid Hormones (T3/T4)"],
  },
  {
    term: "Insulin",
    fa: "انسولین",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمون کلیدی ساخته‌شده در پانکراس که پس از غذا ترشح می‌شود تا درهای سلول‌های عضله، کبد و چربی را باز کند و گلوکز خون را به‌سلامت برای مصرف یا ذخیره وارد سلول‌ها نماید.",
      en: "The pancreatic hormone released after meals that unlocks muscle, liver, and fat cells to pull glucose out of the bloodstream for fuel or storage.",
    },
    analogy: {
      fa: "مثل کلیدی که درهای انبار سلول‌ها را باز می‌کند تا قندِ خیابان خون وارد اتاق‌ها شود.",
      en: "Like the key opening cell doors so circulating blood sugar can enter and be used safely.",
    },
    inConversation: {
      fa: "«در دیابت نوع ۱ پانکراس انسولین نمی‌سازد، اما در دیابت نوع ۲ سلول‌ها نسبت به پیام انسولین کم‌حساس (مقاوم) شده‌اند.»",
      en: "“Type 1 diabetes reflects lack of insulin production; type 2 centers on cellular resistance to insulin's signal.”",
    },
    related: ["Insulin Resistance", "Glucagon", "HbA1c"],
  },
  {
    term: "Insulin Resistance",
    fa: "مقاومت به انسولین",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "وضعیتی که در آن سلول‌های عضله و کبد به دستور انسولین خوب پاسخ نمی‌دهند؛ پانکراس سال‌ها مجبور می‌شود انسولین چندبرابر ترشح کند تا قند خون بالا نرود و نهایتاً پیش‌دیابت یا دیابت نوع ۲ رخ می‌دهد.",
      en: "A metabolic state where cells respond poorly to insulin, forcing the pancreas to pump extra insulin for years before blood sugar eventually climbs.",
    },
    analogy: {
      fa: "مثل قفل زنگ‌زده‌ای که باید کلید را خیلی محکم‌تر و چندبار بچرخانی تا در باز شود.",
      en: "Like a sticky lock requiring far more turning force (extra insulin) to open the exact same door.",
    },
    inConversation: {
      fa: "«تمرین مقاومتی و پیاده‌روی پس از غذا حتی بدون کاهش وزن شدید، حساسیت عضلات به انسولین را به‌سرعت بهبود می‌دهند.»",
      en: "“Strength training and post-meal walks rapidly improve muscle insulin sensitivity.”",
    },
    related: ["Insulin", "HbA1c", "Triglycerides"],
  },
  {
    term: "Glucagon",
    fa: "گلوکاگون",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمون همتای متضاد انسولین در پانکراس که هنگام گرسنگی یا ورزش به کبد فرمان می‌دهد ذخایر گلیکوژن را آزاد کند تا قند خون بیش‌ازحد پایین نیفتد.",
      en: "Insulin's counterbalance hormone from the pancreas that signals the liver during fasting or exercise to release stored glucose so blood sugar never crashes.",
    },
    analogy: {
      fa: "انسولین قند اضافه را در انبار کبد ذخیره می‌کند و گلوکاگون هنگام نیاز در انبار را باز کرده و قند را به خون برمی‌گرداند.",
      en: "Insulin deposits glucose into the liver vault; glucagon withdraws it between meals to keep the brain fueled.",
    },
    inConversation: {
      fa: "«تعادل دقیق انسولین و گلوکاگون باعث می‌شود قند خون انسان در خواب ۸ ساعته هم پایدار بماند.»",
      en: "“The push-pull balance of insulin and glucagon keeps blood sugar stable even overnight.”",
    },
    related: ["Insulin", "Fasting Blood Glucose", "Homeostasis"],
  },
  {
    term: "Glycemic Index (GI)",
    fa: "شاخص گلیسمی (سرعت جهش قند خون)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "عددی از ۰ تا ۱۰۰ که نشان می‌دهد یک غذای کربوهیدراتی چقدر سریع قند خون را بالا می‌برد؛ همراه کردن آن با فیبر، پروتئین و چربی سالم جهش قند را به‌شدت ملایم می‌کند.",
      en: "A 0–100 scale ranking how rapidly a carbohydrate food raises blood glucose—dramatically blunted when paired with fiber, protein, and healthy fats.",
    },
    analogy: {
      fa: "کربوهیدرات با GI بالا مثل ریختن کاغذ خشک روی آتش است (شعلهٔ سریع و خاموشی سریع)؛ غذای پرفیبر مثل چوب بلوط است که آرام و طولانی می‌سوزد.",
      en: "High-GI sugar burns like dry kindling (quick spike and crash); fiber-rich whole foods burn like seasoned oak logs.",
    },
    inConversation: {
      fa: "«بار گلیسمی (Glycemic Load) از شاخص گلیسمی کاربردی‌تر است چون مقدار واقعی سهم غذا را هم لحاظ می‌کند.»",
      en: "“Glycemic Load is even more practical than Glycemic Index because it accounts for actual portion size.”",
    },
    related: ["Insulin", "Dietary Fiber", "Fasting Blood Glucose"],
  },
  {
    term: "GLP-1",
    fa: "هورمون GLP-1 (سیگنال سیری روده-مغز)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمون روده‌ای طبیعی که پس از غذا ترشح می‌شود، تخلیهٔ معده را آرام می‌کند، ترشح انسولین وابسته به قند را تقویت کرده و پیام سیری به مغز می‌فرستد؛ پایهٔ نسل جدید داروهای دیابت و چاقی است.",
      en: "A natural gut incretin hormone released after eating that slows stomach emptying, boosts glucose-dependent insulin, and signals satiety to the brain.",
    },
    analogy: {
      fa: "مثل پیامک «غذا رسید، فعلاً سیرم» که روده به مرکز اشتهای مغز می‌فرستد تا پرخوری متوقف شود.",
      en: "Like a text message from the gut to the brain saying 'fuel has arrived—quiet the hunger noise.'",
    },
    inConversation: {
      fa: "«داروهای آگونیست GLP-1 نیمه‌عمر این هورمون را از چند دقیقه به یک هفته می‌رسانند.»",
      en: "“GLP-1 receptor agonist medications extend this natural hormone's signal from minutes to a full week.”",
    },
    related: ["Agonist", "Insulin", "Leptin", "Ghrelin"],
  },
  {
    term: "Basal Metabolic Rate (BMR)",
    fa: "نرخ متابولیسم پایه (BMR)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "حداقل کالری مورد نیاز بدن در ۲۴ ساعت صرفاً برای زنده نگه داشتن قلب، مغز، ریه، کبد و سلول‌ها در حالت استراحت کامل (حدود ۶۰ تا ۷۰ درصد مصرف کل روزانه).",
      en: "The baseline calories burned over 24 hours at complete rest just to run the brain, heart, lungs, liver, and cellular maintenance (~60–70% of daily burn).",
    },
    analogy: {
      fa: "مثل قبض برق ثابت یک ساختمان حتی وقتی هیچ‌کس دستگاه اضافه‌ای روشن نکرده است.",
      en: "Like the baseline electricity a building uses just to keep refrigeration, servers, and lights running.",
    },
    inConversation: {
      fa: "«تودهٔ عضلانی بیشتر و عملکرد طبیعی تیروئید سهم مهمی در حفظ نرخ متابولیسم پایه دارند.»",
      en: "“Lean muscle mass and healthy thyroid function strongly influence your basal metabolic rate.”",
    },
    related: ["Metabolism", "Thyroid Hormones (T3/T4)", "DEXA Scan"],
  },
  {
    term: "Macronutrients",
    fa: "درشت‌مغذی‌ها (پروتئین، کربوهیدرات، چربی)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "سه گروه اصلی تأمین‌کنندهٔ انرژی و مصالح ساختمانی بدن که به مقادیر گرمی نیاز داریم: کربوهیدرات (۴ کالری/گرم)، پروتئین (۴ کالری/گرم) و چربی (۹ کالری/گرم).",
      en: "The three large-quantity dietary building blocks providing energy and structure: carbohydrates (4 kcal/g), protein (4 kcal/g), and fats (9 kcal/g).",
    },
    analogy: {
      fa: "کربوهیدرات سوخت سریع است، پروتئین آجر و سیمان ترمیم بافت‌ها، و چربی عایق، منبع هورمون و سوخت ذخیره.",
      en: "Carbs are ready fuel, protein supplies structural bricks, and fats build cell membranes and hormones.",
    },
    inConversation: {
      fa: "«تقسیم پروتئین کافی در تمام وعده‌ها به حفظ تودهٔ عضلانی و سیری طولانی‌تر کمک می‌کند.»",
      en: "“Spreading adequate protein across meals supports muscle retention and steadier satiety.”",
    },
    related: ["Micronutrients", "Dietary Fiber", "Omega-3 Fatty Acids"],
  },
  {
    term: "Micronutrients",
    fa: "ریزمغذی‌ها (ویتامین‌ها و املاح)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "ویتامین‌ها و مواد معدنی (مثل آهن، روی، منیزیم، فولات و ویتامین D) که کالری ندارند اما در مقادیر میلی‌گرمی یا میکروگرمی برای صدها آنزیم حیاتی بدن ضروری‌اند.",
      en: "Essential vitamins and minerals (iron, magnesium, zinc, folate, vitamin D) carrying zero calories yet acting as vital cofactors for hundreds of enzymes.",
    },
    analogy: {
      fa: "مثل شمع و روغن موتور در ماشین: سوخت نیستند، اما بدون آن‌ها حتی با باک پر هم موتور درست کار نمی‌کند.",
      en: "Like spark plugs and oil—they don't supply fuel calories, yet the engine stalls without them.",
    },
    inConversation: {
      fa: "«فردی که کالری کافی یا حتی زیاد می‌خورد ممکن است هم‌زمان دچار کمبود ریزمغذی‌هایی مثل آهن یا ویتامین D باشد.»",
      en: "“Someone eating plenty of calories can still have significant micronutrient deficiencies like iron or vitamin D.”",
    },
    related: ["Macronutrients", "Vitamin D (25-OH-D)", "Ferritin"],
  },
  {
    term: "Vitamin D (25-OH-D)",
    fa: "ویتامین D (شاخص ۲۵-هیدروکسی)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "پیش‌هورمون محلول در چربی که با نور آفتاب در پوست ساخته می‌شود و برای جذب کلسیم، استحکام استخوان و تنظیم سیستم ایمنی حیاتی است؛ شکل آزمایشگاهی دقیق آن 25(OH)D است.",
      en: "A fat-soluble pro-hormone synthesized via sunlight that regulates calcium absorption, bone density, and immune signaling—measured accurately via blood 25(OH)D.",
    },
    analogy: {
      fa: "مثل کلید انبار کلسیم در روده: بدون ویتامین D بخش بزرگی از کلسیم غذا جذب استخوان نمی‌شود.",
      en: "Like the absorption gatekeeper that lets dietary calcium actually enter the bloodstream and strengthen bones.",
    },
    inConversation: {
      fa: "«مصرف خودسرانهٔ دوزهای نجومی ویتامین D می‌تواند مسمومیت و بالارفتن کلسیم خون ایجاد کند؛ همیشه بر اساس آزمایش تنظیم شود.»",
      en: "“Because vitamin D is fat-soluble, megadosing without testing 25(OH)D risks calcium toxicity.”",
    },
    related: ["Micronutrients", "DEXA Scan", "Bioavailability"],
  },
  {
    term: "Electrolytes",
    fa: "الکترولیت‌ها (سدیم، پتاسیم، منیزیم، کلر)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "املاح دارای بار الکتریکی در مایعات بدن که تعادل آب، هدایت سیگنال عصبی و انقباض منظم عضلات و قلب را ممکن می‌سازند.",
      en: "Electrically charged minerals—sodium, potassium, chloride, calcium, magnesium—essential for fluid balance, nerve impulses, and heart rhythm.",
    },
    analogy: {
      fa: "مثل محلول رسانای داخل باتری: آب خالی بدون الکترولیت نمی‌تواند جرقهٔ عصبی و ضربان قلب را منتقل کند.",
      en: "Like the conductive fluid inside a battery enabling electrical signals across nerves and heart muscle.",
    },
    inConversation: {
      fa: "«در اسهال شدید یا تعریق طولانی، نوشیدن فقط آب خالص بدون الکترولیت می‌تواند سدیم خون را خطرناک پایین بیاورد.»",
      en: "“During heavy sweating or stomach illness, replacing electrolytes alongside water prevents dangerous hyponatremia.”",
    },
    related: ["Dehydration & ORS", "Nephron", "Arrhythmia"],
  },
  {
    term: "Omega-3 Fatty Acids",
    fa: "اسیدهای چرب امگا-۳ (EPA و DHA)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "اسیدهای چرب غیراشباع ضروری (به‌ویژه EPA و DHA در ماهی‌های چرب) که جزء ساختاری غشای سلول‌های مغز و شبکیه‌اند و به کاهش تری‌گلیسرید و تعدیل التهاب کمک می‌کنند.",
      en: "Essential polyunsaturated fats—especially marine EPA and DHA—forming brain and retinal cell membranes while lowering triglycerides and moderating inflammation.",
    },
    analogy: {
      fa: "مثل روغن انعطاف‌دهنده‌ای که دیواره‌های سلول‌های مغز و عروق را نرم و واکنش‌پذیر نگه می‌دارد.",
      en: "Like flexible building oil that keeps neural and vascular cell membranes supple and responsive.",
    },
    inConversation: {
      fa: "«تبدیل امگا-۳ گیاهی (ALA در گردو و بذر کتان) به EPA و DHA در بدن محدود است، بنابراین ماهی چرب یا مکمل جلبک منبع مستقیم‌تری است.»",
      en: "“Human conversion of plant ALA into EPA/DHA is low, making fatty fish or algae oil much more direct sources.”",
    },
    related: ["Triglycerides", "Inflammation", "Macronutrients"],
  },
  {
    term: "Dietary Fiber",
    fa: "فیبر غذایی (محلول و نامحلول)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "بخش‌های گیاهیِ غیرقابل‌هضم توسط آنزیم‌های انسان که قند و کلسترول را به دام می‌اندازند (فیبر محلول)، حرکات روده را منظم می‌کنند (نامحلول) و غذای اصلی میکروبیوم روده‌اند.",
      en: "Indigestible plant carbohydrates: soluble fiber forms a gel slowing glucose and LDL absorption, insoluble fiber supports regularity, and fermentable fibers feed gut microbes.",
    },
    analogy: {
      fa: "مثل اسفنج و جاروی هوشمند روده که هم قند و چربی اضافه را مهار می‌کند و هم غذای باکتری‌های مفید را می‌رساند.",
      en: "Like a gentle sponge slowing sugar spikes while doubling as gourmet fertilizer for beneficial gut bacteria.",
    },
    inConversation: {
      fa: "«بیشتر بزرگسالان کمتر از نصف مقدار توصیه‌شده (۲۵ تا ۳۸ گرم در روز) فیبر غذایی دریافت می‌کنند.»",
      en: "“Most adults consume barely half the recommended 25–38 grams of daily dietary fiber.”",
    },
    related: ["Gut Microbiome", "Probiotics vs Prebiotics", "Glycemic Index (GI)"],
  },
  {
    term: "Gut Microbiome",
    fa: "میکروبیوم روده",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "اکوسیستم عظیم تریلیون‌ها باکتری، قارچ و میکروبِ همزیست در رودهٔ بزرگ که فیبر را به اسیدهای چرب مفید (مثل بوتیرات) تبدیل کرده و بر ایمنی و متابولیسم اثر می‌گذارند.",
      en: "The trillions of resident microbes in the digestive tract that ferment fiber into beneficial short-chain fatty acids, educate immune cells, and support metabolic health.",
    },
    analogy: {
      fa: "مثل یک باغ گیاه‌شناسی و کارخانهٔ تخمیر داخلی که هرچه غذاهای گیاهی متنوع‌تری بدهی، گونه‌های مفیدش غنی‌تر می‌شوند.",
      en: "Like an internal rainforest ecosystem that thrives on diverse plant fibers and suffers from unnecessary broad antibiotics.",
    },
    inConversation: {
      fa: "«تنوع گیاهی در رژیم هفتگی یکی از قوی‌ترین شاخص‌های غنای میکروبیوم روده است.»",
      en: "“Eating a wide variety of plant foods each week strongly correlates with gut microbiome diversity.”",
    },
    related: ["Dietary Fiber", "Probiotics vs Prebiotics", "Fecal Microbiota Transplant (FMT)"],
  },
  {
    term: "Probiotics vs Prebiotics",
    fa: "پروبیوتیک در برابر پری‌بیوتیک",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "پروبیوتیک‌ها خود میکروب‌های زندهٔ مفید (در ماست، کفیر یا مکمل) هستند، در حالی که پری‌بیوتیک‌ها فیبرهای اختصاصی و غذای موردعلاقهٔ باکتری‌های مفید رودهٔ شما هستند.",
      en: "Probiotics are live beneficial microbes (in yogurt, kefir, or supplements), whereas prebiotics are the specialized plant fibers that feed your existing good bacteria.",
    },
    analogy: {
      fa: "پروبیوتیک مثل کاشتن بذر جدید در باغچه است؛ پری‌بیوتیک مثل کود و آب برای رشد گیاهان خود باغچه.",
      en: "Probiotics add new seeds to the garden; prebiotics are the fertilizer helping resident microbes flourish.",
    },
    inConversation: {
      fa: "«بدون مصرف پری‌بیوتیک‌های غذایی مثل حبوبات، پیاز و جو دوسر، بسیاری از پروبیوتیک‌های مکمل دوام زیادی در روده ندارند.»",
      en: "“Without prebiotic fiber from foods like oats, legumes, and garlic, supplemented probiotics rarely stick around.”",
    },
    related: ["Gut Microbiome", "Dietary Fiber", "Microvilli"],
  },
  {
    term: "Thyroid Hormones (T3/T4)",
    fa: "هورمون‌های تیروئید (T3 و T4)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمون‌های تنظیم‌کنندهٔ سرعت سوخت‌وساز، دمای بدن و ضربان قلب؛ غدهٔ تیروئید بیشتر T4 (فرم ذخیره) می‌سازد و بافت‌ها آن را به T3 (فرم فعال) تبدیل می‌کنند.",
      en: "Metabolic throttle hormones governing energy burn, warmth, and heart rate—the thyroid mostly releases storage T4, which tissues convert into active T3.",
    },
    analogy: {
      fa: "مثل دندهٔ سرعت کل کارخانهٔ بدن: کمبودشان همه‌چیز را کند و سرد می‌کند و زیادیشان موتور را داغ و بی‌قرار.",
      en: "Like the body's master metabolic RPM dial—too low slows everything down; too high overheats the engine.",
    },
    inConversation: {
      fa: "«برای بررسی دقیق عملکرد تیروئید، پزشک TSH را کنار Free T4 و در صورت نیاز Free T3 تفسیر می‌کند.»",
      en: "“Clinicians interpret TSH alongside Free T4 to distinguish overt from subclinical thyroid dysfunction.”",
    },
    related: ["TSH", "Basal Metabolic Rate (BMR)", "Metabolism"],
  },
  {
    term: "Leptin",
    fa: "لپتین (هورمون سیری بلندمدت)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمونی که سلول‌های چربی ترشح می‌کنند تا به هیپوتالاموس مغز گزارش دهند ذخایر انرژی بدن کافی است و اشتها را کاهش دهند؛ در چاقی، «مقاومت به لپتین» این پیام را مختل می‌کند.",
      en: "A hormone secreted by fat cells signaling sufficient long-term energy reserves to the brain—often blunted in obesity via leptin resistance.",
    },
    analogy: {
      fa: "مثل عقربهٔ نشانگر سوخت باک در داشبورد: اگر سنسور خراب شود (مقاومت به لپتین)، با وجود باک پر، چراغ بنزین همچنان روشن می‌ماند!",
      en: "Like a fuel gauge telling the brain the tank is full—in leptin resistance, the warning light stays on even with a full tank.",
    },
    inConversation: {
      fa: "«کم‌خوابی سطح لپتین را پایین و گرلین را بالا می‌برد؛ به همین دلیل فردای شب بی‌خوابی هوس شیرینی بیشتر می‌شود.»",
      en: "“Sleep deprivation lowers leptin and raises ghrelin, driving strong cravings the next day.”",
    },
    related: ["Ghrelin", "GLP-1", "Sleep Architecture"],
  },
  {
    term: "Ghrelin",
    fa: "گرلین (هورمون گرسنگی)",
    category: "metabolism-nutrition-endocrine",
    definition: {
      fa: "هورمونی که معدهٔ خالی پیش از وعده‌های غذایی ترشح می‌کند تا حس گرسنگی ایجاد کند و پس از خوردن غذا به‌سرعت افت می‌کند.",
      en: "The stomach-derived 'hunger hormone' that rises rhythmically before habitual meal times and drops once food stretches and nourishes the gut.",
    },
    analogy: {
      fa: "مثل زنگ ساعت ناهار معده که یادآوری می‌کند وقت سوخت‌گیری رسیده — و جالب است که حتی اگر غذا نخوری، پس از مدتی دوباره آرام می‌شود.",
      en: "Like a mealtime alarm bell from an empty stomach that rises in waves rather than forever.",
    },
    inConversation: {
      fa: "«وعده‌های غنی از پروتئین و فیبر سطح گرلین را طولانی‌تر از کربوهیدرات‌های ساده پایین نگه می‌دارند.»",
      en: "“Protein- and fiber-rich meals suppress ghrelin far longer than refined snacks.”",
    },
    related: ["Leptin", "GLP-1", "Macronutrients"],
  },

  /* ───────────── Clinical Trials & Evidence (EBM) (18) ───────────── */
  {
    term: "Evidence-Based Medicine (EBM)",
    fa: "پزشکی مبتنی بر شواهد (EBM)",
    category: "clinical-research-ebm",
    definition: {
      fa: "تصمیم‌گیری بالینی با ترکیب سه ضلع: بهترین شواهد علمی به‌روز، مهارت و تجربهٔ پزشک، و ارزش‌ها و ترجیحات خود بیمار — نه اتکا به حدس، عادت یا تبلیغات.",
      en: "Clinical decision-making integrating the best current research evidence, clinical expertise, and individual patient values—replacing guesswork or anecdotes.",
    },
    analogy: {
      fa: "مثل سه‌پایهٔ دوربین: اگر فقط شواهد آماری بدون نگاه به شرایط بیمار باشد یا فقط تجربهٔ شخصی بدون علم، تصویر کج می‌شود.",
      en: "Like a three-legged stool combining solid science, clinical judgment, and the patient's own priorities.",
    },
    inConversation: {
      fa: "«در هرم پزشکی مبتنی بر شواهد، مرور نظام‌مند و RCT بسیار بالاتر از گزارش یک تجربهٔ فردی قرار می‌گیرند.»",
      en: "“In Evidence-Based Medicine, randomized trials and systematic reviews carry far more weight than personal anecdotes.”",
    },
    related: ["Randomized Controlled Trial (RCT)", "Meta-Analysis", "Systematic Review"],
  },
  {
    term: "Randomized Controlled Trial (RCT)",
    fa: "کارآزمایی تصادفی کنترل‌شده (RCT)",
    category: "clinical-research-ebm",
    definition: {
      fa: "استاندارد طلایی اثبات اثر یک درمان که در آن شرکت‌کنندگان به شکل کاملاً تصادفی (قرعه‌کشی) در گروه درمان یا گروه کنترل قرار می‌گیرند تا عوامل پنهان در دو گروه متعادل شوند.",
      en: "The gold-standard clinical study randomly assigning participants to an intervention or control group so hidden confounders balance out fairly.",
    },
    analogy: {
      fa: "مثل تقسیم تصادفی بازیکنان به دو تیم با سکه انداختن تا مطمئن شویم برتری یک تیم واقعاً به‌خاطر کفش جدید بوده، نه بهتر بودن بازیکنانش.",
      en: "Like flipping a coin to assign teams so any difference in outcome comes from the treatment, not pre-existing differences.",
    },
    inConversation: {
      fa: "«تا پیش از انتشار نتیجهٔ یک RCT با حجم نمونهٔ کافی، ادعای اثربخشی یک مکمل فقط در حد فرضیه است.»",
      en: "“Until backed by a well-powered RCT, a supplement's dramatic claim remains a hypothesis.”",
    },
    related: ["Double-Blind Trial", "Control Group", "Confounding Variable"],
  },
  {
    term: "Double-Blind Trial",
    fa: "کارآزمایی دوسوکور",
    category: "clinical-research-ebm",
    definition: {
      fa: "طراحی پژوهشی که در آن تا پایان آزمایش نه بیمار و نه پزشک ارزیاب نمی‌دانند کدام فرد داروی واقعی و کدام دارونما گرفته است تا اثر تلقین و سوگیری ارزیابی حذف شود.",
      en: "A trial design where neither participants nor clinicians know who receives active treatment versus placebo until data lock, removing expectation bias.",
    },
    analogy: {
      fa: "مثل تست کور قهوه که نه داور و نه سروکننده نمی‌دانند کدام فنجان متعلق به کدام برند است.",
      en: "Like a blind taste test where neither judge nor server knows which cup holds which brew.",
    },
    inConversation: {
      fa: "«در مطالعهٔ دوسوکور، اگر پزشک نداند بیمار کدام قرص را خورده، ناخواسته علائم گروه درمان را خوش‌بینانه‌تر ثبت نمی‌کند.»",
      en: "“Double-blinding stops both placebo expectations in patients and unconscious scoring bias in researchers.”",
    },
    related: ["Randomized Controlled Trial (RCT)", "Placebo Effect", "Control Group"],
  },
  {
    term: "Control Group",
    fa: "گروه کنترل (شاهد)",
    category: "clinical-research-ebm",
    definition: {
      fa: "گروه مقایسه در یک مطالعه که درمان استاندارد فعلی یا دارونما دریافت می‌کند تا مشخص شود آیا بهبودی واقعاً ناشی از داروی جدید بوده یا گذر طبیعی زمان.",
      en: "The baseline comparison arm receiving placebo or standard care so researchers can tell true treatment benefit apart from natural recovery.",
    },
    analogy: {
      fa: "اگر سرماخوردگی بدون دارو در ۵ روز خوب می‌شود، بدون گروه کنترل هر دمنوشی که روز سوم بخوری به نظرت معجزه‌گر می‌آید!",
      en: "Without a control group, any remedy taken right before a cold naturally clears looks like a miracle cure.",
    },
    inConversation: {
      fa: "«در بیماری‌های جدی مثل سرطان، به دلایل اخلاقی گروه کنترل معمولاً بهترین درمان استاندارد موجود را می‌گیرد، نه دارونمای خالی.»",
      en: "“In serious illnesses, ethics require the control group to receive standard-of-care therapy rather than no treatment.”",
    },
    related: ["Randomized Controlled Trial (RCT)", "Placebo Effect", "Double-Blind Trial"],
  },
  {
    term: "Confounding Variable",
    fa: "متغیر مخدوش‌گر (عامل پنهان)",
    category: "clinical-research-ebm",
    definition: {
      fa: "عامل سومی که هم با رفتار مورد بررسی و هم با نتیجهٔ سلامتی مرتبط است و در مطالعات مشاهده‌ای باعث نتیجه‌گیری غلط می‌شود (مثل درآمد یا سیگار).",
      en: "A hidden third factor linked to both the exposure and the health outcome that creates misleading associations in observational studies.",
    },
    analogy: {
      fa: "فروش بستنی و آمار غرق‌شدن هم‌زمان بالا می‌روند؛ اما بستنی مقصر نیست، «گرمای تابستان» متغیر مخدوش‌گر پنهان است!",
      en: "Ice-cream sales and drownings rise together not because ice cream is dangerous, but because summer heat is the confounder.",
    },
    inConversation: {
      fa: "«افرادی که روزانه مولتی‌ویتامین می‌خورند اغلب ورزشکارتر و مرفه‌ترند؛ این سوگیری کاربر سالم یک متغیر مخدوش‌گر کلاسیک است.»",
      en: "“People who buy daily vitamins also exercise and eat better—a classic healthy-user confounding variable.”",
    },
    related: ["Correlation vs Causation", "Cohort Study", "Randomized Controlled Trial (RCT)"],
  },
  {
    term: "Correlation vs Causation",
    fa: "همبستگی در برابر علیت",
    category: "clinical-research-ebm",
    definition: {
      fa: "همبستگی یعنی دو پدیده با هم حرکت می‌کنند، اما علیت یعنی یکی واقعاً علت دیگری است؛ بسیاری از تیترهای پرسر‌وصدای تغذیه همبستگی ساده را به‌غلط علیت معرفی می‌کنند.",
      en: "Correlation means two variables move together; causation means changing one actually drives the other—a distinction routinely blurred in health headlines.",
    },
    analogy: {
      fa: "داشتن چتر در خیابان با بارندگی همبستگی قوی دارد، اما بستن چترها باعث توقف باران نمی‌شود.",
      en: "Carrying umbrellas correlates tightly with rain, yet banning umbrellas won't make the sky sunny.",
    },
    inConversation: {
      fa: "«وقتی تیتری می‌گوید «این خوراکی عمر را زیاد می‌کند»، اول بپرسید آیا مطالعه مشاهده‌ای (همبستگی) بوده یا RCT (علیت)؟»",
      en: "“Whenever a headline claims a food extends life, check if it's observational correlation or experimental causation.”",
    },
    related: ["Confounding Variable", "Cohort Study", "Randomized Controlled Trial (RCT)"],
  },
  {
    term: "Sensitivity",
    fa: "حساسیت تست (توان کشف بیماران)",
    category: "clinical-research-ebm",
    definition: {
      fa: "درصدی از افراد واقعاً بیمار که تست آن‌ها را به‌درستی مثبت تشخیص می‌دهد؛ تست با حساسیت بسیار بالا برای غربالگری عالی است چون اگر منفی شود با اطمینان بالا بیماری رد می‌شود (SnNout).",
      en: "The probability a test correctly flags someone who truly has the disease—high sensitivity is prized for screening because a negative result reliably rules disease out.",
    },
    analogy: {
      fa: "مثل تور ماهیگیری با چشمه‌های بسیار ریز: هیچ ماهی (بیماری) فرار نمی‌کند، هرچند ممکن است چند شاخه و برگ بی‌خطر (مثبت کاذب) هم گیر بیفتد.",
      en: "Like a fine-mesh net that catches almost every true case, even if it occasionally scoops up harmless seaweed.",
    },
    inConversation: {
      fa: "«تست D-Dimer حساسیت بسیار بالایی دارد؛ پس نتیجهٔ منفی آن در فرد کم‌خطر عملاً آمبولی ریه را رد می‌کند.»",
      en: "“D-dimer has very high sensitivity, so a negative result in a low-risk patient effectively rules out a clot.”",
    },
    related: ["Specificity", "False Positive / False Negative", "Screening vs Diagnostic Test"],
  },
  {
    term: "Specificity",
    fa: "ویژگی تست (توان تفکیک سالم‌ها)",
    category: "clinical-research-ebm",
    definition: {
      fa: "درصدی از افراد واقعاً سالم که تست آن‌ها را به‌درستی منفی اعلام می‌کند؛ تست با ویژگی بالا برای تأیید نهایی بیماری عالی است چون مثبت‌شدنش به‌ندرت اشتباه است (SpPin).",
      en: "The probability a test correctly returns negative in healthy people—high specificity is essential for confirmation because a positive result strongly rules disease in.",
    },
    analogy: {
      fa: "مثل تشخیص اثر انگشت: اگر تطابق داد با اطمینان بسیار بالا خود شخص است و افراد بی‌گناه را اشتباهی متهم نمی‌کند.",
      en: "Like a fingerprint match that rarely accuses an innocent person, making a positive result highly trustworthy.",
    },
    inConversation: {
      fa: "«پس از یک تست غربالگری با حساسیت بالا، معمولاً تست دوم با ویژگی بالا برای تأیید قطعی انجام می‌شود.»",
      en: "“High-sensitivity screening tests are routinely followed by high-specificity confirmatory tests.”",
    },
    related: ["Sensitivity", "Positive Predictive Value (PPV)", "False Positive / False Negative"],
  },
  {
    term: "Positive Predictive Value (PPV)",
    fa: "ارزش اخباری مثبت (PPV)",
    category: "clinical-research-ebm",
    definition: {
      fa: "احتمال این‌که اگر نتیجهٔ تست شما مثبت شد، واقعاً بیمار باشید؛ نکتهٔ شگفت‌انگیز ریاضی این است که در بیماری‌های بسیار نادر، حتی تست با دقت ۹۹٪ هم می‌تواند بیشتر مثبت‌هایش کاذب باشد!",
      en: "The chance that a positive test truly means you have the condition—heavily dependent on disease prevalence, so screening rare diseases yields many false positives.",
    },
    analogy: {
      fa: "اگر در یک ورزشگاه ۱۰٬۰۰۰ نفری فقط ۱ نفر کلید گمشده دارد و دستگاه فلزیاب ۱٪ خطا کند، ۱۰۰ نفر اشتباهی بوق می‌زنند؛ پس احتمال واقعی‌بودن بوق فقط ۱ از ۱۰۱ است!",
      en: "If only 1 person in 10,000 has a rare condition and a test has a 1% false-alarm rate, 100 healthy people flag positive for every 1 true case.",
    },
    inConversation: {
      fa: "«همین اثر PPV دلیل علمی آن است که انجام تست‌های کل‌بدن بی‌دلیل در افراد سالم بدون علامت توصیه نمی‌شود.»",
      en: "“Low PPV in low-prevalence populations explains why indiscriminate full-body screening often causes unnecessary anxiety.”",
    },
    related: ["Sensitivity", "Specificity", "Overdiagnosis"],
  },
  {
    term: "False Positive / False Negative",
    fa: "مثبت کاذب در برابر منفی کاذب",
    category: "clinical-research-ebm",
    definition: {
      fa: "مثبت کاذب یعنی فرد سالم است اما تست به اشتباه هشدار بیماری می‌دهد (اضطراب و پیگیری اضافه)؛ منفی کاذب یعنی فرد بیمار است اما تست بیماری را نمی‌بیند (تأخیر در درمان).",
      en: "A false positive wrongly flags disease in a healthy person (triggering anxiety and extra procedures); a false negative misses real disease.",
    },
    analogy: {
      fa: "مثبت کاذب مثل آژیر حریق بی‌دلیل هنگام سوختن نان تست است؛ منفی کاذب مثل آژیری که باتری‌اش تمام شده و آتش واقعی را خبر نمی‌دهد.",
      en: "A false positive is a smoke alarm tripped by burnt toast; a false negative is a dead alarm silent during a real fire.",
    },
    inConversation: {
      fa: "«انجام تست سریع ویروس خیلی زود در روز اول علائم، خطر منفی کاذب را بالا می‌برد.»",
      en: "“Swabbing too early on day one of symptoms raises the chance of a false negative.”",
    },
    related: ["Sensitivity", "Specificity", "Positive Predictive Value (PPV)"],
  },
  {
    term: "Relative Risk vs Absolute Risk",
    fa: "خطر نسبی در برابر خطر مطلق",
    category: "clinical-research-ebm",
    definition: {
      fa: "تیترهای خبری معمولاً کاهش یا افزایش خطر «نسبی» را می‌گویند (مثلاً ۵۰٪ کاهش!) که می‌تواند فقط تغییر از ۲ در هزار به ۱ در هزار باشد — خطر «مطلق» واقعیت واقعی زندگی شما را نشان می‌دهد.",
      en: "Relative risk expresses a percentage ratio ('50% lower risk!'), whereas absolute risk gives the real-world difference (dropping from 2 in 1,000 to 1 in 1,000).",
    },
    analogy: {
      fa: "اگر دو بلیط قرعه‌کشی بخری، شانس بردت «۱۰۰٪ افزایش نسبی» یافته، اما شانس مطلقت از ۱ در میلیون فقط شده ۲ در میلیون!",
      en: "Buying two lottery tickets gives a '100% relative increase' in winning odds while barely nudging your absolute chance.",
    },
    inConversation: {
      fa: "«همیشه قبل از ترسیدن یا هیجان‌زده شدن از یک خبر پزشکی، بپرسید تغییر خطر مطلق چند نفر در هر ۱۰۰ نفر بوده است.»",
      en: "“Never react to a '40% lower risk' headline until you check the absolute risk reduction.”",
    },
    related: ["Number Needed to Treat (NNT)", "Evidence-Based Medicine (EBM)", "Confidence Interval"],
  },
  {
    term: "Number Needed to Treat (NNT)",
    fa: "تعداد لازم برای درمان (NNT)",
    category: "clinical-research-ebm",
    definition: {
      fa: "تعداد بیمارانی که باید یک دارو را برای مدت مشخص مصرف کنند تا از یک رویداد نامطلوب (مثل یک سکته) پیشگیری شود؛ هرچه NNT به ۱ نزدیک‌تر باشد، اثر مستقیم دارو قوی‌تر است.",
      en: "How many patients must receive a treatment over a set period to prevent one bad outcome (e.g., one stroke)—calculated as 1 divided by Absolute Risk Reduction.",
    },
    analogy: {
      fa: "اگر با بستن کمربند ایمنی از هر ۲۰ تصادف شدید ۱ جان نجات پیدا کند، NNT برابر ۲۰ است.",
      en: "If a treatment lowers 5-year risk from 10% to 8% (2% absolute drop), NNT is 50 people treated to prevent one event.",
    },
    inConversation: {
      fa: "«مقایسهٔ NNT در کنار NNH (تعداد لازم برای ایجاد یک عارضه) شفاف‌ترین ترازوی سود و زیان هر دارو است.»",
      en: "“Weighing NNT against Number Needed to Harm (NNH) makes benefit-versus-risk crystal clear.”",
    },
    related: ["Relative Risk vs Absolute Risk", "Evidence-Based Medicine (EBM)", "Informed Consent"],
  },
  {
    term: "p-Value",
    fa: "مقدار p (معناداری آماری)",
    category: "clinical-research-ebm",
    definition: {
      fa: "احتمال دیدن چنین تفاوتی صرفاً بر اثر شانس و تصادف، اگر فرض کنیم دارو هیچ اثری ندارد؛ p < 0.05 فقط معناداری آماری است و به‌تنهایی نمی‌گوید اثر دارو از نظر بالینی مهم و بزرگ است یا ناچیز.",
      en: "The probability of observing results at least this extreme by pure chance if the treatment had zero true effect—statistical significance does not automatically equal clinical importance.",
    },
    analogy: {
      fa: "اگر روی یک میلیون نفر تست کنی که دارویی فشار خون را ۰.۵ میلی‌متر کم می‌کند، p-value عالی می‌شود اما در عمل برای بیمار بی‌اهمیت است!",
      en: "With a huge sample, a tiny half-millimeter blood-pressure drop can get a tiny p-value while remaining clinically meaningless.",
    },
    inConversation: {
      fa: "«به‌جای تمرکز صرف بر p < 0.05، همیشه اندازهٔ اثر و بازهٔ اطمینان (Confidence Interval) را بخوانید.»",
      en: "“Read the effect size and confidence interval alongside the p-value to judge real-world impact.”",
    },
    related: ["Confidence Interval", "Randomized Controlled Trial (RCT)", "Meta-Analysis"],
  },
  {
    term: "Confidence Interval",
    fa: "بازهٔ اطمینان (95% CI)",
    category: "clinical-research-ebm",
    definition: {
      fa: "محدوده‌ای پیرامون عدد برآوردشده در یک مطالعه که دقت اندازه‌گیری را نشان می‌دهد؛ بازهٔ باریک یعنی دادهٔ زیاد و دقیق، و بازهٔ بسیار پهن یعنی عدم قطعیت بالا.",
      en: "The range around a study's estimate reflecting measurement precision—narrow intervals signal strong precision, while wide intervals signal high uncertainty.",
    },
    analogy: {
      fa: "مثل پیش‌بینی زمان رسیدن پیک: «بین ۲۵ تا ۳۰ دقیقه» دقیق و قابل اعتماد است، اما «بین ۵ تا ۹۰ دقیقه» یعنی تقریباً هیچ قطعیتی نیست.",
      en: "Like a delivery estimate: '25–30 minutes' is tight and actionable; '5–90 minutes' means huge uncertainty.",
    },
    inConversation: {
      fa: "«وقتی بازهٔ اطمینان ۹۵٪ برای نسبت خطر از عدد ۱ عبور می‌کند، نمی‌توانیم ادعا کنیم تفاوت معناداری وجود دارد.»",
      en: "“When a 95% confidence interval for a hazard ratio crosses 1.0, the result is not statistically conclusive.”",
    },
    related: ["p-Value", "Meta-Analysis", "Relative Risk vs Absolute Risk"],
  },
  {
    term: "Meta-Analysis",
    fa: "فراتحلیل (متاآنالیز)",
    category: "clinical-research-ebm",
    definition: {
      fa: "ترکیب آماری داده‌های چندین مطالعهٔ مستقل دربارهٔ یک پرسش مشترک تا با قدرت آماری بسیار بالاتر و دقت بیشتر، برآورد واحدی از اثر واقعی یک درمان به دست آید.",
      en: "A statistical pooling of data from multiple independent studies on the same clinical question to achieve much higher precision and power.",
    },
    analogy: {
      fa: "مثل ترکیب کردن نظرسنجی ۱۰ شهر مختلف با استاندارد یکسان برای دیدن تصویر واقعی کل کشور — البته اگر مطالعات اولیه بی‌کیفیت باشند، فراتحلیل هم جادو نمی‌کند.",
      en: "Like pooling results from ten well-run trials into one high-resolution answer—still bound by 'garbage in, garbage out'.",
    },
    inConversation: {
      fa: "«نمودار درختی (Forest Plot) در فراتحلیل با یک نگاه نشان می‌دهد مطالعات مختلف هم‌جهت‌اند یا متناقض.»",
      en: "“A forest plot in a meta-analysis lets you see at a glance whether trials agree or conflict.”",
    },
    related: ["Systematic Review", "Evidence-Based Medicine (EBM)", "Confidence Interval"],
  },
  {
    term: "Systematic Review",
    fa: "مرور نظام‌مند",
    category: "clinical-research-ebm",
    definition: {
      fa: "جست‌وجو، غربالگری و ارزیابی کیفیِ ساختارمند و بدون گزینش سلیقه‌ای تمام پژوهش‌های منتشرشده دربارهٔ یک موضوع پزشکی (مانند مرورهای بنیاد کاکرین).",
      en: "A rigorous, pre-planned search and critical appraisal of all published evidence on a specific clinical question to avoid cherry-picking.",
    },
    analogy: {
      fa: "به‌جای انتخاب فقط دو مقاله‌ای که با نظرت موافق‌اند، تمام کتابخانه را با قانون شفاف می‌گردی و کیفیت تک‌تک شواهد را داوری می‌کنی.",
      en: "Instead of cherry-picking two friendly papers, you gather every relevant study under strict quality rules.",
    },
    inConversation: {
      fa: "«یک مرور نظام‌مند کاکرین نشان داد شواهد فعلی برای آن مکمل ضعیف و دارای خطر سوگیری است.»",
      en: "“A Cochrane systematic review found current trials on that supplement too small and prone to bias.”",
    },
    related: ["Meta-Analysis", "Evidence-Based Medicine (EBM)", "Randomized Controlled Trial (RCT)"],
  },
  {
    term: "Cohort Study",
    fa: "مطالعهٔ هم‌گروهی (کوهورت)",
    category: "clinical-research-ebm",
    definition: {
      fa: "مطالعهٔ مشاهده‌ای که گروه بزرگی از افراد را طی سال‌ها یا دهه‌ها دنبال می‌کند تا ببیند کدام عادت‌ها یا عوامل خطر (مثل سیگار یا خواب کم) با بروز بیماری‌ها همراه می‌شوند.",
      en: "A long-term observational study following large groups of people over years or decades to track which exposures associate with future disease.",
    },
    analogy: {
      fa: "مثل عکاسی تایم‌لپس از ۵۰ هزار نفر طی ۲۰ سال بدون مداخله در زندگی‌شان، برای دیدن الگوهای سلامتی.",
      en: "Like a 20-year time-lapse observing 50,000 lives to spot patterns you couldn't ethically randomize.",
    },
    inConversation: {
      fa: "«مطالعهٔ هم‌گروهی فرامینگهام اولین بار نقش فشار خون و کلسترول در بیماری قلبی را کشف کرد.»",
      en: "“The Framingham cohort study first uncovered the major cardiovascular risk factors we track today.”",
    },
    related: ["Correlation vs Causation", "Confounding Variable", "Epidemiology"],
  },
  {
    term: "Clinical Trial Phases (I–IV)",
    fa: "فازهای چهارگانهٔ کارآزمایی بالینی",
    category: "clinical-research-ebm",
    definition: {
      fa: "مسیر چندسالهٔ تأیید هر داروی جدید: فاز ۱ (ایمنی و دوز در ۲۰–۸۰ نفر)، فاز ۲ (اثربخشی اولیه در صدها نفر)، فاز ۳ (مقایسهٔ بزرگ RCT با درمان استاندارد در هزاران نفر) و فاز ۴ (پایش ایمنی پس از عرضه).",
      en: "The four-stage approval pipeline: Phase I (safety & dose, ~20–80 people), Phase II (early efficacy, hundreds), Phase III (large confirmatory RCT, thousands), Phase IV (post-market safety).",
    },
    analogy: {
      fa: "مثل تست یک هواپیمای جدید: اول موتور روی زمین (فاز ۱)، بعد پرواز کوتاه آزمایشی (فاز ۲)، بعد هزاران ساعت پرواز کامل (فاز ۳) و در نهایت پایش همیشگی ناوگان (فاز ۴).",
      en: "Like certifying an airliner—bench safety first, test flights second, large fleet trials third, and lifelong post-launch monitoring.",
    },
    inConversation: {
      fa: "«بخش بزرگی از داروهایی که در موش یا فاز ۱ امیدوارکننده‌اند، در فاز ۲ و ۳ شکست می‌خورند و هرگز به داروخانه نمی‌رسند.»",
      en: "“Most candidates that look exciting in mice or Phase I fail efficacy or safety hurdles in Phase II and III.”",
    },
    related: ["Randomized Controlled Trial (RCT)", "Double-Blind Trial", "Informed Consent"],
  },
];
