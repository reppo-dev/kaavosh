/**
 * Consumed by: src/data/sports/paths/index.ts → /domains/sports/paths/football-tactics-analytics
 */
import type { LearningPath } from '../../schema';

export const footballTacticsPath: LearningPath = {
  slug: 'football-tactics-analytics',
  icon: 'trophy',
  accent: 'emerald',
  title: {
    fa: 'تاکتیک فوتبال و تحلیل مسابقه از صفر',
    en: 'Football Tactics & Match Reading from Zero',
  },
  tagline: {
    fa: 'به‌جای دنبال‌کردنِ صرفِ توپ، فضاها، ساختار پرس و دادهٔ xG را مثل یک تحلیل‌گر حرفه‌ای ببینید.',
    en: 'Stop ball-watching: read spaces, pressing traps, and xG data like a modern match analyst.',
  },
  description: {
    fa: 'این مسیر برای علاقه‌مندان، گزارشگران تازه\u200cکار و مربیان پایه‌ای طراحی شده که می‌خواهند بفهمند چرا یک تیم بازی را می‌برد یا می‌بازد؛ از فازهای چهارگانه و نیم‌فضاها تا آنالیز مدرن با xG و PPDA.',
    en: 'Designed for fans, aspiring commentators, and grassroots coaches who want to understand why matches swing—from the four moments of the game and half-spaces to xG and PPDA analytics.',
  },
  level: 'beginner',
  totalDuration: { fa: '۶ تا ۸ هفته', en: '6–8 weeks' },
  roles: [
    { fa: 'تحلیل‌گر تاکتیکی مسابقه', en: 'Tactical Match Analyst' },
    { fa: 'مربی فوتبال پایه', en: 'Grassroots Football Coach' },
    { fa: 'نویسنده و گزارشگر تحلیلی', en: 'Analytical Sports Writer' },
  ],
  stages: [
    {
      id: 'football-four-moments',
      title: {
        fa: '۱. چهار لحظهٔ بازی و خوانش چینش‌ها',
        en: '1. The Four Moments & Reading Formations',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'فوتبال فقط اعداد ۴-۳-۳ یا ۴-۴-۲ نیست؛ هر تیم در چهار لحظه (مالکیت، انتقال دفاعی، دفاع سازمان‌یافته و انتقال هجومی) شکل متفاوتی می‌گیرد. یاد می‌گیرید چطور چشم خود را از توپ بردارید و ساختار خطوط سه\u200cگانه را ببینید.',
        en: 'Football is never a static 4-3-3 or 4-4-2; every team shifts shape across four moments (in possession, defensive transition, out of possession, attacking transition). You learn to look away from the ball and read line compactness.',
      },
      topics: ['Build-Up Play', 'Transition', 'Low Block', 'High Line', 'Pivot'],
      skills: [
        {
          fa: 'تشخیص شکل تهاجمی و دفاعی یک تیم در ۱۰ دقیقهٔ اول بازی',
          en: 'Identify a team’s attacking vs defensive shape within the first 10 minutes',
        },
        {
          fa: 'تفکیک بلوک پایین، میانی و بالا و فاصلهٔ بین خطوط دفاع و هافبک',
          en: 'Distinguish low, mid, and high blocks and measure inter-line compactness',
        },
        {
          fa: 'درک نقش پیوت (هافبک ۶) و دروازه‌بانِ سوئیپر در بازی‌سازی از عقب',
          en: 'Understand the single/double pivot and sweeper-keeper in build-up',
        },
      ],
      resources: [
        {
          title: { fa: 'قوانین رسمی بازی فوتبال (IFAB)', en: 'Official Laws of the Game (IFAB)' },
          url: 'https://www.theifab.com/laws-of-the-game-documents/',
          type: 'docs',
        },
        {
          title: { fa: 'مرکز آموزشی مربیگری فیفا', en: 'FIFA Training Centre' },
          url: 'https://www.fifatrainingcentre.com/',
          type: 'course',
        },
      ],
      visual: 'football-half-space',
    },
    {
      id: 'football-spaces-zones',
      title: {
        fa: '۲. هندسهٔ زمین: نیم‌فضا، اضافه\u200cبار و نفر سوم',
        en: '2. Pitch Geometry: Half-Spaces, Overloads & Third-Man Runs',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'زمین فوتبال مدرن به پنج کریدور عمودی تقسیم می‌شود. در این مرحله می‌فهمید چرا نیم‌فضا (Half-Space) طلایی‌ترین منطقهٔ خلق موقعیت است و چطور فول‌بکِ معکوس، اورلپ و پاس نفر سوم دفاع فشرده را باز می‌کنند.',
        en: 'Modern coaches slice the pitch into five vertical channels. Here you learn why half-spaces unlock compact defenses and how inverted fullbacks, overlaps, and third-man runs manufacture numerical overloads.',
      },
      topics: ['Half-Space', 'Overload', 'Third-Man Run', 'Inverted Fullback', 'Cut-Back'],
      skills: [
        {
          fa: 'تحلیل نحوهٔ ایجاد برتری عددی ۲ در برابر ۱ در کناره‌ها و نیم‌فضا',
          en: 'Spot how teams engineer 2v1 numerical overloads on the wings and half-spaces',
        },
        {
          fa: 'تفاوت حرکت اورلپ (بیرونی) و آندرلپ (داخلی) و زمان تغییر جهت بازی',
          en: 'Contrast overlap vs underlap runs and know when to trigger a switch of play',
        },
        {
          fa: 'دلیل ارزشمندی کات‌بک در مقایسه با سانتر هوایی سنتی',
          en: 'Explain why cut-backs generate higher-quality chances than lofted crosses',
        },
      ],
      resources: [
        {
          title: { fa: 'تحلیل‌های فنی مسابقات فیفا', en: 'FIFA Technical Study Group Reports' },
          url: 'https://www.fifatrainingcentre.com/en/game/tournaments/',
          type: 'docs',
        },
      ],
      visual: 'football-half-space',
    },
    {
      id: 'football-pressing-rest-defense',
      title: {
        fa: '۳. پرسینگ، گگن‌پرسینگ و دفاع باقی‌مانده',
        en: '3. Pressing Traps, Gegenpressing & Rest Defense',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'پرسینگ موفق فقط دویدنِ زیاد نیست؛ یعنی بستن زوایای پاس (سایهٔ پوششی) و هدایت حریف به تلهٔ پرس کنار خط طولی. همچنین یاد می‌گیرید دفاع باقی‌مانده (Rest Defense) چطور جلوی ضدحملات مرگبار را می‌گیرد.',
        en: 'Effective pressing is geometry, not mindless sprinting: cutting passing lanes with cover shadows and funneling opponents into touchline press traps—while structuring rest defense to kill counter-attacks.',
      },
      topics: ['Gegenpressing', 'Press Trap', 'Rest Defense', 'Offside Trap', 'Sweeper-Keeper'],
      skills: [
        {
          fa: 'شناسایی ماشهٔ پرس (Pressing Trigger) مانند پاس رو به عقب یا کنترل بد حریف',
          en: 'Recognize pressing triggers like backward passes or poor first touches',
        },
        {
          fa: 'ارزیابی ساختار دفاع باقی‌مانده (۳-۲ یا ۲-۳) هنگام حملهٔ تیم مالک توپ',
          en: 'Evaluate 3-2 or 2-3 rest defense structures while attacking',
        },
        {
          fa: 'درک تعادل میان خط دفاع بالا و تلهٔ آفساید هماهنگ',
          en: 'Understand the risk-reward balance of a coordinated high line and offside trap',
        },
      ],
      resources: [
        {
          title: { fa: 'تحلیل فازهای دفاعی در مرکز آموزش فیفا', en: 'FIFA Out-of-Possession Framework' },
          url: 'https://www.fifatrainingcentre.com/en/game/tactics/',
          type: 'docs',
        },
      ],
      visual: 'football-half-space',
    },
    {
      id: 'football-set-pieces-roles',
      title: {
        fa: '۴. نقش‌های مدرن بازیکن و مهندسی ضربات ایستگاهی',
        en: '4. Modern Player Roles & Set-Piece Engineering',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'حدود یک‌سوم گل‌های فوتبال سطح اول از کرنرها و ضربات آزاد می‌آید. تفاوت یارگیری منطقه‌ای، نفر به نفر و ترکیبی را می‌شناسید و می‌فهمید چرا بازیکن شماره ۹ کاذب (False Nine) مدافعان میانی را گیج می‌کند.',
        en: 'Nearly a third of elite goals stem from dead-ball routines. Learn zonal vs hybrid marking on corners, blocking screens, and why a False Nine creates impossible dilemmas for center-backs.',
      },
      topics: ['Set Piece', 'Zonal Marking', 'False Nine', 'Switch of Play', 'Underlap'],
      skills: [
        {
          fa: 'مقایسهٔ دفاع منطقه‌ای و ترکیبی در کرنرهای کات‌دار رو به دروازه و بیرون',
          en: 'Compare zonal vs hybrid marking on in-swinging and out-swinging corners',
        },
        {
          fa: 'تشخیص نقش‌های هجومی مدرن: شماره ۹ کاذب، وینگر معکوس و باکس-تو-باکس',
          en: 'Distinguish modern roles: False Nine, inverted winger, and box-to-box 8',
        },
      ],
      resources: [
        {
          title: { fa: 'پروتکل رسمی VAR و داوری IFAB', en: 'IFAB VAR Protocol & Law Interpretations' },
          url: 'https://www.theifab.com/laws/latest/video-assistant-referee-var-protocol/',
          type: 'docs',
        },
      ],
      visual: 'football-half-space',
    },
    {
      id: 'football-data-analytics',
      title: {
        fa: '۵. داده در فوتبال: xG، PPDA و ساخت گزارش مسابقه',
        en: '5. Football Analytics: xG, PPDA & Writing a Match Report',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'آمار سنتی مثل درصد مالکیت توپ اغلب گمراه‌کننده است. یاد می‌گیرید شاخص‌های مدرن مانند گل موردانتظار (xG)، شدت پرس (PPDA) و پاس‌های پیش‌رونده را در کنار تصویر مسابقه ترکیب کنید و یک گزارش تاکتیکی منسجم بنویسید.',
        en: 'Raw possession stats lie. Combine expected goals (xG), PPDA pressing intensity, and progressive passes with video context to produce objective, evidence-backed match reports.',
      },
      topics: ['xG (Expected Goals)', 'PPDA', 'Transition', 'Overload', 'VAR (Video Assistant Referee)'],
      skills: [
        {
          fa: 'تفسیر درست xG در یک مسابقه در برابر میانگین ۱۰ مسابقه (نویز در برابر روند)',
          en: 'Interpret single-match xG variance vs 10-game underlying trend lines',
        },
        {
          fa: 'خوانش PPDA برای مقایسهٔ شدت پرس تیم‌ها بدون وابستگی به مالکیت',
          en: 'Use PPDA to benchmark defensive pressing intensity fairly',
        },
        {
          fa: 'نگارش یک گزارش تحلیلی ۲ صفحه‌ای با فریم‌های کلیدی و شواهد آماری',
          en: 'Author a crisp 2-page tactical scouting report combining stills and metrics',
        },
      ],
      resources: [
        {
          title: { fa: 'دادهٔ آزاد مسابقات فوتبال (FBref)', en: 'FBref Open Football Statistics' },
          url: 'https://fbref.com/en/',
          type: 'interactive',
        },
        {
          title: { fa: 'داده‌های باز تحلیلی StatsBomb', en: 'StatsBomb Open Data & Guides' },
          url: 'https://statsbomb.com/what-we-do/hub/free-data/',
          type: 'docs',
        },
      ],
      visual: 'football-half-space',
    },
  ],
};
