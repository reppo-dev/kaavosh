/**
 * Business Real Questions Track 7: Fundraising, Equity & Leadership (15 Qs: 5/5/5)
 * Consumed by: src/data/business/questions/index.ts → /domains/business/questions/fundraising-equity-leadership
 */

import type { InterviewField } from '../../schema';

export const fundraisingEquityLeadershipField: InterviewField = {
  slug: 'fundraising-equity-leadership',
  title: {
    fa: 'جذب سرمایه، سهام و رهبری سازمانی',
    en: 'Fundraising, Equity & Leadership',
  },
  description: {
    fa: '۱۵ پرسش سرنوشت‌ساز دربارهٔ جدول سهام، وستینگ، SAFE، رقیق‌شدن، ترجیح نقدینگی، هیئت‌مدیره و رهبری تیم‌های مقیاس‌پذیر.',
    en: '15 high-stakes questions on cap tables, vesting cliffs, post-money SAFEs, dilution math, liquidation preferences, boards, and leadership.',
  },
  icon: 'pie-chart',
  accent: 'sky',
  questions: [
    /* ── Junior (5) ── */
    {
      id: 'biz-fnd-01',
      difficulty: 'junior',
      question: {
        fa: 'چرا «وستینگ ۴ساله با کلیف ۱ساله» (Vesting & Cliff) حتی برای هم‌بنیان‌گذاران صمیمی ضروری است؟',
        en: 'Why is a 4-year vesting schedule with a 1-year cliff essential even for close co-founders?',
      },
      tags: ['Vesting & Cliff', 'Cap Table'],
      quickAnswer: {
        fa: 'بدون وستینگ، اگر یک هم‌بنیان‌گذار بعد از ۳ ماه شرکت را ترک کند، با مثلاً ۴۰٪ سهام (Dead Equity) می‌رود و بنیان‌گذارِ مانده باید سال‌ها برای او کار کند و هیچ سرمایه‌گذاری هم روی چنین جدول سهامی سرمایه‌گذاری نمی‌کند. با کلیف ۱ساله، اگر کسی زیر یک سال برود صفر درصد سهام می‌برد و پس از آن ماهانه سهامش آزاد می‌شود.',
        en: 'Without vesting, a co-founder who leaves after 3 months walks away with 40% “dead equity,” making the startup uninvestable. A 4-year schedule with a 1-year cliff grants 0% before month 12, 25% at year 1, and monthly accrual thereafter.',
      },
      steps: [
        {
          title: { fa: 'محافظت از هر دو طرف', en: 'Protects everyone fairly' },
          detail: {
            fa: 'وستینگ نشانهٔ بی‌اعتمادی نیست؛ بیمه‌نامه‌ای است که تضمین می‌کند مالکیت سهام با ارزش واقعیِ ساخته‌شده در طول ۴ سال هم‌تراز است.',
            en: 'Vesting is not distrust—it aligns long-term ownership with actual multi-year contribution.',
          },
        },
        {
          title: { fa: 'سازوکار کلیف ۱ساله', en: 'How the 1-year cliff works' },
          detail: {
            fa: 'در پایان ماه دوازدهم ۲۵٪ سهام یک‌جا آزاد می‌شود و ۷۵٪ باقی‌مانده طی ۳۶ ماه بعدی (حدود ۲٫۰۸٪ در ماه) آزاد می‌گردد.',
            en: '25% vests on the 1-year anniversary, and the remaining 75% vests in equal monthly slices over the next 36 months.',
          },
        },
        {
          title: { fa: 'وستینگ معکوس برای بنیان‌گذاران', en: 'Reverse vesting for founders' },
          detail: {
            fa: 'بنیان‌گذاران معمولاً سهام را روز اول می‌خرند، اما شرکت حق بازخرید سهام وست‌نشده را به قیمت ناچیز اولیه دارد.',
            en: 'Founders hold shares upfront subject to a company repurchase right on unvested shares if they depart early.',
          },
        },
      ],
      vocab: ['Vesting & Cliff', 'Cap Table', 'Equity Dilution'],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'biz-fnd-02',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت ارزش‌گذاری Pre-Money و Post-Money چیست و درصد سهام سرمایه‌گذار چگونه محاسبه می‌شود؟',
        en: 'What is the difference between Pre-Money and Post-Money valuation, and how do you compute investor ownership?',
      },
      tags: ['Pre-Money vs Post-Money Valuation', 'Equity Dilution'],
      quickAnswer: {
        fa: 'Pre-Money ارزش شرکت پیش از ورود پول تازه است و Post-Money = Pre-Money + مبلغ سرمایه‌گذاری. درصد سهام سرمایه‌گذار همیشه برابر است با «مبلغ سرمایه‌گذاری تقسیم بر Post-Money»—مثلاً ۲ میلیون سرمایه‌گذاری روی Pre-Money هشت میلیونی یعنی Post-Money ده میلیونی و دقیقاً ۲۰٪ سهام (نه ۲۵٪!).',
        en: 'Post-Money = Pre-Money + New Investment. Investor ownership is always Investment / Post-Money—so raising $2M on an $8M pre-money gives a $10M post-money and exactly 20% ownership (not 25%).',
      },
      steps: [
        {
          title: { fa: 'چرا درصد روی Post-Money حساب می‌شود؟', en: 'Always divide by Post-Money' },
          detail: {
            fa: 'چون پول سرمایه‌گذار وارد حساب بانکی شرکت می‌شود و ارزش کل شرکت پس از معامله به اندازهٔ آن پول بزرگ‌تر شده است.',
            en: 'The fresh cash sits on the company balance sheet, so the investor owns a slice of the enlarged post-money pie.',
          },
        },
        {
          title: { fa: 'اشتباه رایج مذاکره', en: 'Always clarify pre vs post' },
          detail: {
            fa: '«۲ میلیون روی ۱۰ میلیون» اگر Pre باشد معادل ۱۶٫۷٪ و اگر Post باشد معادل ۲۰٪ سهام است—تفاوتی بسیار بزرگ در خروج.',
            en: '“$2M at $10M” means 16.7% if pre-money vs 20% if post-money—never leave it ambiguous.',
          },
        },
        {
          title: { fa: 'رقیق‌شدن سالم در برابر رقیق‌شدن مخرب', en: 'Smaller slice of a much bigger pie' },
          detail: {
            fa: 'داشتن ۶۰٪ از شرکت ۵۰ میلیون دلاری بسیار ارزشمندتر از ۱۰۰٪ از شرکت ۱ میلیون دلاری است—به‌شرطی که سرمایه واقعاً رشد بسازد.',
            en: 'Dilution is healthy when new capital grows total enterprise value far faster than your percentage shrinks.',
          },
        },
      ],
      vocab: ['Pre-Money vs Post-Money Valuation', 'Equity Dilution', 'Cap Table'],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'biz-fnd-03',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت «نرخ سوزاندن ناخالص» (Gross Burn)، «خالص» (Net Burn) و «باند فرود» (Runway) چیست؟',
        en: 'What is the difference between Gross Burn, Net Burn, and Runway?',
      },
      tags: ['Runway & Burn Rate', 'Bootstrapping'],
      quickAnswer: {
        fa: 'Gross Burn کل هزینه‌های نقدی ماهانهٔ شرکت است؛ Net Burn برابر است با هزینه‌های نقدی منهای درآمد نقدی وصول‌شده (کسری واقعی ماهانه). Runway یعنی «موجودی نقد فعلی ÷ Net Burn ماهانه» که نشان می‌دهد چند ماه تا تمام‌شدن پول فرصت دارید.',
        en: 'Gross Burn is total monthly cash spent; Net Burn is monthly cash spent minus cash collected. Runway = Cash Balance / Monthly Net Burn, showing how many months remain before hitting zero cash.',
      },
      steps: [
        {
          title: { fa: 'مبنای نقدی نه تعهدی', en: 'Track actual cash, not booked invoices' },
          detail: {
            fa: 'فاکتوری که ۶۰ روز دیگر پرداخت می‌شود امروز حقوق کارمندان را نمی‌دهد؛ Runway باید روی نقد واقعی بانک حساب شود.',
            en: 'Unpaid invoices cannot make payroll—always calculate burn and runway on actual bank cash flow.',
          },
        },
        {
          title: { fa: 'قانون ۶ ماه قبل از پایان باند فرود', en: 'Start raising with 6–9 months left' },
          detail: {
            fa: 'جذب سرمایه معمولاً ۳ تا ۶ ماه طول می‌کشد؛ اگر با ۲ ماه Runway سراغ سرمایه‌گذار بروید هیچ اهرم مذاکره‌ای ندارید.',
            en: 'Fundraising takes 3–6 months; waiting until 2 months of cash remain destroys your negotiating leverage.',
          },
        },
        {
          title: { fa: 'آزمون Default Alive', en: 'Check Default Alive vs Default Dead' },
          detail: {
            fa: 'اگر با نرخ رشد درآمد و هزینهٔ فعلی پیش از تمام‌شدن پول به سوددهی برسید «Default Alive» هستید و در موقعیت قدرت قرار دارید.',
            en: 'If current revenue growth reaches breakeven before cash runs out, you are Default Alive and control your destiny.',
          },
        },
      ],
      vocab: ['Runway & Burn Rate', 'Bootstrapping', 'Burn Multiple'],
    },
    {
      id: 'biz-fnd-04',
      difficulty: 'junior',
      question: {
        fa: '«امنیت روانی» (Psychological Safety) در تیم چیست و چه تفاوتی با «تعارف و استاندارد پایین» دارد؟',
        en: 'What is Psychological Safety on a team, and why does it NOT mean being overly nice or lowering standards?',
      },
      tags: ['Psychological Safety', 'Radical Candor'],
      quickAnswer: {
        fa: 'امنیت روانی یعنی اعضا مطمئن باشند اگر سوال ساده بپرسند، اشتباهشان را زود گزارش دهند یا با نظر مدیر مخالفت منطقی کنند، تحقیر یا تنبیه نمی‌شوند. امنیت روانی بالا کنار «پاسخ‌گویی و استاندارد بالا» منطقهٔ یادگیری و عملکرد عالی را می‌سازد—نه منطقهٔ راحتی و بی‌تفاوتی.',
        en: 'Psychological safety is the shared belief that speaking up with questions, dissent, or early mistakes will not be punished or humiliated. Paired with high accountability, it creates a learning zone—not a cozy low-bar comfort zone.',
      },
      steps: [
        {
          title: { fa: 'چرا نبود امنیت روانی خطرناک است؟', en: 'Silence kills quality and speed' },
          detail: {
            fa: 'در تیم‌های ترسو، مهندسان باگ‌ها را پنهان می‌کنند، فروشندگان از ریسک معاملات نمی‌گویند و بحران‌ها وقتی آشکار می‌شوند که دیگر دیر است.',
            en: 'In fearful teams, bad news travels slowly and tiny defects snowball into public outages or failed launches.',
          },
        },
        {
          title: { fa: 'نقش الگوسازی رهبر', en: 'Leaders go first' },
          detail: {
            fa: 'وقتی مدیر خودش علنی می‌گوید «اینجا اشتباه کردم» یا «نظر مخالف را بشنویم»، فضا برای صداقت کل تیم باز می‌شود.',
            en: 'When managers admit mistakes openly and invite dissent, teammates follow immediately.',
          },
        },
        {
          title: { fa: 'ترکیب با صراحت همدلانه', en: 'Pair with Radical Candor' },
          detail: {
            fa: 'امنیت روانی اجازه می‌دهد بازخورد سخت و مستقیم را با نیت رشد همکار بدهید بدون آنکه رابطه تخریب شود.',
            en: 'High trust makes direct, high-standards critique safe to give and safe to hear.',
          },
        },
      ],
      vocab: ['Psychological Safety', 'Radical Candor', 'Incident Postmortem'],
    },
    {
      id: 'biz-fnd-05',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت SAFE با اوراق قرضهٔ قابل‌تبدیل (Convertible Note) در جذب سرمایهٔ اولیه چیست؟',
        en: 'What is the difference between a SAFE and a Convertible Note in seed fundraising?',
      },
      tags: ['SAFE (Simple Agreement for Future Equity)', 'Convertible Note'],
      quickAnswer: {
        fa: 'هر دو ابزار سریع جذب سرمایهٔ اولیه هستند که در دور بعدی به سهام تبدیل می‌شوند؛ اما Convertible Note «بدهی» است، نرخ بهره دارد و تاریخ سررسید (Maturity Date) دارد که می‌تواند شرکت را تحت فشار بازپرداخت قرار دهد، در حالی که SAFE بدهی نیست و نه بهره دارد و نه تاریخ سررسید.',
        en: 'Both let startups raise seed money quickly and convert into equity later. A Convertible Note is legal debt carrying interest and a maturity deadline; a SAFE is not debt, carries zero interest, and has no maturity date.',
      },
      steps: [
        {
          title: { fa: 'سقف ارزش‌گذاری (Valuation Cap) و تخفیف', en: 'Valuation Cap & Discount' },
          detail: {
            fa: 'سرمایه‌گذار اولیه در ازای پذیرش ریسک زودهنگام، یا تخفیف (مثلاً ۲۰٪) یا سقف ارزش‌گذاری می‌گیرد تا در دور بعدی سهام ارزان‌تری بخرد.',
            en: 'Early backers get a valuation cap and/or discount (e.g., 20%) rewarding them for investing before a priced round.',
          },
        },
        {
          title: { fa: 'تفاوت Post-Money SAFE با Pre-Money', en: 'Post-Money SAFE clarity' },
          detail: {
            fa: 'در استاندارد جدید YC (Post-Money SAFE)، درصد سرمایه‌گذار از همان لحظه دقیقاً مشخص است، اما رقیق‌شدن تمام SAFEهای بعدی کاملاً روی دوش بنیان‌گذاران می‌افتد.',
            en: 'YC’s Post-Money SAFE locks exact investor % upfront, meaning stacking multiple SAFEs dilutes only the founders.',
          },
        },
        {
          title: { fa: 'سرعت و هزینهٔ حقوقی پایین', en: 'Low legal cost and fast closing' },
          detail: {
            fa: 'چون SAFE سند استاندارد ۵صفحه‌ای است، مذاکره و امضایش ظرف چند روز و با هزینهٔ حقوقی اندک انجام می‌شود.',
            en: 'Because standard SAFEs are ~5 pages, founders can close checks individually in days without heavy legal bills.',
          },
        },
      ],
      vocab: ['SAFE (Simple Agreement for Future Equity)', 'Convertible Note', 'Pre-Money vs Post-Money Valuation'],
      visual: 'cap-table-vesting-cliff',
    },

    /* ── Mid (5) ── */
    {
      id: 'biz-fnd-06',
      difficulty: 'mid',
      question: {
        fa: '«استخر اختیار سهام پیش‌ازپول» (Option Pool Shuffle) چگونه به‌شکل نامرئی سهم بنیان‌گذاران را رقیق‌تر از عدد ظاهری می‌کند؟',
        en: 'How does the Pre-Money “Option Pool Shuffle” quietly dilute founders more than the headline valuation suggests?',
      },
      tags: ['Option Pool', 'Equity Dilution', 'Term Sheet'],
      quickAnswer: {
        fa: 'سرمایه‌گذار اغلب در ترم‌شیت شرط می‌کند پیش از ورود سرمایه‌اش یک استخر سهام ۱۰ تا ۱۵ درصدی (Post-Money) برای استخدام‌های آینده ایجاد شود. چون این استخر از بخش «پیش‌ازپول» (Pre-Money) ساخته می‌شود، کل رقیق‌شدن آن فقط از سهم بنیان‌گذاران کم می‌شود و عملاً ارزش‌گذاری واقعی شما را پایین می‌آورد.',
        en: 'Investors routinely require a fresh 10–15% post-money employee option pool to be created inside the Pre-Money valuation. That forces 100% of the pool dilution onto existing founders, lowering your effective pre-money price.',
      },
      steps: [
        {
          title: { fa: 'مثال عددی شفاف', en: 'Quick numeric check' },
          detail: {
            fa: 'روی Pre-Money ۸ میلیونی و جذب ۲ میلیون، اگر ۱۵٪ استخر جدید داخل Pre-Money جا داده شود، ارزش واقعی سهام بنیان‌گذاران نه ۸ میلیون بلکه ۶٫۵ میلیون دلار است!',
            en: 'On an $8M pre / $10M post deal, stuffing a 15% ($1.5M) option pool into pre-money shrinks founders’ real pre-money value to $6.5M.',
          },
        },
        {
          title: { fa: 'چگونه حرفه‌ای مذاکره کنیم؟', en: 'How to negotiate pool size' },
          detail: {
            fa: 'یک برنامهٔ استخدام دقیق ۱۸ماهه بسازید و دقیقاً نشان دهید به مثلاً ۸٪ استخر نیاز دارید نه ۱۵٪ دلخواه—تا سهام اضافی بی‌دلیل رقیق نشود.',
            en: 'Bring a bottom-up 18-month hiring plan proving you only need an 8% pool instead of an arbitrary 15%.',
          },
        },
        {
          title: { fa: 'ارزش‌گذاری 409A برای قیمت اعمال', en: '409A Valuation for employee grants' },
          detail: {
            fa: 'پس از هر دور سرمایه‌گذاری، ارزش‌گذاری مستقل 409A قیمت اعمال (Strike Price) عادلانهٔ اختیارات کارکنان را تعیین می‌کند که معمولاً بسیار کمتر از قیمت سهام ممتاز سرمایه‌گذاران است.',
            en: 'An independent 409A appraisal sets a fair common-stock strike price for employees, typically well below preferred share price.',
          },
        },
      ],
      vocab: ['Option Pool', 'Equity Dilution', '409A Valuation', 'Term Sheet'],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'biz-fnd-07',
      difficulty: 'mid',
      question: {
        fa: '«قانون کانوی» (Conway’s Law) چیست و چگونه طراحی سازمان مستقیم روی کیفیت محصول اثر می‌گذارد؟',
        en: 'What is Conway’s Law, and how does org structure directly dictate your product architecture?',
      },
      tags: ["Conway's Law", 'Cross-Functional Team', 'Single-Threaded Leader'],
      quickAnswer: {
        fa: 'قانون کانوی می‌گوید هر سازمان ناگزیر سیستم‌ها و محصولاتی طراحی می‌کند که کپی ساختار ارتباطی درون خودش هستند. اگر تیم‌های شما به‌شکل سیلوهای جدا (بک‌اند، فرانت‌اند، طراحی، فروش) چیده شوند، محصولتان پر از شکاف، تأخیر تحویل و تجربهٔ تکه‌تکه خواهد شد.',
        en: 'Conway’s Law observes that organizations inevitably ship products mirroring their own communication structure. Siloed functional departments produce fragmented UX and handoff delays; autonomous cross-functional pods ship cohesive journeys.',
      },
      steps: [
        {
          title: { fa: 'مانور معکوس کانوی (Inverse Conway Maneuver)', en: 'Use the Inverse Conway Maneuver' },
          detail: {
            fa: 'ابتدا معماری و تجربهٔ محصول دلخواه را طراحی کنید، سپس تیم‌های میان‌رشته‌ای را دقیقاً حول همان مرزها بچینید.',
            en: 'Design the product boundaries you want first, then organize small cross-functional teams around those exact boundaries.',
          },
        },
        {
          title: { fa: 'رهبر تک‌رشته‌ای (Single-Threaded Leader)', en: 'Assign a Single-Threaded Leader' },
          detail: {
            fa: 'برای هر ابتکار حیاتی یک رهبر تمام‌وقت و تیم مستقل بگذارید که موفقیتشان فقط به همان یک مأموریت گره خورده باشد.',
            en: 'Give critical bets one dedicated owner with all needed disciplines reporting into the mission so nothing waits in shared queues.',
          },
        },
        {
          title: { fa: 'کاهش وابستگی میان‌تیمی', en: 'Minimize cross-team dependencies' },
          detail: {
            fa: 'هرچه تیمی برای انتشار یک تغییر به تأیید تیم‌های کمتری نیاز داشته باشد، سرعت و کیفیت محصول به‌طور نمایی بیشتر است.',
            en: 'Clean APIs and team ownership eliminate endless cross-department coordination meetings.',
          },
        },
      ],
      vocab: ["Conway's Law", 'Cross-Functional Team', 'Single-Threaded Leader'],
    },
    {
      id: 'biz-fnd-08',
      difficulty: 'mid',
      question: {
        fa: '«صراحت همدلانه» (Radical Candor) چیست و سه تلهٔ رایج مدیران در دادن بازخورد کدام‌اند؟',
        en: 'What is Radical Candor, and what are the three common traps managers fall into when giving feedback?',
      },
      tags: ['Radical Candor', 'Psychological Safety'],
      quickAnswer: {
        fa: 'صراحت همدلانه ترکیب دو محور است: «اهمیت‌دادن واقعی به شخص» و «چالش مستقیم و شفاف». بدون اهمیت شخصی به «پرخاشگری آزاردهنده» می‌رسید؛ بدون چالش مستقیم به «همدلی ویرانگر» (تعارف مخرب که مانع رشد همکار می‌شود)؛ و بدون هیچ‌کدام به «بی‌صداقتی فریبکارانه» سقوط می‌کنید.',
        en: 'Radical Candor combines Caring Personally with Challenging Directly. Challenge without care becomes Obnoxious Aggression; care without challenge becomes Ruinous Empathy (niceness that lets someone fail); lacking both is Manipulative Insincerity.',
      },
      steps: [
        {
          title: { fa: 'خطر پنهان همدلی ویرانگر (Ruinous Empathy)', en: 'The trap of Ruinous Empathy' },
          detail: {
            fa: 'بسیاری از مدیران مهربان از ترس ناراحت‌کردن همکار، ایرادهای مهمش را نمی‌گویند و چند ماه بعد مجبور به اخراج ناگهانی او می‌شوند!',
            en: 'Withholding tough feedback to “spare feelings” robs teammates of the chance to improve until termination shocks them.',
          },
        },
        {
          title: { fa: 'فرمول بازخورد فوری و مشخص (SBI)', en: 'Be immediate, private & specific' },
          detail: {
            fa: 'تحسین در جمع، انتقاد در خلوت؛ ظرف ۲۴ ساعت با مدل موقعیت-رفتار-اثر (SBI) روی کار صحبت کنید نه شخصیت فرد.',
            en: 'Praise in public, critique in private; cite the exact Situation, Behavior, and Impact promptly.',
          },
        },
        {
          title: { fa: 'شروع با درخواست بازخورد از تیم', en: 'Solicit criticism first' },
          detail: {
            fa: 'پیش از انتقاد از دیگران، با پرسیدن «یک کاری که می‌توانم برای کمک بیشتر به تو بهتر انجام دهم چیست؟» نشان دهید خودتان پذیرای صراحت هستید.',
            en: 'Prove you mean it by asking your reports for candid feedback on your own blind spots first.',
          },
        },
      ],
      vocab: ['Radical Candor', 'Psychological Safety', 'Performance Calibration'],
    },
    {
      id: 'biz-fnd-09',
      difficulty: 'mid',
      question: {
        fa: 'چه زمانی «خودتأمین‌مالی» (Bootstrapping) انتخاب هوشمندانه‌تری از جذب سرمایهٔ خطرپذیر (VC) است؟',
        en: 'When is Bootstrapping a smarter path than raising Venture Capital?',
      },
      tags: ['Bootstrapping', 'Runway & Burn Rate', 'Cap Table'],
      quickAnswer: {
        fa: 'سرمایهٔ VC فقط برای مدل‌هایی منطقی است که سقف بازار بسیار بزرگ دارند، رقابت «برنده همه‌چیز را می‌برد» است و نیاز به سرمایهٔ سریع برای ساخت اثر شبکه‌ای یا R&D سنگین دارند. اگر کسب‌وکار شما می‌تواند سریع سودآور شود و بازار هدف ۱۰ تا ۵۰ میلیون دلاری دارد، Bootstrapping کنترل کامل و ثروت شخصی بسیار بیشتری برای بنیان‌گذاران می‌سازد.',
        en: 'VC fits massive winner-take-all markets needing upfront capital for R&D or network effects. If your venture can reach cash profitability early in a $10M–$50M niche, Bootstrapping preserves full control and often creates far greater founder wealth.',
      },
      steps: [
        {
          title: { fa: 'منطق صندوق‌های VC (قانون توان)', en: 'Understand VC fund math' },
          detail: {
            fa: 'یک صندوق VC برای جبران شکست‌ها به خروجی‌های ۱۰۰ میلیون تا ۱ میلیارد دلاری نیاز دارد؛ بنابراین فشار رشد نمایی را حتی به قیمت ریسک ورشکستگی تحمیل می‌کند.',
            en: 'VC funds need massive outlier exits to return their fund, pushing companies toward hypergrowth or bust.',
          },
        },
        {
          title: { fa: 'قدرت فروش شرکت ۲۰ میلیون دلاری در Bootstrapping', en: 'Exit math favors ownership' },
          detail: {
            fa: 'مالک ۹۰٪ یک شرکت ۱۵ میلیون دلاری در خروج ۱۳٫۵ میلیون دلار می‌برد؛ مالک ۱۰٪ یک شرکت ۱۰۰ میلیون دلاری پس از ترجیح نقدینگی ممکن است کمتر ببرد!',
            en: 'Owning 90% of a $15M bootstrapped exit yields more personal wealth than 10% of a heavily funded $100M exit.',
          },
        },
        {
          title: { fa: 'گزینهٔ میانه: شروع Bootstrap و جذب انتخابی', en: 'Bootstrap to traction first' },
          detail: {
            fa: 'حتی اگر قصد جذب سرمایه دارید، رسیدن به درآمد اولیه با Bootstrapping ارزش‌گذاری و شرایط ترم‌شیت شما را به‌شدت بهتر می‌کند.',
            en: 'Bootstrapping to initial revenue gives you leverage to raise later on founder-friendly terms—or never raise at all.',
          },
        },
      ],
      vocab: ['Bootstrapping', 'Cap Table', 'Liquidation Preference'],
    },
    {
      id: 'biz-fnd-10',
      difficulty: 'mid',
      question: {
        fa: 'چگونه از «فرهنگ ناهم‌زمان» (Async-First) و «گسترهٔ کنترل» (Span of Control) سالم در تیم‌های توزیع‌شده و روبه‌رشد استفاده کنیم؟',
        en: 'How do you combine an Async-First culture with a healthy Span of Control as an organization scales?',
      },
      tags: ['Async-First Culture', 'Span of Control', 'Delegation & Autonomy'],
      quickAnswer: {
        fa: 'در فرهنگ Async-First، مستندات شفاف، ویدیوهای کوتاه و تصمیم‌های مکتوب جایگزین جلسات تکراری گزارش‌دهی می‌شوند تا زمان تمرکز عمیق حفظ شود و فقط گفتگوهای پرابهام یا حساس به جلسهٔ زنده برود. همچنین حفظ Span of Control متعادل (معمولاً ۵ تا ۸ نفر برای هر مدیر) مانع هم خرده‌مدیریت و هم رهاشدن تیم می‌شود.',
        en: 'Async-first replaces status meetings with clear written memos, Looms, and decision logs—saving live calls for ambiguous debates and 1:1s. Pairing this with a balanced Span of Control (typically 5–8 direct reports) prevents both micromanagement and manager burnout.',
      },
      steps: [
        {
          title: { fa: 'نوشتن پیش از جلسه', en: 'Write before meeting' },
          detail: {
            fa: 'پیش‌خوان کوتاه یک‌صفحه‌ای باعث می‌شود همه هم‌فکر وارد شوند و زمان جلسه صرفاً برای تصمیم‌گیری خرج شود نه خواندن اسلاید.',
            en: 'A crisp 1-page pre-read turns 60-minute status calls into 15-minute decision sessions.',
          },
        },
        {
          title: { fa: 'تنظیم گسترهٔ کنترل بر اساس ارشدیت تیم', en: 'Calibrate Span of Control' },
          detail: {
            fa: 'تیم‌های تازه‌کار به مربی‌گری بیشتر نیاز دارند (۴ تا ۶ نفر برای هر مدیر)، اما تیم‌های ارشد و خودگردان با ۷ تا ۹ نفر هم عالی کار می‌کنند.',
            en: 'Junior teams need tighter coaching (4–6 reports), whereas senior autonomous teams thrive at 7–9.',
          },
        },
        {
          title: { fa: 'کوتاه‌کردن زمان راه‌اندازی (Onboarding Ramp)', en: 'Document to cut Onboarding Ramp Time' },
          detail: {
            fa: 'مزیت جانبی فرهنگ مکتوب این است که نیروهای جدید خیلی سریع‌تر به بهره‌وری کامل می‌رسند.',
            en: 'Strong written artifacts dramatically compress new-hire Onboarding Ramp Time.',
          },
        },
      ],
      vocab: ['Async-First Culture', 'Span of Control', 'Onboarding Ramp Time', 'Delegation & Autonomy'],
    },

    /* ── Senior (5) ── */
    {
      id: 'biz-fnd-11',
      difficulty: 'senior',
      question: {
        fa: 'بند «ترجیح نقدینگی» (Liquidation Preference) ۱x غیرمشارکتی با ۱x مشارکتی (Participating Preferred) هنگام فروش شرکت چه تفاوت فاحشی ایجاد می‌کند؟',
        en: 'What dramatic difference does 1x Non-Participating vs 1x Participating Preferred Liquidation Preference make in an exit?',
      },
      tags: ['Liquidation Preference', 'Term Sheet', 'Cap Table'],
      quickAnswer: {
        fa: 'در ۱x غیرمشارکتی (استاندارد منصفانه)، سرمایه‌گذار یا اصل پولش را برمی‌دارد یا به سهام عادی تبدیل می‌کند و درصدش را می‌برد (هرکدام بیشتر بود). اما در ۱x مشارکتی («دوباره‌خوری» / Double Dip)، سرمایه‌گذار ابتدا اصل پولش را برمی‌دارد و سپس دوباره به نسبت درصد سهامش در کل پول باقی‌مانده هم شریک می‌شود!',
        en: 'With standard 1x Non-Participating preferred, investors choose either their money back OR their pro-rata share—whichever is higher. With 1x Participating (“double dip”), they take their money off the top FIRST and then ALSO take their percentage of everything left.',
      },
      steps: [
        {
          title: { fa: 'مثال عددی روشن (فروش ۲۰ میلیون دلاری)', en: 'Clear $20M exit waterfall' },
          detail: {
            fa: 'فرض کنید سرمایه‌گذار ۵ میلیون برای ۲۵٪ سهام داده است. در فروش ۲۰ میلیونی: در غیرمشارکتی سرمایه‌گذار ۵ میلیون (۲۵٪) و بنیان‌گذاران ۱۵ میلیون می‌برند؛ در مشارکتی سرمایه‌گذار ابتدا ۵ میلیون برمی‌دارد و سپس ۲۵٪ از ۱۵ میلیون باقی (۳٫۷۵ میلیون) را هم می‌گیرد—جمعاً ۸٫۷۵ میلیون!',
            en: 'Investor puts $5M for 25%. On a $20M exit: Non-participating pays investor $5M (founders $15M); Participating pays investor $5M + 25% of $15M = $8.75M (founders $11.25M).',
          },
        },
        {
          title: { fa: 'خطر انباشت چند راند (Preference Stack)', en: 'The stacked preference overhang' },
          detail: {
            fa: 'اگر شرکتی ۶۰ میلیون سرمایه گرفته و با ۵۰ میلیون فروخته شود، با ترجیح نقدینگی ۱x بنیان‌گذاران و کارکنان ممکن است دقیقاً صفر دلار دریافت کنند.',
            en: 'If a company raised $60M and sells for $50M, preferred holders take everything and common shareholders get $0.',
          },
        },
        {
          title: { fa: 'اصول مذاکره در ترم‌شیت', en: 'Term sheet negotiation rule' },
          detail: {
            fa: 'استاندارد بازار ۱x غیرمشارکتی و هم‌رتبه (Pari Passu) است؛ از پذیرفتن ۲x یا مشارکتی بدون سقف حتی در ازای ارزش‌گذاری ظاهری بالاتر پرهیز کنید.',
            en: 'Push firmly for clean 1x non-participating preferred—a slightly lower valuation with clean terms usually beats a high valuation with toxic preferences.',
          },
        },
      ],
      vocab: ['Liquidation Preference', 'Term Sheet', 'Cap Table'],
      visual: 'cap-table-vesting-cliff',
    },
    {
      id: 'biz-fnd-12',
      difficulty: 'senior',
      question: {
        fa: 'بند «ضد‌رقیق‌شدن» (Anti-Dilution) از نوع Full Ratchet در برابر Broad-Based Weighted Average در یک دور کاهش ارزش (Down Round) چه بلایی سر سهام بنیان‌گذاران می‌آورد؟',
        en: 'In a Down Round, how does Full Ratchet Anti-Dilution compare to Broad-Based Weighted Average?',
      },
      tags: ['Anti-Dilution Protection', 'Equity Dilution', 'Term Sheet'],
      quickAnswer: {
        fa: 'در یک Down Round (فروش سهام جدید ارزان‌تر از راند قبل)، بند Broad-Based Weighted Average قیمت تبدیل سهام سرمایه‌گذار قبلی را به‌طور متناسب با حجم سهام جدید تعدیل ملایمی می‌دهد (استاندارد بازار)؛ اما Full Ratchet حتی با فروش یک سهم ارزان، کل سهام قبلی را به قیمت جدید پایین می‌آورد و مالکیت بنیان‌گذاران را نابود می‌کند.',
        en: 'In a down round, Broad-Based Weighted Average gently adjusts prior investors’ conversion price proportional to how many cheap shares were issued (market standard). Full Ratchet reprices ALL prior investor shares down to the new low price—even if only a tiny round is raised—wiping out founders.',
      },
      steps: [
        {
          title: { fa: 'تفاوت منطق ریاضی', en: 'Proportional vs nuclear repricing' },
          detail: {
            fa: 'در میانگین موزون، اگر فقط ۵٪ سهام جدید با نصف قیمت فروخته شود، تعدیل بسیار جزئی است؛ در Full Ratchet سهام سرمایه‌گذار قبلی دو برابر می‌شود!',
            en: 'Weighted average accounts for round size; Full Ratchet ignores round size and doubles prior investor shares instantly if price halves.',
          },
        },
        {
          title: { fa: 'خطر دومینویی برای جذب سرمایهٔ بعدی', en: 'Poisons future fundraising' },
          detail: {
            fa: 'وجود Full Ratchet در راند Seed باعث می‌شود سرمایه‌گذاران Series A هم همان شرط را بخواهند و جدول سهام غیرقابل‌مدیریت شود.',
            en: 'Accepting Full Ratchet early sets a precedent that later VCs will demand too.',
          },
        },
        {
          title: { fa: 'استاندارد پیشنهادی', en: 'Stick to market standard' },
          detail: {
            fa: 'در ترم‌شیت استاندارد NVCA تقریباً همیشه فقط Broad-Based Weighted Average پذیرفته می‌شود.',
            en: 'Standard NVCA term sheets use Broad-Based Weighted Average exclusively.',
          },
        },
      ],
      vocab: ['Anti-Dilution Protection', 'Equity Dilution', 'Term Sheet'],
    },
    {
      id: 'biz-fnd-13',
      difficulty: 'senior',
      question: {
        fa: 'تفاوت حقوق Drag-Along، Tag-Along و Pro-Rata چیست و هرکدام از چه کسی محافظت می‌کند؟',
        en: 'What are Drag-Along, Tag-Along, and Pro-Rata rights, and whom does each protect?',
      },
      tags: ['Drag-Along & Tag-Along Rights', 'Pro-Rata Rights', 'Board of Directors'],
      quickAnswer: {
        fa: 'Drag-Along به اکثریت اجازه می‌دهد هنگام فروش شرکت، سهامداران اقلیت را ملزم به فروش تحت شرایط یکسان کنند تا معامله قفل نشود؛ Tag-Along (Co-Sale) از اقلیت محافظت می‌کند تا اکثریت نتواند سهمش را بفروشد و اقلیت را جا بگذارد؛ و Pro-Rata به سرمایه‌گذار حق می‌دهد در راندهای بعدی برای حفظ درصد مالکیتش مجدداً سرمایه‌گذاری کند.',
        en: 'Drag-Along lets the majority compel minority holders to join an approved company sale; Tag-Along lets minority holders sell alongside founders so they aren’t left stranded; Pro-Rata lets investors buy enough shares in future rounds to maintain their ownership percentage.',
      },
      steps: [
        {
          title: { fa: 'شرط متعادل در Drag-Along', en: 'Safeguards on Drag-Along' },
          detail: {
            fa: 'معمولاً فعال‌شدن Drag-Along هم به رأی هیئت‌مدیره و هم به اکثریت سهام عادی و ممتاز نیاز دارد تا یک طرف به‌تنهایی نتواند فروش اجباری تحمیل کند.',
            en: 'Require both board approval and majority of common + preferred holders so neither side can force a fire sale alone.',
          },
        },
        {
          title: { fa: 'چرا Pro-Rata برای سرمایه‌گذار حیاتی است؟', en: 'Why VCs prize Pro-Rata' },
          detail: {
            fa: 'در شرکت‌های برنده، سرمایه‌گذاران اولیه با Pro-Rata پول بیشتری روی برندهٔ قطعی می‌گذارند؛ معمولاً این حق فقط به «سرمایه‌گذاران عمده» (Major Investors) داده می‌شود.',
            en: 'Limit Pro-Rata rights to Major Investors above a dollar threshold so small angel checks don’t crowd out new Series A leads.',
          },
        },
        {
          title: { fa: 'نقش وظیفهٔ امانت‌داری هیئت‌مدیره', en: 'Fiduciary duty in exits' },
          detail: {
            fa: 'در هر فروش، اعضای هیئت‌مدیره موظف‌اند به نفع کل سهامداران (به‌ویژه سهام عادی) عمل کنند نه صرفاً صندوق خودشان.',
            en: 'Board members owe a strict fiduciary duty to the company and all shareholders, not solely their own fund.',
          },
        },
      ],
      vocab: ['Drag-Along & Tag-Along Rights', 'Pro-Rata Rights', 'Fiduciary Duty', 'Board of Directors'],
    },
    {
      id: 'biz-fnd-14',
      difficulty: 'senior',
      question: {
        fa: 'چگونه یک «هیئت‌مدیره» (Board of Directors) سالم بسازیم و برای ارزیابی موشکافانه (Due Diligence) از روز اول آماده باشیم؟',
        en: 'How do you structure a balanced Board of Directors and stay Due-Diligence-ready from day one?',
      },
      tags: ['Board of Directors', 'Due Diligence', 'Fiduciary Duty'],
      quickAnswer: {
        fa: 'در مرحلهٔ Seed/Series A بهترین ترکیب هیئت‌مدیره ۳ نفره است: ۲ بنیان‌گذار و ۱ نمایندهٔ سرمایه‌گذار (یا در مراحل بعد ۲ بنیان‌گذار، ۲ سرمایه‌گذار و ۱ عضو مستقل مورد توافق هر دو). برای Due Diligence نیز نگهداری منظم قراردادهای IP، صورت‌جلسات، جدول سهام و صورت‌های مالی در یک اتاق دادهٔ تمیز، هفته‌ها از زمان بستن معامله کم می‌کند.',
        en: 'At Seed/Series A, aim for a 3-seat board (2 founders, 1 investor) evolving to a balanced 2-2-1 with a mutually agreed independent seat. Stay Due Diligence ready with a clean data room holding signed IP assignments, cap table, board minutes, and financials.',
      },
      steps: [
        {
          title: { fa: 'حفظ تعادل رأی هیئت‌مدیره', en: 'Protect balanced board governance' },
          detail: {
            fa: 'هیئت‌مدیره اختیار استخدام و برکناری مدیرعامل را دارد؛ عضو مستقل باید فردی عملیاتی و مورد اعتماد هر دو طرف باشد.',
            en: 'Because the board hires and fires the CEO, pick an independent director both founders and investors deeply respect.',
          },
        },
        {
          title: { fa: 'بزرگ‌ترین قاتلان Due Diligence', en: 'Top Due Diligence deal-killers' },
          detail: {
            fa: 'نبود قرارداد انتقال مالکیت فکری (IP Assignment) از برنامه‌نویسان اولیه، جدول سهام ناهماهنگ، بدهی مالیاتی یا اختلاف حل‌نشده با هم‌بنیان‌گذار سابق.',
            en: 'Missing founder/contractor IP assignments, messy cap tables, unpaid payroll taxes, or unresolved ex-founder disputes.',
          },
        },
        {
          title: { fa: 'ادارهٔ مؤثر جلسات هیئت‌مدیره', en: 'Run strategic board meetings' },
          detail: {
            fa: 'بستهٔ گزارش (Board Deck) را ۴۸ ساعت قبل بفرستید تا جلسه صرف تصمیم‌های سخت و کمک‌گرفتن شود نه روخوانی اعداد.',
            en: 'Send the board deck 48 hours ahead so live time focuses on hard strategic decisions, not slide reading.',
          },
        },
      ],
      vocab: ['Board of Directors', 'Due Diligence', 'Fiduciary Duty', 'Work Made for Hire'],
    },
    {
      id: 'biz-fnd-15',
      difficulty: 'senior',
      question: {
        fa: 'در سازمان‌های بزرگ‌تر، «سازمان ماتریسی» (Matrix Organization) چه مشکلی را حل می‌کند و چگونه از فلج‌شدن آن جلوگیری کنیم؟',
        en: 'What problem does a Matrix Organization solve at scale, and how do you keep it from creating paralysis?',
      },
      tags: ['Matrix Organization', 'Performance Calibration', 'Succession Planning'],
      quickAnswer: {
        fa: 'سازمان ماتریسی (خط گزارش دوگانه: مدیر تخصصی + مدیر محصول/منطقه) به شرکت اجازه می‌دهد استاندارد فنی و مسیر رشد شغلی (مثلاً طراحی یا امنیت) را حفظ کند در حالی که افراد درون تیم‌های محصولی چابک کار می‌کنند. برای جلوگیری از فلج، باید دقیقاً معلوم باشد کدام مدیر تصمیم‌گیرِ «چه چیزی ساخته شود» و کدام تصمیم‌گیرِ «چگونه و ارتقا» است.',
        en: 'A Matrix Organization pairs dual reporting (functional craft manager + product/regional lead) to keep craft excellence while staffing agile product squads. Prevent paralysis by explicitly splitting “What & When” (product) from “How & Career” (functional) and calibrating reviews fairly.',
      },
      steps: [
        {
          title: { fa: 'شفافیت کامل خط اختیار', en: 'Draw crystal-clear decision lines' },
          detail: {
            fa: 'کارمند هرگز نباید وسط اولویت‌های متضاد دو مدیر گیر بیفتد؛ سازوکار حل تعارض سریع بین دو مدیر تعریف شود.',
            en: 'Never force an individual contributor to arbitrate conflicting directives between two bosses—resolve conflicts manager-to-manager.',
          },
        },
        {
          title: { fa: 'کالیبراسیون عملکرد (Performance Calibration)', en: 'Calibrate performance across squads' },
          detail: {
            fa: 'در جلسات کالیبراسیون، مدیران هم‌تراز استاندارد ارزیابی را یکسان می‌کنند تا سخت‌گیری یا آسان‌گیری یک مدیر باعث بی‌عدالتی نشود.',
            en: 'Cross-manager calibration ensures fair promotions and ratings regardless of which squad someone sits on.',
          },
        },
        {
          title: { fa: 'برنامه‌ریزی جانشینی و سنجش eNPS', en: 'Track eNPS & Succession Planning' },
          detail: {
            fa: 'سنجش منظم eNPS و آماده‌سازی جانشین برای نقش‌های کلیدی نشان می‌دهد آیا ساختار ماتریسی انرژی تیم را حفظ کرده یا دچار فرسایش شده است.',
            en: 'Monitor Employee NPS (eNPS) and Succession Planning to catch structural friction before top talent leaves.',
          },
        },
      ],
      vocab: ['Matrix Organization', 'Performance Calibration', 'Employee Net Promoter Score (eNPS)', 'Succession Planning'],
    },
  ],
};
