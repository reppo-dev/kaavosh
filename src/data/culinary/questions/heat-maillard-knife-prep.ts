/**
 * DATA FILE — Culinary Questions Track 01: Heat Control, Maillard & Knife Prep (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const heatMaillardKnifePrepField: InterviewField = {
  slug: "heat-maillard-knife-prep",
  title: { fa: "کنترل حرارت، مایارد و مهارت چاقو", en: "Heat Control, Maillard & Knife Prep" },
  description: {
    fa: "پاسخ به سوالات روزمره و تخصصی دربارهٔ برشته‌کردن، شلوغ‌کردن تابه، دودکردن روغن، سیر معکوس و اصول کار با چاقو.",
    en: "Practical troubleshooting for browning crusts, pan crowding, oil smoke points, reverse searing, and safe knife craft.",
  },
  icon: "flame",
  accent: "amber",
  questions: [
    {
      id: "cul-heat-01",
      difficulty: "junior",
      question: { fa: "چرا قارچ یا گوشت در ماهیتابه به‌جای طلایی‌شدن آب می‌اندازد و آب‌پز می‌شود؟", en: "Why do mushrooms or meat steam and release gray liquid instead of browning?" },
      tags: ["Maillard", "Searing", "Moisture"],
      quickAnswer: {
        fa: "تا زمانی که آب روی سطح غذا یا کف تابه وجود دارد، دما روی ۱۰۰ درجهٔ سانتی‌گراد قفل می‌ماند و واکنش مایارد (که حدود ۱۴۰+ درجه می‌خواهد) اصلاً شروع نمی‌شود.",
        en: "As long as liquid water sits on the food or pan floor, surface temperature stays pinned at 100°C—far below the ~140°C needed for Maillard browning.",
      },
      steps: [
        {
          title: { fa: "خشک‌کردن کامل سطح", en: "Pat surfaces dry" },
          detail: { fa: "قبل از گذاشتن گوشت یا سبزی در تابه، رطوبت سطحی را با دستمال پاک کن تا انرژی گرمایی صرف تبخیر آب نشود.", en: "Blot away surface water first so pan heat goes into browning rather than boiling moisture." },
        },
        {
          title: { fa: "شلوغ‌نکردن تابه", en: "Never crowd the pan" },
          detail: { fa: "بین تکه‌ها فاصله بگذار و در دو نوبت تفت بده تا بخار فوراً فرار کند و دمای تابه سقوط نکند.", en: "Leave breathing room between pieces so steam escapes instead of pooling." },
        },
      ],
      followUps: [{ fa: "آیا نمک‌زدن ۵ دقیقه قبل از سرخ‌کردن باعث آب‌انداختن می‌شود؟", en: "Does salting 5 minutes before searing draw out surface water?" }],
      visual: "maillard-heat-zones",
      vocab: ["Maillard Reaction", "Searing", "Thermal Mass"],
    },
    {
      id: "cul-heat-02",
      difficulty: "junior",
      question: { fa: "تفاوت واقعی واکنش مایارد و کاراملی‌شدن چیست؟", en: "What is the actual difference between the Maillard reaction and caramelization?" },
      tags: ["Maillard", "Caramelization", "Chemistry"],
      quickAnswer: {
        fa: "واکنش مایارد بین پروتئین‌ها و قندها از حدود ۱۴۰ درجه رخ می‌دهد و طعم‌های گوشتی، برشته و پیچیده می‌سازد؛ کاراملی‌شدن فقط تجزیهٔ قندها در دمای بالاتر (~۱۶۰+ درجه) با طعم آجیلی و شیرین-تلخ است.",
        en: "Maillard reacts proteins with sugars starting around 140°C for savory roasted complexity; caramelization breaks down sugars alone above ~160°C for nutty bittersweet notes.",
      },
      steps: [
        {
          title: { fa: "جایگاه هرکدام", en: "Where each dominates" },
          detail: { fa: "پوستهٔ استیک و نان عمدتاً مایارد است؛ شربت کارامل و سوهان کاراملی‌شدن خالص است؛ پیازداغ طلایی هر دو را هم‌زمان دارد.", en: "Steak crust is largely Maillard; pure melted sugar is caramelization; slow golden onions combine both." },
        },
        {
          title: { fa: "مرز سوختن", en: "The burn ceiling" },
          detail: { fa: "بالای ۲۰۰ درجه هر دو به پیرولیز (کربن سیاه و تلخی) می‌رسند.", en: "Above 200°C both cross into bitter black pyrolysis." },
        },
      ],
      visual: "maillard-heat-zones",
      vocab: ["Maillard Reaction", "Caramelization", "Browning vs Burning"],
    },
    {
      id: "cul-heat-03",
      difficulty: "junior",
      question: { fa: "چرا چاقوی سرآشپز را باید با روش پینچ گریپ و دست پنجه‌ای نگه داشت؟", en: "Why do chefs insist on the pinch grip and claw hand?" },
      tags: ["Knife Skills", "Ergonomics"],
      quickAnswer: {
        fa: "گرفتن لبهٔ تیغه با شست و اشاره (پینچ گریپ) نقطهٔ تعادل چاقو را به دست می‌آورد تا تیغه نلغزد، و خم‌کردن انگشتان دست مقابل (پنجه) بند انگشت را به محافظ ایمن تبدیل می‌کند.",
        en: "Pinching the blade forward of the handle eliminates side-to-side wobble, while curling the opposite fingertips inward lets the blade glide safely against your knuckles.",
      },
      steps: [
        {
          title: { fa: "تسلط بدون فشار مچ", en: "Control without wrist fatigue" },
          detail: { fa: "برش یکنواخت باعث می‌شود همهٔ تکه‌ها هم‌زمان بپزند؛ هیچ تکه‌ای خام و هیچ تکه‌ای سوخته نمی‌ماند.", en: "Uniform cuts ensure every piece cooks at the exact same speed." },
        },
        {
          title: { fa: "تیز بودن = ایمن‌تر بودن", en: "Sharp is safer" },
          detail: { fa: "چاقوی کند روی پوست گوجه یا پیاز سر می‌خورد و عامل اصلی بریدگی دست است.", en: "Dull blades slip off rounded skins and demand dangerous downward force." },
        },
      ],
      vocab: ["Pinch Grip", "Claw Grip", "Mise en Place"],
    },
    {
      id: "cul-heat-04",
      difficulty: "junior",
      question: { fa: "تفاوت مسقل‌زدن (Honing) با تیزکردن چاقو روی سنگ (Sharpening) چیست؟", en: "How is honing a knife different from sharpening it?" },
      tags: ["Knives", "Maintenance"],
      quickAnswer: {
        fa: "مسقل فلزی فقط لبهٔ بسیار نازک و خم‌شدهٔ چاقو را صاف و تراز می‌کند (مناسب قبل از هر بار کار)، اما سنگ چاقوتیزکنی بخشی از فلز را می‌تراشد تا وقتی لبه واقعاً کند شده، تیزی تازه بسازد.",
        en: "A honing rod realigns a microscopically folded edge before cooking; a whetstone grinds away steel periodically to forge a fresh sharp bevel.",
      },
      steps: [
        {
          title: { fa: "زاویهٔ ثابت ۱۵ تا ۲۰ درجه", en: "Hold a steady 15–20° angle" },
          detail: { fa: "۵ تا ۶ کشش آرام و یکنواخت روی هر طرف مسقل سرامیکی یا فولادی برای شروع کار کافی است.", en: "Five light alternating strokes at a consistent angle restore daily crispness." },
        },
        {
          title: { fa: "چه وقت سراغ سنگ برویم؟", en: "When to hit the stone" },
          detail: { fa: "وقتی پس از مسقل‌زدن چاقو هنوز به‌راحتی پوست گوجه‌فرنگی را نمی‌بُرد، نوبت سنگ ۱۰۰۰ گریت است.", en: "Once honing no longer restores clean tomato slicing, sharpen on a 1000-grit stone." },
        },
      ],
      vocab: ["Honing vs Sharpening", "Pinch Grip"],
    },
    {
      id: "cul-heat-05",
      difficulty: "junior",
      question: { fa: "چرا نباید در استیرفرای یا سیرکردن با حرارت خیلی بالا از کرهٔ معمولی یا روغن زیتون فرابکرِ تصفیه‌نشده استفاده کرد؟", en: "Why shouldn't you sear steaks at blazing heat with whole butter?" },
      tags: ["Smoke Point", "Oils", "Searing"],
      quickAnswer: {
        fa: "پروتئین‌های شیر در کرهٔ معمولی حوالی ۱۵۰ درجه می‌سوزند و دود تلخ تولید می‌کنند؛ برای سیرکردن داغ ابتدا از روغن با نقطهٔ دود بالا (مثل آووکادو یا آفتابگردان تصفیه‌شده) استفاده کن و کره را دقیقهٔ آخر برای عطر اضافه کن.",
        en: "Whole butter's milk solids scorch around 150°C and turn acrid; sear first in a high-smoke-point neutral oil or ghee, then baste with butter off-peak at the end.",
      },
      steps: [
        {
          title: { fa: "انتخاب چربی بر اساس دما", en: "Match oil to heat" },
          detail: { fa: "کرهٔ تصفیه‌شده (گی) تا ۲۴۰ درجه و روغن آووکادو تا ۲۶۰ درجه بدون دودکردن مقاومت می‌کنند.", en: "Clarified butter (~240°C) and refined avocado oil (~260°C) handle hard searing cleanly." },
        },
        {
          title: { fa: "استفاده از کره برای عطر نهایی", en: "Butter-baste late" },
          detail: { fa: "در ۶۰ ثانیهٔ آخر شعله را کم کن و با کره، سیر و آویشن روی استیک را مرطوب و معطر کن.", en: "Lower the flame in the final minute to baste with foaming butter, garlic, and thyme." },
        },
      ],
      vocab: ["Smoke Point", "Clarified Butter", "Searing"],
    },
    {
      id: "cul-heat-06",
      difficulty: "mid",
      question: { fa: "آیا «سیرکردن» گوشت واقعاً آب آن را درونش حبس می‌کند؟", en: "Does searing meat really 'lock in the juices'?" },
      tags: ["Myth", "Searing", "Moisture"],
      quickAnswer: {
        fa: "خیر — این یک باور قدیمی نادرست است! پوستهٔ برشته ضدآب نیست و در واقع گوشت سیرشده کمی بیشتر رطوبت از دست می‌دهد؛ اما ارزش سیرکردن در ساخت صدها ترکیب عطری مایارد و فوند بی‌نظیر است.",
        en: "No—searing creates zero waterproof seal and actually loses slightly more moisture on the crust; we sear purely for deeply flavorful Maillard aromatics and pan fond.",
      },
      steps: [
        {
          title: { fa: "چه چیزی واقعاً گوشت را آبدار نگه می‌دارد؟", en: "What truly keeps meat juicy" },
          detail: { fa: "دمای داخلی نهایی (پخته‌نشدن بیش‌ازحد) و استراحت‌دادن قبل از برش تعیین‌کنندهٔ اصلی آبداری هستند.", en: "Target core temperature and resting—not crust sealing—govern final juiciness." },
        },
        {
          title: { fa: "چرا در خورشت اول گوشت را سیر می‌کنیم؟", en: "Why sear stew meat first" },
          detail: { fa: "مایارد در آب جوش رخ نمی‌دهد؛ تفت اولیه طعم برشته را وارد کل خورشت می‌کند.", en: "Simmering liquid caps out at 100°C, so initial browning adds rich savory depth you can't get later." },
        },
      ],
      visual: "maillard-heat-zones",
      vocab: ["Searing", "Maillard Reaction", "Fond", "Resting Meat"],
    },
    {
      id: "cul-heat-07",
      difficulty: "mid",
      question: { fa: "چرا و چگونه استیک ضخیم را به روش سیر معکوس (Reverse Sear) بپزیم؟", en: "When and why is reverse searing better than traditional pan-searing?" },
      tags: ["Reverse Sear", "Steak", "Heat"],
      quickAnswer: {
        fa: "برای برش‌های ضخیم‌تر از ۳٫۵ سانتی‌متر، پخت آرام اولیه در فر ۱۱۵ درجه هم مرکز را کاملاً یکنواخت گرم می‌کند و هم سطح را خشک می‌سازد، تا سیر ۶۰ ثانیه‌ای پایانی بدون نوار خاکستریِ بیش‌پخته، پوسته‌ای بی‌نقص بسازد.",
        en: "For cuts thicker than 3.5 cm, a gentle 115°C oven warms the core evenly while drying the exterior—so a blazing 60-second finish forms crust instantly with virtually zero gray overcooked band.",
      },
      steps: [
        {
          title: { fa: "فر ملایم تا ۶ درجه زیر هدف", en: "Low oven to 6°C below target" },
          detail: { fa: "برای مدیوم-رِیر (۵۴ درجه)، گوشت را حدود ۴۷–۴۸ درجه از فر خارج کن و ۵ دقیقه استراحت بده.", en: "Pull around 47–48°C for medium-rare, then rest briefly while the skillet heats." },
        },
        {
          title: { fa: "سیر نهایی فوق‌سریع", en: "Blazing final sear" },
          detail: { fa: "چون سطح از قبل خشک است، در کمتر از ۱ دقیقه برای هر طرف رنگ طلایی-قهوه‌ای می‌گیرد و دیگر به استراحت طولانی نیاز ندارد.", en: "Because the surface is bone-dry, crust develops in 45–60 seconds per side with minimal extra resting needed." },
        },
      ],
      visual: "maillard-heat-zones",
      vocab: ["Reverse Sear", "Carryover Cooking", "Searing", "Internal Temperature Probes"],
    },
    {
      id: "cul-heat-08",
      difficulty: "mid",
      question: { fa: "چگونه از چسبیدن مرغ یا ماهی به تابهٔ استیل ضدزنگ جلوگیری کنیم؟", en: "How do you stop chicken or fish from sticking to a stainless-steel pan?" },
      tags: ["Stainless Steel", "Conduction", "Searing"],
      quickAnswer: {
        fa: "سه شرط ساده: تابه را اول خوب داغ کن (تست قطره آب/لیدن‌فروست)، بعد روغن بریز، و بعد از گذاشتن پروتئین خشک‌شده تا وقتی پوستهٔ مایارد ببندد و خودش رها شود (۲ تا ۳ دقیقه) تکانش نده!",
        en: "Preheat the dry pan properly, add oil until shimmering, lay dry protein in, and leave it completely untouched until Maillard crust forms and naturally releases.",
      },
      steps: [
        {
          title: { fa: "چرا اول می‌چسبد؟", en: "Why proteins bond initially" },
          detail: { fa: "پروتئین‌های خام با فلز داغ پیوند شیمیایی موقت می‌سازند؛ وقتی واکنش مایارد سطح را خشک و برشته می‌کند، این پیوند خودبه‌خود می‌شکند.", en: "Raw proteins bond to hot steel until browning dries the interface and breaks the grip." },
        },
        {
          title: { fa: "عجله نکن", en: "Don't force the spatula" },
          detail: { fa: "اگر با کفگیر فشار بیاوری گوشت پاره می‌شود؛ ۳۰ ثانیه بیشتر صبر کنی راحت بلند می‌شود.", en: "If it resists lifting, give it another 30 seconds instead of tearing the surface." },
        },
      ],
      vocab: ["Conduction", "Fond", "Searing", "Maillard Reaction"],
    },
    {
      id: "cul-heat-09",
      difficulty: "mid",
      question: { fa: "چرا در آرام‌پز (بریزینگ) گوشت را نباید در آبِ در حال قل‌زدن شدید پخت؟", en: "Why does hard boiling ruin braised meats even though they are submerged in liquid?" },
      tags: ["Braising", "Simmering", "Collagen"],
      quickAnswer: {
        fa: "جوش شدید ۱۰۰ درجه رشته‌های عضلانی را به‌شدت منقبض و خشک می‌کند و آبشان را بیرون می‌فشارد، اما سیمر آرام ۸۵ تا ۹۲ درجه به‌نرمی کلاژن را به ژلاتین تبدیل می‌کند و گوشت آبدار می‌ماند.",
        en: "A rolling 100°C boil contracts muscle fibers violently and wrings them dry, whereas a gentle 85–92°C bare simmer steadily melts collagen into luscious gelatin.",
      },
      steps: [
        {
          title: { fa: "تفاوت دمایی ۱۰ درجه‌ای", en: "The crucial 10°C gap" },
          detail: { fa: "کلاژن از حدود ۷۰ درجه شروع به تبدیل به ژلاتین می‌کند؛ هیچ نیازی به قل‌زدن خشن نیست.", en: "Collagen hydrolyzes smoothly starting around 70°C—violent bubbles only shred texture." },
        },
        {
          title: { fa: "ترفند فر با درِ نیمه‌باز", en: "Crack the Dutch oven lid" },
          detail: { fa: "گذاشتن قابلمه در فر ۱۵۰ درجه با درِ کمی نیمه‌باز، دمای مایع را به‌طور طبیعی حوالی ۹۰ درجه نگه می‌دارد و سطح را هم کاراملی می‌کند.", en: "Braising in a 150°C oven with the lid slightly ajar holds liquid near 90°C while browning the top." },
        },
      ],
      vocab: ["Braising", "Simmering", "Collagen Hydrolysis", "Stewing"],
    },
    {
      id: "cul-heat-10",
      difficulty: "mid",
      question: { fa: "چرا سبزیجات سبز (لوبیا، بروکلی، ریحان) پس از بلانچ حتماً باید شوک یخ ببینند؟", en: "Why must green vegetables be shocked in ice water immediately after blanching?" },
      tags: ["Blanching", "Shocking", "Color"],
      quickAnswer: {
        fa: "گرمای باقی‌ماندهٔ داخلی هم پخت را ادامه می‌دهد و بافت را له می‌کند، و هم اسیدهای درون سلول کلروفیل سبز روشن را به فئوفیتین زیتونی-کدر تبدیل می‌کنند؛ حمام یخ هر دو را در چند ثانیه متوقف می‌سازد.",
        en: "Residual carryover heat continues softening cell walls and lets plant acids turn bright green chlorophyll into dull olive pheophytin; an ice bath halts both instantly.",
      },
      steps: [
        {
          title: { fa: "آب زیاد و نمکی", en: "Ample salted boiling water" },
          detail: { fa: "آب باید آن‌قدر زیاد باشد که با ورود سبزی از جوش نیفتد و رنگ سبز در ۱ تا ۲ دقیقه تثبیت شود.", en: "Use a large pot so water stays boiling and greens cook rapidly." },
        },
        {
          title: { fa: "خشک‌کردن پس از شوک", en: "Drain thoroughly" },
          detail: { fa: "به محض سردشدن کامل (۳۰–۶۰ ثانیه) از آب یخ خارج کن تا آب‌افتاده و بی‌مزه نشوند.", en: "Remove once chilled through so water doesn't dilute flavor." },
        },
      ],
      vocab: ["Blanching", "Shocking", "Carryover Cooking"],
    },
    {
      id: "cul-heat-11",
      difficulty: "senior",
      question: { fa: "چگونه روی اجاق گازی خانگی با قدرت محدود به عطر وُک هی (Wok Hei) نزدیک شویم؟", en: "How can you approximate authentic wok hei on a lower-BTU home stove?" },
      tags: ["Wok Hei", "Stir-Frying", "Heat"],
      quickAnswer: {
        fa: "کلیدش نسبت انرژی به جرم غذاست: استفاده از ووک فولاد کربنیِ خوب سیزنینگ‌شده، خشک‌کردن کامل مواد، تفت‌دادن در دسته‌های کوچک ۲۰۰ تا ۳۰۰ گرمی، و ریختن سس روی دیوارهٔ داغ کنار ووک نه وسط آن.",
        en: "Manage the heat-to-food ratio: use seasoned carbon steel, cook tiny 250g batches with bone-dry ingredients, and drizzle soy/wine down the blazing wok rim so volatiles flash-vaporize.",
      },
      steps: [
        {
          title: { fa: "پخت مرحله‌ای (Batching)", en: "Cook in small stages" },
          detail: { fa: "اول گوشت را در تک‌لایه سریع برشته کن و بردار، بعد سبزیجات را تفت بده و در ۳۰ ثانیهٔ آخر همه را با هم ترکیب کن.", en: "Sear protein first and remove, then vegetables, reuniting everything in the final 30 seconds." },
        },
        {
          title: { fa: "ترفند مشعل آشپزی یا شعلهٔ مرکزی", en: "Use focused heat" },
          detail: { fa: "برخی سرآشپزها برای بازسازی دود قطرات روغن روی نودل خانگی حتی از یک مشعل دستی (Torch) سبک حین هم‌زدن کمک می‌گیرند.", en: "A light kitchen torch pass while tossing replicates the oil-vapor singeing of commercial jet burners." },
        },
      ],
      vocab: ["Wok Hei", "Stir-Frying", "Cast Iron & Carbon Steel Seasoning", "Mise en Place"],
    },
    {
      id: "cul-heat-12",
      difficulty: "senior",
      question: { fa: "پخت پس‌ماند (Carryover Cooking) به چه عواملی بستگی دارد و چطور دقیق محاسبه‌اش کنیم؟", en: "What factors govern carryover cooking, and how do you predict it accurately?" },
      tags: ["Carryover", "Thermodynamics", "Roasting"],
      quickAnswer: {
        fa: "شدت پخت پس‌ماند با «اختلاف دمای فر/تابه از مرکز گوشت» و «ضخامت و جرم برش» نسبت مستقیم دارد: استیک نازکِ سو-وید تقریباً ۰ تا ۱ درجه، اما بوقلمون یا رُست‌بِیف در فر ۲۲۰ درجه تا ۶–۸ درجه بالا می‌رود.",
        en: "Carryover scales with both the heat gradient (cooking temp minus core temp) and cut mass: thin sous vide steak rises <1°C, while a big roast in a 220°C oven climbs 6–8°C.",
      },
      steps: [
        {
          title: { fa: "کاهش شیب دما برای کنترل بیشتر", en: "Lower ambient heat = smaller overshoot" },
          detail: { fa: "پخت در دمای ملایم‌تر (مثل سیر معکوس در ۱۱۵ درجه) گرادیان حرارتی را کم می‌کند و پیش‌بینی را بسیار آسان‌تر می‌سازد.", en: "Low-temperature roasting shrinks the outer heat reservoir so carryover stays gentle (2–3°C)." },
        },
        {
          title: { fa: "دورنگه‌داشتن از تابهٔ داغ", en: "Transfer to a warm rack or board" },
          detail: { fa: "اگر گوشت را داخل تابهٔ چدنی داغ رها کنی، جرم حرارتی تابه پخت پس‌ماند را دو برابر می‌کند.", en: "Never rest meat inside the hot cast-iron pan or retained heat will overshoot doneness." },
        },
      ],
      vocab: ["Carryover Cooking", "Thermal Mass", "Resting Meat", "Reverse Sear"],
    },
    {
      id: "cul-heat-13",
      difficulty: "senior",
      question: { fa: "چرا فن فر (Convection) زمان پخت و رنگ‌پذیری را تغییر می‌دهد و کجا باید خاموش باشد؟", en: "How does convection airflow alter baking and roasting, and when should you turn the fan off?" },
      tags: ["Convection", "Oven", "Baking"],
      quickAnswer: {
        fa: "فن فر لایهٔ عایق هوای خنک‌ترِ اطراف غذا را کنار می‌زند و انتقال حرارت و تبخیر رطوبت را ۲۵٪ سریع‌تر می‌کند (عالی برای رُست مرغ و سبزیجات)، اما در کیک‌های ظریف، سوفله و نان ترش اولیه می‌تواند پوسته را زود سفت کرده و پف را کج یا متوقف کند.",
        en: "Convection strips away the insulating boundary air layer around food, speeding heat transfer and evaporation ~25%—fantastic for crispy roasts, yet risky for delicate soufflés, custards, or initial sourdough oven spring.",
      },
      steps: [
        {
          title: { fa: "قانون تعدیل ۱۵ درجه‌ای", en: "The 15°C adjustment rule" },
          detail: { fa: "وقتی فن روشن است دمای فر را حدود ۱۵ درجه کمتر بگذار یا زمان را ۲۰٪ زودتر چک کن.", en: "Drop oven temperature ~15°C or check for doneness 20% sooner when convection runs." },
        },
        {
          title: { fa: "خاموش‌کردن فن در شروع نانوایی", en: "Fan off during steam phase" },
          detail: { fa: "برای نان آرتیزان، ۱۵ دقیقهٔ اول بدون فن (با بخار) بپز تا جهش پف کامل شود، سپس برای برشته‌شدن پوسته فن را روشن کن.", en: "Keep convection off while bread rises in steam, then switch on if extra crust crunch is desired." },
        },
      ],
      vocab: ["Convection", "Oven Spring", "Roasting"],
    },
    {
      id: "cul-heat-14",
      difficulty: "senior",
      question: { fa: "چگونه از تابهٔ چدنی یا فولاد کربنی در مقایسه با استیل سه‌لایه و مس در یک آشپزخانهٔ دقیق بهره ببریم؟", en: "How do you strategically choose among cast iron, carbon steel, tri-ply stainless, and copper cookware?" },
      tags: ["Cookware", "Thermal Mass", "Conduction"],
      quickAnswer: {
        fa: "چدن بیشترین جرم حرارتی (عالی برای سیر استیک و پخت نان) ولی رسانایی ناهموار دارد؛ استیل سه‌لایه (با هستهٔ آلومینیوم) تعادل عالی رسانایی و واکنش‌ناپذیری برای سس‌های اسیدی و فوند می‌دهد؛ مس سریع‌ترین پاسخ دمایی را برای سس‌های حساس و شکر دارد.",
        en: "Cast iron excels in thermal mass (searing, baking) despite uneven spreading; tri-ply stainless shines for reactive acidic sauces and clean fond; copper delivers instantaneous heat control for custards and sugar.",
      },
      steps: [
        {
          title: { fa: "احتیاط با غذاهای اسیدی روی چدن و فولاد", en: "Watch acids on seasoned pans" },
          detail: { fa: "پخت طولانی سس گوجه‌فرنگی یا آبلیمو روی چدن تازه سیزنینگ‌شده، لایهٔ روغن پلیمری را حل کرده و طعم فلزی می‌دهد.", en: "Long acidic simmers strip fresh cast-iron seasoning—use enameled cast iron or stainless steel instead." },
        },
        {
          title: { fa: "پیش‌گرم آرام برای چدن", en: "Preheat cast iron gradually" },
          detail: { fa: "چدن را ۵ دقیقه روی شعلهٔ متوسط پیش‌گرم کن تا لبه‌ها هم هم‌دمای مرکز شوند.", en: "Warm cast iron steadily over medium heat so heat spreads across the entire base." },
        },
      ],
      vocab: ["Thermal Mass", "Conduction", "Cast Iron & Carbon Steel Seasoning", "Fond"],
    },
    {
      id: "cul-heat-15",
      difficulty: "senior",
      question: { fa: "چرا در کباب و گریل استفاده از «آتش دو منطقه‌ای» (Two-Zone Fire) نشانهٔ حرفه‌ای‌بودن است؟", en: "Why is a two-zone fire essential for grilling thick cuts and bone-in meats?" },
      tags: ["Grilling", "Radiation", "Control"],
      quickAnswer: {
        fa: "زیرا حرارت تابشی شدید زغال در چند دقیقه سطح را برشته یا می‌سوزاند پیش از آنکه مغز گوشت ضخیم بپزد؛ تقسیم منقل به منطقهٔ مستقیم (سیر و مایارد) و غیرمستقیم (همرفت ملایم با درِ بسته) هم از سوختگی و شعله‌ورشدن چربی جلوگیری می‌کند هم پختی کاملاً یکنواخت می‌دهد.",
        en: "Direct ember radiation chars exteriors long before thick centers cook through; splitting the grill into a scorching direct sear zone and a gentle indirect zone prevents flare-ups and guarantees juicy interiors.",
      },
      steps: [
        {
          title: { fa: "ایجاد دندهٔ ایمن", en: "Built-in safety lane" },
          detail: { fa: "هر لحظه چربی چکه کرد و شعله بالا زد، گوشت را به منطقهٔ بدون زغال منتقل کن تا دودهٔ تلخ نگیرد.", en: "Whenever dripping fat flares up, slide food instantly to the cool side to avoid bitter soot." },
        },
        {
          title: { fa: "ترکیب با سیر معکوس روی منقل", en: "Reverse sear on the grill" },
          detail: { fa: "برای مرغ با استخوان یا استیک ضخیم، اول در منطقهٔ غیرمستقیم تا نزدیک دمای هدف بپز و ۲ دقیقهٔ آخر روی زغال گداخته رنگ بده.", en: "Start indirect until near target temp, then crisp over glowing coals for the final two minutes." },
        },
      ],
      vocab: ["Char & Smoke Balance", "Radiation Heat", "Reverse Sear", "Convection"],
    },
  ],
};
