/**
 * DATA FILE — Culinary Glossary Part 5: Specialty Coffee Origins, Roasting, Brewing & Espresso (38 terms).
 * Consumed by: src/data/culinary/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const coffeeRoastAndBrewTerms: GlossaryTerm[] = [
  {
    term: "Arabica vs Robusta",
    fa: "تفاوت عربیکا و روبوستا",
    category: "coffee-origins-roasting",
    definition: {
      fa: "دو گونهٔ اصلی تجاری قهوه: عربیکا در ارتفاع بالا رشد می‌کند، قند و اسیدیتهٔ ظریف‌تر و کافئین کمتر (~۱٫۲٪) دارد؛ روبوستا مقاوم‌تر است، کافئین تقریباً دو برابر (~۲٫۴٪)، تلخی بیشتر و کرمای ضخیم‌تر می‌دهد.",
      en: "The two main coffee species: Arabica grows at higher elevations with richer sugars, floral/fruit acidity, and ~1.2% caffeine; Robusta is hardier with ~2.4% caffeine, earthy bitterness, and thick crema.",
    },
    analogy: {
      fa: "عربیکا مثل چای بهارهٔ معطر و پیچیده است و روبوستا مثل اسپرسوی پرکافئین و سنگین با بافت ضخیم.",
      en: "Arabica brings nuanced fruit and florals; Robusta brings punchy caffeine, body, and bold roastiness.",
    },
    inConversation: {
      fa: "«برای دمیِ V60 تقریباً همیشه ۱۰۰٪ عربیکای تک‌خاستگاه انتخاب می‌کنیم.»",
      en: "“For clean pour-over clarity, specialty roasters almost exclusively choose high-grown 100% Arabica.”",
    },
    related: ["Single Origin", "Specialty Coffee", "Crema", "Terroir in Coffee"],
  },
  {
    term: "Specialty Coffee",
    fa: "قهوهٔ تخصصی (اسپشالتی)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "قهوهٔ عربیکایی که بدون نقص اولیه، توسط ارزیابان رسمی (Q-Grader) طبق استاندارد SCA امتیاز ۸۰ یا بالاتر از ۱۰۰ می‌گیرد و زنجیرهٔ شفاف مزرعه تا فنجان دارد.",
      en: "Defect-free Arabica coffee scoring 80+ out of 100 on the Specialty Coffee Association (SCA) cupping scale by certified Q-Graders, with traceable farm-to-cup quality.",
    },
    analogy: {
      fa: "تفاوت میوهٔ دست‌چین رسیدهٔ باغ با محصول درهم و نارس؛ در اسپشالتی حتی رُست ملایم‌تر است تا طعم خاستگاه پنهان نشود.",
      en: "Ripe hand-picked craft fruit versus commodity blends roasted dark to mask flaws.",
    },
    inConversation: {
      fa: "«روی بستهٔ قهوهٔ تخصصی به‌جای «برند مخفی»، ارتفاع مزرعه، گونه، فرآوری و تاریخ رُست نوشته شده است.»",
      en: "“Specialty bags list farm elevation, varietal, processing method, and exact roast date.”",
    },
    related: ["Single Origin", "Cupping", "Arabica vs Robusta", "Terroir in Coffee"],
  },
  {
    term: "Single Origin",
    fa: "قهوهٔ تک‌خاستگاه",
    category: "coffee-origins-roasting",
    definition: {
      fa: "قهوه‌ای که تمام دانه‌های آن از یک کشور، منطقه یا حتی یک مزرعهٔ مشخص (می‌کرولات) برداشت شده‌اند تا شخصیت اقلیمی منحصربه‌فرد آن (مثل گل‌یاس اتیوپی یا شکلات کلمبیا) نمایان شود.",
      en: "Coffee sourced from one specific region, cooperative, or single farm (micro-lot) so its distinct regional flavor signature shines through unblended.",
    },
    analogy: {
      fa: "گوش‌دادن به تکنوازی یک ساز اصیل به‌جای ترکیب چند قطعه؛ در مقابلِ بِلند (Blend) که برای ثبات در نوشیدنی‌های شیردار ساخته می‌شود.",
      en: "A solo performance showcasing one farm's voice, versus a blend tuned for year-round milk-drink balance.",
    },
    inConversation: {
      fa: "«این تک‌خاستگاه اتیوپی یرگاچف نت‌های هلو، چای سیاه و برگاموت دارد.»",
      en: "“This single-origin Ethiopian Yirgacheffe pops with jasmine and peach aromatics.”",
    },
    related: ["Terroir in Coffee", "Specialty Coffee", "Washed Process", "Natural Process"],
  },
  {
    term: "Terroir in Coffee",
    fa: "تروآر (اقلیم و خاک در قهوه)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "مجموعهٔ عوامل طبیعی مزرعه شامل ارتفاع از سطح دریا، خاک آتشفشانی، بارندگی و اختلاف دمای شب و روز که چگالی دانه و پروفایل طعمی قهوه را رقم می‌زند.",
      en: "The combined environmental signature—elevation, volcanic soil, rainfall, and shade—that shapes bean density, sugar development, and cup character.",
    },
    analogy: {
      fa: "ارتفاع بالاتر مثل رشد آهستهٔ میوه در هوای خنک کوهستان است؛ دانه دیرتر می‌رسد و قند و عطر پیچیده‌تری ذخیره می‌کند.",
      en: "Cool high-altitude nights slow cherry ripening, packing denser sugars and brighter acids into the seed.",
    },
    inConversation: {
      fa: "«دانه‌های کشت‌شده بالای ۱۸۰۰ متر معمولاً چگال‌ترند و در رُست حرارت بیشتری جذب می‌کنند.»",
      en: "“High-elevation Kenyan terroir produces dense beans bursting with blackcurrant acidity.”",
    },
    related: ["Single Origin", "Specialty Coffee", "Bean Density & Roast"],
  },
  {
    term: "Washed Process",
    fa: "فرآوری شسته (واشد)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "روشی که در آن پوست و لایهٔ چسبناک میوه (موسیلاژ) پیش از خشک‌کردن دانه با تخمیر کوتاه و شست‌وشو کاملاً جدا می‌شود؛ نتیجه فنجانی بسیار شفاف، تمیز و با اسیدیتهٔ درخشان است.",
      en: "A processing method where skin and sticky fruit mucilage are fully fermented off and washed away before drying, highlighting crisp clarity, clean sweetness, and bright acidity.",
    },
    analogy: {
      fa: "پنجرهٔ کاملاً شیشه‌ای به سوی خاک و گونهٔ قهوه؛ بدون هیچ طعم میوه‌ایِ اضافی از پوست گیلاس.",
      en: "A crystal-clear window into the bean's intrinsic terroir without heavy fruit ferment.",
    },
    inConversation: {
      fa: "«اگر طعم شفاف چای‌مانند و مرکباتی دوست داری، همیشه سراغ قهوهٔ شسته (Washed) برو.»",
      en: "“Choose washed coffees when you want sparkling citrus clarity and tea-like precision.”",
    },
    related: ["Natural Process", "Honey Process", "Anaerobic Fermentation Coffee", "Single Origin"],
  },
  {
    term: "Natural Process",
    fa: "فرآوری طبیعی (نچرال / خشک)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "قدیمی‌ترین روش فرآوری که در آن کل گیلاس قهوه با پوست و گوشتش زیر آفتاب خشک می‌شود؛ قندهای میوه به دانه نفوذ می‌کنند و فنجانی با بادی سنگین، شیرینی مربایی و نت‌های توت‌فرنگی و بلوبری می‌سازند.",
      en: "The oldest dry-process method where the whole coffee cherry dries intact around the seed, infusing syrupy body, jammy sweetness, and wild berry fruit notes.",
    },
    analogy: {
      fa: "مثل خشک‌کردن کشمش روی شاخه؛ طعم میوهٔ گیلاس مستقیم درون هستهٔ قهوه می‌نشیند.",
      en: "Like drying grapes into raisins—concentrated fruit sugars soak into the coffee seed.",
    },
    inConversation: {
      fa: "«این اتیوپی نچرال در اسپرسو و دمی بوی مربای بلوبری می‌دهد و بادی کرمی‌تری دارد.»",
      en: "“Natural-process Ethiopian coffees often burst with wild blueberry and syrupy sweetness.”",
    },
    related: ["Washed Process", "Honey Process", "Body in Coffee", "Anaerobic Fermentation Coffee"],
  },
  {
    term: "Honey Process",
    fa: "فرآوری عسلی (هانی)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "روش میانی بین شسته و طبیعی: پوست بیرونی گیلاس جدا می‌شود اما بخشی از لایهٔ قندی و چسبناک (موسیلاژ) هنگام خشک‌شدن روی دانه باقی می‌ماند (در درجات زرد، قرمز و سیاه).",
      en: "A hybrid method removing the cherry skin while leaving varying amounts of sticky sugary mucilage intact during drying (Yellow, Red, Black honey) for balanced sweetness and clean acidity.",
    },
    analogy: {
      fa: "هیچ عسلی اضافه نمی‌شود! نامش از چسبندگی طلایی-عسلی لایهٔ میوه هنگام خشک‌شدن زیر آفتاب آمده است.",
      en: "No actual honey is added—the name comes from the sticky amber fruit mucilage drying on the bean.",
    },
    inConversation: {
      fa: "«قهوهٔ رد هانیِ کاستاریکا شیرینی کاراملی نچرال و شفافیت واشد را با هم متعادل می‌کند.»",
      en: "“Red honey Costa Rican lots hit the sweet spot between washed clarity and natural fruitiness.”",
    },
    related: ["Washed Process", "Natural Process", "Anaerobic Fermentation Coffee"],
  },
  {
    term: "Anaerobic Fermentation Coffee",
    fa: "تخمیر بی‌هوازی قهوه",
    category: "coffee-origins-roasting",
    spotlight: "niche",
    definition: {
      fa: "فرآوری تجربی مدرن که در آن گیلاس‌های قهوه داخل مخازن دربسته و بدون اکسیژن (معمولاً با کنترل دما و فشار) تخمیر می‌شوند تا اسیدهای میوه‌ای خاص و عطرهای شدید دارچین، استوایی و شرابی پدید آید.",
      en: "An experimental processing method sealing coffee cherries in oxygen-free tanks under controlled temperature and pressure to cultivate exotic tropical, cinnamon, or winey aromatics.",
    },
    analogy: {
      fa: "مثل تفاوت آب‌انگور ساده با نوشیدنی تخمیری کنترل‌شده در تانک استیل؛ نت‌های حسی بسیار پررنگ و متفاوت ایجاد می‌کند.",
      en: "Precision tank fermentation that unlocks bold mango, spice, and candy aromatics rarely seen in traditional lots.",
    },
    inConversation: {
      fa: "«دانه‌های بی‌هوازی بسیار حلال‌پذیرند، پس برای دم‌آوری آن‌ها آب کمی خنک‌تر (۸۹–۹۱ درجه) و آسیاب درشت‌تر بگیر.»",
      en: "“Anaerobic coffees extract rapidly—drop water temperature to ~90°C to keep flavors clean.”",
    },
    related: ["Natural Process", "Washed Process", "Solubility in Coffee"],
  },
  {
    term: "First Crack",
    fa: "ترک اول در رُست (فرست کرک)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "لحظهٔ حیاتی در رُست قهوه (حوالی ۱۹۶ تا ۲۰۵ درجه) که فشار بخار آب و CO₂ داخل دانه پوسته را با صدایی شبیه پاپ‌کورن می‌شکافد و نقطهٔ شروع فاز توسعهٔ طعم (Development) است.",
      en: "The pivotal roasting milestone (~196–205°C) when internal steam and CO₂ pressure rupture the bean with an audible popcorn-like crack, marking the start of flavor development.",
    },
    analogy: {
      fa: "زنگِ آمادهٔ دانهٔ قهوه؛ قبل از ترک اول قهوه خام و علفی است و بلافاصله بعد از آن رُست لایتِ تخصصی متولد می‌شود.",
      en: "Coffee's popcorn moment—before first crack beans taste grassy; right after it, light specialty roast begins.",
    },
    inConversation: {
      fa: "«این قهوهٔ دمی دقیقاً ۱ دقیقه و ۲۰ ثانیه بعد از فرست کرک تخلیه (Drop) شده است.»",
      en: "“This filter roast was dropped 75 seconds after first crack to keep bright fruit aromatics.”",
    },
    related: ["Second Crack", "Development Time Ratio", "Rate of Rise", "Maillard Reaction"],
  },
  {
    term: "Second Crack",
    fa: "ترک دوم در رُست (سکند کرک)",
    category: "coffee-origins-roasting",
    definition: {
      fa: "شکستن دیوارهٔ سلولزی دانه در دماهای بالا (~۲۲۴–۲۳۰ درجه) با صدای ریز و تند شبیه شکستن برنجک؛ روغن‌ها به سطح دانه می‌آیند و طعم‌های رُست تیره، دودی و تلخ غالب می‌شوند.",
      en: "The fracturing of bean cellulose walls at ~224–230°C with fine rapid snaps—oils migrate to the surface and dark-roast smoky bitterness overtakes origin notes.",
    },
    analogy: {
      fa: "مرز ورود به رُست تیره (فرنچ رُست)؛ از اینجا به بعد طعم «رُست» جای طعم «مزرعه» را می‌گیرد.",
      en: "Crossing into dark-roast territory where roasty char replaces farm-specific fruit.",
    },
    inConversation: {
      fa: "«در رُست اسپشالتی مدرن تقریباً هرگز تا ترک دوم پیش نمی‌روند تا اسیدیته و شیرینی نسوزد.»",
      en: "“Specialty roasters usually drop well before second crack to preserve delicate origin sweetness.”",
    },
    related: ["First Crack", "Development Time Ratio", "Degassing"],
  },
  {
    term: "Development Time Ratio",
    fa: "نسبت زمان توسعه در رُست (DTR)",
    category: "coffee-origins-roasting",
    spotlight: "niche",
    definition: {
      fa: "درصد زمانی که دانه پس از شروع ترک اول تا لحظهٔ خروج از رُستر سپری می‌کند نسبت به کل زمان رُست (معمولاً ۱۴ تا ۲۲٪ برای قهوه‌های تخصصی).",
      en: "The percentage of total roast time spent between the start of first crack and dropping the beans (typically 14–22% for specialty roasts).",
    },
    analogy: {
      fa: "زمان پخت نهایی بعد از به‌جوش‌آمدن؛ DTR خیلی کوتاه طعم خام و ترش گَزنده می‌دهد و DTR خیلی طولانی قهوه را تخت و دودی می‌کند.",
      en: "Too short a DTR tastes underdeveloped and grassy; too long bakes out vibrant fruit notes.",
    },
    inConversation: {
      fa: "«برای رُست فیلتر معمولاً DTR حدود ۱۵٪ و برای اسپرسو حدود ۱۹٪ هدف‌گذاری می‌شود.»",
      en: "“Filter roasts often target 14–16% DTR while espresso profiles push closer to 18–21%.”",
    },
    related: ["First Crack", "Rate of Rise", "Bean Density & Roast", "Solubility in Coffee"],
  },
  {
    term: "Rate of Rise",
    fa: "نرخ صعود دما در رُست (RoR)",
    category: "coffee-origins-roasting",
    spotlight: "niche",
    definition: {
      fa: "سرعت افزایش دمای دانه‌ها در هر دقیقه هنگام رُست (مثلاً ۸ درجه بر دقیقه)؛ در رُست حرفه‌ای، RoR باید به‌آرامی و پیوسته نزولی باشد و هیچ‌گاه ناگهان سقوط (Crash) یا جهش (Flick) نکند.",
      en: "The rate at which bean temperature climbs per minute during roasting; skilled roasters guide a smooth declining RoR curve without sudden crashes or scorching flicks.",
    },
    analogy: {
      fa: "مثل سرعت‌سنجِ فرود نرم هواپیما؛ کاهش پیوسته و روان سرعت، رُست شیرین و تمیز می‌دهد بدون طعم سوختگی یا پختگی بی‌جان (Baked).",
      en: "Landing a plane smoothly—steady deceleration prevents flat 'baked' flavors or scorched flicks.",
    },
    inConversation: {
      fa: "«اگر RoR بعد از فرست کرک صفر شود، قهوه اصطلاحاً Baked می‌شود و شیرینی‌اش تخت می‌گردد.»",
      en: "“A stalled RoR near zero produces flat, bready 'baked' coffee lacking vibrancy.”",
    },
    related: ["First Crack", "Development Time Ratio", "Bean Density & Roast"],
  },
  {
    term: "Degassing",
    fa: "گاززدایی قهوهٔ تازه رُست",
    category: "coffee-origins-roasting",
    definition: {
      fa: "خروج تدریجی گاز دی‌اکسید کربن (CO₂) محبوس در دانه طی روزهای پس از رُست؛ دم‌کردن قهوهٔ خیلی تازه (زیر ۳–۵ روز برای دمی یا زیر ۷–۱۴ روز برای اسپرسو) به دلیل خروج شدید گاز، عصاره‌گیری را ناهموار می‌کند.",
      en: "The gradual release of trapped CO₂ over days after roasting—brewing beans too fresh causes excess gas bubbles that repel water and create erratic extraction.",
    },
    analogy: {
      fa: "همان دلیلی که کیسه‌های قهوه سوپاپ یک‌طرفه دارند؛ قهوه بعد از رُست چند روز استراحت می‌خواهد تا به اوج طعم برسد.",
      en: "Why coffee bags have one-way valves—resting beans a week lets CO₂ settle so flavors bloom evenly.",
    },
    inConversation: {
      fa: "«اسپرسوی رُست لایت را حداقل ۱۰ تا ۱۴ روز بعد از تاریخ رُست عصاره‌گیری کن تا چنلینگ ندهد.»",
      en: "“Rest light-roast espresso beans 10–14 days for degassing so shots pull evenly without wild spurts.”",
    },
    related: ["Bloom in Pour-Over", "Crema", "Channeling", "First Crack"],
  },
  {
    term: "Bean Density & Roast",
    fa: "چگالی دانه و اثرش بر رُست و آسیاب",
    category: "coffee-origins-roasting",
    spotlight: "niche",
    definition: {
      fa: "دانه‌های کشت‌شده در ارتفاع بالا و رُست‌شدهٔ روشن‌تر چگال‌تر و سخت‌ترند؛ در نتیجه دیرتر آب جذب می‌کنند، نرمهٔ (Fines) متفاوتی در آسیاب می‌دهند و دمای آب بالاتری برای عصاره‌گیری می‌خواهند.",
      en: "High-altitude, lightly roasted beans are denser and harder—they resist water penetration longer, shatter differently in grinders, and thrive with hotter brew water.",
    },
    analogy: {
      fa: "مقایسهٔ خیساندن چوب بلوط متراکم با چوب پنبهٔ سبک؛ رُست تیره متخلخل است و سریع‌تر عصاره می‌دهد.",
      en: "Dense oak vs porous cork—light-roast high-grown beans need extra thermal energy to extract.",
    },
    inConversation: {
      fa: "«چون این کنیای لایت چگالی بالایی دارد، آب ۹۵ درجه استفاده کن اما برای رُست تیره روی ۸۸ درجه بمان.»",
      en: "“Brew dense light-roast Kenyan beans near 95°C, but drop dark roasts to 88°C.”",
    },
    related: ["Terroir in Coffee", "Solubility in Coffee", "Grind Distribution", "Development Time Ratio"],
  },
  {
    term: "Extraction Yield",
    fa: "درصد عصاره‌گیری قهوه (EY%)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "درصدی از وزن خشک سابهٔ قهوه که طی دم‌آوری در آب حل شده است؛ حداکثر حدود ۳۰٪ دانه محلول است و بازهٔ طلایی و متعادل طعم معمولاً بین ۱۸٪ تا ۲۲٪ قرار می‌گیرد.",
      en: "The percentage of dry coffee ground mass dissolved into the brew—about 30% is soluble, and the balanced sweet spot typically sits around 18–22%.",
    },
    analogy: {
      fa: "کمتر از ۱۸٪ یعنی فقط اسیدهای سریع‌الحل بیرون آمده‌اند (ترش)؛ بالای ۲۲٪ یعنی ترکیبات تلخ و گس آخر خط هم وارد فنجان شده‌اند.",
      en: "Under 18% leaves sweetness behind (sour); past 22% drags out dry bitter woodiness.",
    },
    inConversation: {
      fa: "«عصاره‌گیری با غلظت فرق دارد؛ می‌توانی قهوهٔ رقیق ولی بیش‌عصاره‌گیری‌شده و تلخ داشته باشی!»",
      en: "“Extraction yield is not strength—you can have a weak-looking brew that's still bitterly over-extracted.”",
    },
    related: ["TDS in Coffee", "Under-Extraction", "Over-Extraction", "Brew Ratio"],
  },
  {
    term: "TDS in Coffee",
    fa: "غلظت کل مواد محلول (TDS)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "درصد وزنی مواد محلول قهوه نسبت به کل وزن نوشیدنی (سنجیده‌شده با رفراکتومتر): حدود ۱٫۲ تا ۱٫۵٪ برای قهوهٔ دمی/فیلتر و حدود ۸ تا ۱۲٪ برای اسپرسو.",
      en: "Total Dissolved Solids—the percentage of the brewed cup that is dissolved coffee (measured via refractometer): ~1.2–1.5% for filter coffee and ~8–12% for espresso.",
    },
    analogy: {
      fa: "TDS میزان «سنگینی و غلظت» رنگ شربت است، اما Extraction Yield یعنی «کیفیت و تعادل مزه».",
      en: "TDS measures how strong or watery the cup feels; Extraction Yield measures how balanced it tastes.",
    },
    inConversation: {
      fa: "«اگر فیلترت شیرین است ولی زیادی غلیظ شده، فقط کمی آب داغ (Bypass) اضافه کن تا TDS پایین بیاید.»",
      en: "“If extraction tastes sweet but TDS feels too heavy, dilute slightly with bypass water.”",
    },
    related: ["Extraction Yield", "Brew Ratio", "Body in Coffee", "Bypass Brewing"],
  },
  {
    term: "Under-Extraction",
    fa: "کم‌عصاره‌گیری (آندر اکسترکشن)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "حالتی که آب به اندازهٔ کافی قندها و ترکیبات متعادل قهوه را حل نکرده (معمولاً به‌علت آسیاب بیش‌ازحد درشت، زمان کوتاه، دمای پایین یا کانال‌زنی) و فنجان ترش تیز، شور و با پایان کوتاه می‌شود.",
      en: "When water dissolves too little of the coffee's sugars and balancing compounds—caused by too-coarse grind, short contact time, cool water, or channeling—yielding sharp sour, salty, hollow cups.",
    },
    analogy: {
      fa: "مثل برداشتن میوهٔ نارس قبل از شیرین‌شدن؛ اول اسیدها حل می‌شوند، بعد شیرینی‌ها و در آخر تلخی‌ها.",
      en: "Stopping the song after the first sharp chord—acids extract first, before balancing sweetness arrives.",
    },
    inConversation: {
      fa: "«اسپرسو در ۱۵ ثانیه ریخت و مثل آبلیمو ترش است؛ آسیاب را ریزتر کن تا از آندر خارج شوی.»",
      en: "“A 15-second gushing shot tastes battery-acid sour—grind finer to raise extraction.”",
    },
    related: ["Over-Extraction", "Extraction Yield", "Dialing In", "Grind Distribution"],
  },
  {
    term: "Over-Extraction",
    fa: "بیش‌عصاره‌گیری (اور اکسترکشن)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "حل‌شدن بیش‌ازحد ترکیبات سنگین و تلخ انتهای دانه (به‌علت آسیاب بیش‌ازحد ریز، زمان طولانی، هم‌زدن زیاد یا آب خیلی داغ روی رُست تیره) که فنجان را تلخ، خشک و گس می‌کند.",
      en: "Dissolving too many late-extracting bitter, astringent compounds—caused by too-fine grind, excessive agitation, or long brew time—leaving a harsh, dry, chalky finish.",
    },
    analogy: {
      fa: "مثل خیس‌گذاشتن تی‌بگ چای سیاه برای ۲۰ دقیقه؛ همهٔ لطافت رفته و فقط تلخی خشک مانده است.",
      en: "Like steeping a black tea bag for 20 minutes until only dry, mouth-puckering bitterness remains.",
    },
    inConversation: {
      fa: "«پس‌مزهٔ خشک و گلوگیر یعنی بیش‌عصاره‌گیری؛ دو درجه آسیاب را درشت‌تر کن.»",
      en: "“That dry, lingering astringency signals over-extraction—coarsen the grind a notch or two.”",
    },
    related: ["Under-Extraction", "Extraction Yield", "Astringency", "Dialing In"],
  },
  {
    term: "Brew Ratio",
    fa: "نسبت دم‌آوری (قهوه به آب)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "نسبت وزنی سابهٔ قهوه به وزن آب یا عصارهٔ خروجی: استاندارد دمی معمولاً ۱:۱۵ تا ۱:۱۷ (مثلاً ۱۵ گرم قهوه با ۲۵۰ گرم آب) و استاندارد اسپرسو ۱:۲ (۱۸ گرم قهوه ← ۳۶ گرم نوشیدنی).",
      en: "The mass ratio of dry coffee to brew water (for filter, typically 1:15 to 1:17) or dry coffee to liquid beverage out (for espresso, classically 1:2, e.g., 18g in → 36g out).",
    },
    analogy: {
      fa: "قطب‌نمای تکرارپذیری قهوه؛ با یک ترازوی دیجیتال ساده، هر روز دقیقاً همان فنجان عالی را تکرار می‌کنی.",
      en: "Your recipe compass—weighing dose and yield on a 0.1g scale turns guesswork into repeatable craft.",
    },
    inConversation: {
      fa: "«برای این رُست لایت در اسپرسو، به‌جای ۱:۲ نسبت را ۱:۲٫۵ (لونگوتر) بگیر تا ترشی‌اش شیرین و متعادل شود.»",
      en: "“Pull light-roast espresso at a longer 1:2.5 ratio so bright acidity resolves into sweetness.”",
    },
    related: ["Ristretto vs Lungo", "Extraction Yield", "TDS in Coffee", "Dialing In"],
  },
  {
    term: "Dialing In",
    fa: "تنظیم و کالیبره‌کردن عصاره‌گیری (دایل‌این)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "فرآیند سیستماتیک چشیدن و تغییر دادن فقط یک متغیر در هر بار (ابتدا نسبت، سپس درجهٔ آسیاب، و در نهایت دما) برای رساندن یک قهوهٔ جدید به اوج شیرینی و تعادل.",
      en: "The methodical process of tasting and adjusting one variable at a time—locking dose and ratio, tuning grind size, then tweaking temperature—to unlock a coffee's sweetest balance.",
    },
    analogy: {
      fa: "کوک‌کردن سیم‌های گیتار قبل از اجرا؛ با تغییر رطوبت هوا یا سن دانه، تنظیمات آسیاب کمی تغییر می‌کند.",
      en: "Tuning an instrument before playing—changing one knob at a time until sourness and bitterness harmonize.",
    },
    inConversation: {
      fa: "«در دایل‌این اسپرسو، دوز و نسبت را ثابت نگه دار و اول با درجهٔ آسیاب طعم را پیدا کن.»",
      en: "“Lock your dose and yield ratio first when dialing in, then move grind size purely by taste.”",
    },
    related: ["Under-Extraction", "Over-Extraction", "Brew Ratio", "Channeling"],
  },
  {
    term: "Grind Distribution",
    fa: "توزیع اندازهٔ ذرات آسیاب (یکدستی و نرمه)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "پراکندگی اندازهٔ ذرات تولیدشده توسط آسیاب: آسیاب تیغه‌ای (Blade) ترکیبی آشفته از سنگریزه و غبار (Fines) می‌سازد، اما آسیاب برّ (Burr) باکیفیت ذرات یکنواختی می‌دهد تا هم‌زمان عصاره‌گیری شوند.",
      en: "The spread of particle sizes from a grinder: blade choppers mix boulders and dust (causing simultaneous sour + bitter), whereas quality burr grinders deliver tight, uniform particles.",
    },
    analogy: {
      fa: "مثل پختن هم‌زمان سیب‌زمینی درسته و خلال نازک در یک تابه؛ یکی می‌سوزد و دیگری خام می‌ماند.",
      en: "Like roasting whole potatoes beside thin chips—boulders under-extract sour while dust over-extracts bitter.",
    },
    inConversation: {
      fa: "«بهترین ارتقای تجهیزات قهوه در خانه، خرید یک آسیاب برّ دقیق است، نه دستگاه اسپرسوی گران‌تر.»",
      en: "“A uniform burr grinder upgrades cup clarity far more than an expensive brewer ever will.”",
    },
    related: ["Under-Extraction", "Over-Extraction", "Channeling", "Bean Density & Roast"],
  },
  {
    term: "Bloom in Pour-Over",
    fa: "بلومینگ (خیساندن اولیه و گاززدایی در دمی)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "ریختن اولیهٔ ۲ تا ۳ برابر وزن قهوه آب داغ روی سابه در شروع دم‌آوری فیلتری و صبر ۳۵ تا ۴۵ ثانیه‌ای تا گاز CO₂ خارج شود و بستر قهوه به‌طور یکنواخت خیس بخورد.",
      en: "Pouring 2–3× the dry coffee weight in hot water at the start of pour-over and waiting 35–45 seconds for trapped CO₂ to bubble out so subsequent water wets grounds evenly.",
    },
    analogy: {
      fa: "بازکردن راه برای آب؛ تا گاز بیرون نرود، حباب‌های CO₂ مثل سپر نامرئی جلوی نفوذ آب را می‌گیرند.",
      en: "Letting CO₂ escape first so gas bubbles stop pushing brewing water away from the grounds.",
    },
    inConversation: {
      fa: "«در بلومینگ یک چرخش آرام (Swirl) به V60 بده تا هیچ جیب خشک قهوه‌ای باقی نماند.»",
      en: "“Give the brewer a gentle swirl during the bloom so every dry pocket saturates evenly.”",
    },
    related: ["Degassing", "Percolation vs Immersion", "Brew Ratio"],
  },
  {
    term: "Percolation vs Immersion",
    fa: "تفاوت دم‌آوری عبوری (پرکولیشن) و غوطه‌وری (ایمرشن)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "در روش عبوری (V60، کمکس، کالیتا، اسپرسو) آب تازه پیوسته از بستر قهوه عبور می‌کند و عصاره‌گیری بالاتر و شفاف‌تر می‌دهد؛ در غوطه‌وری (فرنچ‌پرس، کلدبرو، کاپینگ) قهوه و آب کنار هم خیس می‌خورند و خطاپذیری عالی و بادی نرم‌تری دارند.",
      en: "Percolation (V60, Kalita, espresso) passes fresh water through a coffee bed for higher efficiency and bright clarity; immersion (French press, cupping) steeps grounds together for forgiving sweetness and rounder body.",
    },
    analogy: {
      fa: "پرکولیشن مثل شستن لباس زیر آبِ روان (سریع‌تر و تمیزتر) و ایمرشن مثل خیساندن در وان (آرام و یکنواخت) است.",
      en: "Percolation rinses continuously with fresh water; immersion steeps evenly until equilibrium slows extraction.",
    },
    inConversation: {
      fa: "«ایروپرس و کلور دریپر هر دو دنیای ایمرشن و فیلتر کاغذی را ترکیب می‌کنند.»",
      en: "“Clever Dripper and AeroPress hybridize forgiving immersion with crisp paper-filtered percolation.”",
    },
    related: ["Bloom in Pour-Over", "Body in Coffee", "Bypass Brewing", "Extraction Yield"],
  },
  {
    term: "Channeling",
    fa: "کانال‌زنی در اسپرسو (چنلینگ)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "شکاف یا مسیر کم‌مقاومت داخل کیک قهوه (پاک) زیر فشار ۹ بار که باعث می‌شود بخش عمدهٔ آب سریع از یک نقطه عبور کند — نتیجه ترکیبی بدطعم از بیش‌عصاره‌گیری در مسیر کانال و کم‌عصاره‌گیری در بقیهٔ پاک است.",
      en: "When pressurized 9-bar espresso water finds a crack or low-density path through the puck—simultaneously over-extracting the channel bitter/astringent while leaving the rest sour.",
    },
    analogy: {
      fa: "مثل نشت آب از یک ترک در سد؛ تمام فشار از همان یک شکاف فواره می‌زند و بخش‌های دیگر خشک می‌مانند.",
      en: "Water rushing through a crack in a dam instead of seeping evenly through the entire bed.",
    },
    inConversation: {
      fa: "«با پرتافیلتر نیکد (بدون کف) پاشش‌های ریز و شات کج بلافاصله کانال‌زنی را لو می‌دهند.»",
      en: "“A bottomless portafilter exposes channeling instantly via tiny spurts and early blonding.”",
    },
    related: ["Puck Prep & WDT", "Pre-Infusion", "Astringency", "Under-Extraction"],
  },
  {
    term: "Puck Prep & WDT",
    fa: "آماده‌سازی پاک و ابزار سوزنی WDT",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "مجموعه کارهای قبل از عصاره‌گیری اسپرسو: شکستن کلوخه‌ها و توزیع یکنواخت سابه با سوزن‌های نازک (WDT) و تمپ صاف و کامل تا چگالی سابه در سراسر سبد یکسان باشد و چنلینگ رخ ندهد.",
      en: "Preparing the espresso basket by breaking clumps with thin needles (Weiss Distribution Technique) and tamping completely level so puck density is uniform edge-to-edge.",
    },
    analogy: {
      fa: "صاف‌کردن و کوبیدن زیرسازی جاده قبل از آسفالت؛ اگر زیر کار حفره باشد، فشار ۹ بار فوراً شکافش می‌دهد.",
      en: "Leveling and compacting roadbed evenly before heavy traffic hits it at 9 bars of pressure.",
    },
    inConversation: {
      fa: "«۳۰ ثانیه WDT با سوزن ۰٫۳ میلی‌متری بزرگ‌ترین جهش کیفیت اسپرسوی خانگی را می‌دهد.»",
      en: "“Ten seconds of 0.3mm WDT raking eliminates clumps and cuts channeling dramatically.”",
    },
    related: ["Channeling", "Pre-Infusion", "Pressure Profiling", "Dialing In"],
  },
  {
    term: "Pre-Infusion",
    fa: "پیش‌عصاره‌گیری (پری‌اینفیوژن)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "خیساندن ملایم پاک اسپرسو با فشار پایین (۱ تا ۳ بار) برای ۳ تا ۱۰ ثانیه پیش از اعمال فشار کامل، تا ذرات متورم شوند، ترک‌های ریز بسته شوند و ریسک کانال‌زنی کاهش یابد.",
      en: "Gently wetting the espresso puck at low pressure (1–3 bars) for several seconds before ramping up, letting grounds swell and seal micro-cracks against channeling.",
    },
    analogy: {
      fa: "مثل بلومینگ در قهوهٔ دمی؛ اول بستر را آرام آماده و یکدست می‌کنی و بعد فشار اصلی را می‌آوری.",
      en: "Espresso's version of a bloom—gently saturating the puck before full pressure arrives.",
    },
    inConversation: {
      fa: "«پیش‌عصاره‌گیری ۸ ثانیه‌ای روی رُست‌های لایت اجازه می‌دهد آسیاب ریزتر و شیرینی بیشتری بگیری.»",
      en: "“An 8-second gentle pre-infusion lets you grind finer on light roasts with far less channeling.”",
    },
    related: ["Channeling", "Pressure Profiling", "Puck Prep & WDT", "Bloom in Pour-Over"],
  },
  {
    term: "Pressure Profiling",
    fa: "پروفایل‌دهی فشار در اسپرسو",
    category: "coffee-brewing-espresso",
    spotlight: "niche",
    definition: {
      fa: "تغییر هدفمند فشار آب در طول شات اسپرسو (مثلاً پیش‌عصاره‌گیری ۲ بار، اوج ۶ تا ۹ بار و کاهش تدریجی فشار در نیمهٔ دوم) به‌جای فشار ثابت ۹ بار، برای جلوگیری از شکستن پاک در انتهای شات.",
      en: "Dynamically varying brew pressure throughout an espresso shot—such as low pre-infusion, 6–9 bar peak, and a declining tail—to keep puck integrity intact as soluble mass washes away.",
    },
    analogy: {
      fa: "به‌جای کوبیدن یکنواخت پدال گاز تا آخر خط، در پایان شات که پاک نازک و آسیب‌پذیر شده فشار را ملایم کم می‌کنی.",
      en: "Easing off the throttle late in the shot as the eroding puck grows fragile.",
    },
    inConversation: {
      fa: "«کاهش فشار از ۹ به ۶ بار در میانهٔ شات (پروفایل اهرمی) تلخی انتهایی اسپرسو را به‌شدت کم می‌کند.»",
      en: "“A classic lever-style declining pressure profile cuts harsh bitterness on the finish.”",
    },
    related: ["Pre-Infusion", "Channeling", "Dialing In", "Extraction Yield"],
  },
  {
    term: "Ristretto vs Lungo",
    fa: "تفاوت ریسترتو، نرماله و لونگو",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "سه نسبت کلاسیک اسپرسو از یک دوز ثابت (مثلاً ۱۸ گرم): ریسترتو کوتاه و غلیظ (~۱:۱ تا ۱:۱٫۵)، نرماله متعادل (~۱:۲)، و لونگو بلند و رقیق‌تر با عصاره‌گیری بالاتر (~۱:۳).",
      en: "Three espresso yield ratios from the same dry dose: Ristretto (short, syrupy ~1:1–1:1.5), Normale (balanced ~1:2), and Lungo (longer, lighter-bodied, higher extraction ~1:3).",
    },
    analogy: {
      fa: "مثل توقف دوش آب در ثانیهٔ ۲۰، ۳۰ یا ۴۵؛ هرچه آب بیشتر عبور کند، فنجان رقیق‌تر (TDS کمتر) اما عصاره‌گیری (EY%) بالاتر می‌رود.",
      en: "Shorter shots pack thicker syrup and lower yield; longer shots dilute strength while extracting more.",
    },
    inConversation: {
      fa: "«برای رُست تیرهٔ ایتالیایی ریسترتو ۱:۱٫۵ شیرین‌تر است؛ برای اتیوپی لایت نسبت ۱:۲٫۵ تا ۱:۳ فوق‌العاده می‌شود.»",
      en: "“Pull dark roasts shorter as a ristretto to dodge bitterness, and light roasts longer to tame sourness.”",
    },
    related: ["Brew Ratio", "TDS in Coffee", "Extraction Yield", "Crema"],
  },
  {
    term: "Crema",
    fa: "کرما (فوم طلایی روی اسپرسو)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "لایهٔ فوم فندقی-طلایی روی اسپرسو حاصل امولسیون روغن‌های قهوه و حباب‌های ریز CO₂ تحت فشار بالا؛ نشانهٔ تازگی دانه است اما خودش به تنهایی طعم تلخی دارد (هم‌زدن شات طعم را یکدست می‌کند).",
      en: "The tiger-striped foam atop espresso formed by CO₂ micro-bubbles and emulsified coffee oils under pressure—indicates freshness, though tasting crema alone is bitter, so stir before sipping.",
    },
    analogy: {
      fa: "کرمای ضخیم همیشه مساوی با اسپرسوی خوشمزه نیست (روبوستای تلخ بیشترین کرما را می‌دهد)؛ همیشه شات را با قاشق هم بزن.",
      en: "Thick crema shows gas and oils, not necessarily sweetness—stirring integrates layers cleanly.",
    },
    inConversation: {
      fa: "«اسپرسو لایه‌بندی می‌شود: ته فنجان شیرین و غلیظ و کرمای بالا تلخ است؛ حتماً قبل از نوشیدن هم بزن.»",
      en: "“Espresso stratifies in the cup—always stir crema into the body before judging flavor.”",
    },
    related: ["Degassing", "Arabica vs Robusta", "Emulsion", "Ristretto vs Lungo"],
  },
  {
    term: "Microfoam",
    fa: "میکروفوم (فوم مخملی شیر برای لاته آرت)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "شیر بخاردهی‌شده با حباب‌های میکروسکوپی و نامرئی با بافتی شبیه رنگ مرطوب و براق (در دمای ایده‌آل ۵۵ تا ۶۵ درجه)، که طی دو مرحلهٔ «هوادادن کوتاه» و «گرداب‌سازی» ساخته می‌شود.",
      en: "Steamed milk textured with invisible microscopic bubbles to a glossy wet-paint sheen (55–65°C), achieved through brief initial aeration followed by a steady vortex roll.",
    },
    analogy: {
      fa: "تفاوت کف صابونیِ درشت و خشک با کرم براق و ابریشمی که شیرینی طبیعی لاکتوز شیر را در ۶۰ درجه به اوج می‌رساند.",
      en: "Glossy wet-paint silk instead of stiff soapy bubbles—stopping near 60°C preserves natural sweetness.",
    },
    inConversation: {
      fa: "«اگر شیر از ۷۰ درجه رد شود پروتئین‌هایش می‌سوزند، بوی تخم‌مرغ پخته می‌دهد و شیرینی‌اش می‌افتد.»",
      en: "“Never scorch milk past 70°C—denatured whey proteins taste sulfurous and lose perceived sweetness.”",
    },
    related: ["Milk Protein Coagulation", "Denaturation", "Mouthfeel", "Crema"],
  },
  {
    term: "Bypass Brewing",
    fa: "دم‌آوری با آبِ عبوری (بای‌پس)",
    category: "coffee-brewing-espresso",
    spotlight: "niche",
    definition: {
      fa: "افزودن مقداری آب داغ تمیز مستقیم به عصارهٔ آماده (بدون عبور از سابهٔ قهوه) برای کاهش غلظت (TDS) بدون کشیدن ترکیبات تلخ و گس انتهای عصاره‌گیری.",
      en: "Adding clean hot water directly to brewed coffee (bypassing the grounds) to dial down strength (TDS) cleanly without dragging out bitter late-stage solubles.",
    },
    analogy: {
      fa: "آمریکانو معروف‌ترین مثال بای‌پس است؛ در قهوهٔ دمی هم با کمی بای‌پس می‌توانی شفافیت و شیرینی فوق‌العاده بگیری.",
      en: "An Americano is classic bypass; pour-over pros also use subtle bypass for ultra-clean sweet cups.",
    },
    inConversation: {
      fa: "«با ایروپرس عصارهٔ ۱:۱۲ بگیر و با ۴۰ گرم آب داغ بای‌پس کن تا فنجانی سبک و بی‌تلخی داشته باشی.»",
      en: "“Brew a tight concentrate in the AeroPress, then bypass with hot water for clean sweetness.”",
    },
    related: ["TDS in Coffee", "Extraction Yield", "Percolation vs Immersion"],
  },
  {
    term: "Cold Brew vs Flash Brew",
    fa: "تفاوت کلدبرو و آیس‌دمی (فلش برو)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "کلدبرو از خیساندن ۱۲ تا ۱۸ ساعته در آب سرد به دست می‌آید (کم‌اسید، شکلاتی و سنگین)، اما فلش برو (دمی یخ ژاپنی) با آب داغ مستقیم روی یخ دم می‌شود و تمام عطرهای گلی و اسیدیتهٔ زندهٔ قهوه را حفظ می‌کند.",
      en: "Cold brew steeps grounds in cold water for 12–18 hours (low-acid, chocolaty, heavy), whereas Japanese flash brew pours hot over ice to lock in bright florals and sparkling fruit acidity.",
    },
    analogy: {
      fa: "آب سرد فقط بخشی از عطرها را حل می‌کند (شیرین و آرام)؛ آب داغ روی یخ تمام عطرها را آزاد کرده و فوراً قفل می‌کند.",
      en: "Cold water leaves delicate florals behind; hot extraction over ice captures and instantly chills them.",
    },
    inConversation: {
      fa: "«برای اتیوپی گلی، به‌جای کلدبرو حتماً فلش برو (۶۰٪ آب داغ روی ۴۰٪ یخ) درست کن.»",
      en: "“Save delicate floral Ethiopian beans for Japanese iced flash brew instead of overnight cold brew.”",
    },
    related: ["Percolation vs Immersion", "Solubility in Coffee", "Brew Ratio"],
  },
  {
    term: "Solubility in Coffee",
    fa: "حلال‌پذیری دانهٔ قهوه",
    category: "coffee-brewing-espresso",
    spotlight: "niche",
    definition: {
      fa: "میزان آسانیِ حل‌شدن ترکیبات دانه در آب؛ هرچه رُست تیره‌تر، تخمیر سنگین‌تر (نچرال/بی‌هوازی) یا قهوه دی‌کف باشد، ساختار سلولی متخلخل‌تر و حلال‌پذیری بالاتر است (نیاز به دمای کمتر و آسیاب درشت‌تر).",
      en: "How readily a bean's compounds dissolve into water: darker roasts, heavily fermented naturals, and decafs are more porous and soluble, needing lower brew temps and coarser grinds.",
    },
    analogy: {
      fa: "حبهٔ قندِ پوک در چای در دو ثانیه حل می‌شود اما نباتِ فشرده زمان و گرمای بیشتری می‌طلبد.",
      en: "Porous dark roasts dissolve like sugar cubes; dense washed light roasts dissolve like rock candy.",
    },
    inConversation: {
      fa: "«قهوهٔ دی‌کف به خاطر فرآیند کافئین‌زدایی بسیار حلال‌پذیر است؛ آسیاب را درشت‌تر کن تا سریع تلخ نشود.»",
      en: "“Decaf is super porous and soluble—coarsen your grind so shots don't choke or turn bitter.”",
    },
    related: ["Bean Density & Roast", "Anaerobic Fermentation Coffee", "Extraction Yield"],
  },
  {
    term: "Body in Coffee",
    fa: "بادی (تنوع غلظت و بافت قهوه)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "احساس وزن و غلظت قهوه روی زبان (از چای‌مانند و سبک در فیلتر کاغذی تا خامه‌ای و شربتی در فرنچ‌پرس و اسپرسو)، ناشی از روغن‌های معلق، ذرات بسیار ریز و غلظت TDS.",
      en: "The perceived tactile weight and viscosity of coffee on the palate—from tea-like in paper filters to syrupy in French press and espresso—driven by suspended oils, micro-fines, and TDS.",
    },
    analogy: {
      fa: "فیلتر کاغذی روغن‌ها را می‌گیرد تا شفافیت (Clarity) بالا برود؛ فیلتر فلزی روغن‌ها را رد می‌کند تا بادی سنگین‌تر شود.",
      en: "Paper filters trap oils for sparkling clarity; metal mesh lets oils pass for heavy velvety body.",
    },
    inConversation: {
      fa: "«کمکس به دلیل فیلتر کاغذی ضخیمش سبک‌ترین بادی و بالاترین شفافیت طعمی را می‌دهد.»",
      en: "“Chemex's thick paper filter strips out oils, trading heavy body for ultra-clean clarity.”",
    },
    related: ["Mouthfeel", "TDS in Coffee", "Natural Process", "Percolation vs Immersion"],
  },
  {
    term: "Acidity in Coffee",
    fa: "اسیدیتهٔ مطلوب در قهوه (در برابر ترشی نامطلوب)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "اسیدهای ارگانیک طبیعی (سیتریک، مالیک، فسفریک) که حس زنده، آبدار و میوه‌ای مثل سیب سبز یا پرتقال به قهوه می‌دهند — کاملاً متفاوت از «ترشی تیز و نامتعادل» ناشی از کم‌عصاره‌گیری.",
      en: "Natural organic acids (citric, malic, phosphoric) that give specialty coffee lively, juicy brightness like crisp apple or orange—distinct from harsh, unpleasant sourness of under-extraction.",
    },
    analogy: {
      fa: "تفاوت شادابی یک سیب سبز ترد و رسیده (Acidity) با گَزَندگی سیب کالِ نارس (Sourness).",
      en: "The juicy sparkle of a ripe honeycrisp apple (acidity) versus puckering unripe sourness.",
    },
    inConversation: {
      fa: "«وقتی شیرینی کافی در فنجان باشد، اسیدیتهٔ قهوه شیرین و میوه‌ای حس می‌شود نه ترش.»",
      en: "“Balanced by sweetness, malic acidity tastes like crisp green apple rather than sour vinegar.”",
    },
    related: ["Under-Extraction", "Water Alkalinity & Buffer", "Washed Process", "Cupping"],
  },
  {
    term: "Turkish Coffee (Ibrik)",
    fa: "قهوهٔ ترک / ایبریک (جذوه)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "قدیمی‌ترین روش دم‌آوری غوطه‌وری بدون فیلتر با آسیاب بسیار ریز (آردی)، پخته‌شده در جذوهٔ مسی روی حرارت ملایم تا درست پیش از جوش‌آمدن کف (فوم) بالا بیاید — جوشاندنِ مکرر طعم را می‌سوزاند.",
      en: "Traditional unfiltered immersion brewed with powder-fine grounds in a copper cezve/ibrik over gentle heat until foam rises just below a boil—never hard-boiled.",
    },
    analogy: {
      fa: "با آب ۷۰ درجه شروع کن تا زمان تماس کوتاه بماند و درست هنگام بالارفتن فوم از حرارت بردار.",
      en: "Start with warm water (~65–70°C) and pull right as foam crests so fine grounds don't scorch.",
    },
    inConversation: {
      fa: "«در جذوه اگر قهوه را سه بار بجوشانی فقط تلخی و گسی بالا می‌رود؛ یک‌بار بالاآمدن فوم کافی است.»",
      en: "“Boiling Turkish coffee repeatedly strips delicate florals—one controlled foam rise is ideal.”",
    },
    related: ["Percolation vs Immersion", "Body in Coffee", "Over-Extraction"],
  },
  {
    term: "Moka Pot Mechanics",
    fa: "مکانیزم موکاپات (فشار بخار ~۱٫۵ بار)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "دم‌آور آلومینیومی یا استیل ایتالیایی که با فشار بخار آبِ مخزن پایینی (~۱٫۵ بار، نه ۹ بار اسپرسو) آب را از سابهٔ ریز-متوسط عبور می‌دهد؛ شروع با آب ازپیش جوشیده از پختن و تلخ‌شدن سابه روی شعله جلوگیری می‌کند.",
      en: "Classic stovetop brewer pushing water through medium-fine grounds using ~1.5 bars of steam pressure (not 9-bar espresso); pre-boiling chamber water keeps grounds from scorching.",
    },
    analogy: {
      fa: "به محض آنکه صدای قل‌قل و پاشش بخار (Sputtering) شروع شد، کف موکاپات را زیر آب سرد بگیر تا آب جوش تلخ وارد قوری نشود!",
      en: "Cool the base under tap water the instant it starts sputtering so bitter superheated steam stays out.",
    },
    inConversation: {
      fa: "«در موکاپات هرگز قهوه را تمپ نکن و مخزن پایین را از قبل با آب جوش پر کن تا عصاره شیرین‌تر شود.»",
      en: "“Fill the moka pot base with hot water, never tamp the basket, and pull off heat before sputtering.”",
    },
    related: ["Over-Extraction", "Brew Ratio", "Percolation vs Immersion"],
  },
  {
    term: "Agitation in Brewing",
    fa: "هم‌زدن و تلاطم در دم‌آوری (اجیتیشن)",
    category: "coffee-brewing-espresso",
    definition: {
      fa: "میزان حرکت فیزیکی بستر قهوه بر اثر ارتفاع ریزش کتری، تعداد پورها یا چرخاندن دریپر؛ تلاطم بیشتر عصاره‌گیری را بالا می‌برد اما افراط در آن نرمه‌ها (Fines) را به کف فیلتر می‌کشد و زمان دم را مسدود (Stall) می‌کند.",
      en: "Physical movement of the coffee bed caused by pour height, turbulence, or swirling—raising extraction yield, yet excessive agitation drives fines downward and clogs paper filters.",
    },
    analogy: {
      fa: "مثل هم‌زدن شکر در چای؛ یک چرخش آرام کافی است، اما تلاطم شدید در V60 مسیر خروج آب را گِل‌آلود و کند می‌کند.",
      en: "Gentle swirls even out extraction; aggressive pouring migrates dust to the paper walls and stalls drawdown.",
    },
    inConversation: {
      fa: "«اگر V60 تو همیشه بالای ۴ دقیقه گیر می‌کند، ارتفاع ریزش کتری را پایین بیاور و تلاطم را کم کن.»",
      en: "“If your pour-over stalls past four minutes, pour lower and gentler to reduce fines migration.”",
    },
    related: ["Grind Distribution", "Bloom in Pour-Over", "Extraction Yield", "Over-Extraction"],
  },
];
