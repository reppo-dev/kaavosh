/**
 * Business Real Questions Track 4: Growth, Positioning & Marketing (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/growth-positioning-marketing
 */

import type { InterviewField } from '../../schema';

export const growthPositioningMarketingField: InterviewField = {
  slug: 'growth-positioning-marketing',
  title: {
    fa: 'رشد، جایگاه‌یابی و بازاریابی',
    en: 'Growth, Positioning & Marketing',
  },
  description: {
    fa: '۱۵ پرسش کلیدی دربارهٔ حلقه‌های رشد، جایگاه‌یابی، قیف AARRR، ضریب ویروسی K، سئو، Dark Social و اسناد بازاریابی.',
    en: '15 essential questions on growth loops, positioning, AARRR funnels, K-Factor virality, SEO content moats, Dark Social, and attribution.',
  },
  icon: 'megaphone',
  accent: 'rose',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-grw-01',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «جایگاه‌یابی» (Positioning) با «شعار تبلیغاتی» (Tagline) چیست؟',
        en: 'What is the difference between Positioning and a Tagline?',
      },
      tags: ['Positioning', 'Value Proposition'],
      quickAnswer: {
        fa: 'جایگاه‌یابی تصمیم استراتژیک درونی است که مشخص می‌کند محصول شما در برابر چه جایگزینی، برای چه مشتری‌ای و در چه دسته‌بندی‌ای بهترین انتخاب است؛ شعار تبلیغاتی صرفاً بسته‌بندی خلاقانه و کوتاهِ همان جایگاه‌یابی برای مخاطب است.',
        en: 'Positioning is the underlying strategic context defining what you are, who you beat, and who cares most; a tagline is merely the short creative expression built on top of that positioning.',
      },
      steps: [
        {
          title: { fa: 'لنگر ذهنی مشتری', en: 'Set the buyer’s mental frame' },
          detail: {
            fa: 'جایگاه‌یابی به ذهن خریدار می‌گوید شما را با چه چیزی مقایسه کند (مثلاً «ایمیل» در برابر «چت تیمی لحظه‌ای»).',
            en: 'Good positioning immediately tells buyers what category to place you in and what you replace.',
          },
        },
        {
          title: { fa: 'پنج جزء جایگاه‌یابی', en: 'Five building blocks' },
          detail: {
            fa: 'جایگزین رقابتی، قابلیت‌های منحصربه‌فرد، ارزش ملموس، مشتری هدف (ICP) و دسته‌بندی بازار.',
            en: 'Competitive alternatives, unique attributes, differentiated value, target ICP, and market category.',
          },
        },
        {
          title: { fa: 'چرا کپی‌رایتینگ بدون جایگاه‌یابی شکست می‌خورد؟', en: 'Why clever copy cannot fix weak positioning' },
          detail: {
            fa: 'اگر ندانید دقیقاً برای چه کسی و چرا بهترید، زیباترین شعارها هم پیام مبهم و کلیشه‌ای تولید می‌کنند.',
            en: 'Without sharp positioning underneath, even polished copywriting sounds generic and forgettable.',
          },
        },
      ],
      vocab: ['Positioning', 'Ideal Customer Profile (ICP)', 'Value Proposition'],
    },
    {
      id: 'biz-grw-02',
      difficulty: 'junior',
      question: {
        fa: 'قیف دزدان دریایی (AARRR) چیست و چرا معمولاً باید بهینه‌سازی را از وسط قیف شروع کرد نه از بالای آن؟',
        en: 'What is the AARRR Pirate Metrics funnel, and why should you usually optimize the middle before the top?',
      },
      tags: ['AARRR Pirate Metrics', 'Conversion Funnel'],
      quickAnswer: {
        fa: 'AARRR مخفف جذب، فعال‌سازی، ماندگاری، ارجاع و درآمد است. اگر فعال‌سازی و ماندگاری ضعیف باشند، آوردن ترافیک بیشتر به بالای قیف مثل ریختن آب در سطل سوراخ است؛ بنابراین ابتدا باید ریزش میان ثبت‌نام تا ماندگاری را ترمیم کرد.',
        en: 'AARRR stands for Acquisition, Activation, Retention, Referral, and Revenue. Pouring more acquisition traffic into broken activation and retention wastes budget—patch the middle of the bucket before opening the faucet.',
      },
      steps: [
        {
          title: { fa: 'پنج مرحلهٔ سفر کاربر', en: 'Five funnel stages' },
          detail: {
            fa: 'کاربر چطور ما را پیدا کرد (A)، آیا اولین تجربهٔ خوب را دید (A)، آیا برگشت (R)، آیا دیگران را آورد (R)، آیا پول داد (R).',
            en: 'Track how users find you, reach first value, return repeatedly, invite others, and pay.',
          },
        },
        {
          title: { fa: 'یافتن بزرگ‌ترین گلوگاه', en: 'Find the steepest drop-off' },
          detail: {
            fa: 'بهبود نرخ فعال‌سازی از ۲۰٪ به ۴۰٪، خروجی کل قیف را دو برابر می‌کند بدون یک ریال هزینهٔ تبلیغ بیشتر.',
            en: 'Doubling activation from 20% to 40% doubles downstream revenue with zero extra ad spend.',
          },
        },
        {
          title: { fa: 'ترتیب منطقی اجرا', en: 'Retention before scale' },
          detail: {
            fa: 'تیم‌های رشد حرفه‌ای اغلب قیف را از Retention و Activation به سمت Acquisition بهینه می‌کنند.',
            en: 'Seasoned growth teams harden Activation and Retention first, then scale Acquisition.',
          },
        },
      ],
      vocab: ['AARRR Pirate Metrics', 'Conversion Funnel', 'Activation Rate'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-grw-03',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «قیف خطی» (Funnel) با «حلقهٔ رشد» (Growth Loop) چیست؟',
        en: 'How does a Growth Loop differ from a traditional linear Funnel?',
      },
      tags: ['Growth Loop', 'Conversion Funnel'],
      quickAnswer: {
        fa: 'قیف خطی ورودی می‌گیرد و در انتها تمام می‌شود—اگر بودجهٔ تبلیغات را قطع کنید رشد می‌ایستد. در حلقهٔ رشد، خروجی یک چرخه (محتوای تولیدی کاربر، لینک اشتراک‌گذاری، یا سود فروش) به‌طور خودکار ورودی چرخهٔ بعدی را تولید و رشد مرکب ایجاد می‌کند.',
        en: 'A linear funnel stops the moment you stop feeding paid inputs into the top. A growth loop feeds the output of one cohort—shared links, UGC pages, or reinvested revenue—directly back in to acquire the next cohort.',
      },
      steps: [
        {
          title: { fa: 'محدودیت قیف خطی', en: 'Linear funnel fatigue' },
          detail: {
            fa: 'کانال‌های پولی در طول زمان گران‌تر و اشباع‌تر می‌شوند، پس رشد خطی به‌سرعت پرهزینه می‌شود.',
            en: 'Ad auctions grow more expensive over time, turning pure paid funnels into an uphill treadmill.',
          },
        },
        {
          title: { fa: 'سه نوع اصلی حلقهٔ رشد', en: 'Three core loop families' },
          detail: {
            fa: 'حلقه‌های ویروسی/همکاری (مثل Figma و Loom)، حلقه‌های محتوایی/سئو (مثل Pinterest و TripAdvisor) و حلقه‌های پولی با بازگشت سریع.',
            en: 'Viral/collaboration loops (Figma, Loom), UGC/SEO content loops (Pinterest), and rapid-payback paid loops.',
          },
        },
        {
          title: { fa: 'مزیت دفاعی حلقه', en: 'Why loops are harder to copy' },
          detail: {
            fa: 'حلقهٔ رشد درون محصول، توزیع و مدل درآمدی تنیده شده و برخلاف یک کمپین تبلیغاتی به‌سادگی کپی نمی‌شود.',
            en: 'Because loops blend product mechanics and distribution, competitors cannot simply copy your ad creative.',
          },
        },
      ],
      vocab: ['Growth Loop', 'Conversion Funnel', 'Referral Loop'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-grw-04',
      difficulty: 'junior',
      question: {
        fa: 'چگونه پروفایل مشتری ایده‌آل (ICP) تعریف کنیم و چرا تمرکز روی «همه» به رشد ضربه می‌زند؟',
        en: 'How do you define an Ideal Customer Profile (ICP), and why does targeting “everyone” hurt growth?',
      },
      tags: ['Ideal Customer Profile (ICP)', 'Customer Segmentation'],
      quickAnswer: {
        fa: 'ICP توصیف دقیق شرکت‌ها یا افرادی است که بیشترین درد را دارند، سریع‌ترین تصمیم خرید را می‌گیرند، بالاترین ماندگاری را نشان می‌دهند و محصول را به دیگران معرفی می‌کنند. پیام‌رسانی برای «همه» آن‌قدر کلی می‌شود که هیچ‌کس حس نمی‌کند مخاطب اصلی است.',
        en: 'An ICP defines the specific customers who feel the sharpest pain, convert fastest, retain longest, and expand most. Messaging aimed at “everyone” becomes so vague that nobody feels it was built for them.',
      },
      steps: [
        {
          title: { fa: 'تحلیل بهترین مشتریان فعلی', en: 'Mine your top 10–20% customers' },
          detail: {
            fa: 'مشتریانی را بررسی کنید که سریع فعال شده‌اند، کمترین تیکت نارضایتی را داشته‌اند و بیشترین NRR را ساخته‌اند.',
            en: 'Profile existing accounts with the fastest payback, highest usage depth, and lowest support friction.',
          },
        },
        {
          title: { fa: 'تعریف «ضد-ICP» (چه کسی را نمی‌خواهیم)', en: 'Define your Anti-ICP' },
          detail: {
            fa: 'مشخص‌کردن مشتریانی که نباید جذب شوند (مثلاً شرکت‌های نیازمند سفارشی‌سازی سنگین) جلوی هدررفت زمان فروش را می‌گیرد.',
            en: 'Explicitly naming poor-fit buyers stops sales and marketing from chasing high-churn accounts.',
          },
        },
        {
          title: { fa: 'توسعهٔ تدریجی پس از تسلط', en: 'Expand only after winning the wedge' },
          detail: {
            fa: 'تمرکز تیز در شروع باعث نمی‌شود کوچک بمانید؛ برعکس، سریع‌ترین راه تسخیر اولین بازار و حرکت به بخش‌های مجاور است.',
            en: 'Starting narrow builds intense word-of-mouth that funds expansion into adjacent segments later.',
          },
        },
      ],
      vocab: ['Ideal Customer Profile (ICP)', 'Customer Segmentation', 'Positioning'],
    },
    {
      id: 'biz-grw-05',
      difficulty: 'junior',
      question: {
        fa: 'سه اصل کلیدی در بهینه‌سازی نرخ تبدیل صفحهٔ فرود (Landing Page) چیست؟',
        en: 'What are the three core principles of Landing Page Optimization?',
      },
      tags: ['Landing Page Optimization', 'Conversion Funnel'],
      quickAnswer: {
        fa: '۱) شفافیت فوری بالای صفحه (ظرف ۵ ثانیه معلوم شود محصول چیست و چه دردی حل می‌کند)، ۲) اثبات اجتماعی معتبر و مشخص (نه شعارهای کلی)، و ۳) یک دعوت به اقدام (CTA) روشن با کمترین اصطکاک و هم‌خوان با وعدهٔ تبلیغ.',
        en: '1) Instant above-the-fold clarity (what it is and why it matters in 5 seconds), 2) concrete social proof matching the visitor’s peers, and 3) one clear low-friction CTA that matches the ad or search promise.',
      },
      steps: [
        {
          title: { fa: 'هم‌خوانی پیام (Message Match)', en: 'Preserve Message Match' },
          detail: {
            fa: 'تیتر صفحهٔ فرود باید دقیقاً ادامهٔ همان وعده‌ای باشد که کاربر در تبلیغ یا نتیجهٔ جست‌وجو روی آن کلیک کرده است.',
            en: 'Mirror the exact headline promise and terminology from the ad or search query that brought the visitor.',
          },
        },
        {
          title: { fa: 'وضوح به‌جای بازی با کلمات', en: 'Clarity beats cleverness' },
          detail: {
            fa: 'به‌جای شعارهای انتزاعی مثل «آیندهٔ کار را متحول کنید»، دقیق بگویید چه کاری را چطور بهتر انجام می‌دهد و تصویر واقعی محصول را نشان دهید.',
            en: 'Trade vague slogans for plain benefits and a crisp visual showing the real product in action.',
          },
        },
        {
          title: { fa: 'کاهش اضطراب و اصطکاک', en: 'Reduce friction and anxiety' },
          detail: {
            fa: 'حذف فیلدهای غیرضروری فرم و بیان شفاف نکاتی مثل «بدون نیاز به کارت بانکی» نرخ شروع را به‌شکل ملموس بالا می‌برد.',
            en: 'Trim form fields and add reassuring microcopy (“no credit card required”, “cancel anytime”) near the CTA.',
          },
        },
      ],
      vocab: ['Landing Page Optimization', 'Conversion Funnel', 'Value Proposition'],
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-grw-06',
      difficulty: 'mid',
      question: {
        fa: 'ضریب ویروسی (K-Factor) چیست و چرا حتی K = 0.4 هم برای رشد کسب‌وکار فوق‌العاده ارزشمند است؟',
        en: 'What is Viral Coefficient (K-Factor), and why is even K = 0.4 enormously valuable?',
      },
      tags: ['Viral Coefficient (K-Factor)', 'Referral Loop', 'Growth Loop'],
      quickAnswer: {
        fa: 'K = میانگین دعوت‌های هر کاربر × نرخ تبدیل دعوت‌شدگان. اگرچه رشد کاملاً خودکار و نمایی به K > 1 نیاز دارد (که بسیار نادر است)، اما حتی K = 0.4 یعنی هر ۱۰۰ مشتری پولی که جذب می‌کنید، در نهایت ۶۷ مشتری رایگانِ اضافه می‌آورند (ضریب تقویتی 1 / (1 − K)) و CAC واقعی را به‌شدت می‌شکنند.',
        en: 'K = (invites sent per user) × (invite conversion rate). While pure exponential virality requires K > 1 (very rare), even K = 0.4 multiplies every 100 paid users into 167 total users via 1 / (1 − K), slashing effective CAC.',
      },
      steps: [
        {
          title: { fa: 'محاسبهٔ اثر تقویتی (Viral Amplifier)', en: 'The amplification multiplier' },
          detail: {
            fa: 'به‌ازای هر ۱۰۰ کاربر اولیه با K = 0.4: موج اول ۴۰ نفر، موج دوم ۱۶ نفر، موج سوم ۶ نفر… مجموعاً ۱۶۷ کاربر با بودجهٔ ۱۰۰ نفر.',
            en: '100 users invite 40, who invite 16, who invite 6… yielding 167 total users from 100 paid acquisitions.',
          },
        },
        {
          title: { fa: 'اهمیت زمان چرخهٔ ویروسی (Cycle Time)', en: 'Viral Cycle Time matters as much as K' },
          detail: {
            fa: 'اگر دعوت‌ها ظرف ۲ ساعت ارسال و قبول شوند، رشد بسیار سریع‌تر از زمانی است که ۲ هفته طول بکشد.',
            en: 'Compressing the time between signup and a friend’s activation compounds growth far faster than tiny tweaks to K.',
          },
        },
        {
          title: { fa: 'ویروسی‌بودن ذاتی در برابر انگیزشی', en: 'Inherent vs incentivized virality' },
          detail: {
            fa: 'قوی‌ترین K زمانی ساخته می‌شود که استفاده از محصول به‌طور طبیعی همکاری با دیگران را بطلبد (ارسال فایل، لینک جلسه، فاکتور).',
            en: 'Inherent product virality (sharing docs, meeting links, invoices) outlasts cash referral bribes.',
          },
        },
      ],
      vocab: ['Viral Coefficient (K-Factor)', 'Referral Loop', 'Growth Loop'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-grw-07',
      difficulty: 'mid',
      question: {
        fa: 'چه زمانی جذب پولی (Paid) را انتخاب کنیم و چه زمانی سرمایه‌گذاری روی سئو و خندق محتوایی (Organic) منطقی‌تر است؟',
        en: 'When should you invest in Paid acquisition versus SEO and a Content Moat?',
      },
      tags: ['Organic vs Paid Acquisition', 'Search Engine Optimization (SEO)', 'Content Moat'],
      quickAnswer: {
        fa: 'جذب پولی سریع است و برای آزمایش پیام، راه‌اندازی اولیه و مقیاس‌گیریِ محصول با بازگشت CAC سریع عالی است؛ اما اجاره‌ای است. سئو و محتوا کند شروع می‌شوند (۶ تا ۱۲ ماه) اما دارایی انباشت‌پذیر می‌سازند که هزینهٔ جذب را در بلندمدت کاهش می‌دهد—به‌شرطی که مشتریان واقعاً در گوگل دنبال راه‌حل بگردند.',
        en: 'Paid acquisition is fast and testable—ideal for validating messaging and scaling strong unit economics—but rented. SEO and content take 6–12 months to compound into an owned moat, provided buyers actively search for solutions.',
      },
      steps: [
        {
          title: { fa: 'آزمون وجود تقاضای جست‌وجو', en: 'Check for existing search intent' },
          detail: {
            fa: 'اگر دسته‌بندی کاملاً جدیدی خلق کرده‌اید که کسی اسمش را جست‌وجو نمی‌کند، سئو روی نام محصول جواب نمی‌دهد؛ باید روی «مسئلهٔ کاربر» محتوا بسازید یا تقاضا خلق کنید.',
            en: 'If nobody searches for your new category yet, SEO must target problem queries while social/PR creates demand.',
          },
        },
        {
          title: { fa: 'شرط توجیه تبلیغات پولی', en: 'Paid requires healthy payback' },
          detail: {
            fa: 'تبلیغات پولی فقط زمانی پایدار است که ارزش طول عمر مشتری هزینهٔ کلیک روبه‌افزایش را پوشش دهد.',
            en: 'Paid channels only scale sustainably when gross-margin LTV comfortably clears rising auction CPCs.',
          },
        },
        {
          title: { fa: 'ساخت خندق محتوایی غیرقابل‌کپی', en: 'Build a defensible content moat' },
          detail: {
            fa: 'در عصر محتوای تکراری، فقط داده‌های اختصاصی، ابزارهای تعاملی رایگان، راهنماهای عمیق و صفحات تولیدی محصول خندق سئو می‌سازند.',
            en: 'Generic blog posts no longer rank; proprietary data studies, free interactive tools, and programmatic product pages win.',
          },
        },
      ],
      vocab: ['Organic vs Paid Acquisition', 'Search Engine Optimization (SEO)', 'Content Moat'],
    },
    {
      id: 'biz-grw-08',
      difficulty: 'mid',
      question: {
        fa: '«شبکهٔ اجتماعی تاریک» (Dark Social) چیست و چرا داشبوردهای آنالیتیکس بخش بزرگی از تقاضای واقعی را اشتباه گزارش می‌دهند؟',
        en: 'What is Dark Social, and why do analytics dashboards misattribute so much real B2B demand?',
      },
      tags: ['Dark Social', 'Attribution Modeling'],
      quickAnswer: {
        fa: 'Dark Social اشتراک‌گذاری و توصیه‌هایی است که در کانال‌های خصوصی و غیرقابل‌ردیابی (اسلک، واتساپ، تلگرام، پادکست، گفتگوهای رودررو) رخ می‌دهد. وقتی کاربر بعد از توصیهٔ همکارش نام شما را گوگل می‌کند، داشبورد اعتبار را به «جست‌وجوی برند» یا «مستقیم» می‌دهد و کانال واقعی را نادیده می‌گیرد.',
        en: 'Dark Social is word-of-mouth inside private, untrackable channels—Slack groups, WhatsApp, podcasts, and peer chats. When a buyer later Googles your name, software credits “Direct” or “Branded Search” and hides the real trigger.',
      },
      steps: [
        {
          title: { fa: 'خطای مدل آخرین کلیک', en: 'The last-click mirage' },
          detail: {
            fa: 'مدل آخرین کلیک به تبلیغات جست‌وجوی نام برند بیش‌ازحد اعتبار می‌دهد و باعث می‌شود بودجهٔ محتوا و جامعه که تقاضا را ساخته‌اند قطع شود.',
            en: 'Last-touch over-credits branded search ads and tricks leaders into cutting the content or community that created demand.',
          },
        },
        {
          title: { fa: 'ترکیب خوداظهاری با دادهٔ نرم‌افزاری', en: 'Add self-reported attribution' },
          detail: {
            fa: 'یک فیلد متنی سادهٔ «چطور با ما آشنا شدید؟» در فرم ثبت‌نام یا دمو، دقیقاً نام پادکست، گروه یا همکار معرف را آشکار می‌کند.',
            en: 'A simple open-text “How did you hear about us?” field on signup forms uncovers hidden podcasts and peer referrals.',
          },
        },
        {
          title: { fa: 'طراحی محتوا برای اشتراک‌پذیری خصوصی', en: 'Create shareable insight' },
          detail: {
            fa: 'نمودارهای شفاف، راهنماهای کاربردی و ابزارهای کوچک بدون فرم اجباری، بیشترین اشتراک‌گذاری را در گروه‌های تخصصی دارند.',
            en: 'Ungated visual guides, benchmarks, and crisp charts travel naturally through private peer communities.',
          },
        },
      ],
      vocab: ['Dark Social', 'Attribution Modeling', 'Community-Led Growth'],
    },
    {
      id: 'biz-grw-09',
      difficulty: 'mid',
      question: {
        fa: 'در مدل فریمیوم (Freemium)، چگونه مرز میان نسخهٔ رایگان و پولی را طوری بگذاریم که هم رشد بیاورد و هم نرخ تبدیل سالم بماند؟',
        en: 'In a Freemium model, where should you draw the paywall so free users grow awareness without cannibalizing paid revenue?',
      },
      tags: ['Freemium Conversion', 'Freemium vs Free Trial', 'Product-Led Growth (PLG)'],
      quickAnswer: {
        fa: 'نسخهٔ رایگان باید آن‌قدر مفید باشد که کاربر فردی به ارزش واقعی برسد و محصول را معرفی کند، اما دیوار پرداخت (Paywall) دقیقاً روی محور «مقیاس و همکاری سازمانی» قرار گیرد—یعنی جایی که کاربر موفق شده و حالا به تیم بیشتر، تاریخچهٔ نامحدود، امنیت یا اتوماسیون نیاز دارد.',
        en: 'Give away enough value for an individual to succeed and spread the product, then place the paywall along natural scale axes—team collaboration, usage history, admin security, or automation—where willingness to pay spikes.',
      },
      steps: [
        {
          title: { fa: 'پرهیز از دو افراط', en: 'Avoid both extremes' },
          detail: {
            fa: 'اگر رایگان بیش‌ازحد محدود باشد کسی فعال نمی‌شود؛ اگر همه‌چیز رایگان باشد نرخ تبدیل زیر ۱٪ می‌ماند و هزینهٔ سرور رشد می‌کند.',
            en: 'Too stingy kills activation and word-of-mouth; too generous leaves conversion below 1% while inflating support costs.',
          },
        },
        {
          title: { fa: 'گره‌زدن دیوار پرداخت به موفقیت مشتری', en: 'Gate on success, not curiosity' },
          detail: {
            fa: 'محدودیت‌های هوشمند (مثل تعداد پروژهٔ فعال، اعضای تیم یا آرشیو ۹۰روزه) فقط وقتی لمس می‌شوند که کاربر قبلاً عاشق محصول شده است.',
            en: 'Limits like active projects, seat count, or history depth trigger only after the user already relies on you.',
          },
        },
        {
          title: { fa: 'بررسی جایگزین دورهٔ آزمایشی (Free Trial)', en: 'Know when Free Trial beats Freemium' },
          detail: {
            fa: 'اگر محصول شما بازار کوچک یا هزینهٔ زیرساخت بالا دارد و اثر ویروسی ندارد، دورهٔ آزمایشی ۱۴روزه معمولاً بسیار سودآورتر از فریمیوم است.',
            en: 'In niche markets with high serving costs and weak virality, a 14-day free trial usually beats forever-free.',
          },
        },
      ],
      vocab: ['Freemium Conversion', 'Freemium vs Free Trial', 'Value-Based Pricing'],
    },
    {
      id: 'biz-grw-10',
      difficulty: 'mid',
      question: {
        fa: 'رشد جامعه‌محور (Community-Led Growth) چه تفاوتی با داشتن یک کانال تلگرام یا صفحهٔ اینستاگرام معمولی دارد؟',
        en: 'How does Community-Led Growth differ from simply running a social media audience?',
      },
      tags: ['Community-Led Growth', 'Brand Equity'],
      quickAnswer: {
        fa: 'در مخاطب (Audience)، ارتباط یک‌طرفه از برند به افراد است؛ اما در جامعه (Community)، اعضا با یکدیگر ارتباط می‌گیرند، به هم کمک می‌کنند، الگو و دانش می‌سازند و عضویت در جمع به بخشی از هویت حرفه‌ایشان تبدیل می‌شود—که هم پشتیبانی را ارزان می‌کند و هم خندق عمیق می‌سازد.',
        en: 'An audience is one-to-many broadcast from brand to followers; a community is many-to-many peer interaction where members help each other, share templates, and build shared identity—lowering support costs and creating a durable moat.',
      },
      steps: [
        {
          title: { fa: 'ارزش همتا به همتا (Peer-to-Peer)', en: 'Design for peer-to-peer value' },
          detail: {
            fa: 'اگر برند یک هفته ساکت بماند و بحث‌ها بخوابد، آن فضا مخاطب است نه جامعه؛ جامعه حول یک مهارت یا هدف مشترک می‌چرخد.',
            en: 'A true community thrives around a shared craft (like Notion templates or Figma plugins) even when the brand steps back.',
          },
        },
        {
          title: { fa: 'اثر هم‌زمان بر سه بخش قیف', en: 'Compounds acquisition, retention & support' },
          detail: {
            fa: 'جامعهٔ فعال از طریق محتوای کاربران جذب ایجاد می‌کند، هزینهٔ پشتیبانی را کاهش می‌دهد و به دلیل تعلق خاطر، ریزش را کم می‌کند.',
            en: 'Healthy communities simultaneously drive UGC acquisition, peer support deflection, and higher retention.',
          },
        },
        {
          title: { fa: 'حمایت از قهرمانان جامعه', en: 'Empower core champions' },
          detail: {
            fa: 'به‌جای فروش مستقیم داخل گروه، روی توانمندسازی ۵٪ اعضای فعال (سفیران، سازندگان قالب و برگزارکنندگان رویداد) سرمایه‌گذاری کنید.',
            en: 'Resist hard selling inside the community; instead spotlight and reward the top 5% of contributors.',
          },
        },
      ],
      vocab: ['Community-Led Growth', 'Brand Equity', 'Growth Loop'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-grw-11',
      difficulty: 'senior',
      question: {
        fa: 'چه زمانی «طراحی دسته‌بندی جدید» (Category Design) یک حرکت درخشان است و چه زمانی یک اشتباه پرهزینه؟',
        en: 'When is Category Design a brilliant strategy, and when is it a costly mistake?',
      },
      tags: ['Category Design', 'Positioning'],
      quickAnswer: {
        fa: 'ساخت نام و دسته‌بندی تازه تنها وقتی جواب می‌دهد که محصول واقعاً الگوی جدیدی ساخته که در هیچ دستهٔ موجودی نمی‌گنجد و منابع کافی برای آموزش بلندمدت بازار دارید. برای اکثر استارتاپ‌های اولیه، جاگرفتن در یک دستهٔ شناخته‌شده با یک تمایز تیز بسیار سریع‌تر و ارزان‌تر فروش می‌آورد.',
        en: 'Creating a new category only pays off when your product genuinely breaks existing molds and you have the capital to educate the market for years. Most early startups win far faster by entering a known category with a sharp differentiated wedge.',
      },
      steps: [
        {
          title: { fa: 'هزینهٔ پنهان آموزش بازار', en: 'The steep tax of market education' },
          detail: {
            fa: 'اگر خریدار نداند «این چیز چیست و از کدام ردیف بودجه باید بخرد»، چرخهٔ فروش به‌شدت طولانی می‌شود.',
            en: 'If buyers have no budget line or mental slot for your invented label, sales cycles stall.',
          },
        },
        {
          title: { fa: 'استراتژی «زیرمجموعهٔ برنده»', en: 'Win a sub-category first' },
          detail: {
            fa: 'بسیاری از غول‌ها ابتدا به‌عنوان «بهترین نسخه برای یک نیاز مشخص» (مثلاً CRM برای استارتاپ‌ها) شروع کردند و سال‌ها بعد دسته را بازتعریف کردند.',
            en: 'Dominate a clear niche inside an existing category first, then widen the category definition once you have scale.',
          },
        },
        {
          title: { fa: 'شرط موفقیت Category Design', en: 'When it truly works' },
          detail: {
            fa: 'نام‌گذاری یک مشکل دردناک و عمومی (مثل «بازاریابی درون‌گرا» توسط HubSpot) همراه با اکوسیستم محتوایی و تحلیل‌گران صنعت.',
            en: 'Requires naming an undeniable shift (e.g., HubSpot’s Inbound Marketing) backed by relentless content and ecosystem evangelism.',
          },
        },
      ],
      vocab: ['Category Design', 'Positioning', 'Blue Ocean Strategy'],
    },
    {
      id: 'biz-grw-12',
      difficulty: 'senior',
      question: {
        fa: 'چگونه «اثر افزایشی واقعی» (Incrementality) بودجهٔ بازاریابی را می‌سنجید وقتی مدل‌های اسناد دیجیتال خطا دارند؟',
        en: 'How do you measure true marketing Incrementality when digital attribution models break down?',
      },
      tags: ['Attribution Modeling', 'Organic vs Paid Acquisition'],
      quickAnswer: {
        fa: 'اسناد دیجیتال فقط همبستگی را می‌بیند، نه علیت را (مثلاً تبلیغی که کاربری را هدف گرفته که خودش قصد خرید داشت). برای سنجش اثر واقعی، از آزمایش‌های کنترل‌شده مانند Geo-Holdout (خاموش‌کردن تبلیغ در چند شهر هم‌ارز) و مدل‌سازی ترکیب بازاریابی (MMM) استفاده می‌شود.',
        en: 'Click attribution confuses correlation with causation—often claiming credit for buyers who would have converted anyway. Measure true lift via controlled Geo-Holdout tests, Conversion Lift studies, and Marketing Mix Modeling (MMM).',
      },
      steps: [
        {
          title: { fa: 'آزمایش خاموشی جغرافیایی (Geo-Holdout)', en: 'Run Geo-Holdout experiments' },
          detail: {
            fa: 'دو گروه شهر یا منطقهٔ هم‌تراز انتخاب کنید، در گروه کنترل تبلیغ را متوقف کنید و تفاوت واقعی کل فروش دو گروه را اندازه بگیرید.',
            en: 'Match comparable regions, pause spend in control markets, and compare total revenue lift across both groups.',
          },
        },
        {
          title: { fa: 'خطر تبلیغات بازاریابی مجدد (Retargeting)', en: 'Audit Retargeting and Brand Search' },
          detail: {
            fa: 'معمولاً تبلیغات جست‌وجوی نام برند و ریتارگتینگ در داشبورد بالاترین ROAS را دارند ولی کمترین اثر افزایشی واقعی را ایجاد می‌کنند.',
            en: 'Branded search and retargeting boast high dashboard ROAS yet frequently show the lowest incremental lift.',
          },
        },
        {
          title: { fa: 'مثلث سنجش مدرن', en: 'Triangulate three lenses' },
          detail: {
            fa: 'تیم‌های پیشرفته سه روش را کنار هم می‌گذارند: اسناد روزمره برای بهینه‌سازی سریع، تست‌های فصلی Incrementality برای کالیبراسیون، و MMM در مقیاس بزرگ.',
            en: 'Combine day-to-day attribution, periodic incrementality tests for truth calibration, and MMM at scale.',
          },
        },
      ],
      vocab: ['Attribution Modeling', 'Organic vs Paid Acquisition', 'Dark Social'],
    },
    {
      id: 'biz-grw-13',
      difficulty: 'senior',
      question: {
        fa: 'چگونه از «ارزش برند» (Brand Equity) به‌صورت عملی دفاع می‌کنید وقتی مدیر مالی فقط به بازده کوتاه‌مدت تبلیغات عملکردی نگاه می‌کند؟',
        en: 'How do you make a rigorous business case for Brand Equity to a CFO focused on short-term performance ads?',
      },
      tags: ['Brand Equity', 'Customer Acquisition Cost (CAC)', 'Price Elasticity'],
      quickAnswer: {
        fa: 'ارزش برند را با زبان اعداد مالی ترجمه کنید: برند قوی سه شاخص مستقیم در P&L را بهبود می‌دهد—نرخ کلیک و تبدیل تبلیغات پولی را بالا می‌برد (کاهش CAC)، کشش قیمتی را کم می‌کند (قدرت قیمت‌گذاری و حاشیهٔ سود بالاتر) و رشد جست‌وجوی مستقیمِ نام برند را افزایش می‌دهد.',
        en: 'Translate brand into P&L mechanics: strong brand equity lifts paid-ad click and conversion rates (lowering CAC), reduces price elasticity (protecting gross margin), and drives compounding branded search and organic referrals.',
      },
      steps: [
        {
          title: { fa: 'پیوند برند با کارایی تبلیغات عملکردی', en: 'Brand lowers performance CAC' },
          detail: {
            fa: 'خریدار روی تبلیغ برندی که می‌شناسد و به آن اعتماد دارد با نرخ بسیار بالاتری کلیک می‌کند و دمو می‌گیرد.',
            en: 'Familiarity boosts CTR, demo acceptance, and win rates—making every performance-marketing dollar work harder.',
          },
        },
        {
          title: { fa: 'شاخص‌های پیش‌نگر قابل‌سنجش', en: 'Track measurable brand proxies' },
          detail: {
            fa: 'رشد جست‌وجوی مستقیم نام برند (Share of Search)، نرخ برد در برابر رقیب بدون تخفیف و سهم ترافیک مستقیم را گزارش دهید.',
            en: 'Report Share of Search, unprompted direct signups, and win-rate stability without discounting.',
          },
        },
        {
          title: { fa: 'قاعدهٔ تعادل بودجه', en: 'Balance brand and activation' },
          detail: {
            fa: 'پژوهش‌های بلندمدت بازاریابی نشان می‌دهد تخصیص ترکیبی (برندسازی بلندمدت + جذب عملکردی کوتاه‌مدت) بیشترین سود تجمعی را در ۳ سال می‌سازد.',
            en: 'Blend short-term demand capture with ongoing brand building so your future pipeline never dries up.',
          },
        },
      ],
      vocab: ['Brand Equity', 'Price Elasticity', 'Customer Acquisition Cost (CAC)'],
    },
    {
      id: 'biz-grw-14',
      difficulty: 'senior',
      question: {
        fa: 'چگونه یک برنامهٔ ارجاع (Referral Loop) طراحی کنیم که تقلب‌پذیر نباشد و فقط شکارچیان تخفیف را نیاورد؟',
        en: 'How do you design a Referral Loop that attracts high-LTV customers instead of discount hunters and fraud?',
      },
      tags: ['Referral Loop', 'Viral Coefficient (K-Factor)', 'Cohort Analysis'],
      quickAnswer: {
        fa: 'پاداش را از نوع «اعتبار درون‌محصولی» (مثل فضای بیشتر یا اشتراک رایگان) به‌جای پول نقد انتخاب کنید، آن را دوطرفه طراحی نمایید و زمان آزادشدن پاداش را به «تکمیل اقدام ارزشمند» (پرداخت یا فعال‌سازی واقعی دوست) گره بزنید—نه صرفاً ثبت‌نام.',
        en: 'Reward with native product value (extra storage, credits, or months free) instead of cash, make incentives double-sided, and unlock rewards only after the referred friend activates or pays—never on bare signup.',
      },
      steps: [
        {
          title: { fa: 'پاداش هم‌جنس با محصول', en: 'Product-aligned rewards filter intent' },
          detail: {
            fa: 'اعتبار فضای دراپ‌باکس فقط به درد کسی می‌خورد که واقعاً از محصول استفاده می‌کند؛ پول نقد شکارچیان جایزه را جذب می‌کند.',
            en: 'Dropbox’s extra storage only attracted genuine users, whereas cash payouts invite low-retention opportunists.',
          },
        },
        {
          title: { fa: 'ماشهٔ پاداش روی فعال‌سازی واقعی', en: 'Trigger payouts on real value' },
          detail: {
            fa: 'تا وقتی کاربر معرفی‌شده اولین سفارش واقعی را ثبت نکند یا اشتراک پولی نگیرد، پاداش معرف آزاد نمی‌شود.',
            en: 'Require first completed transaction or verified payment before crediting the referrer.',
          },
        },
        {
          title: { fa: 'ارزیابی کوهورت ارجاعی', en: 'Measure referred-cohort LTV' },
          detail: {
            fa: 'ماندگاری و LTV کاربران ارجاعی را جداگانه بسنجید تا مطمئن شوید هزینهٔ پاداش کمتر از CAC کانال‌های دیگر است.',
            en: 'Compare referred-cohort retention and LTV against paid channels to confirm positive unit economics.',
          },
        },
      ],
      vocab: ['Referral Loop', 'Cohort Analysis', 'Unit Economics'],
      visual: 'funnel-vs-growth-loop',
    },
    {
      id: 'biz-grw-15',
      difficulty: 'senior',
      question: {
        fa: 'چگونه تشخیص دهیم یک کانال رشد به «اشباع» (Channel Saturation) رسیده و باید کانال دوم را از همین الان بسازیم؟',
        en: 'How do you diagnose Channel Saturation early and build a second growth engine before growth stalls?',
      },
      tags: ['Growth Loop', 'Organic vs Paid Acquisition', 'Go-to-Market (GTM)'],
      quickAnswer: {
        fa: 'نشانه‌های زودهنگام اشباع شامل صعود پیوستهٔ CAC حاشیه‌ای، افت نرخ کلیک به‌دلیل فرسودگی مخاطب و کاهش کیفیت سرنخ‌ها با افزایش بودجه است. کانال دوم باید ۶ تا ۱۲ ماه پیش از سقف کانال اول (در زمان اوج رشد) آزمایش و پرورش یابد، نه بعد از سقوط رشد.',
        en: 'Early saturation shows up as rising marginal CAC, falling CTR from audience fatigue, and declining lead quality as spend scales. Seed your second growth channel 6–12 months before the first peaks—never after growth stalls.',
      },
      steps: [
        {
          title: { fa: 'پایش منحنی اشباع کانال', en: 'Track marginal efficiency over time' },
          detail: {
            fa: 'فراوانی نمایش (Frequency) و نسبت CAC حاشیه‌ای به میانگین را ماهانه بررسی کنید تا سقف هر کانال را زود ببینید.',
            en: 'Watch ad frequency caps, impression share, and marginal-to-average CAC ratios monthly.',
          },
        },
        {
          title: { fa: 'اختصاص ۱۰ تا ۲۰٪ بودجه به اکتشاف', en: 'Ring-fence 10–20% exploration budget' },
          detail: {
            fa: 'همیشه بخشی از تیم و بودجه را روی آزمایش کانال‌های نامتقارن (شراکت، محتوای برنامه‌محور، جامعه، فروش مستقیم) نگه دارید.',
            en: 'Continuously test asymmetric new channels (partnerships, programmatic SEO, outbound, community) while core growth is healthy.',
          },
        },
        {
          title: { fa: 'تطبیق محصول با کانال جدید', en: 'Expect product-channel fit work' },
          detail: {
            fa: 'هر کانال توزیع به ویژگی‌های محصولی خاص خودش نیاز دارد—محصول را با کانال جدید سازگار کنید نه اینکه فقط تبلیغ را کپی کنید.',
            en: 'Products are built to fit channels, not vice versa; adapt onboarding and pricing when adding a new motion.',
          },
        },
      ],
      vocab: ['Growth Loop', 'Organic vs Paid Acquisition', 'Go-to-Market (GTM)'],
    },
  ],
};
