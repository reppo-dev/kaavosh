/**
 * DATA FILE — Business Glossary: Strategy, Business Models & Product Management (38 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const strategyProductTerms: GlossaryTerm[] = [
  {
    term: "Business Model Canvas",
    fa: "بوم مدل کسب‌وکار",
    category: "strategy-models",
    definition: {
      fa: "نقشهٔ یک‌صفحه‌ای شامل ۹ بخش کلیدی (از ارزش پیشنهادی و بخش مشتریان تا جریان درآمدی و ساختار هزینه) که نشان می‌دهد یک کسب‌وکار دقیقاً چگونه ارزش خلق می‌کند، تحویل می‌دهد و درآمد می‌سازد.",
      en: "A one-page nine-block strategic template mapping how a company creates, delivers, and captures value across customers, channels, costs, and revenue.",
    },
    analogy: {
      fa: "مثل نقشهٔ معماری یک ساختمان قبل از بتن‌ریزی؛ همهٔ اتاق‌ها و لوله‌کشی درآمد روی یک ورق دیده می‌شود.",
      en: "Like an architectural floor plan that lets founders spot structural gaps before pouring concrete.",
    },
    inConversation: {
      fa: "«قبل از نوشتن طرح توجیهی ۴۰ صفحه‌ای، کل فرضیه‌ها را روی بوم مدل کسب‌وکار بگذاریم.»",
      en: "“Let's map our assumptions on a Business Model Canvas before drafting a 40-page deck.”",
    },
    related: ["Value Proposition", "Go-to-Market (GTM)", "Unit Economics"],
  },
  {
    term: "Value Proposition",
    fa: "ارزش پیشنهادی",
    category: "strategy-models",
    definition: {
      fa: "وعدهٔ شفاف و قابل‌سنجشی که توضیح می‌دهد محصول شما کدام درد واقعی مشتری را بهتر، سریع‌تر یا ارزان‌تر از گزینه‌های جایگزین حل می‌کند.",
      en: "The clear promise explaining why a customer should choose your product over alternatives—the specific pain relieved or gain delivered.",
    },
    analogy: {
      fa: "مشتری مته نمی‌خرد، سوراخ تمیز روی دیوار می‌خرد؛ ارزش پیشنهادی همان نتیجهٔ نهایی است.",
      en: "Customers don't buy a drill bit—they buy a clean hole in the wall.",
    },
    inConversation: {
      fa: "«صفحهٔ اول سایت فقط لیست ویژگی‌هاست و ارزش پیشنهادی ما در ۵ ثانیه اول روشن نیست.»",
      en: "“Our homepage lists features, but the core value proposition isn't clear in five seconds.”",
    },
    related: ["Positioning", "Jobs-to-Be-Done (JTBD)", "Business Model Canvas"],
  },
  {
    term: "Competitive Moat",
    fa: "خندق رقابتی (مزیت دفاع‌پذیر)",
    category: "strategy-models",
    definition: {
      fa: "مزیت ساختاری پایداری (مثل اثر شبکه‌ای، هزینهٔ جابه‌جایی بالا، مقیاس تولید یا برند عمیق) که مانع می‌شود رقبا با کپی‌کردن محصول، حاشیهٔ سود شما را از بین ببرند.",
      en: "A durable structural advantage—such as network effects, high switching costs, proprietary scale, or brand trust—that protects profits from imitators.",
    },
    analogy: {
      fa: "مثل خندق پرآب دور یک قلعه: هرچه عمیق‌تر باشد، عبور رقیب پرهزینه‌تر و کندتر است.",
      en: "Like a wide water moat around a castle: the deeper it is, the harder it is for rivals to storm.",
    },
    inConversation: {
      fa: "«ویژگی جدید را رقیب ظرف یک ماه کپی می‌کند؛ خندق رقابتی ما یکپارچگی عمیق با جریان کاری مشتری است.»",
      en: "“Rivals can copy a feature in a month; our real moat is deep workflow switching cost.”",
    },
    related: ["Network Effects", "Switching Costs", "Economies of Scale"],
  },
  {
    term: "Network Effects",
    fa: "اثر شبکه‌ای",
    category: "strategy-models",
    definition: {
      fa: "پدیده‌ای که در آن اضافه شدن هر کاربر جدید، ارزش محصول یا پلتفرم را برای تمام کاربران فعلی بیشتر می‌کند (مثل پیام‌رسان‌ها، تاکسی اینترنتی و مارکت‌پلیس‌ها).",
      en: "The compounding dynamic where each additional user makes a product or platform more valuable for every existing participant.",
    },
    analogy: {
      fa: "داشتن اولین تلفن جهان هیچ ارزشی ندارد، اما وقتی میلیون‌ها نفر تلفن دارند، همان دستگاه ضروری می‌شود.",
      en: "Owning the world's only telephone is useless; owning one when billions have them makes it indispensable.",
    },
    inConversation: {
      fa: "«این بازارچه اثر شبکه‌ای دوطرفه دارد: فروشندهٔ بیشتر یعنی تنوع بهتر و خریدار بیشتر.»",
      en: "“This marketplace has cross-side network effects: more sellers draw more buyers, and vice versa.”",
    },
    related: ["Two-Sided Marketplace", "Competitive Moat", "Flywheel Effect"],
  },
  {
    term: "Switching Costs",
    fa: "هزینهٔ جابه‌جایی مشتری",
    category: "strategy-models",
    definition: {
      fa: "مجموع هزینهٔ مالی، زمانی، یادگیری و ریسک انتقال داده که مشتری هنگام ترک محصول شما و مهاجرت به رقیب باید بپردازد.",
      en: "The financial, time, data-migration, and retraining friction a customer faces when leaving your product for a competitor.",
    },
    analogy: {
      fa: "تغییر دادن نرم‌افزار حسابداری که ۱۰ سال اسناد مالی شرکت در آن ثبت شده، مثل جابه‌جایی کل آرشیو یک بانک است.",
      en: "Ripping out an ERP holding ten years of accounting history feels like changing an airplane's engine mid-flight.",
    },
    inConversation: {
      fa: "«اگرچه نرخ جذب ما کند است، اما چون هزینهٔ جابه‌جایی بالاست، ریزش سالانه زیر ۵ درصد مانده.»",
      en: "“Acquisition is slow, but high switching costs keep annual churn under 5%.”",
    },
    related: ["Competitive Moat", "Churn Rate", "Net Revenue Retention (NRR)"],
  },
  {
    term: "Economies of Scale",
    fa: "صرفه به مقیاس",
    category: "strategy-models",
    definition: {
      fa: "کاهش هزینهٔ تمام‌شدهٔ هر واحد محصول با افزایش حجم تولید، زیرا هزینه‌های ثابت (مثل کارخانه، نرم‌افزار یا لجستیک) میان تعداد بسیار بیشتری کالا یا مشتری تقسیم می‌شوند.",
      en: "The cost advantage gained as production volume rises, spreading fixed costs over more units and unlocking bulk purchasing power.",
    },
    analogy: {
      fa: "پختن یک پرس غذا در خانه هزینهٔ زمان و گاز بالایی دارد، اما پختن ۱۰۰ پرس هم‌زمان هزینهٔ هر پرس را به‌شدت پایین می‌آورد.",
      en: "Printing one book costs a fortune; printing 50,000 copies slashes the cost per book dramatically.",
    },
    inConversation: {
      fa: "«پس از رسیدن به ۵۰ هزار سفارش ماهانه، صرفه به مقیاس در انبارداری حاشیهٔ سود ما را دو برابر کرد.»",
      en: "“Crossing 50,000 monthly orders unlocked fulfillment economies of scale that doubled our margin.”",
    },
    related: ["Competitive Moat", "Gross Margin (SaaS)", "Unit Economics"],
  },
  {
    term: "Blue Ocean Strategy",
    fa: "استراتژی اقیانوس آبی",
    category: "strategy-models",
    definition: {
      fa: "به‌جای جنگیدن خونین روی قیمت در بازار اشباع‌شده (اقیانوس قرمز)، خلق یک فضای بازار تازه و بدون رقیب مستقیم از طریق ترکیب ارزش متفاوت و حذف هزینه‌های غیرضروری.",
      en: "Creating uncontested new market space by redefining product value and eliminating unnecessary costs rather than fighting price wars in a crowded 'red ocean'.",
    },
    analogy: {
      fa: "به‌جای بازکردن دهمین رستوران مشابه در یک خیابان شلوغ، خلق مدل کاملاً جدیدی برای گروهی از مشتریان نادیده‌گرفته‌شده.",
      en: "Like Nintendo Wii winning families who never bought hardcore consoles instead of fighting Sony on raw graphics.",
    },
    inConversation: {
      fa: "«رقابت قیمتی با سه غول بازار اقیانوس قرمز است؛ باید روی کسب‌وکارهای کوچک نادیده‌گرفته‌شده اقیانوس آبی بسازیم.»",
      en: "“Fighting incumbents on enterprise price is a red ocean; let's carve a blue ocean for solo clinics.”",
    },
    related: ["Category Design", "Positioning", "Disruptive Innovation"],
  },
  {
    term: "Porter's Five Forces",
    fa: "پنج نیروی رقابتی پورتر",
    category: "strategy-models",
    definition: {
      fa: "چارچوب تحلیل جذابیت و سودآوری یک صنعت از پنج زاویه: شدت رقابت فعلی، قدرت چانه‌زنی خریداران، قدرت تأمین‌کنندگان، تهدید تازه‌واردان و تهدید کالاهای جایگزین.",
      en: "Michael Porter's framework analyzing industry profitability across five pressures: rivalry, buyer power, supplier power, new entrants, and substitutes.",
    },
    analogy: {
      fa: "مثل بررسی آب‌وهوا، باد، جریان آب و صخره‌ها پیش از انداختن کشتی به دریا.",
      en: "Like checking wind, currents, reefs, and rival fleets before choosing which sea to sail.",
    },
    inConversation: {
      fa: "«در صنعت هواپیمایی به‌خاطر پنج نیروی پورتر—از قدرت سازندگان هواپیما تا حساسیت قیمتی مسافر—سودآوری ذاتاً شکننده است.»",
      en: "“Airlines struggle because all five of Porter's forces squeeze their margins simultaneously.”",
    },
    related: ["Competitive Moat", "Switching Costs", "Vertical Integration"],
  },
  {
    term: "TAM / SAM / SOM",
    fa: "اندازهٔ بازار (کل، قابل‌دسترس، قابل‌تصاحب)",
    category: "strategy-models",
    definition: {
      fa: "سه لایهٔ اندازه‌گیری بازار: TAM کل تقاضای جهانی، SAM بخشی که مدل محصول و جغرافیای شما می‌تواند پوشش دهد، و SOM سهم واقع‌بینانه‌ای که در ۲ تا ۵ سال اول می‌توانید به دست آورید.",
      en: "Three nested market-sizing layers: Total Addressable Market (TAM), Serviceable Available Market (SAM), and Serviceable Obtainable Market (SOM).",
    },
    analogy: {
      fa: "TAM همهٔ قهوه‌خورهای دنیاست، SAM ساکنان شهر شماست و SOM مشتریانی هستند که واقعاً از کافهٔ محلهٔ شما می‌خرند.",
      en: "TAM is everyone who drinks coffee worldwide; SAM is commuters in your city; SOM is the slice walking past your shop.",
    },
    inConversation: {
      fa: "«سرمایه‌گذار به TAM خیالی اهمیت نمی‌دهد؛ محاسبهٔ پایین‌به‌بالای SOM بر اساس تعداد مشتری واقعی را نشان بده.»",
      en: "“Investors ignore top-down TAM—show a bottom-up SOM built from real ICP counts and ACV.”",
    },
    related: ["Ideal Customer Profile (ICP)", "Annual Contract Value (ACV)", "Go-to-Market (GTM)"],
  },
  {
    term: "First-Mover Advantage",
    fa: "مزیت پیشگام بودن",
    category: "strategy-models",
    definition: {
      fa: "برتری اولیه‌ای که نخستین واردشونده به یک بازار جدید از طریق ثبت برند در ذهن مشتری، قراردادهای انحصاری یا شروع زودهنگام اثر شبکه‌ای به دست می‌آورد—هرچند همیشه پیروزی را تضمین نمی‌کند.",
      en: "The edge gained by entering a category first through brand recognition, early distribution, or learning curves—though fast followers often win on execution.",
    },
    analogy: {
      fa: "اولین کاوشگر مسیر را باز می‌کند، اما گاهی نفر دوم با دیدن خطاهای نفر اول، جادهٔ آسفالت‌شده را می‌سازد.",
      en: "Pioneers blaze the trail, but fast followers often learn from their scars and build the highway.",
    },
    inConversation: {
      fa: "«اول بودن بدون خندق رقابتی کافی نیست؛ گوگل و فیسبوک هیچ‌کدام اولین محصول دسته‌شان نبودند.»",
      en: "“First-mover advantage fades fast without a moat—neither Google nor Facebook was first in its category.”",
    },
    related: ["Competitive Moat", "Category Design", "Network Effects"],
  },
  {
    term: "Disruptive Innovation",
    fa: "نوآوری تحول‌آفرین (مخل)",
    category: "strategy-models",
    definition: {
      fa: "نظریهٔ کلیتون کریستنسن: محصولی که ابتدا ساده‌تر، ارزان‌تر و برای بخش‌های کم‌سود یا نادیده‌گرفته‌شده وارد می‌شود و به‌تدریج آن‌قدر بهبود می‌یابد که غول‌های قدیمی بازار را کنار می‌زند.",
      en: "Clayton Christensen's pattern where a simpler, cheaper offering enters overlooked low-end segments and steadily improves until it displaces market incumbents.",
    },
    analogy: {
      fa: "عکاسی دیجیتال اوایل کیفیت بسیار پایین‌تری از فیلم کداک داشت، اما با رشد سریع، کل صنعت فیلم را منقرض کرد.",
      en: "Early digital cameras looked blurry beside Kodak film, yet rapidly improved until film vanished.",
    },
    inConversation: {
      fa: "«هر محصول جدیدی نوآوری تحول‌آفرین نیست؛ فقط زمانی مخل است که مدل سودآوری رقیب قدیمی را زیر و رو کند.»",
      en: "“True disruptive innovation starts in low-margin niches incumbents willingly ignore.”",
    },
    related: ["Blue Ocean Strategy", "Pivot", "Platform Business Model"],
  },
  {
    term: "Platform Business Model",
    fa: "مدل کسب‌وکار پلتفرمی",
    category: "strategy-models",
    definition: {
      fa: "مدلی که به‌جای تولید مستقیم تمام کالاها (مدل خطی)، زیرساخت، قوانین و اعتماد را فراهم می‌کند تا تولیدکنندگان و مصرف‌کنندگان مستقل روی آن با هم مبادله و ارزش‌آفرینی کنند.",
      en: "A business architecture that creates value by enabling direct interactions and transactions between external producers and consumers rather than owning all inventory.",
    },
    analogy: {
      fa: "هتل کلاسیک اتاق می‌سازد (مدل خطی)، اما پلتفرم اقامتگاه بدون مالکیت حتی یک ساختمان، میلیون‌ها میزبان و مسافر را وصل می‌کند.",
      en: "A hotel chain builds rooms (pipeline); a lodging platform connects millions of hosts and travelers without owning real estate.",
    },
    inConversation: {
      fa: "«پلتفرم مقیاس‌پذیری فوق‌العاده‌ای دارد اما در شروع با چالش مرغ و تخم‌مرغ نقدینگی روبه‌روست.»",
      en: "“Platform models scale effortlessly once liquid, but solving the cold-start chicken-and-egg problem is brutal.”",
    },
    related: ["Two-Sided Marketplace", "Network Effects", "Aggregators & Stratechery"],
  },
  {
    term: "Two-Sided Marketplace",
    fa: "بازارچهٔ دوطرفه",
    category: "strategy-models",
    definition: {
      fa: "نوعی پلتفرم که دو گروه مجزا (مثل خریدار و فروشنده، یا راننده و مسافر) را به هم وصل می‌کند و معمولاً از هر تراکنش کارمزد (Take Rate) می‌گیرد.",
      en: "A platform connecting two distinct participant groups—buyers and sellers, riders and drivers—typically earning a percentage take rate per transaction.",
    },
    analogy: {
      fa: "مثل بازار سنتی سرپوشیده که مغازه‌دار و مشتری را زیر یک سقف امن جمع می‌کند و اجارهٔ غرفه می‌گیرد.",
      en: "Like a digital town square that curates trust, search, and payments between buyers and sellers.",
    },
    inConversation: {
      fa: "«در بازارچهٔ دوطرفه، ابتدا باید سمت کمیاب‌تر (معمولاً عرضهٔ باکیفیت) را در یک محلهٔ کوچک قفل کرد.»",
      en: "“In a two-sided marketplace, seed the harder supply side in one tight geography first.”",
    },
    related: ["Platform Business Model", "Network Effects", "Flywheel Effect"],
  },
  {
    term: "Vertical Integration",
    fa: "یکپارچگی عمودی",
    category: "strategy-models",
    definition: {
      fa: "استراتژی مالکیت یا کنترل چندین حلقهٔ زنجیرهٔ تأمین و توزیع توسط یک شرکت (مثلاً از طراحی تراشه و ساخت کارخانه تا فروشگاه مستقیم عرضه به مشتری).",
      en: "Owning multiple consecutive stages of a supply chain—from raw inputs and manufacturing to distribution and retail—to control quality, cost, and speed.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل کافه‌ای که هم مزرعهٔ قهوه را دارد، هم دستگاه برشته‌کاری را و هم فنجان را مستقیم دست مشتری می‌دهد.",
      en: "Like a coffee brand that owns the farm, the roastery, and the neighborhood cafés.",
    },
    inConversation: {
      fa: "«اپل با طراحی تراشه، سیستم‌عامل و فروشگاه اختصاصی، نمونهٔ کلاسیک یکپارچگی عمودی است.»",
      en: "“Apple's control from custom silicon to OS and retail stores is textbook vertical integration.”",
    },
    related: ["Porter's Five Forces", "Economies of Scale", "Core Competency"],
  },
  {
    term: "Core Competency",
    fa: "شایستگی محوری",
    category: "strategy-models",
    definition: {
      fa: "مهارت، فناوری یا فرایند منحصربه‌فردی که شرکت در آن به برتری عمیق رسیده، برای مشتری ارزش ملموس می‌سازد و رقبا به‌سختی می‌توانند تقلید کنند.",
      en: "A company's deepest harmonized capability—hard for competitors to copy—that delivers outsized customer value across multiple products.",
    },
    analogy: {
      fa: "شایستگی محوری هوندا فقط ساخت ماشین نیست؛ مهندسی موتورهای کوچک کم‌مصرف در ماشین، موتور و ژنراتور است.",
      en: "Honda's core competency isn't just cars—it's compact engine engineering across bikes, cars, and generators.",
    },
    inConversation: {
      fa: "«لجستیک خارج از شایستگی محوری ماست؛ بهتر است آن را برون‌سپاری کنیم و روی الگوریتم محصول متمرکز بمانیم.»",
      en: "“Fleet maintenance isn't our core competency—let's outsource it and focus on product intelligence.”",
    },
    related: ["Competitive Moat", "Outsourcing vs Nearshoring", "Vertical Integration"],
  },
  {
    term: "Pivot",
    fa: "چرخش استراتژیک (پیووت)",
    category: "strategy-models",
    definition: {
      fa: "تغییر ساختاریافته و آگاهانه در یکی از ارکان اصلی مدل کسب‌وکار (مشتری هدف، محصول یا کانال درآمد) بر اساس داده‌های واقعی بازار، بدون کنار گذاشتن چشم‌انداز و آموخته‌های قبلی.",
      en: "A structured strategic shift in target audience, product form, or revenue model driven by validated market evidence—not random panic.",
    },
    analogy: {
      fa: "مثل حرکت پیووت در بسکتبال: یک پا روی زمین ثابت می‌ماند (آموخته‌ها) و با پای دیگر جهت حرکت عوض می‌شود.",
      en: "Like pivoting in basketball: one foot stays anchored on validated insight while the other changes direction.",
    },
    inConversation: {
      fa: "«اسلک از یک بازی آنلاین شکست‌خورده با پیووت هوشمندانه روی ابزار چت داخلی خودش متولد شد.»",
      en: "“Slack was born from a disciplined pivot out of a failed game into its internal team chat tool.”",
    },
    related: ["Product-Market Fit (PMF)", "Minimum Viable Product (MVP)", "Business Model Canvas"],
  },
  {
    term: "Go-to-Market (GTM)",
    fa: "استراتژی ورود به بازار",
    category: "strategy-models",
    definition: {
      fa: "برنامهٔ عملیاتی جامع که مشخص می‌کند محصول را دقیقاً به چه مشتری‌ای (ICP)، با چه پیامی، از کدام کانال (فروش مستقیم، PLG یا شریک) و با چه قیمت‌گذاری به دست بازار می‌رسانیم.",
      en: "The coordinated launch playbook aligning target customer profile, messaging, pricing, sales motion, and acquisition channels to win market traction.",
    },
    analogy: {
      fa: "ساخت محصول عالی مثل ساخت یک فیلم شاهکار است؛ GTM برنامهٔ اکران، تبلیغات و فروش بلیت آن است.",
      en: "Building the product is filming the movie; GTM is distribution, trailers, theaters, and ticket pricing.",
    },
    inConversation: {
      fa: "«محصول آماده است اما حرکت GTM ما بین فروش سازمانی و سلف‌سرویس بلاتکلیف مانده.»",
      en: "“The product is ready, but our GTM motion is split between self-serve PLG and enterprise sales.”",
    },
    related: ["Ideal Customer Profile (ICP)", "Positioning", "Product-Led Growth (PLG)"],
  },
  {
    term: "Flywheel Effect",
    fa: "اثر چرخ‌دنگ (فلایویل)",
    category: "strategy-models",
    definition: {
      fa: "چرخه‌ای خودتقویت‌شونده که در آن هر چرخش کوچک به سختی شروع می‌شود، اما خروجی هر مرحله نیروی محرکهٔ مرحلهٔ بعد را بیشتر می‌کند تا کل سیستم با شتاب فزاینده بچرخد.",
      en: "A self-reinforcing business momentum loop where early pushes feel heavy, yet each cycle feeds energy into the next until growth compounds.",
    },
    analogy: {
      fa: "مثل چرخاندن یک چرخ فلزی ۵ تنی: ده دور اول فرسایشی است، اما پس از افتادن روی دور، با فشار اندکی شتاب می‌گیرد.",
      en: "Like pushing a massive steel flywheel—grueling for the first ten turns, then unstoppable once momentum builds.",
    },
    inConversation: {
      fa: "«فلایویل آمازون ساده است: تنوع بیشتر ← تجربهٔ بهتر ← ترافیک بیشتر ← فروشندهٔ بیشتر ← قیمت پایین‌تر.»",
      en: "“Amazon's flywheel turns lower prices into higher traffic, drawing more sellers and deeper selection.”",
    },
    related: ["Growth Loop", "Network Effects", "Economies of Scale"],
  },
  {
    term: "Aggregators & Stratechery",
    fa: "تئوری تجمیع‌کنندگان (Aggregation Theory)",
    category: "strategy-models",
    definition: {
      fa: "مدل تحلیلی بن تامپسون: در اینترنت چون هزینهٔ توزیع صفر است، شرکتی برنده می‌شود که رابطهٔ مستقیم با تقاضای کاربر را در اختیار بگیرد و عرضه‌کنندگان را کالاگونه (Commoditize) کند.",
      en: "Ben Thompson's strategic model explaining how internet giants win by owning end-user demand and commoditizing modularized suppliers at zero marginal distribution cost.",
    },
    spotlight: "niche",
    analogy: {
      fa: "قدیم صاحب چاپخانه قدرت داشت (عرضه کمیاب بود)، اما امروز موتور جست‌وجو که میلیون‌ها مخاطب را یکجا دارد (تقاضا) برنده است.",
      en: "In print, owning presses won; online, owning user attention commoditizes every publisher beneath you.",
    },
    inConversation: {
      fa: "«گوگل، نتفلیکس و اسپاتیفای همگی بر پایهٔ تئوری تجمیع‌کننده، رابطهٔ مستقیم با کاربر نهایی را قبضه کرده‌اند.»",
      en: "“Under Aggregation Theory, owning the customer relationship beats owning exclusive supply.”",
    },
    related: ["Platform Business Model", "Network Effects", "Competitive Moat"],
  },
  {
    term: "Product-Market Fit (PMF)",
    fa: "تناسب محصول و بازار",
    category: "product-discovery",
    definition: {
      fa: "نقطهٔ عطفی که محصول شما در یک بازار خوب، نیاز آن‌قدر واقعی را حل می‌کند که مشتریان حاضرند بابتش پول بدهند، بمانند و خودجوش آن را به دیگران معرفی کنند.",
      en: "The inflection point where a product satisfies genuine market demand so strongly that customers buy, retain, and organically refer others.",
    },
    analogy: {
      fa: "پیش از PMF انگار سنگ را به بالای کوه هل می‌دهی؛ پس از PMF انگار بازار خودش محصول را از دستت می‌قاپد.",
      en: "Before PMF you're pushing a boulder uphill; after PMF the market pulls product out of your hands.",
    },
    inConversation: {
      fa: "«تا وقتی منحنی نگهداشت صاف نشده و به PMF نرسیده‌ایم، خرج‌کردن روی تبلیغات سنگین فقط پول‌سوزی است.»",
      en: "“Scaling paid ads before PMF just accelerates churn—fix retention first.”",
    },
    related: ["Retention Curve", "Minimum Viable Product (MVP)", "Pivot"],
  },
  {
    term: "Product Discovery",
    fa: "کشف محصول",
    category: "product-discovery",
    definition: {
      fa: "فرایند مستمر و کم‌هزینه برای پاسخ به یک سوال پیش از کدنویسی سنگین: «آیا واقعاً داریم چیز درستی می‌سازیم که مشتری بخواهد، بفهمد و شدنی باشد؟»",
      en: "The rapid, low-cost practice of testing value, usability, feasibility, and viability risks before committing engineering sprints to build.",
    },
    analogy: {
      fa: "مثل تست‌کردن طعم یک قاشق سوپ قبل از سروکردن دیگ بزرگ برای ۵۰۰ مهمان.",
      en: "Like sketching and prototyping a bridge model before ordering thousands of tons of steel.",
    },
    inConversation: {
      fa: "«دو هفته Product Discovery با پروتوتایپ جلوی شش ماه کدنویسی روی قابلیت بی‌استفاده را گرفت.»",
      en: "“Two weeks of product discovery saved us six months of building a feature nobody wanted.”",
    },
    related: ["Continuous Discovery", "Dual-Track Agile", "Opportunity Solution Tree"],
  },
  {
    term: "Minimum Viable Product (MVP)",
    fa: "حداقل محصول پذیرفتنی",
    category: "product-discovery",
    definition: {
      fa: "کوچک‌ترین نسخهٔ قابل‌استفاده از یک ایده که صرفاً برای آزمودن مهم‌ترین فرضیهٔ بازار و یادگیری از رفتار واقعی مشتری—نه صرفاً یک محصول ناقص و پرخطا—ساخته می‌شود.",
      en: "The smallest working experiment built to test a core value hypothesis with real customers and maximize validated learning per hour invested.",
    },
    analogy: {
      fa: "به‌جای ساختن یک چرخ بی‌فایده، ابتدا یک اسکیت‌برد ساده می‌سازی تا ببینی اصلاً کسی نیاز به جابه‌جایی دارد یا نه.",
      en: "Build a functional skateboard to validate the commute before spending years engineering a luxury car.",
    },
    inConversation: {
      fa: "«MVP یعنی ساده و متمرکز، نه بی‌کیفیت و خراب؛ باید همان یک درد اصلی را تمیز حل کند.»",
      en: "“An MVP should be narrowly scoped, not broken—it still has to solve one real pain cleanly.”",
    },
    related: ["Product Discovery", "Product-Market Fit (PMF)", "Pivot"],
  },
  {
    term: "Product Requirements Document (PRD)",
    fa: "سند نیازمندی‌های محصول",
    category: "product-discovery",
    definition: {
      fa: "سند زنده و مختصری که «چرایی مسئله»، کاربر هدف، معیار موفقیت، محدودهٔ کار (و چیزهایی که فعلاً نمی‌سازیم) و حالت‌های مرزی یک قابلیت را برای هم‌راستایی تیم محصول، طراحی و مهندسی روشن می‌کند.",
      en: "A concise alignment document defining the problem statement, user value, success metrics, scope boundaries, and edge cases before implementation.",
    },
    analogy: {
      fa: "مثل برگهٔ شرح کار و معیار قبولی قبل از شروع ساخت، تا هیچ‌کس وسط راه حدس نزند هدف چیست.",
      en: "Like a shared mission brief ensuring design, engineering, and QA all aim at the same target.",
    },
    inConversation: {
      fa: "«در PRD حتماً بخش Non-Goals را بنویس تا دامنهٔ کار وسط اسپرینت منفجر نشود.»",
      en: "“Add an explicit Non-Goals section to the PRD so scope creep doesn't derail the sprint.”",
    },
    related: ["User Story Mapping", "RICE Prioritization", "Definition of Done (DoD)"],
  },
  {
    term: "RICE Prioritization",
    fa: "اولویت‌بندی RICE",
    category: "product-discovery",
    definition: {
      fa: "چارچوب عددی اولویت‌بندی ایده‌های محصول با فرمول `(Reach × Impact × Confidence) / Effort` تا تصمیم‌ها به‌جای صدای بلندتر در جلسه، بر پایهٔ اثرگذاری و تلاش واقعی باشند.",
      en: "A scoring framework ranking initiatives via (Reach × Impact × Confidence) ÷ Effort to balance upside against engineering cost objectively.",
    },
    analogy: {
      fa: "مثل سنجش اینکه کدام پروژه با کمترین زمان، بیشترین تعداد کاربر را با اطمینان بالا خوشحال می‌کند.",
      en: "Like choosing which errands deliver the biggest household payoff per hour of Saturday time.",
    },
    inConversation: {
      fa: "«وقتی ایده‌ها را با RICE امتیاز دادیم، معلوم شد بهبود صفحهٔ ثبت‌نام ۳ برابر پروژهٔ بازطراحی پروفایل اثر دارد.»",
      en: "“Running RICE showed onboarding fixes beat the profile redesign by 3x on impact per week.”",
    },
    related: ["MoSCoW Method", "Product Roadmap", "Kano Model"],
  },
  {
    term: "Opportunity Solution Tree",
    fa: "درخت فرصت و راه‌حل (OST)",
    category: "product-discovery",
    definition: {
      fa: "ابزار بصری ترزا تورس که هدف تجاری بالا را به فرصت‌ها و دردهای واقعی مشتری، سپس به راه‌حل‌های متعدد و در پایین به آزمایش‌های سریع وصل می‌کند تا تیم در دام اولین ایده نیفتد.",
      en: "Teresa Torres's visual map linking one desired outcome to customer opportunities, competing solutions, and rapid assumption tests.",
    },
    spotlight: "niche",
    analogy: {
      fa: "به‌جای پریدن مستقیم روی اولین کلید، ابتدا قفل‌ها را نقشه می‌کشی و برای هر قفل سه کلید مختلف امتحان می‌کنی.",
      en: "Mapping every doorway before picking a lock, so teams compare multiple solutions instead of marrying the first idea.",
    },
    inConversation: {
      fa: "«درخت فرصت و راه‌حل به ما نشان داد مشکل اصلی قیمت نیست، ترس کاربر از انتقال داده‌های قبلی است.»",
      en: "“Our Opportunity Solution Tree exposed data-import anxiety as a bigger blocker than price.”",
    },
    related: ["Continuous Discovery", "Product Discovery", "North Star Metric"],
  },
  {
    term: "North Star Metric",
    fa: "شاخص ستارهٔ شمالی",
    category: "product-discovery",
    definition: {
      fa: "یک شاخص واحد و پیش‌نگر که هم ارزش واقعی دریافت‌شده توسط مشتری و هم مسیر رشد بلندمدت درآمد شرکت را هم‌زمان بازتاب می‌دهد (مثل «شب‌های رزروشده» در Airbnb).",
      en: "A single leading metric capturing the core value customers receive while directly predicting long-term business growth—such as nights booked for Airbnb.",
    },
    analogy: {
      fa: "مثل ستارهٔ قطبی برای دریانوردان: هر تیم قطب‌نمای خودش را دارد اما همه به یک جهت مشترک حرکت می‌کنند.",
      en: "Like Polaris for sailors—every squad tracks local metrics, yet all steer toward one shared direction.",
    },
    inConversation: {
      fa: "«تعداد ثبت‌نام شاخص ستارهٔ شمالی نیست؛ تعداد گزارش‌های هفتگی ساخته‌شده توسط تیم‌هاست که ارزش واقعی را نشان می‌دهد.»",
      en: "“Sign-ups are vanity; weekly active reports shared is our true North Star Metric.”",
    },
    related: ["OKR (Objectives & Key Results)", "KPI (Key Performance Indicator)", "Activation Rate"],
  },
  {
    term: "Product Roadmap",
    fa: "نقشهٔ راه محصول",
    category: "product-discovery",
    definition: {
      fa: "سند استراتژیک ارتباطی که نشان می‌دهد محصول در افق «اکنون، بعدی، بعدتر» قرار است کدام مسائل مهم مشتری و اهداف کسب‌وکار را حل کند—نه یک لیست تعهدشده از تاریخ‌های ثابت.",
      en: "A living strategic communication artifact outlining the problems and outcomes a product aims to tackle across Now, Next, and Later horizons.",
    },
    analogy: {
      fa: "نقشهٔ راه مسیر سفر و مقصدها را نشان می‌دهد، نه ساعت دقیق عبور از هر چهارراه در شش ماه آینده.",
      en: "A roadmap aligns everyone on the destination and route without pretending to predict traffic six months out.",
    },
    inConversation: {
      fa: "«نقشهٔ راه را از لیست ویژگی‌های تاریخ‌دار به نقشهٔ راه نتیجه‌محور (Now-Next-Later) تغییر دادیم.»",
      en: "“We shifted from a rigid Gantt feature list to an outcome-based Now-Next-Later roadmap.”",
    },
    related: ["Feature Factory", "RICE Prioritization", "OKR (Objectives & Key Results)"],
  },
  {
    term: "Feature Factory",
    fa: "کارخانهٔ تولید ویژگی",
    category: "product-discovery",
    definition: {
      fa: "ضدالگویی رایج که در آن تیم محصول فقط بر اساس تعداد ویژگی‌های منتشرشده (Output) سنجیده می‌شود، بدون آنکه بعد از انتشار بررسی کند آیا رفتار مشتری یا شاخصی بهبود یافت (Outcome) یا نه.",
      en: "An anti-pattern where teams endlessly ship requested features (output) without ever measuring whether those releases changed customer behavior or business outcomes.",
    },
    analogy: {
      fa: "مثل آشپزی که پشت‌سرهم بشقاب جدید می‌چیند اما هرگز نگاه نمی‌کند آیا مهمان‌ها غذا را می‌خورند یا دست‌نخورده برمی‌گردانند.",
      en: "Like a kitchen bragging about plates cooked while ignoring that diners leave half of them untouched.",
    },
    inConversation: {
      fa: "«برای خروج از تلهٔ Feature Factory، هر انتشار جدید باید دو هفته بعد با عدد واقعی ارزیابی شود.»",
      en: "“To escape the feature factory trap, every release needs a two-week outcome review.”",
    },
    related: ["Product Discovery", "OKR (Objectives & Key Results)", "Product Roadmap"],
  },
  {
    term: "Kano Model",
    fa: "مدل کانو (سطوح رضایت مشتری)",
    category: "product-discovery",
    definition: {
      fa: "مدلی که ویژگی‌های محصول را به سه دسته تقسیم می‌کند: «الزامی‌ها» (نبودشان فاجعه است)، «عملکردی‌ها» (هرچه بیشتر بهتر) و «شگفتی‌سازها» (نبودشان آزار نمی‌دهد اما وجودشان عاشق می‌کند).",
      en: "A framework classifying features into Must-Haves (expected basics), Performance attributes (more is better), and Delighters (unexpected joy that fades into basics over time).",
    },
    spotlight: "niche",
    analogy: {
      fa: "ترمز ماشین «الزامی»، مصرف سوخت پایین «عملکردی» و گرم‌کن فرمان در زمستان «شگفتی‌ساز» است.",
      en: "Working brakes are a Must-Have, fuel economy is Performance, and heated seats start as a Delighter.",
    },
    inConversation: {
      fa: "«طبق مدل کانو، شگفتی‌سازهای امروز (مثل ورود بدون رمز) سه سال دیگر تبدیل به الزامیِ بدیهی می‌شوند.»",
      en: "“Under the Kano Model, today's delighters inevitably decay into tomorrow's baseline expectations.”",
    },
    related: ["RICE Prioritization", "Value Proposition", "Product Discovery"],
  },
  {
    term: "Jobs-to-Be-Done (JTBD)",
    fa: "چارچوب کارِ پیش‌رو (JTBD)",
    category: "product-discovery",
    definition: {
      fa: "دیدگاهی که می‌گوید مشتریان محصول را به‌خاطر مشخصات دموگرافیک خود نمی‌خرند، بلکه آن را برای انجام یک «کار و پیشرفت مشخص» در زندگی یا کارشان «استخدام» می‌کنند.",
      en: "A customer-research lens framing purchases as 'hiring' a product to make functional, emotional, or social progress in a specific situation.",
    },
    analogy: {
      fa: "مسافر صبحگاهی میلک‌شیک را نه برای دسر، بلکه برای سرگرم‌کردن خود و سیرماندن در ترافیک ۴۰ دقیقه‌ای استخدام می‌کند.",
      en: "A commuter hires a morning milkshake not as dessert, but to stay full and occupied during a long drive.",
    },
    inConversation: {
      fa: "«در مصاحبه‌های JTBD کشف کردیم رقیب واقعی ما نرم‌افزار دیگر نیست، همان فایل اکسل دستی مشتری است.»",
      en: "“JTBD interviews revealed our real competitor wasn't another SaaS app—it was a shared spreadsheet.”",
    },
    related: ["Value Proposition", "Product Discovery", "Ideal Customer Profile (ICP)"],
  },
  {
    term: "Continuous Discovery",
    fa: "کشف مستمر مشتری",
    category: "product-discovery",
    definition: {
      fa: "عادت تیم سه‌گانهٔ محصول (PM، طراح و مهندس) برای گفت‌وگوی کوتاه هفتگی با مشتریان واقعی و اجرای آزمایش‌های کوچک مداوم، به‌جای پژوهش سالی یک‌بار.",
      en: "The weekly habit of a product trio (PM, designer, engineer) talking directly with customers and running small assumption tests every week.",
    },
    analogy: {
      fa: "مثل چک‌کردن منظم قطب‌نما در هر کیلومتر به‌جای اینکه پس از سه روز پیاده‌روی بفهمی راه را اشتباه رفته‌ای.",
      en: "Like taking small steering corrections every mile instead of discovering you're lost after a week.",
    },
    inConversation: {
      fa: "«از وقتی کشف مستمر را هفتگی کردیم، دیگر هیچ ایده‌ای بدون تماس با دست‌کم پنج کاربر وارد اسپرینت نمی‌شود.»",
      en: "“With continuous discovery, no major bet enters a sprint without weekly customer touchpoints.”",
    },
    related: ["Product Discovery", "Opportunity Solution Tree", "Dual-Track Agile"],
  },
  {
    term: "Dual-Track Agile",
    fa: "چابک دوخطه (کشف و تحویل موازی)",
    category: "product-discovery",
    definition: {
      fa: "روش کار تیم محصول که در آن دو ریل موازی هم‌زمان پیش می‌روند: ریل «کشف» (آزمون ایده و پروتوتایپ برای اسپرینت بعدی) و ریل «تحویل» (کدنویسی و انتشار ایده‌های اعتبارسنجی‌شده).",
      en: "A workflow running Discovery (validating what to build next) and Delivery (building and shipping validated work) continuously in parallel.",
    },
    analogy: {
      fa: "مثل قطاری که گروه پیشاهنگ چند کیلومتر جلوتر ریل را بررسی می‌کند تا لوکوموتیو اصلی بدون توقف حرکت کند.",
      en: "Like scouts clearing the track ahead so the engineering locomotive runs at steady speed.",
    },
    inConversation: {
      fa: "«در Dual-Track Agile، طراح و مهندس ارشد در کنار تحویل اسپرینت فعلی، روی کشف مشکل هفتهٔ بعد کار می‌کنند.»",
      en: "“Dual-Track Agile keeps engineers involved in discovery while shipping the current validated sprint.”",
    },
    related: ["Product Discovery", "Continuous Discovery", "Scrum"],
  },
  {
    term: "Product-Led Growth (PLG)",
    fa: "رشد محصول‌محور (PLG)",
    category: "product-discovery",
    definition: {
      fa: "مدل ورود به بازاری که در آن خودِ محصول (از طریق نسخهٔ رایگان، تجربهٔ سریع ارزش و اشتراک‌گذاری تیمی) موتور اصلی جذب، تبدیل و توسعهٔ مشتری است نه تیم فروش سنگین.",
      en: "A go-to-market strategy where the product itself—via self-serve onboarding, freemium value, and collaboration—drives acquisition, conversion, and expansion.",
    },
    analogy: {
      fa: "مثل چشیدن تست رایگان یک خوراکی خوشمزه در فروشگاه: خودِ محصول مشتری را قانع می‌کند نه سخنرانی فروشنده.",
      en: "Like Notion or Figma spreading inside a company because one teammate shares a live link—no sales pitch needed.",
    },
    inConversation: {
      fa: "«در مدل PLG، کاهش Time to Value به زیر سه دقیقه از هر کمپین تبلیغاتی مهم‌تر است.»",
      en: "“In a PLG motion, getting a new user to their aha moment in under three minutes beats any sales deck.”",
    },
    related: ["Go-to-Market (GTM)", "Time to Value (TTV)", "Freemium Conversion"],
  },
  {
    term: "User Story Mapping",
    fa: "نگاشت داستان کاربر",
    category: "product-discovery",
    definition: {
      fa: "چیدمان دوبعدی سفر واقعی کاربر روی یک تخته (افقی: گام‌های کلان کاربر؛ عمودی: جزئیات از ضروری تا پیشرفته) تا تیم بتواند برش اول (MVP) را با دید جامع انتخاب کند.",
      en: "Jeff Patton's 2D visual technique arranging a user's end-to-end journey horizontally and prioritizing tasks vertically to slice coherent releases.",
    },
    analogy: {
      fa: "مثل چیدن کارت‌های صحنه‌های یک فیلم روی دیوار تا دقیقاً بفهمی کدام صحنه‌ها برای فهم داستان حیاتی‌اند.",
      en: "Like storyboarding a film on a wall so everyone sees the full narrative before cutting version one.",
    },
    inConversation: {
      fa: "«به‌جای بک‌لاگ خطی و گنگ، با User Story Mapping دقیقا خط برش نسخهٔ اول را کشیدیم.»",
      en: "“User Story Mapping replaced our flat backlog and made our v1 release slice crystal clear.”",
    },
    related: ["Minimum Viable Product (MVP)", "Product Requirements Document (PRD)", "Backlog Grooming"],
  },
  {
    term: "Dogfooding",
    fa: "استفادهٔ درونی از محصول خود (داگ‌فودینگ)",
    category: "product-discovery",
    definition: {
      fa: "الزام اعضای شرکت به استفادهٔ روزمره از محصولی که خودشان می‌سازند تا باگ‌ها، اصطکاک‌های UX و نواقص واقعی را پیش از مشتریان تجربه و برطرف کنند.",
      en: "Having a company's own employees use its product daily to uncover bugs, friction, and missing workflows before customers suffer them.",
    },
    analogy: {
      fa: "سرآشپزی که هر شب از همان غذایی می‌خورد که برای مهمانان رستورانش می‌پزد.",
      en: "Like a chef eating the exact dish served to paying guests every night.",
    },
    inConversation: {
      fa: "«یک هفته Dogfooding نسخهٔ موبایل توسط کل تیم، ۱۲ ایراد ریز اما آزاردهنده را پیش از انتشار عمومی پیدا کرد.»",
      en: "“One week of internal dogfooding caught twelve subtle friction bugs before public launch.”",
    },
    related: ["Beta Launch & Rollout", "Product Discovery", "Incident Postmortem"],
  },
  {
    term: "Beta Launch & Rollout",
    fa: "انتشار بتا و عرضهٔ تدریجی",
    category: "product-discovery",
    definition: {
      fa: "عرضهٔ مرحله‌به‌مرحلهٔ یک محصول یا قابلیت جدید به درصد کوچکی از کاربران (مثلاً ۵٪ ← ۲۰٪ ← ۱۰۰٪) برای رصد پایداری، خطاها و بازخورد پیش از دسترسی همگانی.",
      en: "Releasing a new product or feature progressively to small cohorts (e.g., 5% → 25% → 100%) to validate stability and gather feedback safely.",
    },
    analogy: {
      fa: "مثل افتتاح آزمایشی (Soft Opening) یک رستوران برای دوستان پیش از شب شلوغ افتتاح رسمی.",
      en: "Like a restaurant soft opening for fifty guests before inviting the whole city.",
    },
    inConversation: {
      fa: "«نسخهٔ جدید پرداخت را با Beta Rollout ده درصدی باز کنیم و اگر خطا صفر بود فردا ۱۰۰ درصد شود.»",
      en: "“Let's start with a 10% staged rollout on the new checkout flow before going 100%.”",
    },
    related: ["Dogfooding", "Minimum Viable Product (MVP)", "Activation Rate"],
  },
  {
    term: "Product Sunset",
    fa: "بازنشستگی و خاموش‌سازی محصول",
    category: "product-discovery",
    definition: {
      fa: "فرایند برنامه‌ریزی‌شده، محترمانه و شفاف برای توقف و حذف یک قابلیت کم‌کاربرد یا محصول قدیمی، شامل اطلاع‌رسانی زودهنگام و ابزار خروجی‌گرفتن داده برای کاربران باقی‌مانده.",
      en: "The deliberate, transparent retirement of an underused feature or legacy product—including notice timelines and migration paths—to eliminate maintenance drag.",
    },
    analogy: {
      fa: "مثل هرس‌کردن شاخه‌های خشک درخت تا شیرهٔ گیاه به شاخه‌های بارده و زنده برسد.",
      en: "Like pruning dead branches so a tree channels energy into healthy, fruit-bearing limbs.",
    },
    inConversation: {
      fa: "«نگه‌داشتن ماژولی که کمتر از ۱ درصد کاربر دارد تیم را فلج کرده؛ باید برنامهٔ ۹۰ روزهٔ Product Sunset بنویسیم.»",
      en: "“Less than 1% of accounts use that legacy module—it's time for a respectful 90-day sunset.”",
    },
    related: ["Feature Factory", "Product Roadmap", "Change Management"],
  },
  {
    term: "MoSCoW Method",
    fa: "روش اولویت‌بندی MoSCoW",
    category: "product-discovery",
    definition: {
      fa: "طبقه‌بندی سریع نیازمندی‌های یک نسخه به چهار سبد: Must-have (حتماً)، Should-have (بهتر است باشد)، Could-have (اگر وقت ماند) و Won't-have (فعلاً قطعاً نه).",
      en: "A fast scope-negotiation method sorting requirements into Must-have, Should-have, Could-have, and Won't-have for a given release.",
    },
    analogy: {
      fa: "مثل بستن چمدان سفر با محدودیت وزن: پاسپورت Must-have است و کتاب سوم Could-have.",
      en: "Like packing a carry-on bag: passport is Must-have, extra shoes are Could-have.",
    },
    inConversation: {
      fa: "«مهم‌ترین بخش جلسهٔ MoSCoW توافق صریح روی ستون Won't-have برای این فصل است.»",
      en: "“The hardest and most valuable part of MoSCoW is getting everyone to sign off on Won't-have.”",
    },
    related: ["RICE Prioritization", "Product Requirements Document (PRD)", "Sprint Planning"],
  },
];
