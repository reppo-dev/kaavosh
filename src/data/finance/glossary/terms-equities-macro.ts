import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Finance Glossary (Part 2/6): Equities & Valuation (20) & Macroeconomics (20) = 40 terms.
 * Consumed by: src/data/finance/glossary/index.ts
 */
export const financeTermsEquitiesMacro: GlossaryTerm[] = [
  /* ───────────────────────── Equities & Fundamental Valuation (20) ───────────────────────── */
  {
    term: "Market Capitalization",
    fa: "ارزش بازار (مارکت کپ)",
    category: "equities-valuation",
    definition: {
      fa: "ارزش کل سهام یک شرکت بورسی که از ضرب «قیمت فعلی هر سهم × تعداد کل سهام منتشرشده» به دست می‌آید و اندازهٔ شرکت (کوچک، متوسط یا بزرگ) را مشخص می‌کند.",
      en: "The total market value of a public company's equity, calculated as Share Price × Total Shares Outstanding — the true measure of a company's equity size.",
    },
    analogy: {
      fa: "قیمت یک سهم به‌تنهایی هیچ معنایی ندارد؛ مثل قیمت یک برش پیتزا بدون اینکه بدانید پیتزا به ۴ برش تقسیم شده یا ۱۰۰ برش!",
      en: "A single share price means nothing on its own — like pricing one slice of pizza without knowing whether the pie has 4 slices or 400.",
    },
    inConversation: {
      fa: "«سهم ۱۰ دلاری با ۱ میلیارد برگه، بسیار بزرگ‌تر از سهم ۲۰۰ دلاری با ۱۰ میلیون برگه است؛ همیشه Market Cap را مقایسه کن.»",
      en: "“Don't judge cheapness by share price — always check market capitalization.”",
    },
    related: ["Enterprise Value (EV)", "Stock Split", "P/E Ratio"],
  },
  {
    term: "Enterprise Value (EV)",
    fa: "ارزش کل بنگاه",
    category: "equities-valuation",
    definition: {
      fa: "قیمت واقعی خرید کل یک شرکت در صورت تملک کامل: ارزش بازار سهام + کل بدهی‌ها − پول نقد موجود در حساب شرکت.",
      en: "The true takeover price of an entire business: Market Cap + Total Debt − Cash & Equivalents — reflecting what a buyer pays to own operations debt-free.",
    },
    analogy: {
      fa: "اگر خانه‌ای را ۱ میلیارد بخرید که ۳۰۰ میلیون وام روی سندش دارد و ۱۰۰ میلیون پول نقد داخل گاوصندوقش هست، هزینهٔ خالص واقعی شما ۱.۲ میلیارد است.",
      en: "Buying a $500k house with a $200k mortgage attached and $50k cash on the kitchen table costs $650k net.",
    },
    inConversation: {
      fa: "«برای مقایسهٔ شرکت پر‌بدهی با شرکت بدون بدهی، نسبت EV/EBITDA بسیار عادلانه‌تر از P/E است.»",
      en: "“Enterprise Value gives a cleaner comparison than market cap when one rival carries heavy debt.”",
    },
    related: ["Market Capitalization", "EV/EBITDA", "Capital Structure"],
  },
  {
    term: "P/E Ratio",
    fa: "نسبت قیمت به درآمد (P/E)",
    category: "equities-valuation",
    definition: {
      fa: "نسبت قیمت فعلی هر سهم به سود خالص سالانهٔ هر سهم (EPS)؛ نشان می‌دهد بازار حاضر است چند برابر سود سالانهٔ فعلی را برای مالکیت آن شرکت بپردازد.",
      en: "Share price divided by annual Earnings Per Share (EPS) — showing how many years of current profits investors are paying upfront.",
    },
    analogy: {
      fa: "خرید مغازه‌ای با سود خالص سالی ۱۰۰ میلیون به قیمت ۸۰۰ میلیون یعنی P/E برابر ۸.",
      en: "Paying $800k for a business making $100k/year equals a P/E multiple of 8.",
    },
    inConversation: {
      fa: "«P/E بالا الزاماً به معنی حباب نیست؛ اگر سود شرکت سالی ۴۰٪ رشد کند، نسبت PEG می‌تواند منطقی باشد.»",
      en: "“A 30× P/E can be reasonable for a fast-growing compounder, yet overpriced for a stagnant utility.”",
    },
    related: ["EPS (Earnings Per Share)", "PEG Ratio", "EV/EBITDA"],
  },
  {
    term: "PEG Ratio",
    fa: "نسبت P/E به نرخ رشد سود (PEG)",
    category: "equities-valuation",
    definition: {
      fa: "حاصل تقسیم نسبت P/E بر نرخ رشد سالانهٔ مورد انتظار سود (به درصد)؛ به تحلیلگر کمک می‌کند شرکت‌های در حال رشد را منصفانه‌تر قیمت‌گذاری کند (عدد نزدیک یا زیر ۱ اغلب جذاب تلقی می‌شود).",
      en: "The P/E ratio divided by the expected annual EPS growth rate — adjusting valuation for growth so fast-growing firms aren't unfairly labeled expensive.",
    },
    analogy: {
      fa: "مثل مقایسهٔ قیمت دو بلیت قطار با درنظرگرفتن سرعت آن‌ها: قطار تندرو گران‌تر است اما به ازای هر کیلومتر در ساعت می‌تواند به‌صرفه‌تر باشد.",
      en: "Comparing price per unit of speed rather than sticker price alone.",
    },
    inConversation: {
      fa: "«سهمی با P/E بیست و رشد سود سالانهٔ ۲۵ درصد، PEG برابر ۰.۸ دارد.»",
      en: "“A stock trading at 20× earnings while compounding EPS at 25% has a PEG of 0.8.”",
    },
    related: ["P/E Ratio", "EPS (Earnings Per Share)", "Intrinsic Value"],
  },
  {
    term: "P/B Ratio",
    fa: "نسبت قیمت به ارزش دفتری (P/B)",
    category: "equities-valuation",
    definition: {
      fa: "نسبت قیمت بازار سهام به ارزش دفتری حقوق صاحبان سهام (دارایی‌ها منهای بدهی‌ها در ترازنامه)؛ معیار کلیدی برای بانک‌ها، شرکت‌های بیمه و صنایع دارایی‌محور.",
      en: "Market price divided by Book Value per share (net balance-sheet assets) — especially useful for evaluating banks, insurers, and asset-heavy businesses.",
    },
    analogy: {
      fa: "مثل مقایسهٔ قیمت فروش یک کامیون با ارزش اسقاطی قطعاتش: عدد زیر ۱ یعنی بازار آن را ارزان‌تر از دارایی‌های دفتری‌اش قیمت گذاشته است.",
      en: "Comparing a company's market sticker price against the accounting liquidation value of its net assets.",
    },
    inConversation: {
      fa: "«در تحلیل بانک‌ها معمولاً P/B را در کنار ROE می‌سنجند نه P/E به‌تنهایی.»",
      en: "“Bank analysts pair P/B with ROE because balance-sheet capital directly drives bank earnings.”",
    },
    related: ["Balance Sheet", "ROE (Return on Equity)", "Goodwill"],
  },
  {
    term: "EV/EBITDA",
    fa: "نسبت ارزش بنگاه به سود عملیاتی پیش از استهلاک",
    category: "equities-valuation",
    definition: {
      fa: "پرکاربردترین ضریب ارزش‌گذاری حرفه‌ای برای مقایسهٔ شرکت‌ها در یک صنعت بدون خطای ناشی از تفاوت ساختار بدهی، نرخ مالیات و روش‌های استهلاک.",
      en: "Enterprise Value divided by EBITDA — the institutional workhorse multiple for comparing businesses across different debt levels and tax jurisdictions.",
    },
    analogy: {
      fa: "نسخهٔ ارتقایافتهٔ P/E که قبل از مقایسه، وام‌های شرکت و پول داخل گاوصندوقش را هم در قیمت حساب می‌کند.",
      en: "A debt-neutral cousin of the P/E ratio that measures takeover price against operating cash flow proxy.",
    },
    inConversation: {
      fa: "«بیشتر معاملات ادغام در این صنعت روی ضریب ۹ تا ۱۱ برابر EV/EBITDA انجام می‌شود.»",
      en: "“Private equity buyouts in this sector typically clear around 9× to 11× EV/EBITDA.”",
    },
    related: ["Enterprise Value (EV)", "EBITDA", "Leveraged Buyout (LBO)"],
  },
  {
    term: "EPS (Earnings Per Share)",
    fa: "سود هر سهم",
    category: "equities-valuation",
    definition: {
      fa: "سود خالص شرکت تقسیم بر تعداد کل سهام در گردش؛ نسخهٔ Diluted EPS اثر اوراق قابل‌تبدیل و آپشن کارکنان را هم لحاظ می‌کند تا تصویر واقعی‌تری بدهد.",
      en: "Net Income divided by shares outstanding — showing the slice of corporate profit attributable to a single share (Diluted EPS accounts for options and convertibles).",
    },
    analogy: {
      fa: "اگر سود کل شرکت مثل کیک باشد، EPS اندازهٔ دقیق برشی است که به هر یک برگه سهم می‌رسد.",
      en: "The exact slice of annual corporate profit belonging to one share of stock.",
    },
    inConversation: {
      fa: "«بازخرید سهام باعث شد با وجود رشد ملایم سود کل، EPS شرکت ۱۲ درصد افزایش یابد.»",
      en: "“Share buybacks shrunk the share count and boosted Diluted EPS by 12%.”",
    },
    related: ["Net Income", "P/E Ratio", "Share Buyback"],
  },
  {
    term: "Dividend Yield",
    fa: "بازده سود نقدی (دیویدند)",
    category: "equities-valuation",
    definition: {
      fa: "نسبت سود نقدی سالانهٔ پرداختی هر سهم به قیمت فعلی آن سهم (به درصد)؛ نشان می‌دهد سرمایه‌گذار تنها از محل سود نقدی سالانه چند درصد جریان درآمد می‌گیرد.",
      en: "Annual cash dividends paid per share divided by current share price — measuring the cash income return before any share-price change.",
    },
    analogy: {
      fa: "مثل نسبت اجارهٔ سالانه به قیمت کل یک آپارتمان.",
      en: "Like annual rental income divided by a property's purchase price.",
    },
    inConversation: {
      fa: "«حواست به تلهٔ سود نقدی (Yield Trap) باشد: گاهی Dividend Yield بالاست فقط چون قیمت سهم ۵۰٪ سقوط کرده و سود آینده قطع خواهد شد.»",
      en: "“Watch out for yield traps: a 10% dividend yield often signals the stock crashed and a dividend cut is coming.”",
    },
    related: ["Payout Ratio", "Free Cash Flow (FCF)", "Share Buyback"],
  },
  {
    term: "Payout Ratio",
    fa: "نسبت تقسیم سود",
    category: "equities-valuation",
    definition: {
      fa: "درصدی از سود خالص (یا جریان نقد آزاد) که شرکت به‌عنوان سود نقدی بین سهام‌داران تقسیم می‌کند؛ باقی آن برای رشد دوباره در شرکت نگه داشته می‌شود.",
      en: "The fraction of Net Income (or Free Cash Flow) distributed to shareholders as dividends, with the remainder reinvested in the business.",
    },
    analogy: {
      fa: "اگر سالی ۱۰۰ میلیون سود کنید و ۴۰ میلیونش را بین شرکا تقسیم کنید، Payout Ratio شما ۴۰٪ است.",
      en: "Distributing 40% of earnings as cash while keeping 60% to fund future expansion.",
    },
    inConversation: {
      fa: "«نسبت تقسیم سود بالای ۹۵ درصد یعنی شرکت تقریباً هیچ حاشیهٔ امنی برای روزهای رکود ندارد.»",
      en: "“A payout ratio over 95% leaves almost no cushion if earnings dip during a downturn.”",
    },
    related: ["Dividend Yield", "Retained Earnings", "Free Cash Flow (FCF)"],
  },
  {
    term: "Discounted Cash Flow (DCF)",
    fa: "ارزش‌گذاری تنزیل جریان‌های نقدی (DCF)",
    category: "equities-valuation",
    definition: {
      fa: "روش بنیادین ارزش‌گذاری که تمام جریان‌های نقد آزاد آیندهٔ شرکت را پیش‌بینی می‌کند و با نرخ تنزیل (معمولاً WACC) به ارزش امروز برمی‌گرداند تا ارزش ذاتی واقعی محاسبه شود.",
      en: "A fundamental valuation model projecting a business's future Free Cash Flows and discounting them back to present value using a risk-adjusted discount rate (such as WACC).",
    },
    analogy: {
      fa: "۱۰۰ میلیون تومانِ پنج سال آینده به اندازهٔ ۱۰۰ میلیون امروز ارزش ندارد؛ DCF تک‌تک پول‌های آینده را با نرخ ریسک به پول امروز تبدیل و جمع می‌کند.",
      en: "A dollar five years from now is worth less than a dollar today — DCF converts every future cash dollar into today's money and adds them up.",
    },
    inConversation: {
      fa: "«مدل DCF به‌شدت به دو فرض حساس است: نرخ تنزیل (WACC) و نرخ رشد پایانی.»",
      en: "“Run a sensitivity table on your DCF — tiny tweaks to WACC or terminal growth can swing fair value by 30%.”",
    },
    related: ["Free Cash Flow (FCF)", "WACC (Weighted Average Cost of Capital)", "Intrinsic Value"],
  },
  {
    term: "Intrinsic Value",
    fa: "ارزش ذاتی",
    category: "equities-valuation",
    definition: {
      fa: "ارزش واقعی و بنیادی یک کسب‌وکار بر پایهٔ توان نقدسازی آینده و دارایی‌هایش، مستقل از هیجان لحظه‌ای قیمت روی تابلوی بورس.",
      en: "The estimated fundamental worth of an asset based on its future cash-generating power, distinct from whatever noisy price the market quotes today.",
    },
    analogy: {
      fa: "قیمت چیزی است که می‌پردازی؛ ارزش ذاتی چیزی است که واقعاً به دست می‌آوری.",
      en: "Price is what you pay; intrinsic value is what you actually get.",
    },
    inConversation: {
      fa: "«سرمایه‌گذاری ارزشی یعنی خرید دارایی وقتی قیمت بازار به‌طور معناداری پایین‌تر از ارزش ذاتی آن است.»",
      en: "“Value investing revolves around buying businesses well below their conservative intrinsic value.”",
    },
    related: ["Discounted Cash Flow (DCF)", "Margin of Safety", "Economic Moat"],
  },
  {
    term: "Margin of Safety",
    fa: "حاشیهٔ امن سرمایه‌گذاری",
    category: "equities-valuation",
    definition: {
      fa: "اصل طلایی بنجامین گراهام و وارن بافت: خرید یک دارایی با تخفیف چشمگیر (مثلاً ۲۰ تا ۴۰ درصد) زیر ارزش ذاتی برآوردی، تا اگر پیش‌بینی‌ها اشتباه از آب درآمد سرمایه آسیب نبیند.",
      en: "Benjamin Graham's core discipline: buying a security at a substantial discount below estimated intrinsic value to absorb modeling errors and bad luck.",
    },
    analogy: {
      fa: "اگر پلی را برای تحمل ۳۰ تن می‌سازند، روی آن فقط کامیون‌های ۱۰ تنی عبور می‌دهند — آن ۲۰ تن اضافه حاشیهٔ امن است.",
      en: "Engineering a bridge to hold 30 tons and only driving 10-ton trucks across it.",
    },
    inConversation: {
      fa: "«حتی اگر شرکتی عالی باشد، خریدش بدون حاشیهٔ امن باعث می‌شود کوچک‌ترین خبر بدی بازده چند سال را پاک کند.»",
      en: "“Great companies still make poor investments if you overpay with zero margin of safety.”",
    },
    related: ["Intrinsic Value", "Discounted Cash Flow (DCF)", "Economic Moat"],
  },
  {
    term: "Economic Moat",
    fa: "خندق اقتصادی (مزیت رقابتی پایدار)",
    category: "equities-valuation",
    definition: {
      fa: "مزیت ساختاری بادوام (مثل اثر شبکه‌ای، هزینهٔ جابه‌جایی بالا، برند قدرتمند یا مقیاس تولید) که از سودآوری شرکت در برابر هجوم رقبا در طول دهه‌ها محافظت می‌کند.",
      en: "A durable structural advantage (network effects, high switching costs, brand power, or cost scale) protecting a company's profits from competitors over decades.",
    },
    analogy: {
      fa: "مثل خندق عریض دور یک قلعهٔ قرون وسطایی که اجازه نمی‌دهد رقبا به راحتی سهم بازار و حاشیهٔ سود شرکت را تصاحب کنند.",
      en: "A wide moat around a castle keeping rival attackers from eroding the company's high returns on capital.",
    },
    inConversation: {
      fa: "«هزینهٔ بالای انتقال داده‌های سازمانی از یک نرم‌افزار مالی به رقیب، یک خندق اقتصادی کلاسیک است.»",
      en: "“High switching costs in enterprise accounting software create one of the widest economic moats.”",
    },
    related: ["ROIC (Return on Invested Capital)", "Gross Margin", "Intrinsic Value"],
  },
  {
    term: "ROE (Return on Equity)",
    fa: "بازده حقوق صاحبان سهام (ROE)",
    category: "equities-valuation",
    definition: {
      fa: "سود خالص تقسیم بر حقوق صاحبان سهام؛ نشان می‌دهد مدیریت شرکت به ازای هر ۱۰۰ واحد سرمایهٔ متعلق به سهام‌داران، سالانه چند واحد سود تولید کرده است.",
      en: "Net Income divided by Shareholders' Equity — measuring how efficiently a business turns owners' equity into profit.",
    },
    analogy: {
      fa: "اگر دو نانوا هر کدام ۱ میلیارد سرمایه گذاشته باشند و یکی سالی ۳۰۰ میلیون سود کند (ROE=30%) و دیگری ۱۰۰ میلیون (10%)، اولی بسیار کارآمدتر است — به شرطی که با وام افراطی به این عدد نرسیده باشد!",
      en: "How much annual profit a shop generates per dollar of owner equity — though you must check whether high debt artificially inflated it.",
    },
    inConversation: {
      fa: "«همیشه ROE را کنار ROIC و نسبت بدهی چک کن تا مطمئن شوی عدد بالا حاصل کیفیت کسب‌وکار است نه اهرم مالی سنگین.»",
      en: "“Check ROE alongside Debt-to-Equity because excessive leverage can artificially inflate ROE.”",
    },
    related: ["ROIC (Return on Invested Capital)", "P/B Ratio", "Leverage"],
  },
  {
    term: "ROIC (Return on Invested Capital)",
    fa: "بازده سرمایهٔ به‌کارگرفته‌شده (ROIC)",
    category: "equities-valuation",
    definition: {
      fa: "سود عملیاتی پس از مالیات (NOPAT) تقسیم بر کل سرمایهٔ تزریق‌شده (هم حقوق مالکانه و هم بدهی)؛ اگر ROIC پیوسته بالاتر از WACC باشد، شرکت واقعاً ارزش خلق می‌کند.",
      en: "Net Operating Profit After Tax divided by total invested capital (both debt and equity) — when ROIC consistently beats WACC, the company genuinely creates economic value.",
    },
    analogy: {
      fa: "اگر پول را با هزینهٔ ۱۰٪ (WACC) تأمین کنید و در کسب‌وکاری با بازده ۲۲٪ (ROIC) بگذارید، هر سال ۱۲٪ ارزش خالص جدید می‌سازید.",
      en: "Borrowing or raising capital at 9% (WACC) and compounding it inside operations at 20% (ROIC) creates true wealth.",
    },
    inConversation: {
      fa: "«در بلندمدت بازده یک سهم به عدد ROIC آن کسب‌وکار نزدیک می‌شود.»",
      en: "“Over decades, a compounding stock's return tends to converge toward the business's underlying ROIC.”",
    },
    related: ["ROE (Return on Equity)", "WACC (Weighted Average Cost of Capital)", "Economic Moat"],
  },
  {
    term: "Share Buyback",
    fa: "بازخرید سهام",
    category: "equities-valuation",
    definition: {
      fa: "زمانی که شرکت با پول نقد مازاد، سهام خودش را از بازار می‌خرد و باطل می‌کند؛ در نتیجه تعداد کل سهام کمتر شده و سهم هر سهام‌دار باقی‌مانده از سود شرکت (EPS) بزرگ‌تر می‌شود.",
      en: "When a corporation uses excess cash to repurchase and retire its own shares, shrinking the share count and increasing each remaining shareholder's ownership slice.",
    },
    analogy: {
      fa: "مثل کم‌کردن تعداد شرکا در یک مغازهٔ سودده از ۱۰ نفر به ۸ نفر: بدون اینکه مغازه بزرگ‌تر شود، سهم هر نفر از سود ۲۵٪ بیشتر می‌شود.",
      en: "Cutting a pie into 8 slices instead of 10 so every remaining owner automatically gets a bigger piece.",
    },
    inConversation: {
      fa: "«بازخرید سهام وقتی عالی است که قیمت سهم زیر ارزش ذاتی باشد، نه در اوج حباب بازار.»",
      en: "“Buybacks create massive value when shares trade below intrinsic value, and destroy value when executed at peak bubbles.”",
    },
    related: ["EPS (Earnings Per Share)", "Dividend Yield", "Dilution"],
  },
  {
    term: "Stock Split",
    fa: "تجزیهٔ سهام",
    category: "equities-valuation",
    definition: {
      fa: "افزایش تعداد برگه‌های سهم با نسبت مشخص (مثلاً ۴ به ۱) و تقسیم متناسب قیمت هر سهم به همان نسبت؛ ارزش کل شرکت (Market Cap) و دارایی سهام‌دار هیچ تغییری نمی‌کند.",
      en: "Dividing existing shares into multiple lower-priced shares (e.g., 4-for-1) — total Market Cap and each investor's ownership value remain 100% unchanged.",
    },
    analogy: {
      fa: "مثل خردکردن یک اسکناس ۱۰۰ دلاری به چهار اسکناس ۲۵ دلاری: پولدارتر نشده‌اید، فقط معامله کردنش برای خریداران خرد راحت‌تر شده است.",
      en: "Trading one $100 bill for four $25 bills — identical total value, just easier to transact.",
    },
    inConversation: {
      fa: "«تجزیهٔ ۱۰ به ۱ سهام هیچ ارزشی به صورت‌های مالی اضافه نمی‌کند، اما نقدشوندگی خرد را بالا می‌برد.»",
      en: "“A 10-for-1 stock split changes zero fundamentals, though it makes shares more accessible to retail buyers and option contracts.”",
    },
    related: ["Market Capitalization", "Dilution", "Liquidity"],
  },
  {
    term: "Dilution",
    fa: "رقیق‌شدگی سهام",
    category: "equities-valuation",
    definition: {
      fa: "کاهش درصد مالکیت و سود هر سهم سهام‌داران فعلی در اثر انتشار سهام جدید (مثلاً برای افزایش سرمایه، تأمین مالی استارتاپ یا اعطای آپشن سهام به مدیران).",
      en: "The reduction in existing shareholders' ownership percentage and EPS when a company issues additional shares (for fundraising, acquisitions, or employee stock options).",
    },
    analogy: {
      fa: "مثل اضافه کردن آب به شربت، یا دعوت از ۵ شریک جدید به کیک ثابت — مگر آنکه پول جدید کل کیک را بسیار بزرگ‌تر کند.",
      en: "Slicing the same pie into more pieces — painful unless the new capital grows the entire pie faster than your percentage shrinks.",
    },
    inConversation: {
      fa: "«بنیان‌گذاران در هر راند جذب سرمایه باید جدول Cap Table و درصد Dilution خود را دقیق شبیه‌سازی کنند.»",
      en: "“Always check stock-based compensation so silent annual share dilution doesn't eat away your returns.”",
    },
    related: ["Share Buyback", "Cap Table", "EPS (Earnings Per Share)"],
  },
  {
    term: "IPO (Initial Public Offering)",
    fa: "عرضهٔ اولیه سهام (IPO)",
    category: "equities-valuation",
    definition: {
      fa: "فرآیندی که یک شرکت خصوصی برای نخستین بار سهام خود را در بورس به عموم مردم عرضه می‌کند تا سرمایهٔ رشد جذب کند و به سهام‌داران اولیه امکان نقدشوندگی بدهد.",
      en: "The process by which a private company offers shares to the public on a stock exchange for the first time to raise growth capital and give early investors liquidity.",
    },
    analogy: {
      fa: "مثل باز کردن درهای یک باشگاه خصوصی به روی کل شهر: هم سرمایهٔ تازه وارد می‌شود و هم از آن روز همهٔ گزارش‌های مالی‌اش زیر ذره‌بین عموم است.",
      en: "Graduating from a private family business to a public stadium with fresh capital and quarterly transparency.",
    },
    inConversation: {
      fa: "«خیلی از سهام‌های پرهیاهوی IPO پس از پایان دورهٔ قفل سهام‌داران اولیه (Lock-up Period) افت قیمت تجربه می‌کنند.»",
      en: "“Watch the 180-day IPO lock-up expiration when early VC backers are finally allowed to sell.”",
    },
    related: ["Market Capitalization", "Venture Capital (VC)", "Due Diligence"],
  },
  {
    term: "Short Selling",
    fa: "فروش استقراضی (شرط‌بندی روی افت قیمت)",
    category: "equities-valuation",
    definition: {
      fa: "قرض گرفتن یک سهم از کارگزار، فروش فوری آن به قیمت بالا و خرید مجدد آن در آینده به قیمت پایین‌تر برای بازگرداندن به وام‌دهنده؛ سود محدود است اما زیان در صورت جهش قیمت از نظر تئوری نامحدود است!",
      en: "Borrowing shares to sell them now and buying them back later at a lower price to return to the lender — profiting from declines, but carrying theoretically unlimited upside loss risk.",
    },
    analogy: {
      fa: "مثل قرض‌گرفتن گوشی دوستت و فروختنش به ۵۰ میلیون با این امید که ماه بعد همان مدل را ۴۰ میلیون بخری و پس بدهی — اگر قیمتش ۱۰۰ میلیون شود ضرر سنگینی می‌کنی!",
      en: "Borrowing a rare watch, selling it for $1,000, and hoping to buy it back for $700 — if it surges to $3,000, you face a painful short squeeze.",
    },
    inConversation: {
      fa: "«وقتی فروشندگان استقراضی هم‌زمان مجبور به خرید برای بستن پوزیشن شوند، Short Squeeze قیمت را عمودی بالا می‌برد.»",
      en: "“Heavily shorted stocks can erupt in a violent short squeeze when forced buyers rush for the exit.”",
    },
    related: ["Margin Call", "Put Option", "Hedging"],
  },

  /* ───────────────────────── Macroeconomics & Central Banks (20) ───────────────────────── */
  {
    term: "GDP (Gross Domestic Product)",
    fa: "تولید ناخالص داخلی (GDP)",
    category: "macro-monetary",
    definition: {
      fa: "ارزش پولی کل کالاها و خدمات نهایی تولیدشده درون مرزهای یک کشور در یک سال یا فصل؛ نسخهٔ Real GDP اثر تورم را حذف می‌کند تا رشد واقعی تولید دیده شود.",
      en: "The total monetary value of all final goods and services produced within a country's borders over a period; Real GDP strips out inflation to measure true output growth.",
    },
    analogy: {
      fa: "مثل کارنامهٔ کل حجم تولید و فعالیت یک کشور: جمع مصرف خانوارها، سرمایه‌گذاری، مخارج دولت و خالص صادرات.",
      en: "The national scoreboard summing consumer spending, business investment, government outlays, and net exports.",
    },
    inConversation: {
      fa: "«اگر رشد اسمی GDP ده درصد باشد ولی تورم ۹ درصد، رشد واقعی اقتصاد فقط ۱ درصد بوده است.»",
      en: "“Always look at Real GDP growth — nominal GDP can look huge simply because prices inflated.”",
    },
    related: ["Recession", "CPI (Consumer Price Index)", "Fiscal Policy"],
  },
  {
    term: "CPI (Consumer Price Index)",
    fa: "شاخص بهای مصرف‌کننده (تورم رسمی)",
    category: "macro-monetary",
    definition: {
      fa: "شاخصی که تغییر متوسط قیمت یک سبد نماینده از کالاها و خدمات خانوار (خوراک، مسکن، حمل‌ونقل، درمان) را در طول زمان می‌سنجد و معیار اصلی اندازه‌گیری نرخ تورم است.",
      en: "Measures the weighted average price change of a representative basket of household goods and services (housing, food, energy, healthcare) — the headline gauge of consumer inflation.",
    },
    analogy: {
      fa: "مثل مقایسهٔ فیش خرید یک چرخ‌دستی ثابت سوپرمارکت و قبض اجارهٔ امسال با دقیقاً همان چرخ‌دستیِ پارسال.",
      en: "Comparing the checkout receipt of the exact same household shopping basket year over year.",
    },
    inConversation: {
      fa: "«انتشار عدد CPI بالاتر از پیش‌بینی‌ها بلافاصله بازده اوراق خزانه را بالا برد.»",
      en: "“A hotter-than-expected CPI print immediately pushed bond yields higher and delayed rate-cut hopes.”",
    },
    related: ["Core Inflation", "Inflation Erosion", "TIPS (Inflation-Protected Bond)"],
  },
  {
    term: "Core Inflation",
    fa: "تورم هسته",
    category: "macro-monetary",
    definition: {
      fa: "نرخ تورم پس از حذف قیمت‌های پرنوسان «مواد غذایی و انرژی» تا بانک مرکزی بتواند روند چسبنده و پایدار افزایش قیمت‌ها در خدمات و دستمزدها را دقیق‌تر رصد کند.",
      en: "Inflation excluding volatile food and energy prices, helping central banks track persistent underlying price pressures in services and wages.",
    },
    analogy: {
      fa: "مثل اندازه‌گیری تب واقعی بیمار بعد از آنکه نوسانات گذرای هوای اتاق را جدا کرده‌اید.",
      en: "Filtering out temporary oil-price weather spikes to see the economy's underlying inflation temperature.",
    },
    inConversation: {
      fa: "«اگرچه قیمت بنزین پایین آمد، تورم هسته در بخش خدمات همچنان بالای هدف ۲ درصدی بانک مرکزی مانده است.»",
      en: "“Headline CPI cooled as oil fell, but sticky Core Inflation kept the central bank cautious.”",
    },
    related: ["CPI (Consumer Price Index)", "Policy Interest Rate", "Central Bank"],
  },
  {
    term: "Stagflation",
    fa: "رکود تورمی (استگفلیشن)",
    category: "macro-monetary",
    definition: {
      fa: "ترکیب دشوار و هم‌زمان رکود اقتصادی (رشد پایین و بیکاری بالا) با تورم بالا؛ کابوس بانک‌های مرکزی، چون بالا بردن نرخ بهره رکود را عمیق‌تر و پایین آوردنش تورم را بدتر می‌کند.",
      en: "The painful combination of stagnant growth, high unemployment, and high inflation simultaneously — a policy trap where rate hikes worsen recession and cuts fuel inflation.",
    },
    analogy: {
      fa: "مثل خودرویی که هم موتور آن داغ کرده (تورم) و هم در سربالایی سرعتش به صفر رسیده است (رکود).",
      en: "A car overheating on an uphill climb while losing speed at the same time.",
    },
    inConversation: {
      fa: "«شوک نفتی دههٔ ۱۹۷۰ کلاسیک‌ترین نمونهٔ رکود تورمی در اقتصاد مدرن است.»",
      en: "“The 1970s oil shocks produced classic stagflation that punished both stocks and traditional bonds.”",
    },
    related: ["Recession", "CPI (Consumer Price Index)", "Monetary Policy"],
  },
  {
    term: "Deflation",
    fa: "کاهش سطح عمومی قیمت‌ها (تورم منفی)",
    category: "macro-monetary",
    definition: {
      fa: "کاهش مداوم سطح عمومی قیمت کالاها و خدمات؛ در ظاهر دلپذیر است اما در عمل خطرناک است چون مردم خرید را به امید ارزان‌تر شدن عقب می‌اندازند، درآمد شرکت‌ها می‌ریزد و بار واقعی بدهی‌ها سنگین‌تر می‌شود.",
      en: "A sustained decline in the general price level — deceptive because consumers postpone spending expecting lower prices, squeezing profits and increasing the real burden of fixed debts.",
    },
    analogy: {
      fa: "اگر بدانید ماه بعد همه‌چیز ۱۰٪ ارزان‌تر می‌شود امروز چیزی نمی‌خرید؛ وقتی همه چنین کنند کارخانه‌ها می‌خوابند و بیکاری اوج می‌گیرد.",
      en: "If everyone delays buying because tomorrow is cheaper, sales freeze and layoffs snowball into a deflationary spiral.",
    },
    inConversation: {
      fa: "«بانک‌های مرکزی تورم ملایم ۲ درصدی را هدف می‌گیرند تا همیشه حاشیهٔ امنی از تلهٔ Deflation داشته باشند.»",
      en: "“Japan spent decades fighting entrenched deflation after its 1990s asset bubble burst.”",
    },
    related: ["CPI (Consumer Price Index)", "Recession", "Quantitative Easing (QE)"],
  },
  {
    term: "Central Bank",
    fa: "بانک مرکزی",
    category: "macro-monetary",
    definition: {
      fa: "نهاد حاکمیتی ناظر بر پول ملی، نرخ بهرهٔ پایه، نظام بانکی و ثبات قیمت‌ها (مثل فدرال رزرو آمریکا، ECB اروپا یا بانک مرکزی ایران)؛ وظیفهٔ اصلی آن کنترل تورم و جلوگیری از بحران بانکی است.",
      en: "The public institution managing a nation's currency, policy interest rates, money supply, and banking stability (e.g., Federal Reserve, ECB, Bank of England).",
    },
    analogy: {
      fa: "مثل ترموستات و آخرین پناهگاه نقدینگی اقتصاد: وقتی اقتصاد بیش از حد داغ (تورمی) می‌شود سرعتش را کم می‌کند و در بحران جلوی یخ‌زدن بانک‌ها را می‌گیرد.",
      en: "The economy's thermostat and lender of last resort — cooling overheating inflation and backstopping banks in panic.",
    },
    inConversation: {
      fa: "«استقلال بانک مرکزی از کسری بودجهٔ دولت یکی از مهم‌ترین پیش‌شرط‌های مهار تورم مزمن است.»",
      en: "“Central bank credibility matters almost as much as its actual rate moves.”",
    },
    related: ["Monetary Policy", "Policy Interest Rate", "Repo Rate"],
  },
  {
    term: "Policy Interest Rate",
    fa: "نرخ بهرهٔ سیاستی (نرخ پایه)",
    category: "macro-monetary",
    definition: {
      fa: "نرخ بهرهٔ کوتاه‌مدت مرجعی که بانک مرکزی تعیین می‌کند (مثل Fed Funds Rate) و مثل دومینو هزینهٔ وام مسکن، سود سپرده‌ها، اوراق دولتی و ارزش‌گذاری سهام را در کل اقتصاد تغییر می‌دهد.",
      en: "The benchmark short-term interest rate set by a central bank (like the Federal Funds Rate), acting as gravity for mortgages, corporate loans, bonds, and stock valuations.",
    },
    analogy: {
      fa: "مثل پدال گاز و ترمز کل اقتصاد: بالا رفتن آن وام‌گرفتن را گران و تقاضا را آرام می‌کند؛ پایین آمدنش سرمایه‌گذاری و مصرف را تحریک می‌کند.",
      en: "The accelerator and brake pedal of credit across the entire economy.",
    },
    inConversation: {
      fa: "«اثر تغییر نرخ بهرهٔ سیاستی معمولاً با تأخیر ۹ تا ۱۸ ماهه در اقتصاد واقعی دیده می‌شود.»",
      en: "“Changes in the policy interest rate flow through to hiring and inflation with long and variable lags.”",
    },
    related: ["Central Bank", "Basis Point (bps)", "Monetary Policy"],
  },
  {
    term: "Basis Point (bps)",
    fa: "واحد پایه (یک‌صدم درصد)",
    category: "macro-monetary",
    definition: {
      fa: "واحد دقیق اندازه‌گیری تغییر نرخ‌های بهره، بازده اوراق و کارمزدها معادل ۰.۰۱ درصد (۱۰۰ واحد پایه = ۱ درصد کامل) تا ابهام میان «یک درصد افزایش» و «یک واحد درصد افزایش» حذف شود.",
      en: "One hundredth of a percentage point (0.01%, so 100 bps = 1.00%), eliminating ambiguity whenever talking about rate, yield, or fee changes.",
    },
    analogy: {
      fa: "مثل گفتن «۲۵ میلی‌متر» به‌جای «کمی بیشتر»: همه دقیقاً می‌دانند ۲۵ bps یعنی ۰.۲۵ واحد درصد.",
      en: "Finance's millimeter: saying 'up 25 bps' unambiguously means moving from 4.00% to 4.25%.",
    },
    inConversation: {
      fa: "«کارمزد سالانهٔ این صندوق شاخصی فقط ۳ واحد پایه (۰.۰۳٪) است.»",
      en: "“The central bank hiked rates by 50 basis points to cool core inflation.”",
    },
    related: ["Policy Interest Rate", "Credit Spread", "Expense Ratio"],
  },
  {
    term: "Quantitative Easing (QE)",
    fa: "تسهیل مقداری (خرید گستردهٔ اوراق توسط بانک مرکزی)",
    category: "macro-monetary",
    definition: {
      fa: "ابزار پولی غیرمتعارف در زمان بحران‌های بزرگ که در آن بانک مرکزی با خلق ذخایر بانکی، اوراق دولتی و رهنی بلندمدت می‌خرد تا نرخ‌های بهرهٔ بلندمدت را پایین بیاورد و نقدینگی تزریق کند.",
      en: "An unconventional monetary tool where a central bank creates bank reserves to purchase long-term government or mortgage bonds, lowering long-term yields and injecting liquidity.",
    },
    analogy: {
      fa: "وقتی نرخ بهرهٔ کوتاه‌مدت به صفر رسیده و پدال گاز معمولی تا ته فشار داده شده، QE مثل تزریق مستقیم سوخت به سیستم مالی است.",
      en: "A backup liquidity pump used when short-term interest rates are already near zero.",
    },
    inConversation: {
      fa: "«در بحران ۲۰۰۸ و همه‌گیری ۲۰۲۰، سیاست QE ترازنامهٔ فدرال رزرو را چند تریلیون دلار بزرگ کرد.»",
      en: "“QE stabilized credit markets in 2008 and 2020, while lifting prices of long-duration assets.”",
    },
    related: ["Quantitative Tightening (QT)", "Central Bank", "Money Supply (M2)"],
  },
  {
    term: "Quantitative Tightening (QT)",
    fa: "انقباض مقداری",
    category: "macro-monetary",
    definition: {
      fa: "فرآیند معکوس QE که در آن بانک مرکزی اجازه می‌دهد اوراق سررسیدشده از ترازنامه‌اش خارج شوند (یا آن‌ها را می‌فروشد) تا نقدینگی مازاد از سیستم بانکی جمع شود.",
      en: "The reverse of QE: a central bank shrinks its balance sheet by letting maturing bonds roll off without reinvestment (or selling them), draining excess liquidity.",
    },
    analogy: {
      fa: "جمع‌کردن آرام داربست‌های کمکی بعد از پایان طوفان تا بازار دوباره روی پای خودش بایستد.",
      en: "Slowly draining the excess liquidity bathwater once the economic emergency has passed.",
    },
    inConversation: {
      fa: "«اجرای هم‌زمان افزایش نرخ بهره و QT فشار مضاعفی روی نقدشوندگی اوراق و دارایی‌های پرریسک آورد.»",
      en: "“Running QT alongside rate hikes tightened financial conditions across bond and equity markets.”",
    },
    related: ["Quantitative Easing (QE)", "Monetary Policy", "Liquidity"],
  },
  {
    term: "Fiscal Policy",
    fa: "سیاست مالی (بودجه و مالیات دولت)",
    category: "macro-monetary",
    definition: {
      fa: "تصمیم‌های دولت و مجلس دربارهٔ میزان مخارج عمومی (زیرساخت، یارانه، دفاع) و نرخ‌های مالیاتی برای تحریک رشد اقتصادی یا مهار کسری بودجه.",
      en: "Government taxing and spending decisions — controlled by lawmakers and the treasury rather than the central bank — used to shape economic growth and public investment.",
    },
    analogy: {
      fa: "اگر سیاست پولی (بانک مرکزی) تنظیم جریان خون پول است، سیاست مالی (دولت) تصمیم دربارهٔ ساخت جاده، مالیات و بسته‌های حمایتی است.",
      en: "While the central bank controls money via monetary policy, elected governments steer taxes and spending via fiscal policy.",
    },
    inConversation: {
      fa: "«سیاست مالی انبساطی (کسری بودجهٔ بزرگ) هم‌زمان با سیاست پولی انقباضی مثل فشار دادن هم‌زمان گاز و ترمز است.»",
      en: "“Large fiscal deficits can make the central bank's inflation fight significantly harder.”",
    },
    related: ["Monetary Policy", "Sovereign Debt", "GDP (Gross Domestic Product)"],
  },
  {
    term: "Monetary Policy",
    fa: "سیاست پولی",
    category: "macro-monetary",
    definition: {
      fa: "مجموعه اقدام‌های بانک مرکزی (تعیین نرخ بهرهٔ سیاستی، عملیات بازار باز، نسبت ذخیرهٔ قانونی و QE/QT) برای کنترل حجم پول، ثبات قیمت‌ها و پایداری مالی.",
      en: "Central bank actions — adjusting policy rates, open-market operations, and reserve requirements — to steer inflation, credit conditions, and employment.",
    },
    analogy: {
      fa: "مدیریت دمای آب در شبکهٔ لوله‌کشی اقتصاد توسط بانک مرکزی تا نه یخ بزند و نه بجوشد.",
      en: "Tuning the cost and availability of money to keep the economy from freezing or boiling over.",
    },
    inConversation: {
      fa: "«سیاست پولی انقباضی (Hawkish) یعنی اولویت مبارزه با تورم است؛ سیاست انبساطی (Dovish) یعنی حمایت از رشد و اشتغال.»",
      en: "“Investors parse every word of central bank speeches for hawkish or dovish shifts in monetary policy.”",
    },
    related: ["Fiscal Policy", "Central Bank", "Policy Interest Rate"],
  },
  {
    term: "Yield Curve",
    fa: "منحنی بازده اوراق",
    category: "macro-monetary",
    definition: {
      fa: "نموداری که بازده اوراق دولتی با ریسک یکسان را در سررسیدهای مختلف (از ۳ ماهه تا ۳۰ ساله) رسم می‌کند؛ در حالت عادی شیب آن صعودی است چون قفل‌کردن پول برای مدت طولانی‌تر بازده بیشتری می‌طلبد.",
      en: "A graph plotting interest rates of equal-credit government bonds across maturities from 3 months to 30 years — normally upward-sloping because longer lockups demand higher yield.",
    },
    analogy: {
      fa: "مثل اجارهٔ پول در زمان‌های مختلف: طبیعی است کسی که ۱۰ سال پولش را قرض می‌دهد سود سالانهٔ بیشتری از قرض ۳ ماهه بخواهد.",
      en: "A visual thermometer of bond-market expectations for future growth, inflation, and interest rates.",
    },
    inConversation: {
      fa: "«شیب‌دار شدن دوبارهٔ منحنی بازده (Steepening) اغلب نشانهٔ انتظار بازار برای کاهش نرخ‌های کوتاه‌مدت است.»",
      en: "“Bond traders watch the 2-year versus 10-year spread on the yield curve every single day.”",
    },
    related: ["Inverted Yield Curve", "Yield to Maturity (YTM)", "Treasury Bill (T-Bill)"],
  },
  {
    term: "Inverted Yield Curve",
    fa: "منحنی بازده معکوس",
    category: "macro-monetary",
    definition: {
      fa: "وضعیت غیرعادی که در آن بازده اوراق کوتاه‌مدت (مثلاً ۲ ساله) بالاتر از اوراق بلندمدت (۱۰ ساله) قرار می‌گیرد؛ در تاریخ مدرن یکی از دقیق‌ترین سیگنال‌های هشدار رکود اقتصادی در ۱۲ تا ۱۸ ماه آینده بوده است.",
      en: "An unusual state where short-term government bond yields rise above long-term yields — signaling bond investors expect a slowdown and future rate cuts, historically preceding recessions.",
    },
    analogy: {
      fa: "مثل این است که اجارهٔ ۳ ماههٔ چتر در طوفان امروز گران‌تر از اجارهٔ سالانهٔ آن باشد چون همه انتظار دارند طوفان به رکود برسد.",
      en: "A warning siren from the bond market that tight short-term rates may soon force the economy into recession.",
    },
    inConversation: {
      fa: "«معکوس شدن منحنی ۲ ساله به ۱۰ ساله به معنی رکود فردا نیست، اما سودآوری بانک‌ها را فشرده می‌کند.»",
      en: "“An inverted yield curve squeezes bank lending margins because banks borrow short-term and lend long-term.”",
    },
    related: ["Yield Curve", "Recession", "Policy Interest Rate"],
  },
  {
    term: "Recession",
    fa: "رکود اقتصادی",
    category: "macro-monetary",
    definition: {
      fa: "انقباض گسترده و معنادار در فعالیت اقتصادی (تولید، درآمد، اشتغال و خرده‌فروشی) که بیش از چند ماه طول بکشد؛ به‌طور خلاصه اغلب با دو فصل متوالی رشد منفی GDP واقعی شناخته می‌شود.",
      en: "A broad, sustained contraction in economic activity across GDP, employment, income, and retail sales — commonly approximated as two consecutive quarters of negative Real GDP.",
    },
    analogy: {
      fa: "مثل زمستان چرخهٔ تجاری: شرکت‌ها استخدام و سرمایه‌گذاری را کند می‌کنند و خانوارها با احتیاط بیشتری خرج می‌کنند.",
      en: "The winter season of the business cycle when spending slows, inventories pile up, and hiring pauses.",
    },
    inConversation: {
      fa: "«بازار سهام معمولاً ماه‌ها قبل از پایان رسمی رکود به کف می‌رسد چون به آینده نگاه می‌کند.»",
      en: "“Equities are forward-looking and often bottom months before a recession officially ends.”",
    },
    related: ["GDP (Gross Domestic Product)", "Inverted Yield Curve", "Unemployment Rate"],
  },
  {
    term: "Unemployment Rate",
    fa: "نرخ بیکاری",
    category: "macro-monetary",
    definition: {
      fa: "درصد افراد فعال در نیروی کار که در حال حاضر شغلی ندارند اما به‌طور فعال در ۴ هفتهٔ گذشته دنبال کار گشته‌اند — نه کسانی که کلاً از جست‌وجوی کار منصرف شده‌اند.",
      en: "The percentage of the active labor force without a job who are actively seeking work — excluding students, retirees, and discouraged workers who left the labor force.",
    },
    analogy: {
      fa: "کسرِ مهمش مخرج است: فقط کسانی شمرده می‌شوند که هنوز در صف مصاحبه و جست‌وجوی شغل ایستاده‌اند.",
      en: "Counted only among people actively looking — which is why economists always check the Labor Force Participation Rate alongside it.",
    },
    inConversation: {
      fa: "«نرخ بیکاری شاخصی با تأخیر (Lagging Indicator) است؛ شرکت‌ها معمولاً آخرین کاری که در رکود می‌کنند تعدیل نیروست.»",
      en: "“Unemployment is a lagging indicator because firms hesitate to lay off trained staff until sales clearly fall.”",
    },
    related: ["Recession", "GDP (Gross Domestic Product)", "Core Inflation"],
  },
  {
    term: "Balance of Payments",
    fa: "تراز پرداخت‌های بین‌المللی",
    category: "macro-monetary",
    definition: {
      fa: "دفتر حسابداری کلان یک کشور در برابر بقیهٔ جهان که تمام جریان‌های پولی ورودی و خروجی را در دو بخش اصلی ثبت می‌کند: حساب جاری (تجارت کالا و خدمات) و حساب سرمایه/مالی (سرمایه‌گذاری و وام).",
      en: "A country's complete ledger of economic transactions with the rest of the world, combining the Current Account (trade & income) and Capital/Financial Account (investments & reserves).",
    },
    analogy: {
      fa: "مثل صورت جریان نقد یک کشور در ارتباط با سایر کشورهای دنیا.",
      en: "A nation's international cash-flow statement tracking every dollar crossing its borders.",
    },
    inConversation: {
      fa: "«بحران تراز پرداخت‌ها زمانی رخ می‌دهد که کشور دیگر ارز کافی برای واردات ضروری و پرداخت بدهی خارجی ندارد.»",
      en: "“Persistent current-account deficits require steady foreign capital inflows to avoid a balance-of-payments crisis.”",
    },
    related: ["Current Account", "Exchange Rate", "Special Drawing Rights (SDR)"],
  },
  {
    term: "Purchasing Power Parity (PPP)",
    fa: "برابری قدرت خرید (PPP)",
    category: "macro-monetary",
    definition: {
      fa: "روشی برای مقایسهٔ واقعی سطح زندگی و اندازهٔ اقتصاد کشورها بر اساس هزینهٔ خرید یک سبد کالای یکسان در هر کشور (مثل شاخص بیگ‌مک)، نه صرفاً نرخ لحظه‌ای ارز بازار.",
      en: "An exchange-rate adjustment comparing economies by what money actually buys locally (a standard basket of goods) rather than volatile nominal FX rates.",
    },
    analogy: {
      fa: "اگر همان ناهار در کشور اول ۱۰ دلار و در کشور دوم ۳ دلار است، درآمد ۱۰۰۰ دلاری در کشور دوم قدرت خرید بسیار بیشتری دارد.",
      en: "The Big Mac Index in action: adjusting incomes for local living costs so cross-country comparisons make real sense.",
    },
    inConversation: {
      fa: "«در رتبه‌بندی GDP بر حسب PPP، اقتصادهای در حال توسعه با هزینهٔ زندگی پایین‌تر سهم بسیار بزرگ‌تری در اقتصاد جهان دارند.»",
      en: "“Comparing wages across countries without adjusting for PPP dramatically distorts real living standards.”",
    },
    related: ["Purchasing Power", "Exchange Rate", "GDP (Gross Domestic Product)"],
  },
  {
    term: "Money Supply (M2)",
    fa: "نقدینگی و عرضهٔ پول (M2)",
    category: "macro-monetary",
    definition: {
      fa: "مجموع پول نقد در دست مردم، سپرده‌های دیداری (جاری) و سپرده‌های پس‌انداز/مدت‌دار کوتاه‌مدت در نظام بانکی؛ رشد پایدار و سریع‌تر از تولید کالا در M2 موتور اصلی تورم بلندمدت است.",
      en: "A broad measure of money circulating in an economy — including cash, checking deposits (M1), plus savings accounts and retail money-market funds.",
    },
    analogy: {
      fa: "اگر تعداد کالاهای داخل حراجی ثابت بماند اما پولِ توی جیب خریداران دو برابر شود، قیمت‌ها ناگزیر بالا می‌روند.",
      en: "The total pool of spendable money chasing the economy's available goods and assets.",
    },
    inConversation: {
      fa: "«وقتی رشد سالانهٔ نقدینگی (M2) از رشد واقعی تولید جلو می‌زند، فشار تورمی دیر یا زود خود را نشان می‌دهد.»",
      en: "“Analysts track M2 growth alongside money velocity to gauge medium-term inflation pressure.”",
    },
    related: ["Quantitative Easing (QE)", "CPI (Consumer Price Index)", "Central Bank"],
  },
  {
    term: "Sovereign Debt",
    fa: "بدهی حاکمیتی (بدهی دولت)",
    category: "macro-monetary",
    definition: {
      fa: "مجموع اوراق قرضه و وام‌هایی که دولت مرکزی یک کشور برای تأمین کسری بودجه یا پروژه‌های زیرساختی منتشر کرده است؛ معمولاً با نسبت «بدهی به GDP» سنجیده می‌شود.",
      en: "Money borrowed by a national government through treasury bills, notes, and bonds to finance deficits or public investment — usually gauged as Debt-to-GDP.",
    },
    analogy: {
      fa: "مثل وام مسکن یک کشور: مهم‌تر از عدد مطلق بدهی، نسبت آن به درآمد سالانهٔ کشور (GDP) و ارزِ بدهی (ریالی یا ارزی) است.",
      en: "A nation's credit tab — manageable when backed by a strong tax base and own currency, perilous when owed in foreign currency.",
    },
    inConversation: {
      fa: "«بدهی حاکمیتی به ارز خارجی بسیار پرریسک‌تر است چون کشور نمی‌تواند برای بازپرداخت آن پول چاپ کند.»",
      en: "“Emerging-market sovereign debt denominated in US dollars carries far higher default risk during dollar rallies.”",
    },
    related: ["Fiscal Policy", "Default Risk", "Treasury Bill (T-Bill)"],
  },
];
