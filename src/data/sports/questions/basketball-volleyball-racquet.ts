/**
 * Consumed by: src/data/sports/questions/index.ts → /domains/sports/questions/basketball-volleyball-racquet
 */
import type { InterviewField } from '../../schema';

export const basketballVolleyballRacquetField: InterviewField = {
  slug: 'basketball-volleyball-racquet',
  title: {
    fa: 'بسکتبال، والیبال، هندبال، راگبی و ورزش‌های راکتی',
    en: 'Basketball, Volleyball, Handball, Rugby & Racquet Sports',
  },
  description: {
    fa: '۱۵ پرسش کلیدی برای درک تاکتیک‌های پیک‌اند‌رول، پایپ والیبال، اسکرام راگبی، امتیازدهی تنیس و هندسهٔ اسکواش و پدل.',
    en: '15 practical questions decoding pick-and-roll reads, volleyball pipe attacks, rugby scrums, tennis spin, and squash/padel wall geometry.',
  },
  icon: 'target',
  accent: 'amber',
  questions: [
    {
      id: 'bvr-pnr-basics',
      difficulty: 'junior',
      question: {
        fa: '«پیک‌اند‌رول» (Pick and Roll) در بسکتبال دقیقاً چیست و چرا این‌قدر زیاد اجرا می‌شود؟',
        en: 'What exactly is a Pick and Roll in basketball, and why is it run on almost every possession?',
      },
      quickAnswer: {
        fa: 'بازیکن قدبلند (اسکرینر) مثل دیوار بی‌حرکت کنار مدافعِ صاحب توپ می‌ایستد (Pick) تا مسیرش را سد کند، سپس سریع به سمت سبد می‌چرخد (Roll). این حرکت ساده دفاع را مجبور به انتخاب بین شوتِ بازِ گارد یا پاس زیر سبد به بازیکن بلندقد می‌کند.',
        en: 'A big man sets a stationary screen (“pick”) to block the ball-handler’s defender, then dives (“rolls”) toward the rim. This forces two defenders to solve a 2-on-2 puzzle in under a second.',
      },
      steps: [
        {
          title: { fa: 'اسکرینِ قانونی یعنی پاهای ثابت', en: 'Legal screens require set feet' },
          detail: {
            fa: 'اگر بازیکنِ اسکرین‌گذار هنگام برخورد در حال حرکت باشد یا زانو بیرون بیاورد، داور خطای حمله (Moving Screen) می‌گیرد.',
            en: 'If the screener slides or sticks out a hip during contact, officials call an offensive moving-screen foul.',
          },
        },
        {
          title: { fa: 'پیک‌اند‌پاپ برای شوت‌زن‌ها', en: 'Pick-and-Pop for shooting bigs' },
          detail: {
            fa: 'اگر بازیکن بلندقد شوت سه‌امتیازی خوبی داشته باشد، به‌جای رفتن زیر سبد عقب می‌کشد (Pop) تا فضای رنگ‌شده باز شود.',
            en: 'When the screener can shoot threes, they flare outward (“pop”) instead of rolling to stretch the floor.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['basketball', 'pick-and-roll'],
      vocab: ['Pick and Roll', 'Switch Defense', 'Shot Clock'],
      sources: ['https://wabc.fiba.com/'],
    },
    {
      id: 'bvr-volleyball-libero',
      difficulty: 'junior',
      question: {
        fa: 'چرا در والیبال یک بازیکن پیراهنِ کاملاً متفاوت می‌پوشد (لیبرو) و چه کارهایی اجازه ندارد انجام دهد؟',
        en: 'Why does one volleyball player wear a contrasting jersey (the Libero), and what are they forbidden to do?',
      },
      quickAnswer: {
        fa: 'لیبرو متخصصِ دریافت سرویس و دفاع عقب زمین است و می‌تواند بدون شمارش تعویض، جای مدافعان خط عقب وارد شود. اما هرگز حق ندارد سرویس بزند (در اکثر لیگ‌ها)، روی تور دفاع کند یا توپی بالاتر از لبهٔ تور را به زمین حریف بکوبد.',
        en: 'The Libero is a back-row passing and digging specialist with unlimited substitutions for back-row players. They cannot block at the net or complete an attack hit when the ball is completely above the top of the net.',
      },
      steps: [
        {
          title: { fa: 'قانون پنجهٔ لیبرو در منطقهٔ ۳ متری', en: 'Overhand setting restriction inside the 3m line' },
          detail: {
            fa: 'اگر لیبرو داخل منطقهٔ حمله (خط ۳ متری) با پنجه پاس بدهد، هم‌تیمی او حق ندارد آن توپ را بالای ارتفاع تور اسپک بزند.',
            en: 'If the Libero overhand-sets a ball from inside the front zone, a teammate cannot spike it above net height.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['volleyball', 'libero', 'rules'],
      vocab: ['Libero', 'Pipe Attack', 'Quick Set'],
      sources: ['https://www.fivb.com/volleyball/the-game/official-volleyball-rules/'],
    },
    {
      id: 'bvr-tennis-deuce-scoring',
      difficulty: 'junior',
      question: {
        fa: 'چرا امتیازدهی تنیس ۱۵، ۳۰، ۴۰ است و «Deuce» و «Break Point» یعنی چه؟',
        en: 'Why does tennis score 15-30-40, and what do Deuce and Break Point mean?',
      },
      quickAnswer: {
        fa: 'در تنیس برای بردن هر گیم باید ۴ امتیاز با حداقل ۲ اختلاف بگیرید؛ تساوی ۴۰-۴۰ را Deuce می‌گویند و برای برد باید دو امتیاز پیاپی (Advantage و سپس Game) بگیرید. Break Point زمانی است که گیرندهٔ سرویس فقط یک امتیاز تا بردن گیمِ سرویس‌زننده فاصله دارد.',
        en: 'Winning a game requires 4 points by a 2-point margin; 40–40 is Deuce, requiring Advantage plus one more point. A Break Point is any point where the returner can steal the server’s service game.',
      },
      steps: [
        {
          title: { fa: 'چرا بریک‌کردن این‌قدر حیاتی است؟', en: 'Why breaking serve decides sets' },
          detail: {
            fa: 'در تنیس حرفه‌ای سرویس‌زننده برتری بزرگی دارد (اغلب بالای ۷۵٪ گیم‌های خود را می‌برد)؛ بنابراین حتی یک بریک می‌تواند کل ست را عوض کند.',
            en: 'Because pros hold serve over 75% of the time, a single break of serve is often enough to win the entire set.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['tennis', 'scoring'],
      vocab: ['Deuce', 'Break Point', 'Tiebreak', 'Ace'],
      sources: ['https://www.itftennis.com/en/about-us/governance/rules-and-regulations/'],
    },
    {
      id: 'bvr-rugby-vs-nfl',
      difficulty: 'junior',
      question: {
        fa: 'تفاوت اصلی راگبی با فوتبال آمریکایی چیست (وقتی هر دو توپ بیضی دارند)؟',
        en: 'What are the core differences between Rugby and American Football despite both using an oval ball?',
      },
      quickAnswer: {
        fa: 'در راگبی پاس دادنِ رو به جلو کاملاً ممنوع است، بازی پس از تکل متوقف نمی‌شود، بازیکنان زره و کلاه سخت ندارند و برای امتیاز (Try) باید توپ را روی زمین منطقهٔ گل فشار دهند. در فوتبال آمریکایی پاسِ جلو مجاز است، هر تکل بازی را متوقف می‌کند و فقط عبور توپ از خط Touchdown کافی است.',
        en: 'In rugby, forward passes are illegal, play continues nonstop after tackles, no hard pads are worn, and a Try requires grounding the ball. American football allows one forward pass per play, stops after every down, and scores a Touchdown by breaking the plane.',
      },
      steps: [
        {
          title: { fa: 'جریان پیوسته در برابر شطرنجِ ۴ تلاشه', en: 'Continuous flow vs 4-down territory chess' },
          detail: {
            fa: 'در فوتبال آمریکایی تیم مهاجم ۴ فرصت (Down) برای پیشروی ۱۰ یارد دارد؛ در راگبی تا زمانی که خطا یا اوت نشود بازی جریان دارد.',
            en: 'NFL teams get 4 downs to gain 10 yards with specialized offense/defense units, whereas rugby players play both offense and defense continuously.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['rugby', 'american-football', 'rules'],
      vocab: ['Try', 'Touchdown', 'Scrum', 'Ruck'],
      sources: ['https://passport.world.rugby/laws-of-the-game/'],
    },
    {
      id: 'bvr-squash-the-t',
      difficulty: 'junior',
      question: {
        fa: 'چرا در اسکواش گزارشگران مدام می‌گویند «باید نقطهٔ T را پس بگیرد»؟',
        en: 'Why do squash commentators constantly repeat “she needs to get back to the T”?',
      },
      quickAnswer: {
        fa: 'نقطهٔ T تقاطع خطوط قرمز در مرکز زمین اسکواش است. کسی که آنجا می‌ایستد کوتاه‌ترین فاصله را تا هر چهار گوشهٔ زمین دارد و می‌تواند با یک گام توپ را بزند و حریف را مدام به گوشه‌ها بدواند.',
        en: 'The T is the central red-line intersection of the squash court. Standing on the T minimizes running distance to all four corners while forcing your opponent to sprint around you.',
      },
      steps: [
        {
          title: { fa: 'کنترل T یعنی ذخیرهٔ انرژی', en: 'T-control is energy economy' },
          detail: {
            fa: 'بازیکنی که پشت حریف گیر بیفتد باید مسیر قوسی طولانی‌تری بدود و در گیم سوم و چهارم از نفس می‌افتد.',
            en: 'Being pushed off the T forces longer curved recoveries that drain stamina by games 3 and 4.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['squash', 'court-positioning'],
      vocab: ['The T (Squash)', 'Boast', 'Tin', 'Nick Shot'],
      sources: ['https://www.worldsquash.org/rules-of-squash/'],
    },
    {
      id: 'bvr-drop-vs-switch-pnr',
      difficulty: 'mid',
      question: {
        fa: 'وقتی دفاع بسکتبال روی پیک‌اند‌رول از «Drop Coverage» به «Switch Defense» تغییر روش می‌دهد، چه چیزی عوض می‌شود؟',
        en: 'When a basketball defense changes from Drop Coverage to Switching on a pick-and-roll, what changes?',
      },
      quickAnswer: {
        fa: 'در Drop، مدافع بلندقد عقب می‌کشد تا زیر سبد را ببندد و شوتِ میان‌برد را به حریف می‌دهد. در Switch، دو مدافع فوری یارشان را عوض می‌کنند تا هیچ شوتِ سه‌امتیازی باز نماند؛ اما ریسک ایجاد عدم تعادل قدی (Mismatch) زیر سبد به وجود می‌آید.',
        en: 'Drop keeps the rim protector deep to wall off layups while conceding pull-up mid-range shots. Switching trades defenders immediately to erase open threes, accepting a size or speed mismatch to defend instead.',
      },
      steps: [
        {
          title: { fa: 'انتخاب بر اساس مهارت حریف', en: 'Tailoring coverage to personnel' },
          detail: {
            fa: 'در برابر گاردهای شوت‌زن از خط سه (مثل استیفن کری) دفاع Drop خودکشی است و تیم‌ها مجبور به Switch یا Hedge بالا می‌شوند.',
            en: 'Dropping against elite pull-up three-point shooters is fatal, forcing teams to switch or blitz higher up the floor.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['basketball', 'defense', 'tactics'],
      vocab: ['Pick and Roll', 'Switch Defense', 'Zone Defense'],
      sources: ['https://wabc.fiba.com/'],
    },
    {
      id: 'bvr-volleyball-pipe-float',
      difficulty: 'mid',
      question: {
        fa: 'چرا «حملهٔ پایپ» (Pipe Attack) و «سرویس موجی» (Float Serve) در والیبال مدرن تا این حد مؤثرند؟',
        en: 'Why are the Pipe Attack and Float Serve so devastating in modern volleyball?',
      },
      quickAnswer: {
        fa: 'در حملهٔ پایپ، دریافت‌کننده از پشت خط ۳ متری در میانهٔ زمین هم‌زمان با سرعتی‌زن جلو می‌پرد و مدافع وسط حریف را بین دو انتخاب غیرممکن گیر می‌اندازد. سرویس موجی هم چون بدون چرخش زده می‌شود، در جریان هوا به‌طور غیرقابل‌پیش‌بینی بالا و پایین می‌پرد.',
        en: 'A Pipe Attack launches a back-row spiker straight through the middle behind a quick-set decoy, freezing opposing middle blockers. A Float Serve has zero spin, causing turbulent air wakes that make the ball dance unpredictably.',
      },
      steps: [
        {
          title: { fa: 'اثر فیزیکی بدون چرخش (Knuckleball)', en: 'Knuckleball aerodynamics' },
          detail: {
            fa: 'وقتی توپ والیبال بدون اسپین با سرعت مشخص عبور می‌کند، درزهای روی توپ جریان هوا را نامتقارن می‌شکنند و مسیر آن در آخرین لحظه می‌لغزد.',
            en: 'Without stabilizing spin, panel seams trigger erratic airflow separation so the ball dips or drifts right before the passer’s arms.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['volleyball', 'tactics', 'physics'],
      vocab: ['Pipe Attack', 'Quick Set', 'Float Serve'],
      sources: ['https://www.fivb.com/'],
    },
    {
      id: 'bvr-handball-passive-play',
      difficulty: 'mid',
      question: {
        fa: 'در هندبال وقتی داور دستش را بالا می‌برد (اخطار بازی منفعل)، تیم مهاجم دقیقاً چند پاس فرصت دارد؟',
        en: 'In handball, when the referee raises a forearm for Passive Play, how many passes does the offense have left?',
      },
      quickAnswer: {
        fa: 'به‌محض بالا رفتن دست داور (Forewarning Signal)، تیم مهاجم حداکثر ۴ پاس برای شوت‌زدن به دروازه فرصت دارد (در قوانین به‌روزشده IHF از ۲۰۲۲). اگر پس از پاس چهارم شوت نزند، توپ بلافاصله به حریف داده می‌شود.',
        en: 'Under updated IHF rules (since 2022), once the passive-play forewarning arm goes up, the offense gets a maximum of 4 passes to take a shot on goal before losing possession automatically.',
      },
      steps: [
        {
          title: { fa: 'چرا این قانون هندبال را جذاب نگه می‌دارد؟', en: 'Keeping handball fast and fearless' },
          detail: {
            fa: 'بدون این قانون، تیمی که یک گل جلو بود می‌توانست ۱۰ دقیقه آخر را صرفاً پاس‌کاری کند؛ بازی منفعل حملهٔ واقعی را تضمین می‌کند.',
            en: 'Without a passive-play limit, a leading team could stall endlessly; it forces decisive attacking intent on every trip.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['handball', 'rules'],
      vocab: ['Passive Play', 'Fast Break', 'Kempa Trick'],
      sources: ['https://www.ihf.info/regulations-documents/rules-of-the-game'],
    },
    {
      id: 'bvr-tennis-topspin-vs-slice',
      difficulty: 'mid',
      question: {
        fa: 'تفاوت فیزیکی و تاکتیکی «تاپ‌اسپین» (Topspin) و «اسلایس» (Slice) در تنیس چیست؟',
        en: 'What is the physical and tactical difference between Topspin and Slice in tennis?',
      },
      quickAnswer: {
        fa: 'در تاپ‌اسپین توپ رو به جلو می‌چرخد و اثر مگنوس آن را به سمت زمین می‌کشد؛ پس می‌توانید بالای تور ضربهٔ محکم بزنید و توپ داخل زمین بیفتد و بلند بجهد. در اسلایس توپ به عقب می‌چرخد، آرام‌تر شناور می‌ماند و پس از برخورد به زمین بسیار کوتاه و نزدیک زمین سر می‌خورد.',
        en: 'Topspin rotates forward so the Magnus force pulls the ball sharply down into the court with a high kick bounce. Slice imparts backspin, floating lower and skidding flat off the turf to disrupt rhythm.',
      },
      steps: [
        {
          title: { fa: 'تطبیق با نوع زمین', en: 'Surface synergy' },
          detail: {
            fa: 'تاپ‌اسپین سنگین روی خاک رس (رولان گاروس) مرگبار است؛ اسلایس کوتاه روی چمن (ویمبلدون) زانوی حریف را خم می‌کند.',
            en: 'Heavy topspin dominates slow clay (Roland-Garros), whereas skidding slices shine on low-bouncing grass (Wimbledon).',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['tennis', 'physics', 'spin'],
      vocab: ['Topspin', 'Slice', 'Drop Shot', 'Unforced Error'],
      sources: ['https://www.itftennis.com/'],
    },
    {
      id: 'bvr-badminton-shuttle-deceleration',
      difficulty: 'mid',
      question: {
        fa: 'چرا توپ بدمینتون (Shuttlecock) با اینکه بالای ۵۰۰ کیلومتر در ساعت زده می‌شود، در انتهای زمین به‌سرعت آرام می‌شود؟',
        en: 'Why can a badminton shuttlecock leave the racket over 500 km/h yet decelerate dramatically before the baseline?',
      },
      quickAnswer: {
        fa: 'پَرهای مخروطی شاتل‌کاک مقاومت هوای (Drag) بسیار بالایی دارند و سر چوب‌پنبه‌ای آن باعث می‌شود فوری در هوا بچرخد و سرش رو به جلو قرار بگیرد. همین افت سرعت شدید باعث می‌شود بازیکنان در کسری از ثانیه بتوانند اسمش‌های سنگین را دفاع کنند.',
        en: 'Its conical feathered skirt creates extreme aerodynamic drag while the heavy cork nose flips it nose-first instantly. That massive drag slows a 500+ km/h smash down enough for human reflexes to dig it back.',
      },
      steps: [
        {
          title: { fa: 'ترکیب Clear بلند و Drop کوتاه', en: 'Stretching the court with Clears and Smashes' },
          detail: {
            fa: 'چون شاتل تقریباً عمودی سقوط می‌کند، زدن Clear تا خط انتهایی حریف را عقب می‌راند و فضای جلو را برای دراپ یا اسمش باز می‌کند.',
            en: 'Because a deep Clear drops almost vertically onto the back line, it forces opponents backward and opens front-court drops.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['badminton', 'physics'],
      vocab: ['Shuttlecock', 'Jump Smash', 'Clear Shot'],
      sources: ['https://bwfshuttletime.com/'],
    },
    {
      id: 'bvr-padel-bandeja-vibora',
      difficulty: 'senior',
      question: {
        fa: 'در پدل وقتی حریف لاب (Lob) می‌زند، چرا بازیکنان حرفه‌ای به‌جای اسمشِ محکم از «باندخا» یا «ویبورا» استفاده می‌کنند؟',
        en: 'In padel, when opponents hit a lob, why do pros hit a Bandeja or Vibora instead of smashing hard every time?',
      },
      quickAnswer: {
        fa: 'در پدل اگر اسمش شما خیلی بلند بجهد و از دیوار شیشه‌ای برگردد، یک توپِ آسان در اختیار حریف می‌گذارد و موقعیت طلاییِ روی تور را از دست می‌دهید! باندخا ضربه‌ای نرم و با اسلایس است که توپ را کوتاه نگه می‌دارد تا شما روی تور بمانید، و ویبورا نسخهٔ تندتر و چرخشی‌تر آن برای امتیازگیری است.',
        en: 'A mistimed flat smash rebounds cleanly off the back glass, handing opponents an easy counter and costing you the net. The Bandeja is a sliced tray-shot that keeps bounce low so you hold the net; the Vibora adds fierce sidespin for offense.',
      },
      steps: [
        {
          title: { fa: 'قانون طلایی پدل: مالکیت تور', en: 'Padel’s golden rule: own the net' },
          detail: {
            fa: 'بیش از ۷۰ درصد امتیازها در پدل توسط تیمی برده می‌شود که نزدیک تور ایستاده؛ پس هدف باندخا نه تمام‌کردن امتیاز، بلکه حفظ تور است.',
            en: 'Over 70% of points are won from the net, so the Bandeja prioritizes keeping court position over raw power.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['padel', 'tactics'],
      vocab: ['Bandeja', 'Vibora', 'Padel (Glass Wall)'],
      sources: ['https://www.padelfip.com/'],
    },
    {
      id: 'bvr-rugby-ruck-vs-maul',
      difficulty: 'senior',
      question: {
        fa: 'در راگبی تفاوت دقیق «راک» (Ruck) و «مال» (Maul) چیست و چرا قانون «ورود از دروازه» (Through the Gate) این‌قدر پنالتی دارد؟',
        en: 'In rugby, what separates a Ruck from a Maul, and why do teams constantly get penalized for not entering “through the gate”?',
      },
      quickAnswer: {
        fa: 'در راک توپ روی زمین است و بازیکنان روی پا با هم درگیرند (استفاده از دست برای برداشتن توپ پس از تشکیل راک خطاست). در مال، صاحب توپ سرپا نگه داشته شده و هم‌تیمی‌هایش او را به جلو هل می‌دهند. در هر دو حالت بازیکن تازه‌وارد باید دقیقاً از پشت خطِ مستقیمِ خودی (دروازه) وارد شود نه از پهلو.',
        en: 'A Ruck forms with the ball on the ground (no hands allowed once formed); a Maul forms when the ball-carrier is held upright off the ground. In both, arriving players must enter straight from behind the backmost foot (“through the gate”), never from the side.',
      },
      steps: [
        {
          title: { fa: 'ایجاد خط آفساید لحظه‌ای', en: 'Instant offside lines' },
          detail: {
            fa: 'به‌محض تشکیل راک یا مال، خطی موازی با آخرین پای هر تیم کشیده می‌شود و هیچ‌کس حق ندارد جلوتر از آن بایستد.',
            en: 'The moment a ruck or maul forms, an offside line runs across each team’s hindmost foot.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['rugby', 'rules', 'tactics'],
      vocab: ['Ruck', 'Maul', 'Scrum'],
      sources: ['https://passport.world.rugby/laws-of-the-game/'],
    },
    {
      id: 'bvr-basketball-zone-breakers',
      difficulty: 'senior',
      question: {
        fa: 'چطور یک تیم بسکتبال دفاع منطقه‌ای ۲-۳ (Zone Defense) را بدون اتکا به شانسِ شوت سه‌امتیازی می‌شکند؟',
        en: 'How does a basketball offense dismantle a 2-3 Zone Defense without simply praying for hot 3-point shooting?',
      },
      quickAnswer: {
        fa: 'بهترین راه شکستن منطقه ۲-۳ «فلش به های‌پست» (خط پرتاب آزاد) است. وقتی بازیکن باهوش در قلب منطقه صاحب توپ می‌شود، هر سه مدافع عقب به سمت او جمع می‌شوند و پاس به گوشه‌ها یا بازیکن برش‌زننده در بیس‌لاین (Dunker Spot) کاملاً باز می‌شود.',
        en: 'Flash a playmaker into the High Post (free-throw line)—the soft seam between the 2 guards and 3 bigs. Catching there collapses the back line, opening wide-open corner threes or short baseline dives.',
      },
      steps: [
        {
          title: { fa: 'اصل Overloading یک سمت', en: 'Overloading one side of the zone' },
          detail: {
            fa: 'قرار دادن ۳ مهاجم مقابل ۲ مدافع در یک سمت زمین و گردش سریع توپ، دفاع منطقه‌ای را وادار به دیر رسیدن می‌کند.',
            en: 'Placing 3 attackers against 2 zone defenders on one side creates a guaranteed open catch on quick skip passes.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['basketball', 'zone-defense', 'offense'],
      vocab: ['Zone Defense', 'Pick and Roll', 'Eurostep'],
      sources: ['https://wabc.fiba.com/'],
    },
    {
      id: 'bvr-table-tennis-loop-spin',
      difficulty: 'senior',
      question: {
        fa: 'در تنیس روی میز، چرا دریافت «لوپ‌درایو» (Loop Drive) با زاویهٔ معمولی راکت باعث می‌شود توپ به سقف برود؟',
        en: 'In table tennis, why does blocking a heavy Loop Drive with a vertical paddle send the ball flying off the end of the table?',
      },
      quickAnswer: {
        fa: 'لوپ‌درایو با حرکت مماسیِ لاستیکِ چسبنده، هزاران دور در دقیقه چرخش رو به جلو (تاپ‌اسپین) به توپ می‌دهد. وقتی این چرخش شدید به راکتِ صاف برخورد می‌کند، اصطکاکِ رو به بالا توپ را به سمت بالا پرتاب می‌کند؛ پس باید صفحهٔ راکت را به سمت میز ببندید (Close the Angle).',
        en: 'A rubber-brushed Loop Drive loads thousands of RPM of topspin onto the 2.7-gram ball. Hitting a flat paddle grips upward and rockets the ball long, so defenders must tilt the blade downward (“close the angle”) or counter-loop.',
      },
      steps: [
        {
          title: { fa: 'خوانش تماس راکت حریف', en: 'Reading spin off the opponent’s racket' },
          detail: {
            fa: 'بازیکنان حرفه‌ای به جای توپ، به سرعت و زاویهٔ حرکت مچ حریف در لحظهٔ برخورد نگاه می‌کنند تا میزان اسپین را حدس بزنند.',
            en: 'Elite players watch the opponent’s bat trajectory at contact rather than the ball flight alone to decode spin.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['table-tennis', 'spin', 'physics'],
      vocab: ['Loop Drive', 'Topspin'],
      sources: ['https://www.ittf.com/'],
    },
    {
      id: 'bvr-squash-boast-vs-nick',
      difficulty: 'senior',
      question: {
        fa: 'در اسکواش چه زمانی ضربهٔ «Boast» انتخاب دفاعی است و چه زمانی حملهٔ غافلگیرکننده محسوب می‌شود؟',
        en: 'In squash, when is a Boast a desperate defensive bailout and when is it a lethal attacking weapon?',
      },
      quickAnswer: {
        fa: 'وقتی در گوشهٔ عقب گیر افتاده‌اید، Boast دو دیواره (زدن به دیوار کناری تا به دیوار جلویی بخورد) زمان می‌خرد تا به T برگردید. اما وقتی جلو و مسلط هستید، یک Attacking Boast کوتاه به گوشهٔ جلو، حریفِ عقب‌مانده را غافلگیر می‌کند—و اگر روی خط اتصال دیوار و کف (Nick) بنشیند، توپ اصلاً نمی‌جهد و امتیاز فوری است.',
        en: 'Deep in a back corner, a high defensive boast buys recovery time to reclaim the T. Up front when dominant, a sharp two-wall attacking boast catches opponents leaning back—and hitting the wall-floor seam (“the Nick”) kills the bounce dead.',
      },
      steps: [
        {
          title: { fa: 'ریسکِ بالای Boast بی‌موقع', en: 'The danger of a predictable boast' },
          detail: {
            fa: 'اگر حریف روی T آماده باشد، Boast کندِ شما درست در مرکز زمین می‌افتد و با یک دراپ ساده تنبیه می‌شوید.',
            en: 'A telegraphed boast floats across the middle of the court, letting an opponent camped on the T bury a winner.',
          },
        },
      ],
      visual: 'basketball-pick-roll',
      tags: ['squash', 'tactics'],
      vocab: ['Boast', 'Nick Shot', 'The T (Squash)', 'Tin'],
      sources: ['https://www.worldsquash.org/rules-of-squash/'],
    },
  ],
};
