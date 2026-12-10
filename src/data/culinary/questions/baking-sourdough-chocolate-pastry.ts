/**
 * DATA FILE — Culinary Questions Track 04: Baking, Sourdough, Chocolate & Pastry (15 Qs: 5/5/5).
 * Consumed by: src/data/culinary/questions/index.ts
 */
import type { InterviewField } from "../../schema";

export const bakingSourdoughChocolatePastryField: InterviewField = {
  slug: "baking-sourdough-chocolate-pastry",
  title: { fa: "نانوایی، خمیرترش، شکلات و قنادی", en: "Baking, Sourdough, Chocolate & Pastry" },
  description: {
    fa: "درصد نانوایی، تشخیص آندرپروف و اورپروف، پف کیک، تمپرکردن شکلات، گاناش و لایه‌سازی کروسان.",
    en: "Baker's percentages, reading sourdough crumb, baking powder vs soda, tempering chocolate, ganache, and lamination.",
  },
  icon: "wheat",
  accent: "amber",
  questions: [
    {
      id: "cul-bake-01",
      difficulty: "junior",
      question: { fa: "چرا نانواها و قنادها به‌جای پیمانهٔ لیوانی همیشه از ترازوی دیجیتال و «درصد نانوایی» استفاده می‌کنند؟", en: "Why do bakers insist on digital gram scales and baker's percentages instead of measuring cups?" },
      tags: ["Baker's Percentage", "Scales", "Accuracy"],
      quickAnswer: {
        fa: "یک لیوان آرد بسته به فشردگی و رطوبت می‌تواند از ۱۱۰ تا ۱۵۵ گرم (تا ۴۰٪ خطا!) وزن داشته باشد؛ درصد نانوایی که وزن آرد را همیشه ۱۰۰٪ می‌گیرد، تکرارپذیری صددرصدی و مقیاس‌دهی آنی دستور را تضمین می‌کند.",
        en: "One cup of flour can weigh anywhere from 110g to 155g depending on packing (~40% swing!); weighing in grams via baker's percentages (flour = 100%) makes every bake exact and trivially scalable.",
      },
      steps: [
        {
          title: { fa: "مثال سادهٔ درصد نانوایی", en: "Simple example" },
          detail: { fa: "اگر ۵۰۰ گرم آرد (۱۰۰٪)، ۳۵۰ گرم آب (۷۰٪ هیدراتاسیون) و ۱۰ گرم نمک (۲٪) داری، برای ۲ نان فقط همه را ضربدر ۲ می‌کنی.", en: "500g flour (100%), 350g water (70% hydration), 10g salt (2%)—double or halve effortlessly." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Baker's Percentage", "Hydration"],
    },
    {
      id: "cul-bake-02",
      difficulty: "junior",
      question: { fa: "تفاوت بیکینگ‌پودر و جوش‌شیرین چیست و آیا می‌توان آن‌ها را جایگزین هم کرد؟", en: "What is the difference between baking powder and baking soda, and can you swap them?" },
      tags: ["Leavening", "Cakes", "Chemistry"],
      quickAnswer: {
        fa: "جوش‌شیرین صرفاً یک باز خالص است (۳ تا ۴ برابر قوی‌تر) و بدون وجود یک مادهٔ اسیدی در مایه (ماست، کاکائو طبیعی، آبلیمو، عسل) پف نمی‌دهد و مزهٔ صابونی می‌گذارد؛ بیکینگ‌پودر خودش هم جوش‌شیرین و هم اسید خشک دارد.",
        en: "Baking soda is pure alkali (~3–4× stronger) needing an acidic ingredient like yogurt, buttermilk, or natural cocoa to react; baking powder already blends soda with dry acid.",
      },
      steps: [
        {
          title: { fa: "چه وقت هر دو در یک دستور هستند؟", en: "Why some recipes use both" },
          detail: { fa: "وقتی اسید مایه کم است: کمی جوش‌شیرین اسید را خنثی کرده و قهوه‌ای‌شدن مایارد را تشدید می‌کند و بیکینگ‌پودر بقیهٔ پف را می‌سازد.", en: "Soda neutralizes limited acid and boosts golden browning, while baking powder handles the remaining lift." },
        },
        {
          title: { fa: "تست تازگی بیکینگ‌پودر", en: "Freshness fizz test" },
          detail: { fa: "نصف قاشق بیکینگ‌پودر را در آب داغ بریز؛ اگر فوراً کف و حباب شدید نداد، تاریخ اثرش گذشته است.", en: "Stir ½ tsp baking powder into hot water—if it doesn't fizz vigorously, replace the tin." },
        },
      ],
      vocab: ["Baking Powder vs Soda", "Leavening Agents", "pH in Cooking"],
    },
    {
      id: "cul-bake-03",
      difficulty: "junior",
      question: { fa: "چرا در دستور کیک همیشه تأکید می‌شود کره «هم‌دمای اتاق (نرم ولی خنک)» باشد نه ذوب‌شده؟", en: "Why do cake recipes specify softened (cool room-temp) butter instead of melted butter?" },
      tags: ["Creaming", "Cakes", "Butter"],
      quickAnswer: {
        fa: "در روش کرم‌زدن، لبه‌های تیز بلورهای شکر میلیون‌ها حباب هوای ریز داخل کرهٔ خنک-نرم (~۱۸–۲۰ درجه) حفر می‌کنند؛ کرهٔ ذوب‌شده یا خیلی گرم نمی‌تواند حباب هوا را نگه دارد و کیک متراکم و سنگین می‌شود.",
        en: "During the creaming method, sharp sugar crystals carve millions of microscopic air pockets into pliable 18–20°C butter; warm or melted butter collapses those pockets into a dense cake.",
      },
      steps: [
        {
          title: { fa: "تست فشار انگشت روی کره", en: "The dent test" },
          detail: { fa: "وقتی انگشت را روی کره فشار می‌دهی باید جای کم‌عمقی بماند اما کره براق و آبکی نباشد.", en: "Your finger should leave a slight indent without sinking effortlessly into greasy shine." },
        },
        {
          title: { fa: "هم‌زدن به اندازهٔ کافی", en: "Cream until pale and airy" },
          detail: { fa: "۳ تا ۵ دقیقه هم‌زدن با سرعت متوسط رنگ کره را روشن‌تر و حجمش را بیشتر می‌کند.", en: "Beat 3–5 minutes at medium speed until noticeably paler and fluffier." },
        },
      ],
      vocab: ["Creaming Method", "Leavening Agents"],
    },
    {
      id: "cul-bake-04",
      difficulty: "junior",
      question: { fa: "چرا نباید سفیدهٔ تخم‌مرغ را برای مرنگ در کاسهٔ پلاستیکی یا در حضور کوچک‌ترین قطره زرده هم زد؟", en: "Why does even a speck of egg yolk or greasy plastic bowl ruin meringue?" },
      tags: ["Meringue", "Foam", "Pastry"],
      quickAnswer: {
        fa: "چربی دشمن پایداری فوم سفیده است! مولکول‌های چربی سریع‌تر از پروتئین‌ها به سطح حباب‌های هوا می‌چسبند اما شبکهٔ محکم نمی‌سازند و حباب‌ها را فوراً می‌ترکانند.",
        en: "Fat destroys egg-white foams: lipid molecules crowd the air-water boundary faster than egg proteins yet cannot bond into an elastic film, popping bubbles immediately.",
      },
      steps: [
        {
          title: { fa: "کاسهٔ استیل یا شیشه‌ای تمیز", en: "Use glass or stainless bowls" },
          detail: { fa: "پلاستیک چربی را در خلل‌وفرجش نگه می‌دارد؛ قبل از شروع کاسهٔ استیل را با چند قطره سرکه یا آبلیمو دستمال بکش.", en: "Plastic traps microscopic grease; wipe a metal or glass bowl with a drop of vinegar first." },
        },
        {
          title: { fa: "افزودن شکر به‌تدریج", en: "Add sugar gradually" },
          detail: { fa: "شکر را بعد از کف‌کردن اولیه، قاشق‌قاشق بریز تا کامل حل شود و مرنگ براق و سفت بماند.", en: "Stream sugar in slowly once frothy so crystals dissolve fully into glossy peaks." },
        },
      ],
      vocab: ["Meringue", "Denaturation", "Leavening Agents"],
    },
    {
      id: "cul-bake-05",
      difficulty: "junior",
      question: { fa: "چرا برای تردشدن خمیر پای و تارت، کره باید کاملاً یخ باشد و خمیر را نباید زیاد ورز داد؟", en: "Why must pie crust use ice-cold butter and minimal mixing?" },
      tags: ["Pie Crust", "Gluten", "Shortening"],
      quickAnswer: {
        fa: "ورز زیاد شبکهٔ گلوتنِ کشسان می‌سازد و پای را مثل نان سفت می‌کند؛ کرهٔ یخِ تکه‌تکه هم ذرات آرد را پوشش می‌دهد تا گلوتن کوتاه بماند و هم هنگام ذوب در فر بخار تولید کرده و لایه‌های ترد و ورقه‌ای می‌سازد.",
        en: "Over-mixing builds chewy bread-like gluten; keeping pea-sized chunks of ice-cold butter coats flour ('shortening' gluten) and releases steam pockets in the oven for crisp, flaky layers.",
      },
      steps: [
        {
          title: { fa: "استراحت در یخچال پیش از پخت", en: "Chill before baking" },
          detail: { fa: "۳۰ دقیقه استراحت خمیر بازشده در یخچال هم کره را دوباره سفت می‌کند و هم گلوتن را آرام می‌سازد تا در فر جمع نشود.", en: "Chilling shaped dough firms the butter and relaxes gluten so the crust doesn't shrink." },
        },
      ],
      vocab: ["Shortening & Fat Coating", "Gluten Network", "Lamination"],
    },
    {
      id: "cul-bake-06",
      difficulty: "mid",
      question: { fa: "چگونه فقط با نگاه به برش مغز نان ترش بفهمیم نان «آندرپروف» (کم‌تخمیر) بوده یا «اورپروف» (بیش‌تخمیر)؟", en: "How can you diagnose under-proofed vs over-proofed sourdough simply by reading the crumb?" },
      tags: ["Sourdough", "Crumb", "Troubleshooting"],
      quickAnswer: {
        fa: "نان آندرپروف شکلی گنبدی و متراکم دارد با چند حفرهٔ غول‌پیکر نزدیک سقف و بافتی خمیری و سفت در کف (Fool's Crumb)؛ نان اورپروف تخت و پهن شده، سقفش کمی فرو رفته و حفره‌هایش ریز، یکنواخت و پاره‌پاره است.",
        en: "Under-proofed loaves show giant cavern tunnels near the top crust over a dense gummy base ('fool's crumb'); over-proofed loaves spread flat with sunken shoulders and collapsed, uniform tiny pores.",
      },
      steps: [
        {
          title: { fa: "کنترل دمای خمیر در بالک", en: "Track dough temperature during bulk" },
          detail: { fa: "در ۲۶ درجه تخمیر اولیه شاید ۴ ساعت ببرد، اما در ۲۰ درجه ممکن است ۸ ساعت طول بکشد؛ معیار واقعی «درصد افزایش حجم» است نه ساعت.", en: "At 26°C bulk might take 4 hours vs 8 hours at 20°C—always watch volume rise and dome jiggle." },
        },
        {
          title: { fa: "صبر برای سردشدن پیش از برش", en: "Never slice hot bread" },
          detail: { fa: "حداقل ۱ تا ۲ ساعت صبر کن تا رطوبت داخلی تثبیت شود؛ بریدن نان داغ مغز را خمیری می‌کند.", en: "Wait 1–2 hours after baking so internal steam sets cleanly instead of gumming the knife." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Crumb Structure", "Bulk Fermentation", "Proofing", "Sourdough Starter"],
    },
    {
      id: "cul-bake-07",
      difficulty: "mid",
      question: { fa: "چرا نانواهای خانگی نان خمیرترش را داخل قابلمهٔ چدنی درِ بسته (Dutch Oven) می‌پزند؟", en: "Why does baking sourdough inside a preheated Dutch oven dramatically improve oven spring?" },
      tags: ["Oven Spring", "Steam", "Thermal Mass"],
      quickAnswer: {
        fa: "در ۱۵ دقیقهٔ اول پخت، بخار محبوس‌شده زیر درِ قابلمه سطح خمیر را نرم و مرطوب نگه می‌دارد تا گازهای در حال انبساط بتوانند نان را تا حداکثر ارتفاع بالا ببرند؛ سپس با برداشتن در، حرارت خشک پوسته را برشته و تاول‌دار می‌کند.",
        en: "During the first 15–20 minutes, trapped steam from the dough itself keeps the crust supple so expanding gases achieve maximum oven spring; removing the lid then lets dry heat crisp and brown the crust.",
      },
      steps: [
        {
          title: { fa: "پیش‌گرمایش واقعی", en: "Preheat thoroughly" },
          detail: { fa: "قابلمه یا سنگ پخت را حداقل ۴۰ دقیقه روی ۲۴۰–۲۵۰ درجه گرم کن تا جرم حرارتی کامل ذخیره شود.", en: "Preheat the Dutch oven or baking steel 40 minutes at 245°C to build thermal mass." },
        },
        {
          title: { fa: "تیغ‌زدن با زاویهٔ ۴۵ درجه", en: "Score cleanly at 45°" },
          detail: { fa: "اسکورینگ راه مشخصی برای بازشدن بخار باز می‌کند و گوش ترد و زیبا می‌سازد.", en: "A shallow 45° slash guides expansion cleanly into a crisp ear." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Oven Spring", "Scoring", "Thermal Mass", "Cold Retardation"],
    },
    {
      id: "cul-bake-08",
      difficulty: "mid",
      question: { fa: "اتولیز (Autolyse) و تخمیر سرد در یخچال دقیقاً چه مزایایی به نان می‌دهند؟", en: "What specific improvements do autolyse and overnight cold retardation bring to artisan bread?" },
      tags: ["Autolyse", "Cold Retardation", "Sourdough"],
      quickAnswer: {
        fa: "اتولیز (۴۵ دقیقه استراحت آرد و آب) بدون ورز سخت، کشسانی گلوتن و جذب آب را عالی می‌کند؛ تخمیر سرد در یخچال (۴ درجه) فعالیت مخمر را متوقف می‌کند درحالی‌که باکتری‌ها عطر پیچیده می‌سازند و خمیر سرد بسیار تمیزتر تیغ می‌خورد.",
        en: "Autolyse (resting flour and water 45 minutes) develops extensible gluten effortlessly; overnight cold retardation slows yeast while deepening lactic flavor, creating crust blisters and effortless razor scoring.",
      },
      steps: [
        {
          title: { fa: "انعطاف در زمان‌بندی پخت", en: "Flexible baking window" },
          detail: { fa: "خمیر در یخچال از ۱۲ تا ۲۴ ساعت منتظر تو می‌ماند تا هر وقت فر آماده بود مستقیم بپزی.", en: "Chilled shaped dough holds happily for 12–24 hours so you bake on your own schedule." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Autolyse", "Cold Retardation", "Gluten Network", "Scoring"],
    },
    {
      id: "cul-bake-09",
      difficulty: "mid",
      question: { fa: "چرا نان خامه‌ای (خمیر شو) گاهی پس از خروج از فر پفش می‌خوابد و توپر می‌شود؟", en: "Why do choux pastry puffs (profiteroles/éclairs) sometimes collapse flat after leaving the oven?" },
      tags: ["Choux Pastry", "Steam", "Baking"],
      quickAnswer: {
        fa: "خمیر شو فقط با فشار بخار آبِ داخلش پف می‌کند؛ اگر درِ فر را زود باز کنی، یا پیش از آنکه دیوارهٔ بیرونی کاملاً خشک و برشته شود از فر دربیاوری، بخار داخل سرد و منقبض می‌شود و پوستهٔ نرم را به داخل می‌کشد.",
        en: "Choux inflates purely on trapped steam; opening the oven early or pulling puffs before the crust dries rigid lets cooling interior steam contract and suck the soft walls inward.",
      },
      steps: [
        {
          title: { fa: "دو مرحله دما + سوراخ خروج بخار", en: "High lift, then dry crisp" },
          detail: { fa: "با دمای ۲۰۰ درجه شروع کن تا کامل پف کند، سپس دما را روی ۱۷۵ بیاور تا خشک شود و در ۵ دقیقهٔ آخر با یک سوراخ ریز در کف، اجازه بده بخار محبوس خارج شود.", en: "Start hot (~200°C) for puff, lower to ~175°C to crisp, and prick a tiny hole near the end so trapped steam vents cleanly." },
        },
      ],
      vocab: ["Choux Pastry", "Leavening Agents", "Oven Spring"],
    },
    {
      id: "cul-bake-10",
      difficulty: "mid",
      question: { fa: "چرا شکلاتِ آب‌شده پس از سردشدن کدر، نرم و دارای رگه‌های سفید (Bloom) می‌شود؟", en: "Why does melted real chocolate set dull, soft, and streaky white unless tempered?" },
      tags: ["Chocolate", "Tempering", "Crystals"],
      quickAnswer: {
        fa: "کرهٔ کاکائو می‌تواند در ۶ ساختار بلوری مختلف ببندد، اما فقط بلور Form V (در دمای حدود ۳۱–۳۲ درجه برای شکلات تلخ) سطحی آینه‌ای، شکستن ترد (Snap) و مقاومت در برابر ذوب در دست می‌دهد.",
        en: "Cocoa butter can crystallize into six different polymorphs, but only Form V crystals (~31–32°C for dark chocolate) yield mirror gloss, crisp snap, and resistance to white fat bloom.",
      },
      steps: [
        {
          title: { fa: "ساده‌ترین روش خانگی: سیدینگ (Seeding)", en: "Easiest home method: seeding" },
          detail: { fa: "دو سوم شکلات را تا ۴۵–۵۰ درجه ذوب کن، از حرارت بردار و یک سوم شکلاتِ ریزخردشدهٔ ازپیش تمپرشده را اضافه کرده و هم بزن تا به ۳۱ درجه برسد.", en: "Melt two-thirds to 45–50°C, remove from heat, and stir in finely chopped tempered 'seed' chocolate until cooled to 31°C." },
        },
        {
          title: { fa: "تست کاردک پیش از روکش‌کردن", en: "The knife test" },
          detail: { fa: "نوک کاردک را در شکلات بزن؛ اگر ظرف ۳ دقیقه در دمای اتاق کاملاً سفت و براق بست، تمپر دقیق است.", en: "Dip a knife tip—if it sets firm and glossy within 3 minutes at room temp, you're in temper." },
        },
      ],
      vocab: ["Tempering Chocolate", "Crystallization Control"],
    },
    {
      id: "cul-bake-11",
      difficulty: "senior",
      question: { fa: "چگونه نسبت شکلات و خامه در گاناش را تنظیم کنیم و اگر گاناش چرب شد و بُرید چطور نجاتش دهیم؟", en: "How do ganache ratios shift texture, and how do you rescue a greasy split ganache?" },
      tags: ["Ganache", "Emulsion", "Chocolate"],
      quickAnswer: {
        fa: "گاناش یک امولسیون چربی-در-آب است: نسبت ۱:۲ (شکلات:خامه) برای سس روان، ۱:۱ برای کاور نرم و فیلینگ، و ۲:۱ برای ترافل و کاور سفت کیک؛ اگر چربی جدا شد، ۱ تا ۲ قاشق شیر یا خامهٔ گرم را آرام در مرکز هم بزن تا امولسیون برگردد.",
        en: "Ganache is a fat-in-water emulsion: 1:2 (chocolate:cream) pours as glaze, 1:1 frosts softly, 2:1 rolls into truffles; if overheated oil splits out, slowly whisk in 1–2 tbsp warm milk or cream from the center outward.",
      },
      steps: [
        {
          title: { fa: "هم‌زدن مرکزی (تکنیک فرانسوی)", en: "Stir small circles in the center" },
          detail: { fa: "پس از ریختن خامهٔ داغ روی شکلات خردشده، ۲ دقیقه صبر کن و با لیسک از مرکز به بیرون دایره‌های کوچک بزن تا هستهٔ براق امولسیون شکل بگیرد.", en: "Let hot cream sit 2 minutes on chopped chocolate, then stir tiny concentric circles in the center until a glossy core forms." },
        },
        {
          title: { fa: "تفاوت شکلات شیری و سفید", en: "Milk & white chocolate need higher ratios" },
          detail: { fa: "چون شکلات سفید کرهٔ کاکائوی بیشتر و جامدات کاکائوی صفر دارد، برای استحکام مشابه شکلات تلخ به نسبت ۳:۱ شکلات به خامه نیاز دارد.", en: "White chocolate lacks dry cocoa solids, so use ~3:1 chocolate-to-cream for firm truffle consistency." },
        },
      ],
      visual: "emulsion-stability",
      vocab: ["Ganache", "Emulsion", "Broken Sauce", "Tempering Chocolate"],
    },
    {
      id: "cul-bake-12",
      difficulty: "senior",
      question: { fa: "چرا در لمینیت کروسان و خمیر هزارلا، هم‌دما و هم‌سفتی بودن «خمیر» و «بلوک کره» حیاتی است؟", en: "Why is matching the plasticity of butter and dough the #1 rule in croissant lamination?" },
      tags: ["Lamination", "Croissant", "Pastry"],
      quickAnswer: {
        fa: "اگر کره خیلی سرد و شکننده باشد حین وردنه‌زدن می‌شکند و تکه‌تکه می‌شود؛ اگر کره گرم‌تر و نرم‌تر از خمیر باشد به خورد آرد می‌رود و لایه‌ها یکی می‌شوند (نتیجه: نان بریوش به‌جای کروسان کندویی!).",
        en: "If butter is too cold it shatters into marble chips under the rolling pin; if too warm it smears directly into the dough, erasing distinct layers and baking into bready brioche instead of lacy honeycomb.",
      },
      steps: [
        {
          title: { fa: "دمای طلایی کرهٔ لمینیت (۱۴ تا ۱۶ درجه)", en: "Target pliable 14–16°C butter" },
          detail: { fa: "کرهٔ با چربی بالا (۸۲ تا ۸۴٪) انعطاف‌پذیری بسیار بهتری از کره‌های پرآب دارد و حین خم‌کردن نمی‌شکند.", en: "High-butterfat European butter (82–84%) bends cleanly without cracking." },
        },
        {
          title: { fa: "توقف به محض کشش یا نرم‌شدن", en: "Chill between folds" },
          detail: { fa: "بین هر تاکردن (Turn)، ۲۰ تا ۳۰ دقیقه استراحت در یخچال هم گلوتن را رها می‌کند و هم کره را خنک نگه می‌دارد.", en: "Rest dough 20–30 minutes chilled between turns to relax gluten and keep butter distinct." },
        },
      ],
      vocab: ["Lamination", "Gluten Network", "Pâte à Choux vs Puff Pastry"],
    },
    {
      id: "cul-bake-13",
      difficulty: "senior",
      question: { fa: "چگونه هیدراتاسیون بالای ۷۸ تا ۸۵٪ را در خمیر چاباتا یا نان ترش کنترل کنیم تا وا نرود؟", en: "How do bakers handle 78–85% high-hydration dough without it turning into an unshapeable puddle?" },
      tags: ["Hydration", "Gluten", "Sourdough"],
      quickAnswer: {
        fa: "سه ستون: انتخاب آرد پرپروتئین (۱۲٫۵٪+) با جذب آب بالا، تکنیک Bassinage (افزودن ۱۰٪ پایانی آب پس از شکل‌گیری اولیهٔ گلوتن)، و ساختن کشش تدریجی با تاکردن‌های آرام (Coil Folds) و دست مرطوب به‌جای آردپاشی زیاد.",
        en: "Use strong high-protein flour (12.5%+), apply bassinage (holding back the last 10% water until gluten forms), and build tension gently with wet-hand coil folds instead of drowning the bench in flour.",
      },
      steps: [
        {
          title: { fa: "تست پنجره پیش از افزودن آب پایانی", en: "Build strength before final water" },
          detail: { fa: "اگر تمام ۸۵٪ آب را یکجا بریزی، پروتئین‌ها در آب شناور می‌مانند و پیوند نمی‌خورند.", en: "Dumping 85% water all at once dilutes protein collisions; reserve the last splash until the dough rallies." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Hydration", "Gluten Network", "Windowpane Test", "Autolyse"],
    },
    {
      id: "cul-bake-14",
      difficulty: "senior",
      question: { fa: "تفاوت کاربردی سه سبک مرنگ (فرانسوی، سوئیسی و ایتالیایی) چیست؟", en: "How do French, Swiss, and Italian meringues differ in structure and pastry use?" },
      tags: ["Meringue", "Sugar Syrup", "Pastry"],
      quickAnswer: {
        fa: "فرانسوی (سرد) سبک‌ترین و شکننده‌ترین است (مناسب کیک اسفنجی و ماکارون)؛ سوئیسی (گرم‌شده روی بن‌ماری تا ۶۵ درجه) متراکم و ایمن برای روکش؛ ایتالیایی (با شربت ۱۱۸ درجه) پایدارترین، پخته‌شده و ابریشمی‌ترین برای کرم کره و پای لیمو است.",
        en: "French (raw) is lightest for folding into soufflés and sponge cakes; Swiss (warmed over steam to 65°C) is dense and smooth; Italian (whipped with 118°C syrup) is fully cooked and rock-stable for buttercream and tarts.",
      },
      steps: [
        {
          title: { fa: "چرا مرنگ ایتالیایی آب نمی‌اندازد؟", en: "Why Italian meringue never weeps" },
          detail: { fa: "شربت داغ ۱۱۸ درجه پروتئین‌های سفیده را هم‌زمان با هم‌زدن پخته و منعقد می‌کند و تمام شکر از قبل حل شده است.", en: "Boiling syrup dissolves all sugar and sets egg-white proteins gently during whipping." },
        },
      ],
      vocab: ["Meringue", "Sugar Syrup Stages", "Coagulation"],
    },
    {
      id: "cul-bake-15",
      difficulty: "senior",
      question: { fa: "چگونه دمای خمیرترش، میزان لِوَن و زمان تخمیر را تنظیم کنیم تا نان کم‌ترش‌تر (ملایم) یا ترش‌تر شود؟", en: "How do you steer a sourdough loaf toward sweet creamy tang versus sharp vinegary sourness?" },
      tags: ["Sourdough", "Levain", "Acidity"],
      quickAnswer: {
        fa: "دمای گرم‌تر (۲۶–۲۸°C)، خمیر شل‌تر (هیدراتاسیون بالا) و لِوَن جوان، اسید لاکتیکِ ملایم و ماستی تولید می‌کند؛ دمای خنک‌تر، خمیر سفت‌تر، آرد چاودار/سبوس‌دار بیشتر و تخمیر سرد طولانی‌تر، اسید استیکِ تیز و سرکه‌ای را بالا می‌برد.",
        en: "Warmer temps (26–28°C), higher hydration, and young levain favor mild yogurt-like lactic acid; cooler ferments, stiffer starters, whole rye, and long cold retards boost sharper acetic tang.",
      },
      steps: [
        {
          title: { fa: "انتخاب زمان مصرف لِوَن", en: "Use young vs mature levain" },
          detail: { fa: "لِوَنِ تازه به قله رسیده شیرین و شیری است؛ لِوَنِ پس از قله اسیدی‌تر می‌شود و ممکن است گلوتن را زودتر تضعیف کند.", en: "Mix levain right as it peaks for sweet open crumb; overly ripe starter adds sourness and breaks down gluten." },
        },
      ],
      visual: "gluten-hydration-fermentation",
      vocab: ["Levain", "Sourdough Starter", "Cold Retardation", "Bulk Fermentation"],
    },
  ],
};
