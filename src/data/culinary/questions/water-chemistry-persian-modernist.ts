/**
 * DATA FILE — Culinary Questions Track 08: Water Chemistry, Tea, Persian Classics & Modernist Craft (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const waterChemistryPersianModernistField: InterviewField = {
  slug: "water-chemistry-persian-modernist",
  title: { fa: "شیمی آب، چای، آشپزی ایرانی و مدرن", en: "Water Chemistry, Tea, Persian & Modernist" },
  description: {
    fa: "نقش منیزیم و بی‌کربنات آب در قهوه و چای، دمای چای سبز و ماچا، علم ته‌دیگ و زعفران، و هیدروکلوئیدهای مدرن.",
    en: "Water GH/KH for coffee & tea, green tea & matcha temps, Persian tahdig & saffron physics, and modernist hydrocolloids.",
  },
  icon: "chef-hat",
  accent: "sky",
  questions: [
    {
      id: "cul-mod-01",
      difficulty: "junior",
      question: { fa: "چرا چای سبز خانگی تقریباً همیشه تلخ و گس می‌شود؟", en: "Why does home-brewed green tea almost always taste bitter and astringent?" },
      tags: ["Tea", "Temperature", "Astringency"],
      quickAnswer: {
        fa: "چون برگ چای سبز اکسید نشده است و ریختن آب جوش ۱۰۰ درجه فوراً کاتچین‌ها و تانن‌های تلخ آن را آزاد می‌کند؛ آب را تا ۷۵–۸۰ درجه خنک کن و فقط ۱ تا ۲ دقیقه دم کن تا طعم شیرین و اومامی واقعی چای سبز آزاد شود.",
        en: "Unoxidized green tea leaves dump bitter catechins and tannins instantly in 100°C boiling water; cool water to 75–80°C and steep 1–2 minutes to unlock sweet, grassy umami.",
      },
      steps: [
        {
          title: { fa: "راهنمای سریع دمای چای", en: "Quick tea temperature guide" },
          detail: { fa: "سبز و سفید: ۷۵–۸۰°C · اولونگ: ۸۵–۹۲°C · سیاه و دمنوش‌های گیاهی: ۹۵–۱۰۰°C.", en: "Green/White: 75–80°C · Oolong: 85–92°C · Black/Herbal: 95–100°C." },
        },
      ],
      vocab: ["Tea Brewing Temperature", "Tea Oxidation", "Astringency"],
    },
    {
      id: "cul-mod-02",
      difficulty: "junior",
      question: { fa: "آیا چای سفید، سبز، اولونگ و سیاه از گیاهان متفاوتی به دست می‌آیند؟", en: "Do white, green, oolong, and black teas come from different plant species?" },
      tags: ["Tea", "Oxidation", "Botany"],
      quickAnswer: {
        fa: "خیر — همگی از برگ یک گیاه واحد (Camellia sinensis) هستند! تفاوت رنگ و طعم آن‌ها ناشی از میزان «اکسیداسیون آنزیمی» برگ پس از چیدن است: چای سبز حرارت می‌بیند تا اکسید نشود (۰٪)، اولونگ نیمه‌اکسید و چای سیاه کاملاً اکسید (۱۰۰٪) می‌شود.",
        en: "No—they all come from the exact same plant (Camellia sinensis)! The difference is enzymatic oxidation after harvest: green tea is heat-fixed at ~0%, oolong partially oxidized, and black tea fully oxidized.",
      },
      steps: [
        {
          title: { fa: "تفاوت دمنوش گیاهی با چای واقعی", en: "True tea vs herbal tisanes" },
          detail: { fa: "گل‌گاوزبان، بابونه و نعناع «دمنوش» (Tisane) هستند و به‌طور طبیعی کافئین ندارند، درحالی‌که همهٔ انواع چای واقعی کافئین دارند.", en: "Chamomile, mint, and hibiscus are caffeine-free herbal tisanes, whereas all true teas contain caffeine." },
        },
      ],
      vocab: ["Tea Oxidation", "Enzymatic Browning", "Infusion vs Decoction"],
    },
    {
      id: "cul-mod-03",
      difficulty: "junior",
      question: { fa: "چرا دم‌کردن زعفران با «تکهٔ یخ» رنگ قرمزتر و عطر قوی‌تری از ریختن مستقیم در آب جوش می‌دهد؟", en: "Why does blooming ground saffron over an ice cube yield brighter color and deeper aroma than boiling it?" },
      tags: ["Saffron", "Persian Cuisine", "Aroma"],
      quickAnswer: {
        fa: "رنگ‌دانهٔ کروسین زعفران محلول در آب است و با ذوب آهستهٔ یخ به‌طور کامل از بافت کلالهٔ ساییده‌شده استخراج می‌شود، درحالی‌که عطر لطیف سافرانال در حرارت جوش ۱۰۰ درجه سریع تبخیر و هدر می‌رود.",
        en: "Water-soluble crocin pigment extracts intensely as ice melts gently across finely ground threads, whereas boiling water flashes off fragile safranal aroma volatiles.",
      },
      steps: [
        {
          title: { fa: "ساییدن پودری با یک حبه قند یا نمک", en: "Grind fine with sugar or salt" },
          detail: { fa: "ساییدن کامل زعفران خشک در هاون سطح تماس را صدبرابر می‌کند و بعد روی دو تکه یخ یا آب ۷۵ درجه ۲۰ دقیقه دم می‌کشد.", en: "Grind dried threads with a pinch of sugar to maximize surface area, then steep on ice or 75°C water for 20 minutes." },
        },
      ],
      vocab: ["Saffron Blooming", "Infusion vs Decoction", "Retronasal Olfaction"],
    },
    {
      id: "cul-mod-04",
      difficulty: "junior",
      question: { fa: "چرا برنج ایرانی در روش «چلو» (آبکش) قد می‌کشد و دانه-جدا می‌شود، و تفاوت علمی‌اش با «کته» چیست؟", en: "Scientifically, why does Persian chelow (parboiled and steamed) produce fluffy separate grains while kateh stays cohesive?" },
      tags: ["Chelow", "Kateh", "Tahdig"],
      quickAnswer: {
        fa: "خیساندن اولیه در آب‌نمک ساختار دانه را تقویت می‌کند تا نشکند؛ جوشاندن و آبکش‌کردنِ به‌موقع نشاستهٔ سطحی (آمیلوز آزاد) را می‌شوید تا دانه‌ها به هم نچسبند، و دم‌کشیدن آرام با بخار دانه‌ها را قدکشان و جدا می‌سازد؛ در کته همهٔ نشاسته و عطر حفظ می‌شود و بافت نرم‌تر و چسبناک‌تر می‌ماند.",
        en: "Salted soaking strengthens grains against snapping; parboiling and rinsing strips sticky surface amylose so steamed grains elongate separately in chelow, while kateh retains all starch and volatile rice aroma inside a tender cake.",
      },
      steps: [
        {
          title: { fa: "راز ته‌دیگ طلایی یکنواخت", en: "Even golden tahdig physics" },
          detail: { fa: "ترکیب روغن + کرهٔ تصفیه‌شده + ۵ دقیقه حرارت متوسط (برای بخار) و سپس ۴۰ دقیقه شعلهٔ ملایم با شعله‌پخش‌کن، رسانش حرارت یکنواختی در کف قابلمه می‌سازد.", en: "Combine oil and ghee, build steam over medium heat for 5 minutes, then drop low on a diffuser for 40 minutes of even conduction." },
        },
      ],
      vocab: ["Chelow", "Kateh", "Tahdig", "Starch Gelatinization"],
    },
    {
      id: "cul-mod-05",
      difficulty: "junior",
      question: { fa: "چرا همان دانهٔ قهوهٔ فوق‌العاده‌ای که در کافه نوشیدم، در خانه طعم تخت، گچی یا بی‌روح می‌دهد؟", en: "Why do the exact same specialty beans that tasted vibrant at a café turn flat and chalky at home?" },
      tags: ["Water Chemistry", "Alkalinity", "Coffee"],
      quickAnswer: {
        fa: "بیش از ۹۸٪ فنجان قهوه آب است! اگر آب لوله‌کشی خانه «قلیاییت / بی‌کربنات» بالایی داشته باشد (>۸۰ ppm)، اسیدهای میوه‌ای و شاداب قهوه را خنثی کرده و طعم را تخت و گچی می‌کند؛ برعکس، آب مقطر بدون مواد معدنی هم عطرها را استخراج نمی‌کند.",
        en: "Filter coffee is 98.5% water! High tap-water alkalinity (bicarbonate >80 ppm) neutralizes lively fruit acids into flat chalkiness, whereas mineral-free distilled water lacks magnesium/calcium ions needed to extract aromatics.",
      },
      steps: [
        {
          title: { fa: "هدف طلایی آب برای قهوه و چای", en: "Target brew water profile" },
          detail: { fa: "آب فیلترشده یا معدنی سبک با سختی کل ۵۰–۹۰ ppm و قلیاییت ۳۰–۴۵ ppm (بدون بوی کلر) فوری‌ترین جهش طعم در خانه است.", en: "Aim for chlorine-free water around 50–90 ppm GH and 30–45 ppm KH for immediate clarity." },
        },
      ],
      vocab: ["Water Hardness (GH)", "Water Alkalinity & Buffer", "Acidity in Coffee"],
    },
    {
      id: "cul-mod-06",
      difficulty: "mid",
      question: { fa: "«جاافتادن» و روغن‌انداختن در خورشت‌های ایرانی مثل قورمه‌سبزی و فسنجان دقیقاً چه فرآیند علمی است؟", en: "What is happening physically when a Persian khoresh like ghormeh sabzi or fesenjan finally 'sets' (ja-oftadan) and releases oil?" },
      tags: ["Khoresh", "Persian Cuisine", "Emulsion"],
      quickAnswer: {
        fa: "طی ۳ ساعت سیمر ملایم، آب اضافی تبخیر می‌شود، کلاژن گوشت به ژلاتین و نشاسته/پکتین حبوبات و گردو به قوام غلیظ تبدیل می‌شوند، اسید لیمو عمانی یا رب انار نرم می‌گردد و چربی آزادشدهٔ سبزی یا گردو به صورت لایه‌ای براق و معطر روی سس می‌نشیند.",
        en: "Over 3 hours of gentle simmering, excess water reduces, collagen melts into gelatin, starches/walnut solids thicken the sauce, fruit acids mellow, and aromatic infused oils rise cleanly to the surface.",
      },
      steps: [
        {
          title: { fa: "ترفند شوک یخ در فسنجان برای روغن‌انداختن گردو", en: "Ice-shock trick in fesenjan" },
          detail: { fa: "گردوی تازه و ریزساییده‌شده روی حرارت بسیار ملایم و افزودن چند تکه یخ حین پخت باعث شکستن سلول‌های گردو و آزادسازی یکدست روغن می‌شود.", en: "Finely ground fresh walnuts simmered gently—with an occasional ice cube—encourage walnut oil to separate richly." },
        },
      ],
      vocab: ["Khoresh", "Simmering", "Collagen Hydrolysis", "Pickled Citrus & Preserved Lemons"],
    },
    {
      id: "cul-mod-07",
      difficulty: "mid",
      question: { fa: "چگونه ماچا (Matcha) را بدون گلوله‌شدن و تلخی، با فوم یشمی براق آماده کنیم؟", en: "How do you whisk ceremonial matcha into a smooth, sweet, jade-green foam with zero clumps?" },
      tags: ["Matcha", "Tea", "Suspension"],
      quickAnswer: {
        fa: "ماچا در آب حل نمی‌شود بلکه «سوسپانسیون» است؛ حتماً پودر را از الک ریز رد کن، آب ۷۵–۷۸ درجه بریز (نه جوش!) و با هم‌زن بامبو (چاسن) با حرکت تندِ خطیِ W و M به مدت ۲۰ ثانیه بزن تا میکروفوم سبز روشن شکل بگیرد.",
        en: "Matcha is a suspension, not a solution: always sift the powder through a fine mesh first, use 75–78°C water (never boiling), and whisk briskly in a W/M motion with a bamboo chasen for 20 seconds.",
      },
      steps: [
        {
          title: { fa: "خیساندن کوتاه چاسن پیش از استفاده", en: "Soak the bamboo whisk first" },
          detail: { fa: "خیس‌کردن ۳۰ ثانیه‌ای شاخک‌های بامبو در آب گرم آن‌ها را منعطف می‌کند تا حین هم‌زدن نشکنند.", en: "Soaking bamboo tines in warm water for 30 seconds keeps them supple and prevents snapping." },
        },
      ],
      vocab: ["Matcha Preparation", "Tea Brewing Temperature", "Umami"],
    },
    {
      id: "cul-mod-08",
      difficulty: "mid",
      question: { fa: "چرا در روش سو-وید (Sous Vide) پس از خروج گوشت از حمام آب، همچنان باید آن را در تابهٔ بسیار داغ سیر کرد؟", en: "Why does sous vide steak look pale gray out of the bag and require a blazing-hot post-sear?" },
      tags: ["Sous Vide", "Maillard", "Searing"],
      quickAnswer: {
        fa: "حمام آب سو-وید در دمای ۵۵ درجه مغز گوشت را بی‌نقص و یکنواخت می‌پزد، اما واکنش مایارد به دمای ۱۴۰+ درجه و سطح خشک نیاز دارد؛ پس باید گوشت را کاملاً خشک کرده و در روغن با نقطهٔ دود بالا ۴۵ ثانیه هر طرف را برشته کنی.",
        en: "A 55°C water bath cooks the interior edge-to-edge perfectly, yet Maillard crust requires 140°C+ dry heat; patting bone-dry and searing 45 seconds per side builds flavor without overcooking the center.",
      },
      steps: [
        {
          title: { fa: "۵ دقیقه سردکردن سطح قبل از سیر", en: "Brief chill before searing" },
          detail: { fa: "اگر ۵ دقیقه استیک خشک‌شده را در فضای باز یا یخچال بگذاری، سطح کمی خنک می‌شود و هنگام سیر داغ هیچ نوار خاکستری زیر پوسته ایجاد نمی‌گردد.", en: "Letting the dried steak cool 5 minutes gives thermal headroom so the blazing sear never overcooks the interior." },
        },
      ],
      visual: "maillard-heat-zones",
      vocab: ["Sous Vide", "Maillard Reaction", "Searing", "Smoke Point"],
    },
    {
      id: "cul-mod-09",
      difficulty: "mid",
      question: { fa: "چگونه تابهٔ چدنی یا فولاد کربنی را به‌درستی سیزنینگ (آب‌بندی) کنیم که چسبناک نشود؟", en: "How do you season a cast-iron or carbon-steel skillet so it turns glassy nonstick instead of sticky?" },
      tags: ["Cast Iron", "Seasoning", "Cookware"],
      quickAnswer: {
        fa: "مهم‌ترین راز، «لایه‌های فوق‌نازک» است: یک قطره روغن با نقطهٔ دود بالا (کانولا/هستهٔ انگور) بمال، سپس با دستمال تمیز چنان پاکش کن که انگار اصلاً روغنی نمانده، و ۱ ساعت در فر ۲۳۰–۲۴۵ درجه بپز تا روغن پلیمری شود؛ ۳ بار تکرار کن.",
        en: "Ultra-thin layers are everything: rub high-smoke-point oil onto the pan, wipe it off aggressively as if you're trying to remove all of it, and bake 1 hour at 235–245°C to polymerize—repeat 2–3 times.",
      },
      steps: [
        {
          title: { fa: "آیا شستن چدن با کمی مایع ظرفشویی سیزنینگ را خراب می‌کند؟", en: "Can you use mild dish soap?" },
          detail: { fa: "مایع‌های ظرفشویی مدرن فاقد سود سوزآورند و به لایهٔ پلیمری‌شده آسیبی نمی‌زنند؛ فقط هرگز چدن را خیس در سینک رها نکن و بعد از شستن روی شعله خشک کن.", en: "Modern mild soap won't strip true polymerized seasoning—just never soak cast iron and dry it over heat immediately." },
        },
      ],
      vocab: ["Cast Iron & Carbon Steel Seasoning", "Smoke Point", "Thermal Mass"],
    },
    {
      id: "cul-mod-10",
      difficulty: "mid",
      question: { fa: "تفاوت کاربردی آگار-آگار (گیاهی) و ژلاتین (حیوانی) در دسرها و سس‌ها چیست؟", en: "Why can't you swap agar-agar and gelatin 1-to-1 in recipes?" },
      tags: ["Agar-Agar", "Gelatin", "Hydrocolloids"],
      quickAnswer: {
        fa: "ژلاتین در آب گرم حل می‌شود، بافتی نرم و کشسان دارد و در دمای دهان (~۳۵°C) ذوب می‌شود؛ آگار-آگار حدود ۳ تا ۴ برابر قوی‌تر است، حتماً باید ۲ دقیقه «بجوشد» تا فعال شود، بافتی ترد و شکننده دارد و تا ۸۵ درجه ذوب نمی‌شود (مناسب ژل‌های گرم و گیاهی).",
        en: "Gelatin hydrates warm and melts luxuriously at body temp (~35°C); plant-based agar is ~3–4× stronger, MUST boil for 2 minutes to hydrate, sets crisp/brittle, and survives up to 85°C for hot plating.",
      },
      steps: [
        {
          title: { fa: "تبدیل ژل شکنندهٔ آگار به کرم ابریشمی (Fluid Gel)", en: "Turn brittle agar into silky fluid gel" },
          detail: { fa: "اگر ژل بستهٔ آگار را در بلندر پرسرعت میکس کنی، تبدیل به پوره‌ای براق و بدون شُره‌کردن آب می‌شود.", en: "Shearing a chilled solid agar gel in a high-speed blender turns it into a glossy, weeping-free fluid gel." },
        },
      ],
      vocab: ["Agar-Agar vs Gelatin", "Fluid Gel", "Hydrocolloids"],
    },
    {
      id: "cul-mod-11",
      difficulty: "senior",
      question: { fa: "در شیمی آب قهوه، تفاوت نقش «سختی کل (GH: منیزیم و کلسیم)» و «قلیاییت (KH: بی‌کربنات)» چیست؟", en: "In coffee water chemistry, how do General Hardness (Mg²⁺/Ca²⁺) and Alkalinity (KH) play opposite roles?" },
      tags: ["Water Chemistry", "GH", "KH"],
      quickAnswer: {
        fa: "GH (به‌ویژه یون منیزیم) استخراج‌کنندهٔ طعم است و به ترکیبات میوه‌ای و عطری قلاب می‌شود؛ اما KH (بی‌کربنات) بافر خنثی‌کنندهٔ اسید است. ترکیب ایده‌آل SCA یعنی GH متعادل (~۶۰–۸۰ ppm با سهم خوب منیزیم) کنار KH پایین (~۳۵–۴۵ ppm) تا هم استخراج غنی باشد هم اسیدیته خفه نشود.",
        en: "GH (especially Mg²⁺) acts as a flavor magnet binding fruit/floral compounds, while KH (bicarbonate) buffers and neutralizes acids. Ideal SCA water pairs moderate Mg-rich GH (~60–80 ppm) with modest KH (~35–45 ppm).",
      },
      steps: [
        {
          title: { fa: "خطر رسوب در بویلر اسپرسو", en: "Protect espresso boilers from scale" },
          detail: { fa: "کلسیم و بی‌کربنات بالا هر دو عامل رسوب آهکی در دستگاه اسپرسو هستند؛ آب با سختی متعادل هم طعم بهتر می‌دهد هم عمر دستگاه را چندبرابر می‌کند.", en: "High calcium and carbonate scale up boilers fast—balanced filtered water saves both taste and hardware." },
        },
      ],
      vocab: ["Water Hardness (GH)", "Water Alkalinity & Buffer", "Extraction Yield"],
    },
    {
      id: "cul-mod-12",
      difficulty: "senior",
      question: { fa: "در آشپزی مدرن، ۰٫۱۵٪ صمغ زانتان (Xanthan Gum) چطور سس سالاد یا پوره را پایدار می‌کند بدون اینکه سنگینش کند؟", en: "How does 0.15% xanthan gum permanently stabilize dressings and purees without feeling heavy on the tongue?" },
      tags: ["Xanthan Gum", "Hydrocolloids", "Shear-Thinning"],
      quickAnswer: {
        fa: "زانتان خاصیت «رقیق‌شوندگی برشی» (Shear-Thinning) دارد: در حالت ساکن درون شیشه یا روی بشقاب شبکه‌ای می‌سازد که مانع جداشدن قطرات روغن و آب می‌شود، اما به محض حرکت زبان و جویدن، ویسکوزیته‌اش افت می‌کند و در دهان سبک و شفاف جریان می‌یابد.",
        en: "Xanthan exhibits shear-thinning viscosity: at rest in a bottle or on the plate it suspends oil droplets and spice specks permanently, yet under the shear of your tongue it thins cleanly so flavors release brightly.",
      },
      steps: [
        {
          title: { fa: "دقت وزنی حیاتی است", en: "Weigh on a 0.1g scale" },
          detail: { fa: "برای ۵۰۰ گرم سس فقط ۰٫۷۵ گرم زانتان کافی است؛ زیاده‌روی (>۰٫۵٪) بافتی کش‌دار و ناخوشایند می‌سازد.", en: "Use ~0.15–0.25% by total weight (0.75g per 500g sauce) and blend rapidly—too much turns slimy." },
        },
      ],
      visual: "emulsion-stability",
      vocab: ["Xanthan Gum", "Hydrocolloids", "Emulsion"],
    },
    {
      id: "cul-mod-13",
      difficulty: "senior",
      question: { fa: "شفاف‌سازی آبمیوه یا عصاره به روش انجماد-ذوب (Agar/Gelatin Clarification) چطور مایعی شبیه آب اما با ۱۰۰٪ طعم گوجه‌فرنگی می‌سازد؟", en: "How does freeze-thaw gelatin/agar clarification turn cloudy tomato puree into crystal-clear tomato essence?" },
      tags: ["Clarification", "Modernist", "Hydrocolloids"],
      quickAnswer: {
        fa: "وقتی ژل ضعیف ژلاتین (یا آگار) مخلوط با پورهٔ گوجه کاملاً منجمد شده و سپس به‌آرامی روی پارچهٔ صافی در یخچال ذوب می‌شود، شبکهٔ ژل به صورت یک «اسفنج میکروسکوپی» ذرات کدر و رنگدانه را به دام می‌اندازد و عصارهٔ شفاف، طلایی و سرشار از اومامی قطره‌قطره چکه می‌کند.",
        en: "Freezing a weak gelatin-bound puree fractures ice into a microscopic sponge; as it thaws slowly over cheesecloth in the fridge, the collapsed gel traps cloudy pulp and pigments while crystal-clear, intensely savory tomato water drips out.",
      },
      steps: [
        {
          title: { fa: "هرگز کیسهٔ صافی را فشار نده!", en: "Let gravity do the work" },
          detail: { fa: "فشاردادن پارچه ذرات کدر را دوباره وارد مایع شفاف می‌کند؛ بگذار ۲۴ ساعت آرام با جاذبه در یخچال چکه کند.", en: "Never squeeze the cloth—let gravity drip cleanly overnight in the refrigerator." },
        },
      ],
      vocab: ["Clarification (Consommé & Agar)", "Agar-Agar vs Gelatin", "Hydrocolloids"],
    },
    {
      id: "cul-mod-14",
      difficulty: "senior",
      question: { fa: "چرا در دم‌آوری گونگ‌فو (Gongfu Tea) از قوری بسیار کوچک، برگ زیاد و زمان‌های ۱۰ تا ۲۰ ثانیه‌ای استفاده می‌کنند؟", en: "Why does traditional Chinese gongfu brewing pack a tiny gaiwan with abundant tea leaves for 10–20 second flash steeps?" },
      tags: ["Gongfu", "Tea", "Sensory"],
      quickAnswer: {
        fa: "زیرا در برگ‌های درستهٔ اولونگ و پوئر، ترکیبات عطری گلی، شیرینی میوه‌ای و تانن‌ها با سرعت‌های متفاوتی آزاد می‌شوند؛ دم‌های کوتاه پی‌درپی (۶ تا ۱۰ نوبت) مثل ورق‌زدن فصل‌های یک کتاب، هر لایهٔ طعمی را جداگانه و بدون غلبهٔ تلخی آشکار می‌کنند.",
        en: "Whole-leaf oolongs and pu-erh release floral volatiles, sweet sugars, and mineral structure at staggered rates; 6–10 short flash infusions reveal each evolving layer cleanly without letting harsh tannins pile up.",
      },
      steps: [
        {
          title: { fa: "افزایش تدریجی زمان در هر دور", en: "Step steep times up gradually" },
          detail: { fa: "مثلاً پس از یک شست‌وشوی ۵ ثانیه‌ای: دم ۱ (۱۵ ثانیه)، دم ۲ (۲۰ ثانیه)، دم ۳ (۳۰ ثانیه) و همین‌طور تا بازشدن کامل برگ‌ها.", en: "After a 5s rinse, steep 15s → 20s → 30s → 45s as tightly rolled leaves unfurl." },
        },
      ],
      vocab: ["Gongfu Brewing", "Tea Oxidation", "Tea Brewing Temperature", "Water Hardness (GH)"],
    },
    {
      id: "cul-mod-15",
      difficulty: "senior",
      question: { fa: "چرا اجاق‌های القایی (Induction) هم سریع‌تر از گاز آب را به جوش می‌آورند و هم برای سس‌های ظریف و سیمر دقیق‌ترند؟", en: "Why are induction cooktops simultaneously faster than gas at boiling and more precise for delicate simmering?" },
      tags: ["Induction", "Heat Control", "Equipment"],
      quickAnswer: {
        fa: "اجاق القایی با میدان الکترومغناطیسی، گرما را مستقیم داخل کف فلزی ظرف تولید می‌کند (~۸۵٪ بازده در برابر ~۴۰٪ گاز) و هیچ جرم حرارتی اضافه‌ای روی سطح شیشه‌ای ندارد؛ بنابراین با کم‌کردن عدد، توان حرارتی در کسر ثانیه افت می‌کند و سیمر آرام بدون سوختن ته ظرف حفظ می‌شود.",
        en: "Induction induces heat directly inside magnetic cookware (~85% efficiency vs ~40% gas) with no glowing burner element underneath—so dropping power from high to ultra-low responds instantaneously for rock-steady simmers.",
      },
      steps: [
        {
          title: { fa: "تست سادهٔ سازگاری قابلمه", en: "Quick magnet compatibility check" },
          detail: { fa: "اگر آهنربای یخچال محکم به کف قابلمه چسبید (چدن، فولاد کربنی، استیل مغناطیسی)، روی القایی عالی کار می‌کند.", en: "If a refrigerator magnet snaps firmly onto the pan base, it will heat cleanly on induction." },
        },
      ],
      vocab: ["Induction vs Gas Heat", "Conduction", "Simmering", "Thermal Mass"],
    },
  ],
};
