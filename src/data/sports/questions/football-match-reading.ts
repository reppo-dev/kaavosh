/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/football-match-reading
 */
import type { InterviewField } from '../../schema';

export const footballMatchReadingField: InterviewField = {
  slug: 'football-match-reading',
  title: {
    fa: 'تحلیل و خوانش مسابقه فوتبال',
    en: 'Football Tactics & Match Reading',
  },
  description: {
    fa: '۱۵ پرسش واقعی دربارهٔ تاکتیک‌های مدرن، پرسینگ، نیم‌فضاها، xG، داوری VAR و خوانش دقیق جریان مسابقه.',
    en: '15 real-world questions covering modern tactics, pressing traps, half-spaces, xG analytics, and match reading.',
  },
  icon: 'trophy',
  accent: 'emerald',
  questions: [
    {
      id: 'fb-xg-meaning',
      difficulty: 'junior',
      question: {
        fa: 'وقتی گزارشگر می‌گوید «xG تیم میزبان ۲.۴ بود ولی فقط ۱ گل زد»، دقیقاً منظورش چیست؟',
        en: 'When a commentator says a team had 2.4 xG but only scored 1 goal, what does that actually mean?',
      },
      quickAnswer: {
        fa: 'xG (گل موردانتظار) کیفیت هر شوت را بر اساس مکان، زاویه و فشار مدافع از ۰ تا ۱ اندازه‌گیری می‌کند. ۲.۴ یعنی بر اساس موقعیت‌های خلق‌شده، یک مهاجمِ میانگین حدود ۲ تا ۳ گل می‌زد؛ پس تیم در خلق موقعیت عالی و در تمام‌کنندگی بدشانس یا کم‌دقت بوده است.',
        en: 'Expected Goals (xG) scores each shot from 0 to 1 based on distance, angle, and defensive pressure. Reaching 2.4 xG with 1 goal means the team created high-quality chances but underperformed in finishing or met a great keeper.',
      },
      steps: [
        {
          title: { fa: 'کیفیت مهم‌تر از تعداد شوت', en: 'Shot quality over raw volume' },
          detail: {
            fa: 'ده شوتِ از راه دور ممکن است مجموعاً xG برابر ۰.۴ داشته باشند، اما یک تک‌به‌تک در شش‌قدم به‌تنهایی ۰.۵۵ است.',
            en: 'Ten speculative long shots might total 0.4 xG, whereas a single six-yard tap-in carries 0.55 xG by itself.',
          },
        },
        {
          title: { fa: 'تفسیر یک بازی در برابر کل فصل', en: 'Single-game noise vs season trend' },
          detail: {
            fa: 'در یک بازی واحد اختلاف xG با گل واقعی طبیعی است، اما در طول ۱۰ بازی xG پیش‌بینی بسیار دقیق‌تری از فرم واقعی تیم نسبت به نتیجهٔ صرف می‌دهد.',
            en: 'Over one match, variance happens; over 10+ matches, xG predicts future results far better than raw scorelines.',
          },
        },
      ],
      visual: 'football-half-space',
      followUps: [
        {
          fa: 'چرا پنالتی تقریباً همیشه xG ثابت حدود ۰.۷۸ دارد؟',
          en: 'Why does a penalty kick almost always carry ~0.78 xG?',
        },
      ],
      tags: ['xG', 'analytics', 'finishing'],
      vocab: ['xG (Expected Goals)', 'Cut-Back'],
      sources: ['https://www.fifatrainingcentre.com/', 'https://fbref.com/en/'],
    },
    {
      id: 'fb-half-space-why',
      difficulty: 'junior',
      question: {
        fa: 'چرا مربیان مدرن این‌قدر روی «نیم‌فضا» (Half-Space) تأکید می‌کنند و نه صرفاً مرکز یا کنار خط؟',
        en: 'Why are modern managers obsessed with the “Half-Space” instead of the center or the touchline?',
      },
      quickAnswer: {
        fa: 'در مرکز زمین تراکم مدافعان بسیار زیاد است و کنار خط طولی، خطِ اوت خودش مثل یک مدافع اضافه راه را می‌بندد. نیم‌فضا دقیقاً بین این دو قرار دارد: هم زاویهٔ دید ۳۶۰ درجه و پاس مورب به دروازه می‌دهد و هم مدافعان را مجبور به تصمیم سخت می‌کند.',
        en: 'The center is crowded and the touchline traps players against the boundary. The half-space sits between them, offering diagonal passing angles toward goal while forcing center-backs and fullbacks into awkward handoffs.',
      },
      steps: [
        {
          title: { fa: 'زاویهٔ طلایی پاس و شوت', en: 'Diagonal vision and shooting angles' },
          detail: {
            fa: 'بازیکنی که در نیم‌فضای چپ با پای راست صاحب توپ است، بدون چرخیدن می‌تواند هم به تیر دور شوت بزند و هم پشت مدافع را با پاس در عمق بشکافد.',
            en: 'A right-footed player receiving in the left half-space faces goal naturally and can bend a far-post shot or thread a through-ball without turning.',
          },
        },
        {
          title: { fa: 'ایجاد سردرگمی در یارگیری', en: 'Triggering marking dilemmas' },
          detail: {
            fa: 'مدافع کناری نمی‌داند وینگر را بگیرد یا بازیکن نیم‌فضا را؛ و اگر مدافع میانی بیرون بیاید، قلب محوطه خالی می‌شود.',
            en: 'Fullbacks hesitate between tracking the wide winger or stepping inside, while dragging out a center-back opens the six-yard box.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['half-space', 'tactics', 'geometry'],
      vocab: ['Half-Space', 'Overload', 'Underlap'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-low-block-vs-high-line',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت اصلی دفاع «بلوک پایین» (Low Block) با «خط دفاع بالا» (High Line) چیست و هرکدام چه ریسکی دارند؟',
        en: 'What is the real difference between a Low Block and a High Line, and what risk does each carry?',
      },
      quickAnswer: {
        fa: 'بلوک پایین یعنی جمع‌شدن کل تیم نزدیک محوطهٔ جریمه برای بستن فضاهای پشت دفاع؛ ریسکش واگذاری مالکیت و تحمل موج حملات است. خط دفاع بالا یعنی کشیدن دفاع نزدیک میانهٔ زمین برای کوچک‌کردن زمین حریف؛ ریسکش آسیب‌پذیری در برابر پاس‌های بلند پشت مدافعان است.',
        en: 'A low block parks compact lines near its own box to eliminate space behind—at the cost of conceding territory. A high line pushes near halfway to suffocate opponents—at the cost of space behind for fast counters.',
      },
      steps: [
        {
          title: { fa: 'فشردگی به جای عقب‌نشینی کورکورانه', en: 'Compactness is the shared goal' },
          detail: {
            fa: 'هر دو سیستم می‌خواهند فاصلهٔ خط دفاع تا خط حمله کمتر از ۳۰ متر باشد تا حریف بین خطوط صاحب توپ نشود.',
            en: 'Both strategies aim to keep vertical distance between defense and forwards under ~30 meters so opponents cannot turn between the lines.',
          },
        },
        {
          title: { fa: 'نقش دروازه‌بان در خط بالا', en: 'The sweeper-keeper insurance policy' },
          detail: {
            fa: 'تیمی که خط دفاع بالا می‌چیند بدون دروازه‌بانِ شجاع و سریع (Sweeper-Keeper) به‌شدت شکننده می‌شود.',
            en: 'Playing a high line without a proactive sweeper-keeper leaves massive unprotected grass behind the back four.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['defense', 'low-block', 'high-line'],
      vocab: ['Low Block', 'High Line', 'Sweeper-Keeper'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-gegenpressing-explained',
      difficulty: 'junior',
      question: {
        fa: 'چرا به «گگن‌پرسینگ» (Gegenpressing) می‌گویند بهترین بازی‌ساز فوتبال مدرن؟',
        en: 'Why do coaches call Gegenpressing (counter-pressing) the best playmaker in modern football?',
      },
      quickAnswer: {
        fa: 'زیرا درست در ۵ ثانیهٔ اول پس از لو دادن توپ، تیم حریف هنوز در حال تغییر شکل از دفاع به حمله و کاملاً نامنظم است. اگر همان‌جا توپ را پس بگیرید، مسیر مستقیم و باز به سمت دروازهٔ حریف دارید بدون اینکه نیاز به شکستن دفاعِ چیده‌شده باشد.',
        en: 'Because in the first 5 seconds after winning the ball, the opponent is disoriented and opening up to attack. Regaining possession immediately gives you a direct shot at an unorganized defense.',
      },
      steps: [
        {
          title: { fa: 'قانون ۵ ثانیه', en: 'The 5-second hunting window' },
          detail: {
            fa: 'بازیکنان نزدیک به توپ بلافاصله روی صاحب توپ و نزدیک‌ترین گزینه‌های پاس هجوم می‌برند؛ اگر ظرف ۵ ثانیه پس نگرفتند، سریع عقب می‌نشینند.',
            en: 'Nearby players swarm the ball-carrier and cut short outlets immediately; if the ball isn’t won in ~5 seconds, the team drops into shape.',
          },
        },
        {
          title: { fa: 'نیاز به آمادگی بدنی و فشردگی', en: 'Requires compactness, not just stamina' },
          detail: {
            fa: 'گگن‌پرسینگ فقط وقتی جواب می‌دهد که بازیکنان هنگام حمله به هم نزدیک بوده باشند تا هنگام لو رفتن توپ فوری محاصره کنند.',
            en: 'Counter-pressing only works when attacking distances are tight enough to surround the ball instantly upon turnover.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['pressing', 'transition'],
      vocab: ['Gegenpressing', 'Transition', 'Press Trap'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-offside-var-basics',
      difficulty: 'junior',
      question: {
        fa: 'چرا گاهی بازیکنی در موقعیت آفساید است ولی داور سوت نمی‌زند و VAR هم دخالت نمی‌کند؟',
        en: 'Why is a player sometimes standing in an offside position yet the referee and VAR do not call it?',
      },
      quickAnswer: {
        fa: 'صرفِ ایستادن در موقعیت آفساید خطا نیست! آفساید فقط زمانی خطا می‌شود که بازیکن در بازی «دخالت فعال» کند (توپ را لمس کند، دید دروازه‌بان را ببندد یا با مدافع درگیر شود) و البته از پرتاب اوت، کرنر و ضربه دروازه اصلاً آفساید وجود ندارد.',
        en: 'Simply being in an offside position is not an offense. It only becomes punishable if the player interferes with play or an opponent—and there is no offside directly from throw-ins, corners, or goal kicks.',
      },
      steps: [
        {
          title: { fa: 'لحظهٔ سنجش: لحظهٔ ضربه هم‌تیمی', en: 'Measured at the moment the pass is struck' },
          detail: {
            fa: 'ملاک مکان بازیکن در لحظهٔ رسیدن توپ نیست، بلکه دقیقاً لحظهٔ لمس توپ توسط پاس‌دهنده است.',
            en: 'Offside is judged at the exact instant the teammate touches the ball, not when the receiver gets it.',
          },
        },
        {
          title: { fa: 'استثنای دست‌ها و بازوها', en: 'Hands and arms do not count' },
          detail: {
            fa: 'فقط اندام‌هایی که می‌توان با آن‌ها گل زد (سر، تنه و پا) در خط آفساید محاسبه می‌شوند؛ دست و بازو تا سرشانه نادیده گرفته می‌شود.',
            en: 'Only goal-scoring body parts (head, torso, feet) count for offside lines; hands and arms are excluded.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['rules', 'var', 'offside'],
      vocab: ['Offside Trap', 'VAR (Video Assistant Referee)'],
      sources: ['https://www.theifab.com/laws-of-the-game-documents/'],
    },
    {
      id: 'fb-inverted-fullback',
      difficulty: 'mid',
      question: {
        fa: 'مدافع کناری معکوس (Inverted Fullback) چه می‌کند و چرا تیم‌های بزرگ عاشق این نقش هستند؟',
        en: 'What does an Inverted Fullback do, and why do elite managers love this role?',
      },
      quickAnswer: {
        fa: 'به‌جای دویدن در کنار خط طولی، هنگام مالکیت توپ به داخل میانهٔ زمین می‌آید و کنار هافبک دفاعی می‌ایستد. این کار هم برتری عددی در وسط زمین می‌سازد و هم «دفاع باقی‌مانده» (Rest Defense) تیم را در برابر ضدحمله محکم می‌کند.',
        en: 'Instead of overlapping down the touchline, the fullback tucks into central midfield during possession. This creates a midfield box overload and fortifies rest defense against central counter-attacks.',
      },
      steps: [
        {
          title: { fa: 'ساختن مربع میانی (Box Midfield)', en: 'Forming a 3-2-5 box midfield' },
          detail: {
            fa: 'تیم از ۴-۳-۳ دفاعی در لحظهٔ مالکیت به ۳-۲-۵ تبدیل می‌شود: سه مدافع عقب، دو پیوت در وسط و پنج مهاجم در کانال‌های جلو.',
            en: 'A defensive 4-3-3 morphs into a 3-2-5 in possession: three defenders behind, a double pivot centrally, and five attackers pinning the backline.',
          },
        },
        {
          title: { fa: 'بازکردن فضا برای وینگر تک‌به‌تک', en: 'Isolating the wide winger 1v1' },
          detail: {
            fa: 'وقتی فول‌بک داخل می‌آید، وینگر عرض زمین را نگه می‌دارد و با مدافع مستقیم خود در دوئل یک‌به‌یک قرار می‌گیرد.',
            en: 'With the fullback inside, the winger stays wide to isolate opposing fullbacks in dangerous 1v1 duels.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['tactics', 'roles', 'build-up'],
      vocab: ['Inverted Fullback', 'Rest Defense', 'Pivot', 'Overload'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-false-nine-dilemma',
      difficulty: 'mid',
      question: {
        fa: 'مهاجم «شماره ۹ کاذب» (False Nine) دقیقاً چه مشکلی برای مدافعان میانی حریف ایجاد می‌کند؟',
        en: 'What exact tactical dilemma does a False Nine create for opposing center-backs?',
      },
      quickAnswer: {
        fa: 'شماره ۹ کاذب عمداً از محوطهٔ جریمه عقب می‌کشد و به خط هافبک می‌آید. مدافع میانی در یک دوراهی مرگبار گیر می‌افتد: اگر دنبالش برود پشت سرش برای فرار وینگرها خالی می‌شود، و اگر نرود او آزادانه وسط زمین می‌چرخد و بازی‌سازی می‌کند.',
        en: 'A False Nine drops deep into midfield from the striker spot, trapping center-backs in a lose-lose dilemma: follow them and leave huge space behind for wingers, or stay back and let them turn unopposed.',
      },
      steps: [
        {
          title: { fa: 'جابه\u200cجایی مکمل با وینگرها', en: 'Complementary runs from wide forwards' },
          detail: {
            fa: 'شماره ۹ کاذب بدون وینگرهای سرعتی و گلزن کار نمی‌کند؛ دقیقاً همان لحظه که او عقب می‌آید، وینگرها به فضای خالی پشت دفاع استارت می‌زنند.',
            en: 'A False Nine relies on inside-cutting wingers who sprint into the vacated central channel the moment the defender steps out.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['roles', 'attacking'],
      vocab: ['False Nine', 'Half-Space', 'Third-Man Run'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-third-man-run',
      difficulty: 'mid',
      question: {
        fa: '«پاس نفر سوم» (Third-Man Run) چیست و چرا حتی بهترین دفاع‌های نفر‌به‌نفر را هم قفل می‌کند؟',
        en: 'What is a Third-Man Run, and why can even tight man-marking struggle to stop it?',
      },
      quickAnswer: {
        fa: 'وقتی بازیکن A نمی‌تواند مستقیم به C (که آزاد است) پاس بدهد، توپ را به B می‌سپارد تا B با یک ضربهٔ سریع (Lay-off) آن را جلوی پای C بیندازد. چون چشم مدافعان به توپ بین A و B می‌چرخد، از حرکت بدون توپِ نفر سوم (C) غافل می‌مانند.',
        en: 'When Player A cannot pass directly to free Player C, A plays into B who lays it off first-time into C’s stride. Defenders naturally ball-watch the A–B exchange and lose track of the blindside third runner.',
      },
      steps: [
        {
          title: { fa: 'تغییر زاویه دید دفاع', en: 'Exploiting defenders’ blind side' },
          detail: {
            fa: 'در لحظهٔ پاس عمودی به مهاجم پشت‌به‌دروازه، مدافعان به سمت توپ کشیده می‌شوند و هافبکِ روبه‌جلو با سرعت کامل از پشت سرشان عبور می‌کند.',
            en: 'A vertical pass into a back-to-goal target pulls defenders inward while a face-forward midfielder arrives at full speed from behind.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['passing', 'combinations'],
      vocab: ['Third-Man Run', 'Build-Up Play', 'Half-Space'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-cutback-vs-cross',
      difficulty: 'mid',
      question: {
        fa: 'چرا آمارها نشان می‌دهد «کات‌بک» (Cut-Back) بسیار خطرناک‌تر از سانتر هواییِ معمولی است؟',
        en: 'Why does football data show Cut-Backs are far deadlier than traditional lofted crosses?',
      },
      quickAnswer: {
        fa: 'در سانتر هوایی، مدافعان قدبلند و دروازه‌بان برتری دارند و مهاجم زیر فشار است. اما در کات‌بک (پاس زمینیِ رو به عقب از نزدیکی خط عرضی به نقطهٔ پنالتی)، مدافعان به سمت دروازهٔ خود می‌دوند و مهاجمانِ اضافه‌شده روبه‌دروازه و بدون یارگیر شوت می‌زنند.',
        en: 'Lofted crosses favor tall center-backs and keepers. A ground cut-back from the byline toward the penalty spot catches defenders running toward their own goal while late-arriving attackers shoot face-on.',
      },
      steps: [
        {
          title: { fa: 'برتری مومنتوم و زاویهٔ بدن', en: 'Body orientation and momentum advantage' },
          detail: {
            fa: 'در کات‌بک شوت‌زن با یک ضربه روی توپ زمینی مسلط است و دروازه‌بان باید هم‌زمان جهت حرکتش را ۱۸۰ درجه عوض کند.',
            en: 'The shooter strikes a clean rolling ball while the goalkeeper is forced to shift laterally across the mouth of the goal.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['attacking', 'xG', 'cut-back'],
      vocab: ['Cut-Back', 'xG (Expected Goals)', 'Overlap'],
      sources: ['https://statsbomb.com/what-we-do/hub/free-data/'],
    },
    {
      id: 'fb-overlap-vs-underlap',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت حرکت «اورلپ» (Overlap) و «آندرلپ» (Underlap) چیست و هرکدام چه زمانی انتخاب بهتری است؟',
        en: 'What is the difference between an Overlap and an Underlap, and when should a player pick each?',
      },
      quickAnswer: {
        fa: 'در اورلپ، هم‌تیمی از بیرونِ صاحب توپ (سمت خط طولی) عبور می‌کند تا عرض بدهد و فضای داخلی برای کات‌کردن وینگر باز شود. در آندرلپ، هم‌تیمی از داخلِ صاحب توپ به سمت نیم‌فضا استارت می‌زند تا مستقیم به خط عرضی و محوطه نفوذ کند.',
        en: 'An overlap runs around the outside of the ball-carrier toward the touchline to stretch the defense; an underlap slices inside into the half-space channel to attack the box directly.',
      },
      steps: [
        {
          title: { fa: 'خوانش پای تخصصی وینگر', en: 'Matching the winger’s strong foot' },
          detail: {
            fa: 'اگر وینگر راست‌پا در سمت چپ باشد و بخواهد داخل بزند، اورلپ دفاع را می‌کشد؛ اگر وینگر عرض را نگه دارد، آندرلپ فضای طلایی نیم‌فضا را می‌بلعد.',
            en: 'An inverted winger cutting inside pairs naturally with an overlap; a touchline-hugging winger opens an inside runway for an underlap.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['wing-play', 'movement'],
      vocab: ['Overlap', 'Underlap', 'Half-Space'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-ppda-explained',
      difficulty: 'senior',
      question: {
        fa: 'شاخص PPDA چگونه شدت پرسینگ یک تیم را می‌سنجد و چه خطاهایی در تفسیر آن رایج است؟',
        en: 'How does PPDA measure pressing intensity, and what pitfalls should analysts avoid when reading it?',
      },
      quickAnswer: {
        fa: 'PPDA یعنی تعداد پاس‌هایی که تیم مدافع در ۶۰ درصد زمین حریف به او اجازه می‌دهد پیش از آنکه یک کنش دفاعی (تکل، قطع توپ یا خطا) انجام دهد. عدد کمتر یعنی پرس شدیدتر (مثلاً ۷ تا ۹). اما PPDA کیفیت پرس را نمی‌سنجد و اگر تیمی جلو بیفتد طبیعی است که عددش بالا برود.',
        en: 'PPDA (Passes Allowed Per Defensive Action) counts opponent passes in the attacking 60% of the pitch per tackle, interception, or foul. Lower numbers signal fiercer pressing—but game state and pass-blocking geometry still require video context.',
      },
      steps: [
        {
          title: { fa: 'چرا ۶۰ درصد جلوی زمین؟', en: 'Why only the attacking 60% of the pitch?' },
          detail: {
            fa: 'پاس‌های حریف نزدیک محوطهٔ جریمهٔ خودتان نشانهٔ دفاع پایین است نه پرسینگ؛ بنابراین ۴۰ درصد دفاعی از فرمول حذف می‌شود.',
            en: 'Excluding the defensive 40% isolates active high pressing from last-ditch box defending.',
          },
        },
        {
          title: { fa: 'تأثیر نتیجهٔ بازی (Game State)', en: 'Controlling for game state' },
          detail: {
            fa: 'تیمی که ۲-۰ جلوست معمولاً برای حفظ انرژی پرس را کمتر می‌کند؛ پس مقایسهٔ PPDA بدون در نظر گرفتن نتیجه گمراه‌کننده است.',
            en: 'Teams leading 2–0 often conserve energy in a mid-block, inflating PPDA even if they are normally aggressive pressers.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['analytics', 'ppda', 'pressing'],
      vocab: ['PPDA', 'Press Trap', 'Gegenpressing'],
      sources: ['https://statsbomb.com/what-we-do/hub/free-data/'],
    },
    {
      id: 'fb-rest-defense-structure',
      difficulty: 'senior',
      question: {
        fa: 'چرا تیم‌های مالک‌محور گاهی روی یک ضدحملهٔ ساده گل می‌خورند و «دفاع باقی‌مانده» (Rest Defense) چطور این مشکل را حل می‌کند؟',
        en: 'Why do possession-dominant teams get shredded on simple counters, and how does Rest Defense prevent it?',
      },
      quickAnswer: {
        fa: 'دفاع باقی‌مانده یعنی آرایش بازیکنانی که هنگام حمله در عقب می‌مانند تا لحظهٔ لو رفتن توپ، ضدحمله را در نطفه خفه کنند. قانون طلایی مربیان ساختار «۱+» است: همیشه یک مدافع بیشتر از تعداد مهاجمان رهاشدهٔ حریف در عقب نگه دارید (معمولاً ساختار ۳-۲ یا ۲-۳).',
        en: 'Rest defense is the defensive shape kept behind the ball while attacking. Elite coaches enforce a “+1” rule—leaving at least one extra defender against the opponent’s stayed-up strikers (typically a 3-2 or 2-3 base).',
      },
      steps: [
        {
          title: { fa: 'جلوگیری از دویدن به سمت دروازه خودی', en: 'Stopping the first forward pass' },
          detail: {
            fa: 'وظیفهٔ دو هافبک جلوی خط سه‌نفره این است که پیش از رسیدن توپ به وینگرهای سرعتی حریف، همان پاس اول انتقال را قطع یا کند کنند.',
            en: 'The two central pivots screen the first outlet pass so fast opposing wingers never run at backpedaling center-backs.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['rest-defense', 'transition'],
      vocab: ['Rest Defense', 'Transition', 'Inverted Fullback'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-press-trap-design',
      difficulty: 'senior',
      question: {
        fa: 'چگونه یک مربی «تلهٔ پرس» (Press Trap) طراحی می‌کند تا حریف را به منطقهٔ مرگبار بکشاند؟',
        en: 'How does a coach engineer a Press Trap to lure an opponent into a turnover zone?',
      },
      quickAnswer: {
        fa: 'مربی عمداً مسیر پاس به مرکز زمین را با سایهٔ پوششی مهاجمان می‌بندد و یک بازیکن کناری (معمولاً مدافع کناری حریف نزدیک خط طولی) را ظاهراً «آزاد» می‌گذارد. به‌محض اینکه توپ به او پاس داده شد، کل بلوک تیمی به سمت خط طولی قفل می‌شود و راه برگشت را می‌بندد.',
        en: 'Coaches deliberately block central passing lanes with cover shadows while baiting a pass to a touchline fullback. The moment the pass travels, the whole team springs shut using the touchline as an extra defender.',
      },
      steps: [
        {
          title: { fa: 'انتخاب ماشهٔ پرس (Pressing Trigger)', en: 'Picking the exact pressing trigger' },
          detail: {
            fa: 'ماشه‌ها می‌توانند پاس هوایی کُند، پاس به پای ضعیف حریف، یا دریافت توپ در حالت پشت‌به‌زمین باشند.',
            en: 'Common triggers include a floaty diagonal pass, a pass to a defender’s weak foot, or a receiver facing their own goal.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['pressing', 'tactics'],
      vocab: ['Press Trap', 'Build-Up Play', 'Switch of Play'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-zonal-vs-hybrid-corners',
      difficulty: 'senior',
      question: {
        fa: 'در دفاع روی ضربات کرنر، چرا اکثر تیم‌های سطح اول به جای یارگیری کاملاً نفر‌به‌نفر از «دفاع ترکیبی منطقه‌ای» استفاده می‌کنند؟',
        en: 'Why do most elite teams defend corners with a Hybrid Zonal system instead of pure man-marking?',
      },
      quickAnswer: {
        fa: 'یارگیری صرفاً نفر‌به‌نفر به راحتی با یک اسکرین (مسدودسازی قانونی مسیر مثل بسکتبال) شکسته می‌شود. در سیستم ترکیبی، ۳ تا ۴ سرزنِ برتر منطقه‌های حیاتی شش‌قدم را مالک می‌شوند و بقیهٔ بازیکنان یارگیرِ مهاجمان خطرناک حریف می‌مانند.',
        en: 'Pure man-marking breaks easily against basketball-style blocking screens. A hybrid system stations 3–4 dominant headers zonally across the six-yard box while dedicated markers disrupt the opponent’s key runners.',
      },
      steps: [
        {
          title: { fa: 'حمله به توپ نه دنبال‌کردن پیراهن', en: 'Attacking the ball rather than chasing shirts' },
          detail: {
            fa: 'مدافع منطقه‌ای رو به توپ می‌ایستد و با گامِ پرشی به استقبال ضربه می‌رود؛ نقطهٔ ضعفش زمانی است که مهاجم از بیرون با دویدنِ سریع‌تر بالاتر از او بپرد.',
            en: 'Zonal defenders face the flight of the ball and jump early, though blockers must slow running attackers who build momentum from deep.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['set-pieces', 'zonal-marking'],
      vocab: ['Set Piece', 'Zonal Marking'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
    {
      id: 'fb-breaking-mid-block-switch',
      difficulty: 'senior',
      question: {
        fa: 'وقتی حریف با دفاع ۵-۴-۱ فشرده راه مرکز را بسته، چطور ترکیب «اضافه‌بار و تغییر جهت بازی» (Overload to Isolate) آن را باز می‌کند؟',
        en: 'When a compact 5-4-1 shuts down the center, how does “Overload to Isolate” break it open?',
      },
      quickAnswer: {
        fa: 'تیم مهاجم با پاس‌های کوتاه متعدد در یک سمت زمین (مثلاً چپ)، کل بلوک حریف را به آن طرف می‌کشاند. سپس با یک «تغییر جهت سریع» (Switch of Play) توپ را به وینگرِ تک‌به‌تک در سمتِ ضعیفِ خالی می‌رساند پیش از آنکه دفاع بتواند شیفت کند.',
        en: 'The attacking team stacks short combinations on one flank to drag the entire defensive block sideways, then pings a rapid Switch of Play to an isolated 1v1 winger on the far side before the defense can shift.',
      },
      steps: [
        {
          title: { fa: 'سرعتِ گردش توپ مهم‌تر از شلوغ‌کردن محوطه', en: 'Ball circulation speed beats crowding the box' },
          detail: {
            fa: 'تغییر جهت بازی باید با ۱ یا ۲ ضربه و پاس تیزِ کم‌ارتفاع انجام شود؛ پاس بلند و کُند به دفاع فرصت جابه‌جایی می‌دهد.',
            en: 'The switch must travel flat and crisp in one or two touches; a slow lofted diagonal lets the defensive block slide across in time.',
          },
        },
      ],
      visual: 'football-half-space',
      tags: ['possession', 'switch-of-play', 'overload'],
      vocab: ['Overload', 'Switch of Play', 'Low Block'],
      sources: ['https://www.fifatrainingcentre.com/'],
    },
  ],
};
