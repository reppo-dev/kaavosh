/**
 * DATA FILE — Business Glossary: Product/SaaS Metrics & Growth Marketing (36 terms).
 * Consumed by: src/data/business/glossary/index.ts
 */
import type { GlossaryTerm } from "../../schema";

export const metricsGrowthTerms: GlossaryTerm[] = [
  {
    term: "Unit Economics",
    fa: "اقتصاد واحد",
    category: "saas-metrics",
    definition: {
      fa: "بررسی سود و زیان در مقیاس «یک واحد پایه» (یک مشتری یا یک سفارش) با مقایسهٔ درآمد خالص طول عمر مشتری (LTV) با هزینهٔ جذب او (CAC) پیش از مقیاس‌دهی کسب‌وکار.",
      en: "Analyzing revenue and direct costs at the level of a single customer or order (chiefly LTV vs CAC) to verify whether growth compounds profit or losses.",
    },
    analogy: {
      fa: "اگر روی هر لیوان لیموناد ۲ هزار تومان ضرر کنی، فروختن یک میلیون لیوان فقط تو را سریع‌تر ورشکست می‌کند.",
      en: "Losing 20 cents on every cup of lemonade means selling a million cups just bankrupts you faster.",
    },
    inConversation: {
      fa: "«قبل از دوبرابرکردن بودجهٔ تبلیغات باید ببینیم اقتصاد واحد روی هر سفارش به حاشیهٔ سود مثبت رسیده یا نه.»",
      en: "“Before doubling paid spend, prove our unit economics work cleanly on a single customer.”",
    },
    related: ["Lifetime Value (LTV)", "Customer Acquisition Cost (CAC)", "CAC Payback Period"],
  },
  {
    term: "Customer Acquisition Cost (CAC)",
    fa: "هزینهٔ جذب مشتری (CAC)",
    category: "saas-metrics",
    definition: {
      fa: "کل هزینه‌های بازاریابی و فروش (تبلیغات، حقوق تیم فروش، ابزارها و آژانس‌ها) در یک دوره تقسیم بر تعداد مشتریان پولی جدیدی که در همان دوره جذب شده‌اند.",
      en: "Total fully loaded sales and marketing expenses over a period divided by the number of new paying customers acquired in that period.",
    },
    analogy: {
      fa: "اگر ۵۰ میلیون تومان تبلیغات و حقوق فروشنده خرج کنی و ۲۵ مشتری جدید بگیری، CAC هر مشتری ۲ میلیون تومان است.",
      en: "Spending $50,000 on marketing and sales to sign 25 customers equals a $2,000 CAC.",
    },
    inConversation: {
      fa: "«CAC ترکیبی (Blended) را با CAC پولی قاطی نکن؛ کانال تبلیغاتی باید جداگانه سودده باشد.»",
      en: "“Separate Paid CAC from Blended CAC so organic word-of-mouth doesn't mask an unprofitable ad channel.”",
    },
    related: ["Unit Economics", "Lifetime Value (LTV)", "CAC Payback Period"],
  },
  {
    term: "Lifetime Value (LTV)",
    fa: "ارزش طول عمر مشتری (LTV)",
    category: "saas-metrics",
    definition: {
      fa: "مجموع سود ناخالصی که یک مشتری به‌طور میانگین در کل مدت رابطه‌اش با کسب‌وکار ایجاد می‌کند (در SaaS معمولاً: `(ARPU × Gross Margin) ÷ Churn Rate`).",
      en: "The total gross-margin profit an average customer generates over their entire relationship with your business—commonly (ARPU × Gross Margin) ÷ Churn.",
    },
    analogy: {
      fa: "مشتری کافه فقط یک فنجان امروز نیست؛ اگر دو سال هفته‌ای سه بار بیاید، ارزش طول عمرش ده‌ها برابر خرید اول است.",
      en: "A regular café guest isn't one $5 latte—over two years of weekly visits, their LTV is over $1,000.",
    },
    inConversation: {
      fa: "«قانون سرانگشتی سالم در SaaS این است که نسبت LTV به CAC دست‌کم ۳ به ۱ باشد.»",
      en: "“A healthy SaaS benchmark is an LTV:CAC ratio of at least 3:1 using gross-margin LTV.”",
    },
    related: ["Unit Economics", "Churn Rate", "Gross Margin (SaaS)"],
  },
  {
    term: "CAC Payback Period",
    fa: "دورهٔ بازگشت هزینهٔ جذب",
    category: "saas-metrics",
    definition: {
      fa: "تعداد ماه‌هایی که طول می‌کشد تا سود ناخالص دریافتی از یک مشتری جدید، هزینهٔ جذب اولیه‌اش (CAC) را کاملاً جبران کند و مشتری وارد سود خالص شود.",
      en: "The number of months of gross-margin revenue needed from a new customer to recover their initial acquisition cost (CAC).",
    },
    analogy: {
      fa: "مثل اجارهٔ مغازه و دکوراسیون اولیه: چند ماه فروش طول می‌کشد تا پول پیش‌خرج‌شده به جیب برگردد؟",
      en: "How many monthly rent checks it takes before a newly renovated apartment pays back its remodel cost.",
    },
    inConversation: {
      fa: "«حتی اگر LTV بالا باشد، دورهٔ بازگشت CAC بالای ۱۸ ماه جریان نقدی استارتاپ را خفه می‌کند.»",
      en: "“Even with high LTV, an 18-month CAC payback period starves an early-stage startup of cash.”",
    },
    related: ["Customer Acquisition Cost (CAC)", "Unit Economics", "Runway & Burn Rate"],
  },
  {
    term: "Churn Rate",
    fa: "نرخ ریزش مشتری",
    category: "saas-metrics",
    definition: {
      fa: "درصد مشتریان یا درآمد تکرارشونده‌ای که در یک بازهٔ مشخص (ماهانه یا سالانه) اشتراک خود را لغو می‌کنند یا تمدید نمی‌کنند. تفاوت میان «ریزش تعداد مشتری» و «ریزش درآمد» حیاتی است.",
      en: "The percentage of customers (Logo Churn) or recurring revenue (Revenue Churn) lost during a specific period through cancellations or downgrades.",
    },
    analogy: {
      fa: "مثل سوراخ کف سطل آب: با ۵ درصد ریزش ماهانه، ظرف یک سال نزدیک به نیمی از کل مشتریان امروزت را از دست می‌دهی.",
      en: "Like a hole in a bucket: 5% monthly churn wipes out nearly half your customer base in a single year.",
    },
    inConversation: {
      fa: "«کاهش ریزش ماهانه از ۴٪ به ۲٪ ارزش شرکت را بیش از دوبرابر کردن بودجهٔ تبلیغات بالا می‌برد.»",
      en: "“Cutting monthly churn from 4% to 2% doubles LTV without spending a dollar more on ads.”",
    },
    related: ["Retention Curve", "Net Revenue Retention (NRR)", "Lifetime Value (LTV)"],
  },
  {
    term: "Net Revenue Retention (NRR)",
    fa: "نرخ نگهداشت خالص درآمد (NRR)",
    category: "saas-metrics",
    definition: {
      fa: "درصد درآمد باقی‌مانده از مشتریان سال گذشته پس از کسر ریزش و کاهش پلن و افزودن درآمد ارتقا (Expansion). اگر NRR بالای ۱۰۰٪ باشد، شرکت حتی بدون جذب مشتری جدید هم رشد می‌کند.",
      en: "The percentage of recurring revenue retained from an existing cohort after accounting for churn, contractions, and expansion upgrades—over 100% means built-in growth.",
    },
    analogy: {
      fa: "مثل باغی که حتی اگر نهال جدیدی نکاشی، درخت‌های فعلی سال‌به‌سال میوهٔ بیشتری از ریزش شاخه‌ها می‌دهند.",
      en: "An orchard where existing trees grow more fruit each year than the few trees lost to frost.",
    },
    inConversation: {
      fa: "«بهترین شرکت‌های SaaS سازمانی NRR بالای ۱۲۰ درصد دارند چون تیم‌ها هر سال صندلی و مصرفشان را زیاد می‌کنند.»",
      en: "“Top B2B SaaS leaders post 120%+ NRR because accounts expand seats and usage every year.”",
    },
    related: ["Churn Rate", "Land and Expand", "Annual Recurring Revenue (ARR)"],
  },
  {
    term: "Annual Recurring Revenue (ARR)",
    fa: "درآمد تکرارشوندهٔ سالانه (ARR)",
    category: "saas-metrics",
    definition: {
      fa: "ارزش سالانه‌شدهٔ تمام قراردادهای اشتراکی فعال در لحظهٔ کنونی (بدون درآمدهای یک‌باره مثل راه‌اندازی یا مشاوره)، که شاخص اصلی سنجش مقیاس کسب‌وکارهای اشتراکی است.",
      en: "The annualized value of active recurring subscription contracts—excluding one-time setup or consulting fees—used to measure SaaS scale.",
    },
    analogy: {
      fa: "تفاوت درآمد اجارهٔ ثابت ماهانهٔ آپارتمان (تکرارشونده) با فروش یک‌بارهٔ مبلمان دست‌دوم.",
      en: "Predictable annual lease rent versus selling furniture once—markets prize recurring durability.",
    },
    inConversation: {
      fa: "«درآمد پروژهٔ سفارشی را وارد ARR نکن؛ فقط اشتراک‌های قابل‌تمدید جزو ARR محسوب می‌شوند.»",
      en: "“Exclude one-off implementation fees from ARR—only contracted recurring subscriptions count.”",
    },
    related: ["Monthly Recurring Revenue (MRR)", "Net Revenue Retention (NRR)", "Rule of 40"],
  },
  {
    term: "Monthly Recurring Revenue (MRR)",
    fa: "درآمد تکرارشوندهٔ ماهانه (MRR)",
    category: "saas-metrics",
    definition: {
      fa: "مجموع درآمد اشتراکی قابل‌پیش‌بینی در هر ماه که معمولاً به چهار جزء تفکیک می‌شود: MRR جدید، MRR ارتقا (Expansion)، MRR کاهش پلن و MRR ریزش‌شده.",
      en: "Normalized predictable monthly subscription revenue, typically decomposed into New, Expansion, Contraction, and Churned MRR.",
    },
    analogy: {
      fa: "مثل ضربان نبض ماهانهٔ کسب‌وکار اشتراکی که فوری نشان می‌دهد آیا رشد از جذب جدید است یا ارتقای مشتریان فعلی.",
      en: "The monthly heartbeat of a subscription business, separating healthy expansion from leaky churn.",
    },
    inConversation: {
      fa: "«به‌جای دیدن عدد کل MRR، نمودار آبشاری New در برابر Churned MRR را در جلسهٔ هفتگی بررسی کنیم.»",
      en: "“Break MRR into New, Expansion, and Churn movements so hidden leakage can't hide behind top-line growth.”",
    },
    related: ["Annual Recurring Revenue (ARR)", "ARPU / ARPA", "Churn Rate"],
  },
  {
    term: "ARPU / ARPA",
    fa: "میانگین درآمد به ازای هر کاربر/حساب",
    category: "saas-metrics",
    definition: {
      fa: "کل درآمد تکرارشوندهٔ ماهانه تقسیم بر تعداد کل کاربران فعال (ARPU) یا تعداد شرکت‌ها/حساب‌های پولی (ARPA)، که نشان می‌دهد مدل قیمت‌گذاری شما به سمت بازار کوچک است یا سازمانی.",
      en: "Average Revenue Per User (ARPU) or Per Account (ARPA)—MRR divided by active paying customers—revealing pricing power and segment mix.",
    },
    analogy: {
      fa: "میانگین مبلغ فاکتور هر میز در رستوران در یک ماه.",
      en: "The average monthly check per table in a restaurant.",
    },
    inConversation: {
      fa: "«با معرفی پلن تیمی، ARPA ما ظرف دو فصل از ۳۹ دلار به ۱۱۵ دلار جهش کرد.»",
      en: "“Launching our Team tier lifted ARPA from $39 to $115 in two quarters.”",
    },
    related: ["Monthly Recurring Revenue (MRR)", "Lifetime Value (LTV)", "Tiered Pricing"],
  },
  {
    term: "Cohort Analysis",
    fa: "تحلیل هم‌گروهی (کوهورت)",
    category: "saas-metrics",
    definition: {
      fa: "دسته‌بندی کاربران بر اساس یک ویژگی مشترک (معمولاً هفته یا ماه ثبت‌نام) و رصد رفتار آن‌ها در طول زمان تا ببینیم آیا تغییرات اخیر محصول واقعاً ماندگاری را بهتر کرده یا نه.",
      en: "Grouping users by a shared starting point—such as signup month—and tracking their behavior over time so new growth never masks deteriorating retention.",
    },
    analogy: {
      fa: "مثل مقایسهٔ ورودی‌های مهر ۱۴۰۲ با مهر ۱۴۰۳ دانشگاه به‌جای قاطی‌کردن معدل همهٔ دانشجویان.",
      en: "Comparing the Class of 2024 against the Class of 2025 separately instead of lumping every student into one muddy average.",
    },
    inConversation: {
      fa: "«میانگین کل گول‌زننده است؛ تحلیل کوهورت نشان داد ماندگاری ماه اول ورودی‌های بعد از آنبوردینگ جدید ۱۲٪ بالا رفته.»",
      en: "“Cohort analysis proved the new onboarding lifted Month-1 retention by 12 points for April signups.”",
    },
    related: ["Retention Curve", "Churn Rate", "Activation Rate"],
  },
  {
    term: "Retention Curve",
    fa: "منحنی نگهداشت (ماندگاری)",
    category: "saas-metrics",
    definition: {
      fa: "نمودار درصد کاربرانی که در روزها یا ماه‌های پس از ثبت‌نام همچنان فعال‌اند. اگر منحنی روی عدد مثبتی صاف شود (Flatten)، نشانهٔ تناسب محصول و بازار است؛ اگر به صفر برود، سطل سوراخ است.",
      en: "A plot of the share of a user cohort remaining active over time; flattening above zero signals durable PMF, while sloping toward zero reveals a leaky bucket.",
    },
    analogy: {
      fa: "مثل هواپیمایی که پس از اوج‌گیری اولیه باید در ارتفاع پایدار افقی پرواز کند، نه اینکه پیوسته سقوط کند.",
      en: "A healthy retention curve levels off into a flat cruise altitude rather than nose-diving into zero.",
    },
    inConversation: {
      fa: "«منحنی نگهداشت ما در روز نودم روی ۳۲ درصد صاف شده—و در پلن تیمی حتی حالت لبخند (Smiling) پیدا کرده.»",
      en: "“Our cohort retention curve flattens at 32% by Day 90 and even smiles upward via resurrections.”",
    },
    related: ["Cohort Analysis", "Product-Market Fit (PMF)", "Churn Rate"],
  },
  {
    term: "DAU / MAU Stickiness",
    fa: "چسبندگی محصول (نسبت DAU به MAU)",
    category: "saas-metrics",
    definition: {
      fa: "نسبت کاربران فعال روزانه (DAU) به کاربران فعال ماهانه (MAU) که نشان می‌دهد محصول چقدر به عادت روزمره تبدیل شده است (مثلاً ۵۰٪ یعنی کاربر میانگین ۱۵ روز در ماه برمی‌گردد).",
      en: "Daily Active Users divided by Monthly Active Users, quantifying habit frequency (50% means users return roughly 15 days every month).",
    },
    analogy: {
      fa: "مسواک و پیام‌رسان چسبندگی روزانه دارند، اما رزرو بلیت هواپیما ذاتاً فصلی است؛ پس چسبندگی باید متناسب با ماهیت کار باشد.",
      en: "Messaging apps expect daily stickiness; tax software doesn't—always judge DAU/MAU against natural usage cadence.",
    },
    inConversation: {
      fa: "«چسبندگی DAU/MAU ابزار مدیریت کار ما از ۲۰٪ به ۴۲٪ رسید وقتی یادآورهای هوشمند را اضافه کردیم.»",
      en: "“Our DAU/MAU stickiness climbed from 20% to 42% once daily standup digests shipped.”",
    },
    related: ["Retention Curve", "North Star Metric", "Activation Rate"],
  },
  {
    term: "Activation Rate",
    fa: "نرخ فعال‌سازی (لحظهٔ آها)",
    category: "saas-metrics",
    definition: {
      fa: "درصد کاربران تازه‌ثبت‌نام‌کرده‌ای که نخستین اقدام ارزشمند کلیدی محصول (Aha Moment) را کامل می‌کنند—اقدامی که همبستگی شدیدی با ماندگاری بلندمدت دارد.",
      en: "The percentage of new signups who complete the core 'Aha Moment' milestone that strongly predicts long-term retention.",
    },
    analogy: {
      fa: "رفتن به باشگاه ورزشی صرفاً ثبت‌نام است؛ کامل‌کردن اولین جلسهٔ تمرین با مربی، فعال‌سازی واقعی است.",
      en: "Downloading a running app is signup; logging your first completed 3 km run is activation.",
    },
    inConversation: {
      fa: "«در اسلک فعال‌سازی یعنی ارسال ۲۰۰۰ پیام تیمی؛ در محصول ما یعنی ساختن اولین گزارش و اشتراک‌گذاری آن.»",
      en: "“Our activation milestone is creating and sharing one live dashboard within 48 hours of signup.”",
    },
    related: ["Time to Value (TTV)", "AARRR Pirate Metrics", "Cohort Analysis"],
  },
  {
    term: "Time to Value (TTV)",
    fa: "زمان رسیدن به نخستین ارزش",
    category: "saas-metrics",
    definition: {
      fa: "مدت‌زمانی که از لحظهٔ ثبت‌نام یا خرید مشتری تا تجربهٔ نخستین منفعت ملموس از محصول طول می‌کشد؛ هرچه کوتاه‌تر باشد، نرخ ریزش اولیه کمتر است.",
      en: "The elapsed time between a customer's signup and the moment they experience tangible value—shorter TTV dramatically lifts conversion and retention.",
    },
    analogy: {
      fa: "اگر خریدار مبل مجبور باشد ۳ ساعت پیچ‌های نامشخص ببندد پشیمان می‌شود؛ اما اگر در ۵ دقیقه آماده شود عاشقش می‌شود.",
      en: "If a new user spends 45 minutes configuring blank settings before seeing a result, half will never return.",
    },
    inConversation: {
      fa: "«با قرار دادن قالب‌های آماده در صفحهٔ اول، Time to Value را از دو روز به چهار دقیقه رساندیم.»",
      en: "“Pre-populated templates cut our Time to Value from two days down to four minutes.”",
    },
    related: ["Activation Rate", "Product-Led Growth (PLG)", "Onboarding Ramp Time"],
  },
  {
    term: "Magic Number (SaaS)",
    fa: "عدد جادویی بهره‌وری فروش (SaaS)",
    category: "saas-metrics",
    definition: {
      fa: "شاخص کارایی موتور فروش در SaaS: رشد درآمد اشتراکی این فصل (ضربدر ۴ برای سالانه‌شدن) تقسیم بر هزینهٔ بازاریابی و فروش فصل قبل. عدد بالای ۰٫۷۵ نشانهٔ آمادگی برای افزایش بودجهٔ فروش است.",
      en: "A SaaS sales-efficiency ratio: (Quarterly Net New ARR) ÷ Prior Quarter Sales & Marketing Spend; above 0.75 signals efficient go-to-market scaling.",
    },
    spotlight: "niche",
    analogy: {
      fa: "نشان می‌دهد به ازای هر یک دلار بنزین بازاریابی در فصل گذشته، موتور فروش چند دلار درآمد سالانهٔ تازه تولید کرده است.",
      en: "Measures how many dollars of new annual recurring revenue each dollar of last quarter's sales fuel generated.",
    },
    inConversation: {
      fa: "«عدد جادویی ما روی ۰٫۹۵ تثبیت شده؛ یعنی وقت استخدام دو فروشندهٔ جدید رسیده است.»",
      en: "“Our SaaS Magic Number hit 0.95, giving us green light to expand the AE team.”",
    },
    related: ["CAC Payback Period", "Rule of 40", "Annual Recurring Revenue (ARR)"],
  },
  {
    term: "Rule of 40",
    fa: "قانون ۴۰ (تعادل رشد و سودآوری)",
    category: "saas-metrics",
    definition: {
      fa: "معیار سلامت شرکت‌های نرم‌افزاری بالغ‌تر: جمع «نرخ رشد سالانهٔ درآمد (٪)» و «حاشیهٔ سود یا جریان نقدی آزاد (٪)» باید دست‌کم برابر یا بیشتر از ۴۰ درصد باشد.",
      en: "A benchmark for mature SaaS health stating that Annual Revenue Growth Rate (%) plus Free Cash Flow Margin (%) should equal or exceed 40%.",
    },
    spotlight: "niche",
    analogy: {
      fa: "می‌توانی با سرعت بالا بدوی و نفس‌نفس بزنی (۶۰٪ رشد و ۲۰٪- سود) یا آرام‌تر و سودده (۲۰٪ رشد و ۲۰٪ سود)—مهم جمع متعادل ۴۰ است.",
      en: "You can sprint fast while burning modestly (+60% growth, -20% margin) or cruise profitably (+20%, +20%)—the sum tells the story.",
    },
    inConversation: {
      fa: "«بازار سرمایه امروز فقط به رشد کور امتیاز نمی‌دهد؛ شرکت‌های بالای قانون ۴۰ ضرایب ارزش‌گذاری بسیار بالاتری می‌گیرند.»",
      en: "“Public markets reward Rule of 40 discipline far more than unprofitable hypergrowth.”",
    },
    related: ["Burn Multiple", "Annual Recurring Revenue (ARR)", "Gross Margin (SaaS)"],
  },
  {
    term: "Burn Multiple",
    fa: "ضریب سوخت نقدی (Burn Multiple)",
    category: "saas-metrics",
    definition: {
      fa: "نسبت «خالص پول سوزانده‌شده در یک دوره» به «خالص ARR جدید ایجادشده در همان دوره»؛ عدد زیر ۱٫۵ عالی و بالای ۳ هشدار ناکارآمدی شدید است.",
      en: "Net Cash Burned divided by Net New ARR added in a period—measuring capital efficiency across the entire company (under 1.5x is strong).",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل مصرف بنزین خودرو در هر صد کیلومتر: برای ساختن هر یک میلیون تومان درآمد سالانه، چقدر پول نقد سوزاندی؟",
      en: "Like fuel economy for startups: how many dollars of cash did you burn to generate $1 of new ARR?",
    },
    inConversation: {
      fa: "«وقتی ضریب سوخت نقدی از ۲٫۸ به ۱٫۲ رسید، راند سری A را بدون فشار زمانی بستیم.»",
      en: "“Bringing our Burn Multiple from 2.8x down to 1.2x made our Series A straightforward.”",
    },
    related: ["Runway & Burn Rate", "Rule of 40", "Magic Number (SaaS)"],
  },
  {
    term: "Gross Margin (SaaS)",
    fa: "حاشیهٔ سود ناخالص (SaaS)",
    category: "saas-metrics",
    definition: {
      fa: "درصد درآمدی که پس از کسر هزینه‌های مستقیم تحویل سرویس (سرور، API هوش مصنوعی، پشتیبانی مستقیم و کارمزد پرداخت) باقی می‌ماند. در SaaS سالم معمولاً ۷۰ تا ۸۵ درصد است.",
      en: "Percentage of revenue left after subtracting direct delivery costs (cloud hosting, AI inference, payment fees, direct support)—typically 70–85% in healthy SaaS.",
    },
    analogy: {
      fa: "درآمد فروش منهای هزینهٔ مستقیم مواد اولیه و پخت؛ قبل از پرداخت اجارهٔ دفتر و بازاریابی.",
      en: "Menu price minus ingredients and kitchen utilities, before paying marketing or headquarters rent.",
    },
    inConversation: {
      fa: "«مصرف بی‌رویهٔ مدل‌های سنگین AI حاشیهٔ سود ناخالص ما را از ۷۸٪ به ۵۲٪ آورد تا وقتی کش‌کردن را اضافه کردیم.»",
      en: "“Unoptimized AI inference dragged our gross margin down to 52% until we added response caching.”",
    },
    related: ["Unit Economics", "Lifetime Value (LTV)", "Margin vs Markup"],
  },
  {
    term: "Growth Loop",
    fa: "حلقهٔ رشد (خوشه‌ای و مرکب)",
    category: "growth-marketing",
    definition: {
      fa: "سیستمی بسته و خودتکرارشونده که در آن خروجی اقدام یک کاربر (مثل اشتراک‌گذاری فایل، تولید صفحهٔ عمومی یا دعوت همکار) مستقیماً ورودی جذب کاربر جدید را می‌سازد.",
      en: "A closed compounding system where one user's output—such as shared docs, public templates, or invites—directly feeds new user acquisition.",
    },
    analogy: {
      fa: "قیف خطی مثل ریختن آب با سطل است؛ حلقهٔ رشد مثل گلولهٔ برفی است که با غلتیدن خودش بزرگ‌تر می‌شود.",
      en: "A funnel requires constant pouring at the top; a growth loop rolls downhill like a snowball compounding itself.",
    },
    inConversation: {
      fa: "«پینترست و فیگما به‌جای وابستگی محض به تبلیغ، روی حلقه‌های رشد محتوایی و همکاری تیمی رشد کردند.»",
      en: "“Figma and Pinterest built compounding growth loops instead of relying solely on paid funnels.”",
    },
    related: ["Conversion Funnel", "Flywheel Effect", "Referral Loop"],
  },
  {
    term: "AARRR Pirate Metrics",
    fa: "چارچوب شاخص‌های دزدان دریایی (AARRR)",
    category: "growth-marketing",
    definition: {
      fa: "پنج مرحلهٔ چرخهٔ عمر مشتری معرفی‌شده توسط دیو مک‌کلور: جذب (Acquisition)، فعال‌سازی (Activation)، نگهداشت (Retention)، ارجاع (Referral) و درآمدزایی (Revenue).",
      en: "Dave McClure's five-stage startup growth framework tracking Acquisition, Activation, Retention, Referral, and Revenue.",
    },
    analogy: {
      fa: "مثل بررسی پنج ایستگاه خط تولید فروش تا دقیقاً ببینی مشتری در کدام ایستگاه ریزش می‌کند.",
      en: "Five diagnostic checkpoints revealing exactly where prospective customers drop off.",
    },
    inConversation: {
      fa: "«در چارچوب AARRR مشکل ما جذب نیست؛ ۷۰ درصد ثبت‌نامی‌ها قبل از مرحلهٔ Activation می‌روند.»",
      en: "“Looking at AARRR, our leak isn't acquisition—it's Activation.”",
    },
    related: ["Conversion Funnel", "Activation Rate", "Retention Curve"],
  },
  {
    term: "Conversion Funnel",
    fa: "قیف تبدیل",
    category: "growth-marketing",
    definition: {
      fa: "مدل خطی مراحلی که بازدیدکننده از اولین آشنایی تا خرید نهایی طی می‌کند (بازدید ← ثبت‌نام ← تست ← پرداخت) و نرخ ریزش در هر گام را اندازه‌گیری می‌کند.",
      en: "A linear step-by-step model tracking how visitors narrow down from initial awareness through signup and trial to paid conversion.",
    },
    analogy: {
      fa: "مثل قیف واقعی: دهانهٔ بالا پهن است و هرچه به پایین می‌رویم درصد کمتری به مرحلهٔ بعد می‌رسند.",
      en: "Wide at the top with visitors, narrower at every friction step until paying buyers emerge at the bottom.",
    },
    inConversation: {
      fa: "«رفع یک مانع کوچک در مرحلهٔ پرداخت قیف تبدیل، درآمد ماهانه را ۱۸ درصد بدون افزایش ترافیک بالا برد.»",
      en: "“Removing one checkout form step lifted funnel conversion by 18% with zero extra traffic.”",
    },
    related: ["Growth Loop", "AARRR Pirate Metrics", "Landing Page Optimization"],
  },
  {
    term: "Positioning",
    fa: "جایگاه‌یابی در بازار",
    category: "growth-marketing",
    definition: {
      fa: "تعیین آگاهانهٔ اینکه محصول شما در ذهن مشتری هدف «چیست»، «برای چه کسی بهترین است» و «در مقایسه با چه جایگزینی» ارزش متمایز دارد—پیش‌نیاز هر پیام بازاریابی.",
      en: "April Dunford's discipline of deliberately defining what your product is, who it's best for, and why it wins against the customer's real alternative.",
    },
    analogy: {
      fa: "اگر یک خوراکی جدید را «کیک» معرفی کنی با قنادی مقایسه می‌شود؛ اگر «میان وعدهٔ پروتئینی ورزشی» بنامی، مشتری و قیمتش کاملاً عوض می‌شود.",
      en: "Calling a product a 'database' vs a 'collaborative workspace' completely changes who buys it and what they pay.",
    },
    inConversation: {
      fa: "«قبل از استخدام کپی‌رایتر باید جایگاه‌یابی محصول را شفاف کنیم تا پیام‌ها ضدونقیض نشوند.»",
      en: "“Fix positioning before rewriting copy—messaging falls flat when the category frame is fuzzy.”",
    },
    related: ["Value Proposition", "Ideal Customer Profile (ICP)", "Category Design"],
  },
  {
    term: "Ideal Customer Profile (ICP)",
    fa: "پروفایل مشتری ایده‌آل (ICP)",
    category: "growth-marketing",
    definition: {
      fa: "توصیف دقیق و داده‌محور نوع شرکت یا مشتری‌ای که بیشترین درد را دارد، سریع‌ترین ارزش را از محصول شما می‌گیرد، طولانی‌ترین ماندگاری را دارد و کمترین هزینهٔ پشتیبانی را تحمیل می‌کند.",
      en: "A sharp definition of the exact customer or company archetype that derives maximum value, converts fastest, retains longest, and refers peers.",
    },
    analogy: {
      fa: "تیراندازی به مرکز یک هدف مشخص به‌جای پاشیدن تیر به کل دشت به امید برخورد تصادفی.",
      en: "Aiming a laser at the exact companies bleeding from the problem instead of spraying ads at everyone.",
    },
    inConversation: {
      fa: "«وقتی فروش را روی ICP مشخص (شرکت‌های ۵۰ تا ۲۰۰ نفره) متمرکز کردیم، نرخ بستن قرارداد دو برابر شد.»",
      en: "“Narrowing outbound strictly to our ICP doubled close rates and cut support tickets in half.”",
    },
    related: ["Positioning", "Customer Segmentation", "Go-to-Market (GTM)"],
  },
  {
    term: "Brand Equity",
    fa: "ارزش ویژهٔ برند",
    category: "growth-marketing",
    definition: {
      fa: "ارزش اقتصادی و اعتماد انباشته‌ای که یک نام تجاری در ذهن بازار می‌سازد و باعث می‌شود مشتری حاضر باشد قیمت بالاتری بپردازد یا در برابر رقیب ارزان‌تر وفادار بماند.",
      en: "The commercial premium and trust accumulated in a brand name that lets it command higher prices, lower CAC, and stronger loyalty.",
    },
    analogy: {
      fa: "تفاوت قیمتی که مردم برای یک کتانی با لوگوی معتبر می‌پردازند در مقایسه با همان کیفیت بدون نام.",
      en: "Why shoppers gladly pay more and wait in line for a trusted label over an identical unbranded item.",
    },
    inConversation: {
      fa: "«تخفیف‌های دائمی ۷۰ درصدی در کوتاه‌مدت فروش می‌آورد اما در بلندمدت ارزش ویژهٔ برند را نابود می‌کند.»",
      en: "“Perpetual 70% flash sales spike revenue today while quietly eroding brand equity.”",
    },
    related: ["Competitive Moat", "Positioning", "Discounting Discipline"],
  },
  {
    term: "Organic vs Paid Acquisition",
    fa: "جذب ارگانیک در برابر جذب پولی",
    category: "growth-marketing",
    definition: {
      fa: "تفاوت میان جذب کاربر بدون پرداخت مستقیم به ازای کلیک (مثل سئو، محتوا، معرفی دهان‌به‌دهان و محصول) و جذب از طریق بودجهٔ تبلیغات (گوگل‌ادز، متا، اسپانسری) که با قطع بودجه متوقف می‌شود.",
      en: "Acquiring users via compounding owned/earned channels (SEO, word of mouth, product sharing) versus renting attention via paid ads that stop the moment spend pauses.",
    },
    analogy: {
      fa: "جذب پولی مثل اجارهٔ بیلبورد است؛ جذب ارگانیک مثل ساختن مغازه روی ملک شخصی در خیابان اصلی.",
      en: "Paid ads rent traffic like a billboard; organic channels build equity you keep owning.",
    },
    inConversation: {
      fa: "«از جذب پولی برای تست سریع پیام استفاده می‌کنیم و هم‌زمان روی سئو و محتوای ارگانیک برای کاهش CAC سرمایه‌گذاری می‌کنیم.»",
      en: "“Use paid ads to test messaging fast while investing in organic SEO to bring blended CAC down.”",
    },
    related: ["Customer Acquisition Cost (CAC)", "Search Engine Optimization (SEO)", "Content Moat"],
  },
  {
    term: "Search Engine Optimization (SEO)",
    fa: "بهینه‌سازی برای موتور جست‌وجو (سئو)",
    category: "growth-marketing",
    definition: {
      fa: "مجموعهٔ اقدامات فنی، ساختاری و محتوایی برای آنکه صفحات وب‌سایت شما هنگام جست‌وجوی نیاز واقعی کاربر در گوگل، به‌صورت ارگانیک در نتایج برتر نمایش داده شوند.",
      en: "Structuring technical performance, authority, and genuinely helpful content so pages rank organically when customers actively search for solutions.",
    },
    analogy: {
      fa: "مثل چیدن تابلوی روشن و فهرست دقیق در کتابخانه تا کتابدار دقیقاً کتاب شما را به مراجعه‌کننده معرفی کند.",
      en: "Making your answer the clearest, fastest, most trustworthy book on the shelf so the librarian recommends it first.",
    },
    inConversation: {
      fa: "«بهترین استراتژی سئو، نوشتن راهنماهای عمیق برای سوالاتی است که مشتری دقیقاً پیش از خرید می‌پرسد.»",
      en: "“High-intent SEO targets the exact comparison and problem queries buyers search right before purchasing.”",
    },
    related: ["Organic vs Paid Acquisition", "Content Moat", "Growth Loop"],
  },
  {
    term: "Viral Coefficient (K-Factor)",
    fa: "ضریب ویروسی (K-Factor)",
    category: "growth-marketing",
    definition: {
      fa: "میانگین تعداد کاربران جدیدی که هر کاربر فعلی از طریق دعوت یا اشتراک‌گذاری وارد محصول می‌کند (`تعداد دعوت × نرخ تبدیل دعوت`). اگر `K > 1` باشد، رشد نمایی و خودکار می‌شود.",
      en: "The average number of new users each existing user brings in (Invites Sent × Conversion Rate); a K-factor above 1.0 drives exponential self-sustaining growth.",
    },
    spotlight: "niche",
    analogy: {
      fa: "مثل عدد تکثیر در اپیدمیولوژی: اگر هر نفر بیش از یک نفر جدید را بیاورد، موج رشد بدون تبلیغات منفجر می‌شود.",
      en: "Like an epidemic reproduction number: above 1.0, each wave triggers an even larger wave automatically.",
    },
    inConversation: {
      fa: "«حتی K-Factor برابر ۰٫۴ هم فوق‌العاده است چون به‌طور مؤثر هزینهٔ جذب پولی ما را ۴۰ درصد ارزان‌تر می‌کند.»",
      en: "“Even a 0.4 K-factor is huge—it amplifies every paid signup by 1.67x through secondary referrals.”",
    },
    related: ["Referral Loop", "Growth Loop", "Customer Acquisition Cost (CAC)"],
  },
  {
    term: "Attribution Modeling",
    fa: "مدل‌سازی انتساب کانال فروش",
    category: "growth-marketing",
    definition: {
      fa: "روشی برای تخصیص اعتبار یک خرید به نقاط تماس مختلف مشتری (اولین کلیک، آخرین کلیک، چندلمسی یا آزمایش افزایش واقعی) تا بدانیم کدام کمپین واقعاً فروش ساخته است.",
      en: "Assigning conversion credit across marketing touchpoints (first-touch, last-touch, multi-touch, or incrementality tests) to allocate budget accurately.",
    },
    spotlight: "niche",
    analogy: {
      fa: "در فوتبال اگر فقط به زنندهٔ گل امتیاز بدهی، ارزش پاسور و دروازه‌بان را نادیده می‌گیری؛ انتساب آخر-کلیک همین خطا را دارد.",
      en: "Last-click attribution credits only the striker who tapped the ball in and ignores the midfielders who built the play.",
    },
    inConversation: {
      fa: "«پادکست‌ها در انتساب آخرین کلیک کم‌اثر دیده می‌شوند اما در نظرسنجی پس از خرید و Dark Social بیشترین سهم را دارند.»",
      en: "“Podcast ads look invisible in last-click attribution yet dominate post-purchase 'how did you hear about us' answers.”",
    },
    related: ["Dark Social", "Organic vs Paid Acquisition", "Conversion Funnel"],
  },
  {
    term: "Customer Segmentation",
    fa: "بخش‌بندی مشتریان",
    category: "growth-marketing",
    definition: {
      fa: "تقسیم بازار به گروه‌های متمایز بر اساس نیاز، رفتار، اندازهٔ شرکت یا توان پرداخت تا پیام، محصول و قیمت هر گروه دقیق و اثرگذار باشد.",
      en: "Dividing a broad market into distinct groups by needs, behaviors, company size, or willingness to pay so offers and messaging resonate.",
    },
    analogy: {
      fa: "مثل طراحی منوی جداگانه برای ورزشکاران، گیاه‌خواران و خانواده‌ها به‌جای پختن یک غذای یکسان برای همه.",
      en: "Tailoring separate menus for students, families, and corporate catering instead of one generic platter.",
    },
    inConversation: {
      fa: "«بخش‌بندی بر اساس «نیاز و رفتار استفاده» خیلی مؤثرتر از بخش‌بندی صرفاً سنی و جغرافیایی است.»",
      en: "“Behavioral segmentation around jobs-to-be-done beats demographic buckets every time.”",
    },
    related: ["Ideal Customer Profile (ICP)", "Positioning", "Price Discrimination"],
  },
  {
    term: "Category Design",
    fa: "طراحی دسته‌بندی بازار جدید",
    category: "growth-marketing",
    definition: {
      fa: "استراتژی نام‌گذاری و تعریف یک مشکل و طبقهٔ محصول کاملاً جدید در ذهن بازار (مثل «مدیریت ارتباط با مشتری ابری» توسط Salesforce) تا خودتان استاندارد طلایی آن دسته شوید.",
      en: "Naming and framing a brand-new problem space and market category so your company defines the rules and captures the majority of category value.",
    },
    spotlight: "niche",
    analogy: {
      fa: "به‌جای جنگیدن برای عنوان «بهترین اسب سریع»، دسته‌بندی «اتومبیل» را تعریف کنی.",
      en: "Instead of competing as a 'better spreadsheet', naming and owning 'Collaborative Work OS'.",
    },
    inConversation: {
      fa: "«طراحی دستهٔ جدید پرریسک و زمان‌بر است؛ فقط وقتی جواب می‌دهد که بازار واقعاً آمادهٔ زبان تازه باشد.»",
      en: "“Category design requires patience and education—only attempt it when existing labels trap you in the wrong comparison.”",
    },
    related: ["Positioning", "Blue Ocean Strategy", "Brand Equity"],
  },
  {
    term: "Landing Page Optimization",
    fa: "بهینه‌سازی صفحهٔ فرود (CRO)",
    category: "growth-marketing",
    definition: {
      fa: "اصلاح مستمر تیتر، ارزش پیشنهادی، اثبات اجتماعی (Social Proof)، سرعت بارگذاری و فراخوان اقدام (CTA) در صفحهٔ ورودی تا درصد بیشتری از بازدیدکنندگان به اقدام هدف تبدیل شوند.",
      en: "Systematically improving headline clarity, social proof, page speed, and CTA focus on entry pages to convert a higher share of visitors.",
    },
    analogy: {
      fa: "مثل چیدمان ویترین یک مغازه: اگر عابر در ۳ ثانیه نفهمد چه می‌فروشی، بدون ورود رد می‌شود.",
      en: "Like a clear storefront window: if passersby can't tell what you sell in three seconds, they keep walking.",
    },
    inConversation: {
      fa: "«تطبیق دقیق تیتر صفحهٔ فرود با متن تبلیغ، نرخ تبدیل را ۲۸ درصد بالا برد.»",
      en: "“Matching the landing page headline to the exact ad promise boosted conversion by 28%.”",
    },
    related: ["Conversion Funnel", "Value Proposition", "Positioning"],
  },
  {
    term: "Referral Loop",
    fa: "حلقهٔ معرفی و ارجاع",
    category: "growth-marketing",
    definition: {
      fa: "سازوکاری درون‌محصولی که مشتریان راضی را در لحظهٔ اوج خشنودی به دعوت دوستان یا همکاران (با مشوق دوطرفه یا سود طبیعی همکاری) تشویق می‌کند.",
      en: "An embedded incentive or workflow loop encouraging delighted users to invite peers—often rewarding both referrer and invitee at peak satisfaction.",
    },
    analogy: {
      fa: "برنامهٔ معروف دراپ‌باکس که به هر دو طرف فضای رایگان می‌داد و هزینهٔ جذب را به کسر کوچکی رساند.",
      en: "Dropbox's double-sided 'give 500 MB, get 500 MB' invite loop that scaled signups exponentially.",
    },
    inConversation: {
      fa: "«حلقهٔ ارجاع فقط زمانی کار می‌کند که محصول واقعاً دوست‌داشتنی باشد؛ جایزهٔ نقدی محصول بد را نجات نمی‌دهد.»",
      en: "“A referral loop amplifies genuine love—cash bounties can't make users recommend a mediocre product.”",
    },
    related: ["Growth Loop", "Viral Coefficient (K-Factor)", "AARRR Pirate Metrics"],
  },
  {
    term: "Community-Led Growth",
    fa: "رشد جامعه‌محور",
    category: "growth-marketing",
    definition: {
      fa: "ساختن زیست‌بومی زنده از کاربران، الگوها، آموزش‌ها و گفت‌وگوهای همتا‌به‌همتا پیرامون محصول که هم پشتیبانی را مقیاس‌پذیر می‌کند و هم اعتماد خریداران جدید را می‌سازد.",
      en: "Building an active peer ecosystem of templates, forums, and user advocates around a product that lowers acquisition cost, deepens retention, and scales support.",
    },
    analogy: {
      fa: "مثل کلوپ هواداران و سازندگان لگو که خودشان ایده‌های تازه می‌سازند و هزاران عضو جدید جذب می‌کنند.",
      en: "Like Figma's template community or Notion ambassadors who teach new users for free.",
    },
    inConversation: {
      fa: "«رشد جامعه‌محور با کانال تلگرام تبلیغاتی فرق دارد؛ باید اعضا به هم کمک کنند، نه فقط خبرهای شرکت را بخوانند.»",
      en: "“Real community-led growth connects members with each other—it's not a one-way company broadcast.”",
    },
    related: ["Growth Loop", "Product-Led Growth (PLG)", "Brand Equity"],
  },
  {
    term: "Dark Social",
    fa: "اشتراک‌گذاری پنهان (دارک سوشال)",
    category: "growth-marketing",
    definition: {
      fa: "ترافیک و معرفی‌های بسیار اثرگذاری که در کانال‌های خصوصی غیرقابل‌ردیابی (مثل پیام‌های واتساپ، تلگرام، اسلک و ایمیل مستقیم) رخ می‌دهد و در ابزارهای آنالیتیکس به‌اشتباه «ورودی مستقیم» ثبت می‌شود.",
      en: "High-intent word-of-mouth sharing inside private channels (Slack, WhatsApp, DMs, email) that analytics tools mislabel as 'Direct' traffic.",
    },
    spotlight: "niche",
    analogy: {
      fa: "توصیهٔ صمیمی یک دوست در چت خصوصی که هیچ کوکی تبلیغاتی آن را نمی‌بیند اما قوی‌ترین عامل خرید است.",
      en: "A trusted colleague pasting your link into a private Slack channel—invisible to tracking pixels, yet decisive.",
    },
    inConversation: {
      fa: "«بخش بزرگی از خریداران B2B ما از طریق Dark Social و گفت‌وگوی مدیران در گروه‌های خصوصی آمده‌اند.»",
      en: "“Self-reported signup surveys showed over 40% of our pipeline came from Dark Social peer referrals.”",
    },
    related: ["Attribution Modeling", "Organic vs Paid Acquisition", "Community-Led Growth"],
  },
  {
    term: "Content Moat",
    fa: "خندق محتوایی",
    category: "growth-marketing",
    definition: {
      fa: "مجموعه‌ای از داده‌های اختصاصی، ابزارهای رایگان، دانشنامه‌ها یا محتوای کاربری عمیق که با گذشت زمان انباشته می‌شود، ترافیک ارگانیک پایدار می‌آورد و کپی‌کردن آن برای رقبا پرهزینه است.",
      en: "A compounding library of original research, interactive tools, or user-generated knowledge that attracts durable organic demand rivals cannot easily replicate.",
    },
    analogy: {
      fa: "مثل یک کتابخانهٔ مرجع رایگان و بی‌رقیب که هرکس به آن موضوع فکر کند، ناخودآگاه مستقیم سراغ همان سایت می‌رود.",
      en: "Like a definitive free reference atlas that becomes the automatic first stop for every learner in the field.",
    },
    inConversation: {
      fa: "«مقالات عمومی تولیدشده با AI خندق نیستند؛ داده‌های اختصاصی و ابزارهای تعاملی خندق محتوایی واقعی می‌سازند.»",
      en: "“Generic blog posts aren't a moat—original benchmarks and interactive calculators build a true content moat.”",
    },
    related: ["Competitive Moat", "Search Engine Optimization (SEO)", "Organic vs Paid Acquisition"],
  },
  {
    term: "Freemium Conversion",
    fa: "نرخ تبدیل رایگان به پولی",
    category: "growth-marketing",
    definition: {
      fa: "درصد کاربران نسخهٔ رایگان همیشگی که پس از رسیدن به محدودیت ظرفیت، نیاز تیمی یا امکانات پیشرفته، به پلن پولی ارتقا می‌دهند (معمولاً ۲ تا ۵ درصد در بازارهای عمومی عالی محسوب می‌شود).",
      en: "The percentage of perpetual free-tier users who upgrade to paid plans upon hitting usage limits or team-feature paywalls—commonly 2–5% in consumer/prosumer SaaS.",
    },
    analogy: {
      fa: "مثل نمایشگاه رایگان که فقط درصد کوچکی از بازدیدکنندگان اثر هنری می‌خرند، اما حجم عظیم بازدیدکننده کل کسب‌وکار را سودده می‌کند.",
      en: "A free gallery where 3% buy prints—only sustainable if free-user hosting costs stay tiny.",
    },
    inConversation: {
      fa: "«اگر نسخهٔ رایگان زیادی بخشنده باشد تبدیل می‌خوابد، و اگر زیادی خسیس باشد کاربر اصلاً ارزش را حس نمی‌کند.»",
      en: "“Calibrating the freemium paywall is delicate: too generous starves upgrades, too stingy kills word-of-mouth.”",
    },
    related: ["Freemium vs Free Trial", "Product-Led Growth (PLG)", "Activation Rate"],
  },
];
