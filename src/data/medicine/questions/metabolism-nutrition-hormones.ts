import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Medicine Questions Track 5/8: Metabolism, Nutrition & Hormones (15 Qs: 5/5/5).
 * Consumed by: src/data/medicine/questions/index.ts & /domains/medicine/questions/metabolism-nutrition-hormones.
 */
export const metabolismNutritionHormonesTrack: InterviewField = {
  slug: "metabolism-nutrition-hormones",
  title: {
    fa: "متابولیسم، تغذیهٔ علمی و هورمون‌ها",
    en: "Metabolism, Evidence-Based Nutrition & Hormones",
  },
  description: {
    fa: "۱۵ پرسش واقعی دربارهٔ انسولین، GLP-1، شاخص گلیسمی، متابولیسم پایه (BMR)، فیبر، میکروبیوم روده، لپتین و الکترولیت‌ها.",
    en: "15 practical questions on insulin resistance, GLP-1, glycemic index, BMR, dietary fiber, gut microbiome, electrolytes, and hormones.",
  },
  icon: "apple",
  accent: "amber",
  questions: [
    /* ── Junior (5) ── */
    {
      id: "med-mn-01",
      difficulty: "junior",
      tags: ["Insulin", "Glucagon"],
      question: {
        fa: "انسولین و گلوکاگون چگونه مثل پدال ترمز و گاز، قند خون را شبانه‌روز ثابت نگه می‌دارند؟",
        en: "How do insulin and glucagon act like opposing controls to keep blood glucose stable around the clock?",
      },
      quickAnswer: {
        fa: "پس از غذا که قند خون بالا می‌رود، پانکراس انسولین ترشح می‌کند تا درهای سلول‌های عضله و کبد باز شود و گلوکز ذخیره گردد؛ بین وعده‌ها و هنگام خواب که قند افت می‌کند، گلوکاگون به کبد دستور می‌دهد ذخایر گلیکوژن را دوباره وارد خون کند.",
        en: "After meals, rising glucose triggers insulin from the pancreas to open muscle and liver cells for storage. Between meals or overnight, glucagon signals the liver to release stored glycogen back into the bloodstream.",
      },
      steps: [
        {
          title: { fa: "قفل و کلید انرژی", en: "Insulin is the cellular key" },
          detail: {
            fa: "بدون انسولین (یا در مقاومت شدید به آن)، گلوکز در خون انباشته می‌شود در حالی که سلول‌ها گرسنه می‌مانند.",
            en: "Without functional insulin signaling, glucose piles up in the bloodstream while tissues remain energy-starved.",
          },
        },
        {
          title: { fa: "اثر ترکیب وعدهٔ غذایی", en: "Meal composition shapes the curve" },
          detail: {
            fa: "افزودن فیبر، پروتئین و چربی سالم کنار کربوهیدرات تخلیهٔ معده را کند کرده و اوج قند و انسولین را بسیار ملایم‌تر می‌کند.",
            en: "Pairing carbohydrates with fiber, protein, and healthy fats slows gastric emptying and flattens post-meal spikes.",
          },
        },
      ],
      visual: "glucose-insulin-curve",
      vocab: ["Insulin", "Glucagon", "Homeostasis", "Glycemic Index (GI)"],
    },
    {
      id: "med-mn-02",
      difficulty: "junior",
      tags: ["BMR", "Metabolism"],
      question: {
        fa: "«نرخ متابولیسم پایه» (BMR) چیست و چرا بیشتر کالری روزانهٔ ما در حالت استراحت کامل می‌سوزد نه در باشگاه؟",
        en: "What is Basal Metabolic Rate (BMR), and why does resting physiology burn more daily calories than a gym workout?",
      },
      quickAnswer: {
        fa: "BMR انرژی لازم برای زنده نگه داشتن مغز، قلب، کبد، کلیه‌ها و گرمای بدن در استراحت مطلق است که ۶۰ تا ۷۵٪ کل مصرف انرژی روزانه را تشکیل می‌دهد؛ در حالی که یک جلسه ورزش معمولاً فقط ۱۰ تا ۲۰٪ کل مصرف روزانه را اضافه می‌کند.",
        en: "BMR is the energy spent powering your brain, heart, liver, kidneys, and body heat at total rest—accounting for 60–75% of daily calorie burn, whereas a typical workout adds roughly 10–20%.",
      },
      steps: [
        {
          title: { fa: "عضله و فعالیت غیرورزشی (NEAT)", en: "Lean mass and daily movement" },
          detail: {
            fa: "حفظ تودهٔ عضلانی با تمرین مقاومتی و پروتئین کافی به حفظ BMR کمک می‌کند، و پیاده‌روی‌های پراکندهٔ روزانه اغلب بیشتر از یک ساعت باشگاه کالری می‌سوزانند.",
            en: "Preserving lean muscle mass supports BMR, while daily non-exercise walking often burns more calories than one gym session.",
          },
        },
        {
          title: { fa: "افسانهٔ «سوخت‌وساز شکسته»", en: "Debunking 'broken metabolism'" },
          detail: {
            fa: "پژوهش‌های بزرگ (مانند مطالعهٔ Pontzer) نشان داده BMR در بزرگسالی بین ۲۰ تا ۶۰ سالگی بسیار پایدارتر از تصور رایج است.",
            en: "Large metabolic studies show adult BMR remains remarkably stable from ages 20 to 60 once lean mass is accounted for.",
          },
        },
      ],
      vocab: ["Basal Metabolic Rate (BMR)", "Metabolism", "Mitochondria", "Macronutrients"],
    },
    {
      id: "med-mn-03",
      difficulty: "junior",
      tags: ["Fiber", "Microbiome"],
      question: {
        fa: "چرا «فیبر غذایی» با اینکه اصلاً توسط بدن انسان هضم و جذب نمی‌شود، یکی از قوی‌ترین عوامل پیشگیری از بیماری‌های قلبی و دیابت است؟",
        en: "Why is dietary fiber—which human enzymes cannot digest—one of the strongest protectors against heart disease and diabetes?",
      },
      quickAnswer: {
        fa: "فیبر محلول در روده ژل تشکیل می‌دهد که جذب قند را کند کرده و اسیدهای صفراوی حاوی کلسترول را با خود دفع می‌کند (کاهش LDL)؛ هم‌زمان باکتری‌های مفید روده فیبر را تخمیر کرده و اسیدهای چرب زنجیره‌کوتاه (مثل بوتیرات) می‌سازند که التهاب را کم می‌کنند.",
        en: "Soluble fiber forms a gut gel that slows glucose absorption and binds cholesterol-rich bile acids (lowering LDL-C), while gut bacteria ferment fiber into anti-inflammatory short-chain fatty acids like butyrate.",
      },
      steps: [
        {
          title: { fa: "فیبر محلول در برابر نامحلول", en: "Soluble vs insoluble fiber" },
          detail: {
            fa: "فیبر محلول (جو دوسر، حبوبات، تخم کتان، سیب) قند و کلسترول را مهار می‌کند؛ فیبر نامحلول (سبوس، سبزیجات) حرکت دودی روده را تنظیم می‌سازد.",
            en: "Soluble fiber (oats, legumes, flax, apples) moderates glucose and LDL; insoluble fiber promotes healthy peristalsis.",
          },
        },
        {
          title: { fa: "غذای اصلی میکروبیوم", en: "Fuel for your microbiome" },
          detail: {
            fa: "بدون فیبر (پری‌بیوتیک)، باکتری‌های مفید گرسنه می‌مانند و ممکن است لایهٔ مخاطی محافظ دیوارهٔ روده را مصرف کنند.",
            en: "Without prebiotic fiber, beneficial gut flora starve and protective intestinal mucus can thin.",
          },
        },
      ],
      vocab: ["Dietary Fiber", "Gut Microbiome", "Probiotics vs Prebiotics", "Peristalsis", "LDL-C"],
    },
    {
      id: "med-mn-04",
      difficulty: "junior",
      tags: ["Electrolytes", "Hydration"],
      question: {
        fa: "تفاوت آب ساده با محلول «الکترولیت» (یا ORS) چیست و چرا نوشیدن بیش‌ازحد آب خالص پس از تعریق سنگین یا اسهال می‌تواند خطرناک باشد؟",
        en: "How does plain water differ from an electrolyte/ORS solution, and why can over-drinking plain water after heavy sweat or diarrhea be risky?",
      },
      quickAnswer: {
        fa: "عرق و اسهال علاوه بر آب، سدیم و پتاسیم دفع می‌کنند؛ نوشیدن حجم زیاد آب خالص بدون جبران سدیم می‌تواند سدیم خون را رقیق کند (هیپوناترمی) و باعث تورم سلول‌های مغزی شود. محلول ORS با نسبت دقیق سدیم و گلوکز، جذب سریع آب در روده را فعال می‌کند.",
        en: "Heavy sweat and diarrhea lose sodium and potassium alongside water. Flooding the body with plain water alone can dilute blood sodium (hyponatremia), risking brain swelling. ORS pairs sodium and glucose to activate rapid gut water transport.",
      },
      steps: [
        {
          title: { fa: "هم‌انتقال سدیم-گلوکز در روده", en: "Sodium-glucose co-transport" },
          detail: {
            fa: "سلول‌های پرزهای روده (Microvilli) با کمک مقدار کمی قند و نمک، آب را حتی هنگام اسهال شدید با سرعت بالا جذب می‌کنند.",
            en: "Intestinal microvilli use sodium-glucose co-transporters to pull water into the bloodstream rapidly even during severe diarrhea.",
          },
        },
        {
          title: { fa: "چه زمانی الکترولیت لازم است؟", en: "When electrolytes actually help" },
          detail: {
            fa: "در فعالیت روزمره، آب و غذای معمولی کافی است؛ الکترولیت‌ها در گرمای شدید، تمرین بالای یک ساعت یا اسهال/استفراغ واقعاً ضروری می‌شوند.",
            en: "Daily meals cover routine electrolytes; ORS or sports electrolytes matter in intense heat, >1-hour heavy sweat, or GI illness.",
          },
        },
      ],
      vocab: ["Electrolytes", "Dehydration & ORS", "Microvilli", "Homeostasis"],
    },
    {
      id: "med-mn-05",
      difficulty: "junior",
      tags: ["Probiotics", "Prebiotics"],
      question: {
        fa: "تفاوت سادهٔ «پروبیوتیک» و «پری‌بیوتیک» چیست و آیا هر فرد سالمی به قرص پروبیوتیک نیاز دارد؟",
        en: "What is the difference between probiotics and prebiotics, and do healthy people need daily probiotic pills?",
      },
      quickAnswer: {
        fa: "پروبیوتیک خودِ میکروب‌های زندهٔ مفید (مثل ماست، کفیر یا کپسول) است؛ پری‌بیوتیک «غذای فیبری» این میکروب‌ها (سیر، پیاز، حبوبات، موز نارس، جو) است. برای افراد سالم، شواهد علمی برای مصرف روتین قرص پروبیوتیک ضعیف است و رژیم متنوع پرفیبر بسیار مؤثرتر است.",
        en: "Probiotics are live beneficial microbes (yogurt, kefir, capsules); prebiotics are the fermentable plant fibers that feed them (legumes, oats, garlic, onions). For healthy adults, diverse high-fiber whole foods outperform routine probiotic pills.",
      },
      steps: [
        {
          title: { fa: "قرص پروبیوتیک وابسته به سویه است", en: "Benefits are strain-specific" },
          detail: {
            fa: "تنها سویه‌های مشخصی در شرایط خاص (مثل پیشگیری از اسهال ناشی از آنتی‌بیوتیک) شواهد بالینی قوی دارند.",
            en: "Only specific studied strains show solid RCT benefit for targeted uses such as antibiotic-associated diarrhea.",
          },
        },
        {
          title: { fa: "اصل تنوع گیاهی", en: "Plant diversity builds ecosystem resilience" },
          detail: {
            fa: "تغذیهٔ میکروبیوم خودتان با تنوعی از سبزیجات، حبوبات، مغزها و غذاهای تخمیری پایدارترین تغییر را ایجاد می‌کند.",
            en: "Feeding your native microbiota with varied legumes, vegetables, nuts, and fermented foods builds lasting diversity.",
          },
        },
      ],
      vocab: ["Probiotics vs Prebiotics", "Gut Microbiome", "Dietary Fiber"],
    },

    /* ── Mid (5) ── */
    {
      id: "med-mn-06",
      difficulty: "mid",
      tags: ["Insulin Resistance", "Prediabetes"],
      question: {
        fa: "«مقاومت به انسولین» دقیقاً چطور سال‌ها قبل از بالا رفتن قند خون شروع می‌شود و چگونه می‌توان آن را برگرداند؟",
        en: "How does insulin resistance begin years before fasting glucose rises, and what lifestyle pillars reverse it?",
      },
      quickAnswer: {
        fa: "در مقاومت به انسولین، سلول‌های عضله و کبد به فرمان انسولین کم‌واکنش می‌شوند؛ پانکراس در ابتدا ۲ تا ۳ برابر انسولین بیشتر ترشح می‌کند تا قند خون نرمال بماند—بنابراین فرد ممکن است سال‌ها قند عادی اما انسولین بالا داشته باشد تا اینکه پانکراس خسته شود.",
        en: "In insulin resistance, muscle and liver cells respond sluggishly to insulin. For years, the pancreas compensates by pumping 2–3× more insulin to keep glucose normal—until beta cells tire and fasting glucose/HbA1c climb.",
      },
      steps: [
        {
          title: { fa: "عضله = بزرگ‌ترین اسفنج گلوکز", en: "Skeletal muscle is the main glucose sink" },
          detail: {
            fa: "انقباض عضلانی (پیاده‌روی پس از غذا و تمرین مقاومتی) حتی بدون نیاز به انسولین دروازه‌های GLUT4 را باز می‌کند و قند خون را می‌بلعد.",
            en: "Muscle contraction (post-meal walking and resistance training) pulls glucose inside via insulin-independent GLUT4 channels.",
          },
        },
        {
          title: { fa: "خواب و چربی احشایی", en: "Sleep debt and visceral fat" },
          detail: {
            fa: "حتی چند شب کم‌خوابی شدید حساسیت به انسولین را موقتاً افت می‌دهد؛ کاهش چربی احشایی کبد و شکم حساسیت سلولی را به‌سرعت بهبود می‌بخشد.",
            en: "Even brief severe sleep restriction worsens insulin sensitivity; reducing visceral and liver fat restores cellular response.",
          },
        },
      ],
      visual: "glucose-insulin-curve",
      vocab: ["Insulin Resistance", "Insulin", "HbA1c", "Fasting Blood Glucose"],
    },
    {
      id: "med-mn-07",
      difficulty: "mid",
      tags: ["Glycemic Index", "Glycemic Load"],
      question: {
        fa: "چرا «شاخص گلیسمی» (GI) به‌تنهایی گمراه‌کننده است (مثلاً هندوانه GI بالا دارد!) و چه چیزی مهم‌تر است؟",
        en: "Why can Glycemic Index (GI) alone be misleading—such as labeling watermelon 'high GI'—and what matters more?",
      },
      quickAnswer: {
        fa: "شاخص گلیسمی فقط «سرعت» بالا رفتن قند از ۵۰ گرم کربوهیدرات خالص یک غذا را می‌سنجد و مقدار واقعی آن در یک وعده را در نظر نمی‌گیرد؛ برای خوردن ۵۰ گرم کربوهیدرات از هندوانه باید نزدیک یک کیلو هندوانه بخورید! در عمل «بار گلیسمی» (GL) و ترکیب کل وعده تعیین‌کننده است.",
        en: "GI measures how fast 50 grams of pure carbohydrate from a food raises glucose, ignoring real portion sizes—you'd need nearly a kilogram of watermelon to get 50 g of carbs! Glycemic Load (portion × GI) and meal composition matter far more.",
      },
      steps: [
        {
          title: { fa: "تأثیر ترتیب و همراهی غذاها", en: "Food order and pairing" },
          detail: {
            fa: "خوردن سالاد/فیبر و پروتئین پیش از برنج یا نان، شیب منحنی قند پس از غذا را به‌طور محسوسی کم می‌کند.",
            en: "Eating vegetables/fiber and protein before starches noticeably dampens the post-meal glucose spike.",
          },
        },
        {
          title: { fa: "جداکردن اوج طبیعی از بیماری", en: "Normal spikes vs sustained elevation" },
          detail: {
            fa: "یک اوج ملایم و برگشت سریع قند پس از غذا در فرد سالم کاملاً فیزیولوژیک است و نباید باعث وسواس غذایی شود.",
            en: "A modest temporary glucose rise that returns smoothly to baseline is normal physiology, not pathology.",
          },
        },
      ],
      visual: "glucose-insulin-curve",
      vocab: ["Glycemic Index (GI)", "Dietary Fiber", "Insulin", "Macronutrients"],
    },
    {
      id: "med-mn-08",
      difficulty: "mid",
      tags: ["Leptin", "Ghrelin"],
      question: {
        fa: "هورمون‌های «گرلین» و «لپتین» چگونه اشتها را کنترل می‌کنند و چرا پس از رژیم‌های سخت، بدن دوباره وزن برمی‌گرداند؟",
        en: "How do ghrelin and leptin regulate appetite, and why does the body fight back after crash dieting?",
      },
      quickAnswer: {
        fa: "گرلین (از معده) هورمون «گرسنگی» است و لپتین (از بافت چربی) پیام «ذخیرهٔ انرژی کافی است» را به هیپوتالاموس می‌فرستد. در رژیم‌های خیلی سخت، لپتین سقوط می‌کند و گرلین جهش می‌یابد—پس مغز تصور می‌کند قحطی شده و هم اشتها را زیاد و هم مصرف انرژی را کم می‌کند.",
        en: "Ghrelin (from the stomach) signals hunger, while leptin (from fat tissue) tells the hypothalamus energy stores are full. Crash diets plummet leptin and surge ghrelin—convincing the brain a famine is underway.",
      },
      steps: [
        {
          title: { fa: "مقاومت به لپتین", en: "Leptin resistance" },
          detail: {
            fa: "در چاقی مزمن، سطح لپتین خون بالاست اما مغز به سیگنال آن کم‌حساس می‌شود و همچنان فرمان ذخیره می‌دهد.",
            en: "In chronic obesity, circulating leptin is high yet brain receptors become blunted to its satiety message.",
          },
        },
        {
          title: { fa: "نقش پروتئین، فیبر و خواب", en: "Working with biology, not against it" },
          detail: {
            fa: "کاهش وزن تدریجی، خواب کافی (جلوگیری از جهش گرلین) و پروتئین و فیبر بالا سیگنال‌های سیری را پایدارتر نگه می‌دارند.",
            en: "Gradual weight loss, sufficient sleep, and high protein/fiber help calm compensatory hunger signals.",
          },
        },
      ],
      vocab: ["Leptin", "Ghrelin", "Basal Metabolic Rate (BMR)", "Homeostasis"],
    },
    {
      id: "med-mn-09",
      difficulty: "mid",
      tags: ["GLP-1", "Obesity Medicine"],
      question: {
        fa: "داروهای جدید `GLP-1` (مثل سماگلوتاید) دقیقاً چه مکانیسمی در مغز و گوارش دارند و مهم‌ترین نکتهٔ علمی دربارهٔ آن‌ها چیست؟",
        en: "How do GLP-1 receptor agonist medications act on the brain and gut, and what are their key clinical caveats?",
      },
      quickAnswer: {
        fa: "این داروها هورمون طبیعی روده‌ای GLP-1 را تقلید می‌کنند: با اثر روی مراکز اشتها در مغز «سر و صدای غذایی» (Food Noise) را خاموش می‌کنند، تخلیهٔ معده را کند می‌سازند و ترشح انسولین وابسته به قند را بهبود می‌دهند. نکتهٔ کلیدی این است که باید تحت نظر پزشک مصرف شوند و بدون تمرین مقاومتی و پروتئین کافی، بخشی از کاهش وزن می‌تواند از تودهٔ عضلانی باشد.",
        en: "They mimic the gut hormone GLP-1: quieting hypothalamic appetite centers ('food noise'), slowing gastric emptying, and enhancing glucose-dependent insulin release. Medical supervision plus adequate protein and resistance training are vital to protect lean muscle mass.",
      },
      steps: [
        {
          title: { fa: "اثرات فراتر از وزن", en: "Cardiometabolic trial evidence" },
          detail: {
            fa: "کارآزمایی‌های بزرگ فاز III کاهش معنادار حوادث قلبی‌عروقی را در افراد پرخطر مبتلا به چاقی یا دیابت نوع ۲ نشان داده‌اند.",
            en: "Large Phase III trials demonstrated significant reductions in major cardiovascular events in high-risk adults with obesity or type 2 diabetes.",
          },
        },
        {
          title: { fa: "چرا چاقی بیماری مزمن است؟", en: "Why discontinuation often leads to regain" },
          detail: {
            fa: "با قطع دارو، سیگنال‌های زیستی گرسنگی (گرلین و افت لپتین) معمولاً برمی‌گردند؛ بنابراین برنامهٔ طولانی‌مدت سبک زندگی و پیگیری پزشکی ضروری است.",
            en: "Stopping therapy lets underlying hunger hormones rebound, underscoring why long-term medical and lifestyle plans matter.",
          },
        },
      ],
      vocab: ["GLP-1", "Agonist", "Insulin", "Clinical Trial Phases (I–IV)"],
    },
    {
      id: "med-mn-10",
      difficulty: "mid",
      tags: ["Omega-3", "Micronutrients"],
      question: {
        fa: "تفاوت امگا-۳ گیاهی (`ALA` در گردو و کتان) با امگا-۳ دریایی (`EPA/DHA` در ماهی چرب) چیست؟",
        en: "How does plant-based omega-3 (ALA in walnuts/flax) differ biologically from marine omega-3 (EPA and DHA in fatty fish)?",
      },
      quickAnswer: {
        fa: "مغز، شبکیه و قلب مستقیماً به `EPA` و `DHA` نیاز دارند؛ بدن انسان می‌تواند بخش بسیار کوچکی (معمولاً کمتر از ۵ تا ۱۰٪) از `ALA` گیاهی را به EPA/DHA تبدیل کند. بنابراین ماهی‌های چرب (سالمون، ساردین، ماکرل) یا مکمل جلبک دریایی (برای گیاه‌خواران) مستقیم‌ترین منبع هستند.",
        en: "The brain, retina, and heart directly use EPA and DHA. Humans convert only a small fraction (<5–10%) of plant ALA into EPA/DHA—making fatty fish (salmon, sardines, mackerel) or algae-oil supplements the most direct sources.",
      },
      steps: [
        {
          title: { fa: "نقش در تری‌گلیسرید و التهاب", en: "Triglycerides and membrane fluidity" },
          detail: {
            fa: "EPA و DHA سیالیت غشای نورون‌ها را حفظ می‌کنند و دوزهای درمانی آن‌ها تری‌گلیسرید خون را به‌طور محسوسی کاهش می‌دهد.",
            en: "EPA/DHA support neuronal membranes and clinically lower elevated blood triglycerides.",
          },
        },
        {
          title: { fa: "غذا در برابر مکمل", en: "Whole fish vs OTC pills" },
          detail: {
            fa: "کارآزمایی‌های مکمل‌های امگا-۳ بدون نسخه برای پیشگیری اولیهٔ قلبی نتایج متناقضی داشته‌اند، اما مصرف ۲ وعده ماهی چرب در هفته همچنان توصیهٔ ثابت راهنماهای تغذیه است.",
            en: "OTC fish-oil trials show mixed primary-prevention results, while eating fatty fish twice weekly remains widely recommended.",
          },
        },
      ],
      vocab: ["Omega-3 Fatty Acids", "Triglycerides", "Micronutrients", "Neuron"],
    },

    /* ── Senior (5) ── */
    {
      id: "med-mn-11",
      difficulty: "senior",
      tags: ["Autophagy", "Fasting"],
      question: {
        fa: "«اتوفاژی» (Autophagy) واقعاً چیست و چرا ادعاهای بازاریابی دربارهٔ «روشن شدن آنی اتوفاژی در ساعت ۱۶ روزه‌داری» اغراق‌آمیز است؟",
        en: "What is cellular autophagy really, and why are marketing claims about 'flipping the autophagy switch at hour 16 of fasting' oversimplified?",
      },
      quickAnswer: {
        fa: "اتوفاژی سامانهٔ بازیافت داخل سلول برای پاکسازی پروتئین‌های فرسوده و میتوکندری‌های آسیب‌دیده است که همیشه در سطح پایه فعال است و با کمبود انرژی یا ورزش افزایش می‌یابد؛ اما هیچ «کلید دقیق ساعت ۱۶» یا آزمایش خون روتینی در انسان برای اندازه‌گیری لحظه‌ای آن وجود ندارد.",
        en: "Autophagy is the cell's internal recycling system that clears worn-out proteins and damaged mitochondria. It runs continuously at baseline and scales up with energy deficit or exercise—there is no exact 'hour-16 switch' or routine blood test measuring it in humans.",
      },
      steps: [
        {
          title: { fa: "تفاوت مطالعهٔ موشی و انسانی", en: "Mouse hours ≠ human hours" },
          detail: {
            fa: "بخش بزرگی از داده‌های زمان‌بندی اتوفاژی از موش‌ها (با متابولیسم ۷ برابر سریع‌تر از انسان) گرفته شده و نمی‌توان ساعت آن را مستقیم به انسان تعمیم داد.",
            en: "Most timing graphs come from mice—whose metabolic rate runs ~7× faster than humans—and cannot be mapped hour-for-hour onto people.",
          },
        },
        {
          title: { fa: "بیشتر همیشه بهتر نیست", en: "Balance with tissue maintenance" },
          detail: {
            fa: "پاکسازی سلولی (اتوفاژی) و ساخت بافت (پروتئین و ورزش) دو کفهٔ ترازوی هموستاز هستند؛ افراط در گرسنگی طولانی می‌تواند به تودهٔ عضلانی آسیب بزند.",
            en: "Cellular cleanup and tissue rebuilding must stay balanced; extreme prolonged fasting can erode lean muscle.",
          },
        },
      ],
      vocab: ["Autophagy", "Mitochondria", "Apoptosis", "Homeostasis"],
    },
    {
      id: "med-mn-12",
      difficulty: "senior",
      tags: ["Mitochondria", "Energy"],
      question: {
        fa: "چرا میتوکندری‌ها DNA اختصاصی خودشان را دارند و نقش «سلامت میتوکندریایی» در خستگی، پیری و دیابت چیست؟",
        en: "Why do mitochondria carry their own separate DNA, and how does mitochondrial function connect to endurance, aging, and metabolic health?",
      },
      quickAnswer: {
        fa: "بر اساس نظریهٔ هم‌زیستی درونی، میتوکندری‌ها میلیاردها سال پیش باکتری‌های مستقل بوده‌اند که وارد سلول‌های اولیه شدند و DNA حلقوی خود را (که فقط از مادر به ارث می‌رسد) حفظ کردند. تراکم و کارایی میتوکندری‌ها توان سوزاندن چربی و گلوکز در عضله را تعیین می‌کند.",
        en: "By endosymbiotic origin, mitochondria descend from ancient bacteria and retain maternal circular DNA. Mitochondrial density and efficiency govern how cleanly muscle burns fat and glucose for ATP—and decline with sedentarism and insulin resistance.",
      },
      steps: [
        {
          title: { fa: "قوی‌ترین محرک ساخت میتوکندری جدید", en: "Strongest stimulus for mitochondrial biogenesis" },
          detail: {
            fa: "تمرین هوازی منظم (به‌ویژه شدت ملایم پیوسته و اینتروال) ژن PGC-1α را فعال کرده و تعداد و کیفیت میتوکندری‌های عضله را افزایش می‌دهد.",
            en: "Regular aerobic training activates PGC-1α signaling, building denser and more efficient mitochondrial networks.",
          },
        },
        {
          title: { fa: "بیماری‌های نادر میتوکندریایی", en: "Primary mitochondrial disorders" },
          detail: {
            fa: "جهش در DNA میتوکندری می‌تواند بیماری‌های نادر (Orphan) ایجاد کند که عمدتاً اندام‌های پرمصرف مانند مغز، قلب و عضلات را درگیر می‌سازد.",
            en: "Mutations in mitochondrial DNA cause rare disorders affecting energy-hungry organs like brain, heart, and skeletal muscle.",
          },
        },
      ],
      vocab: ["Mitochondria", "DNA & Double Helix", "Insulin Resistance", "Orphan Disease"],
    },
    {
      id: "med-mn-13",
      difficulty: "senior",
      tags: ["Thyroid", "T3/T4"],
      question: {
        fa: "تفاوت هورمون `T4` و `T3` تیروئید چیست و چرا بیشتر تبدیل T4 به T3 فعال خارج از غدهٔ تیروئید انجام می‌شود؟",
        en: "How do thyroid hormones T4 and T3 differ, and why does most activation of T4 into T3 occur outside the thyroid gland?",
      },
      quickAnswer: {
        fa: "تیروئید عمدتاً `T4` (پیش‌هورمون ذخیره با نیمه‌عمر ~۷ روز) ترشح می‌کند، اما هورمون واقعاً فعال روی هستهٔ سلول‌ها `T3` است. آنزیم‌های دی‌یودیناز در کبد، کلیه و بافت‌ها به‌تناسب نیاز موضعی، یک اتم ید از T4 برمی‌دارند تا T3 تولید شود.",
        en: "The thyroid secretes mostly T4 (a stable prohormone with a ~7-day half-life), whereas T3 is the biologically active hormone. Deiodinase enzymes in the liver, kidneys, and peripheral tissues strip one iodine atom locally to tune T3 to tissue demand.",
      },
      steps: [
        {
          title: { fa: "چرا داروی استاندارد لووتیروکسین (T4) است؟", en: "Why levothyroxine (T4) is standard" },
          detail: {
            fa: "چون نیمه‌عمر بلند T4 سطح خونی یکنواختی ایجاد می‌کند و به بافت‌ها اجازه می‌دهد خودشان T3 را بدون نوسان تپش قلب بسازند.",
            en: "T4's long half-life provides smooth blood levels and lets each organ generate T3 steadily without heart-rate spikes.",
          },
        },
        {
          title: { fa: "تأثیر بیماری شدید روی آزمایش تیروئید", en: "Non-thyroidal illness effect" },
          detail: {
            fa: "در بیماری حاد بیمارستانی یا گرسنگی شدید، بدن عمداً تبدیل T4 به T3 را کند می‌کند تا انرژی ذخیره کند (سندرم بیمار یوتیروئید).",
            en: "During severe acute illness or starvation, peripheral T4-to-T3 conversion intentionally slows to conserve energy.",
          },
        },
      ],
      vocab: ["Thyroid Hormones (T3/T4)", "TSH", "Half-Life", "Metabolism"],
    },
    {
      id: "med-mn-14",
      difficulty: "senior",
      tags: ["Nutrition Epidemiology", "Confounding"],
      question: {
        fa: "چرا تیترهای خبری تغذیه هر سال با هم تناقض دارند («تخم‌مرغ خوب است / بد است»، «قهوه عمر را زیاد/کم می‌کند»)؟",
        en: "Why do nutrition headlines seem to contradict themselves every year ('eggs are healthy / unhealthy', 'coffee helps / harms')?",
      },
      quickAnswer: {
        fa: "چون اجرای RCT ده‌ساله که روی هزاران نفر دقیقاً کنترل کند چه بخورند تقریباً ناممکن است؛ پس بیشتر پژوهش‌های تغذیه، مطالعات مشاهده‌ای کوهورت مبتنی بر پرسشنامهٔ حافظه‌ای هستند که به‌شدت در معرض «متغیرهای مخدوش‌کننده» (مثل سوگیری کاربر سالم) قرار دارند.",
        en: "Running 10-year controlled feeding RCTs in thousands of people is nearly impossible, so most nutrition headlines stem from observational cohort surveys vulnerable to recall error and confounding variables like healthy-user bias.",
      },
      steps: [
        {
          title: { fa: "سوگیری کاربر سالم (Healthy-User Bias)", en: "Spot healthy-user bias" },
          detail: {
            fa: "کسانی که یک خوراکی «سالم» می‌خورند معمولاً سیگار نمی‌کشند، ورزش می‌کنند و درآمد و خواب بهتری دارند—پس تفکیک اثر خود آن خوراکی بسیار سخت است.",
            en: "People who eat a trendy 'health food' also tend to exercise more, smoke less, and have better healthcare access.",
          },
        },
        {
          title: { fa: "قانون طلایی: به جایگزین نگاه کنید!", en: "Always ask: compared to what?" },
          detail: {
            fa: "ارزش هر غذا به جایگزین آن بستگی دارد: تخم‌مرغ در برابر جو دوسر و مغزها یک نتیجه می‌دهد و در برابر دونات و بیکن نتیجه‌ای کاملاً متفاوت!",
            en: "Nutrition outcomes depend on substitution: eggs versus oats yields a very different comparison than eggs versus sugary pastries.",
          },
        },
      ],
      vocab: ["Cohort Study", "Confounding Variable", "Correlation vs Causation", "Randomized Controlled Trial (RCT)"],
    },
    {
      id: "med-mn-15",
      difficulty: "senior",
      tags: ["Telomere", "Aging Biology"],
      question: {
        fa: "«تلومرها» (Telomeres) چه نقشی در پیری سلولی دارند و چرا آزمایش‌های تجاری «سن بیولوژیک تلومر» را نباید مطلق گرفت؟",
        en: "What role do telomeres play in cellular aging, and why should commercial 'telomere biological age' tests be interpreted cautiously?",
      },
      quickAnswer: {
        fa: "تلومرها کلاهک‌های محافظ انتهای کروموزوم‌ها هستند که با هر تقسیم سلولی کمی کوتاه‌تر می‌شوند تا زمانی که سلول وارد پیری سلولی یا آپوپتوز شود؛ اما طول تلومر در گلبول‌های سفید نوسان زیادی دارد و به‌تنهایی معیار دقیق یا پیش‌بینی‌کنندهٔ مطمئن طول عمر یک فرد نیست.",
        en: "Telomeres are protective chromosome end-caps that shorten with each cell division until cells halt dividing or undergo apoptosis. However, leukocyte telomere length has high measurement noise and weak individual lifespan prediction.",
      },
      steps: [
        {
          title: { fa: "پارادوکس سرطان و تلومراز", en: "The cancer paradox" },
          detail: {
            fa: "بلندتر بودن بی‌حد تلومر همیشه خوب نیست؛ بسیاری از سلول‌های سرطانی با فعال کردن آنزیم تلومراز نامیرا می‌شوند.",
            en: "Excessively long telomeres aren't purely protective—many tumors reactivate telomerase to divide endlessly.",
          },
        },
        {
          title: { fa: "شاخص‌های بسیار معتبرتر برای طول عمر سالم", en: "Far stronger longevity biomarkers" },
          detail: {
            fa: "فشار خون، ApoB، HbA1c، آمادگی قلبی‌عروقی (VO2 Max)، قدرت عضلانی و کیفیت خواب بسیار دقیق‌تر از کیت‌های تجاری تلومر سلامت آینده را پیش‌بینی می‌کنند.",
            en: "Blood pressure, ApoB, HbA1c, cardiorespiratory fitness, grip strength, and sleep predict healthspan far more reliably.",
          },
        },
      ],
      vocab: ["Telomere", "Chromosome", "Apoptosis", "Biomarker"],
    },
  ],
};
