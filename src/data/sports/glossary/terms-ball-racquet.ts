import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 1 (60 terms):
 *  - football-tactics (22 terms)
 *  - team-ball: Basketball, Volleyball, Handball & Rugby (20 terms)
 *  - racquet-net: Tennis, Badminton, Squash, Padel & Table Tennis (18 terms)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsBallRacquetTerms: GlossaryTerm[] = [
  /* ──────────────────────── Football Tactics (22) ──────────────────────── */
  {
    term: "xG (Expected Goals)",
    fa: "گل مورد انتظار",
    category: "football-tactics",
    definition: {
      fa: "احتمال بین ۰ تا ۱ برای هر شوت که بر اساس فاصله، زاویه، نوع ضربه و موقعیت مدافعان نشان می‌دهد چند درصد از شوت‌های مشابه در تاریخ فوتبال به گل تبدیل شده‌اند.",
      en: "A 0-to-1 probability assigned to each shot measuring how often historically similar chances from that distance, angle, and pressure become goals.",
    },
    analogy: {
      fa: "مثل ارزش موقعیت‌ها در بازی: ممکن است بازی ۱-۰ تمام شود اما xG نشان دهد تیم بازنده سه فرصت ایده‌آل ساخته بوده است.",
      en: "Like grading the quality of scoring chances instead of lucky deflections—showing who truly created danger.",
    },
    inConversation: {
      fa: "«اگرچه بازی مساوی شد، xG ما ۲.۷ در برابر ۰.۶ بود؛ مشکل در تمام‌کنندگی است نه طراحی حمله.»",
      en: "“Even though we drew, our xG was 2.7 to 0.6—we have a finishing issue, not a chance-creation problem.”",
    },
    related: ["Half-Space", "Cut-Back", "PPDA"],
  },
  {
    term: "Half-Space",
    fa: "نیم‌فضا",
    category: "football-tactics",
    definition: {
      fa: "دو کانال عمودی میان مرکز زمین و کناره‌ها؛ خطرناک‌ترین منطقه برای پاس نهایی چون بازیکن هم زاویهٔ شوت دارد و هم گزینه‌های پاس در چند جهت.",
      en: "The two vertical corridors between the central lane and the touchlines—the most dangerous creative zones because players have diagonal passing and shooting angles.",
    },
    analogy: {
      fa: "مثل زاویهٔ ۴۵ درجه در گوشهٔ اتاق که از آنجا کل فضا را می‌بینی، بدون اینکه به دیوار کنار بچسبی.",
      en: "Like standing at a 45-degree corner of a room where you can see every doorway without getting trapped against a wall.",
    },
    inConversation: {
      fa: "«هافبک شماره ۸ باید مدام در نیم‌فضای راست بین خط دفاع و هافبک حریف دریافت توپ کند.»",
      en: "“Our right number 8 needs to receive between the lines in the right half-space.”",
    },
    related: ["Underlap", "Inverted Fullback", "xG (Expected Goals)"],
  },
  {
    term: "Gegenpressing",
    fa: "پرس فوری پس از ازدست‌دادن توپ",
    category: "football-tactics",
    definition: {
      fa: "فشار جمعی و فوری در ۵ ثانیهٔ اول پس از لو رفتن توپ تا قبل از آنکه حریف از حالت دفاع به حمله منظم شود، توپ دوباره پس گرفته شود.",
      en: "Immediate collective pressing within seconds of losing possession to win the ball back while the opponent is still disorganized.",
    },
    analogy: {
      fa: "مثل بستن راه خروج حریف در همان ثانیه‌ای که هنوز تعادلش را پیدا نکرده است.",
      en: "Like swarming the ball before the opponent even finishes lifting their head to pick a pass.",
    },
    inConversation: {
      fa: "«بهترین بازی‌ساز تیم، Gegenpressing در یک‌سوم تهاجمی است.»",
      en: "“Our best playmaker is immediate counter-pressing high up the pitch.”",
    },
    related: ["PPDA", "High Line", "Rest Defense"],
  },
  {
    term: "PPDA",
    fa: "پاس‌های مجاز حریف به ازای هر کنش دفاعی",
    category: "football-tactics",
    definition: {
      fa: "شاخص آماری شدت پرس: هرچه عدد PPDA کمتر باشد، تیم زودتر و تهاجمی‌تر روی پاس‌های حریف در زمین خودشان دخالت می‌کند.",
      en: "Passes Allowed Per Defensive Action—a pressing intensity metric where lower numbers mean a team disrupts opponent buildup much faster.",
    },
    analogy: {
      fa: "مثل تعداد جمله‌هایی که اجازه می‌دهی حریف قبل از قطع کردن حرفش بگوید.",
      en: "Like counting how many moves you let your opponent make before challenging them.",
    },
    inConversation: {
      fa: "«در نیمهٔ دوم خستگی بالا رفت و PPDA تیم از ۷ به ۱۴ رسید.»",
      en: "“Fatigue hit after the hour mark and our PPDA climbed from 7 to 14.”",
    },
    related: ["Gegenpressing", "Low Block", "xG (Expected Goals)"],
  },
  {
    term: "False Nine",
    fa: "شماره ۹ کاذب",
    category: "football-tactics",
    definition: {
      fa: "مهاجم نوکی که به‌جای ماندن کنار مدافعان میانی، به عقب و خط هافبک می‌آید تا مدافع را بیرون بکشد و فضا برای نفوذ وینگرها باز کند.",
      en: "A center-forward who drops deep into midfield instead of pinning center-backs, creating central overloads and space behind for wingers.",
    },
    analogy: {
      fa: "مثل طعمه‌ای که نگهبان در را به وسط حیاط می‌کشاند تا دوستانش از پشت او وارد شوند.",
      en: "Like drawing the guard away from the gate so teammates can sprint through the open doorway behind.",
    },
    inConversation: {
      fa: "«با بازی دادن شماره ۹ کاذب، دو وینگر سریع ما مدام به پشت دفاع استارت زدند.»",
      en: "“Deploying a false nine dragged their center-backs out and opened diagonal runs for both wingers.”",
    },
    related: ["Half-Space", "Overload", "Third-Man Run"],
  },
  {
    term: "Inverted Fullback",
    fa: "مدافع کناری معکوس",
    category: "football-tactics",
    definition: {
      fa: "دفاع راست یا چپی که هنگام مالکیت توپ به‌جای حرکت روی خط طولی، به مرکز زمین می‌آید و کنار هافبک دفاعی بازی‌سازی می‌کند.",
      en: "A fullback who tucks inside into central midfield during possession to add passing control and protect against counterattacks.",
    },
    analogy: {
      fa: "مثل گارد کناری که هنگام حمله ناگهان تبدیل به مغز متفکر وسط میدان می‌شود.",
      en: "Like a side-lane driver merging into the center lane to direct traffic.",
    },
    inConversation: {
      fa: "«مدافع چپ ما معکوس بازی می‌کند تا در فاز حمله ساختار ۳-۲-۵ بسازیم.»",
      en: "“Our left-back inverts into midfield so we form a 3-2-5 shape in possession.”",
    },
    related: ["Rest Defense", "Half-Space", "Underlap"],
  },
  {
    term: "Low Block",
    fa: "بلوک دفاعی عقب",
    category: "football-tactics",
    definition: {
      fa: "استقرار فشردهٔ دو خط دفاع و هافبک نزدیک محوطهٔ جریمهٔ خودی برای بستن فضاهای پشت دفاع و دعوت حریف به ارسال‌های کم‌خطر.",
      en: "Defending deep near your own penalty area in compact horizontal and vertical lines to deny space in behind.",
    },
    analogy: {
      fa: "مثل بستن همهٔ پنجره‌ها و چسبیدن به درِ قلعه تا تیرها راه نفوذ پیدا نکنند.",
      en: "Like locking every gate tightly around the castle so attackers must shoot through heavy traffic.",
    },
    inConversation: {
      fa: "«باز کردن یک Low Block منظم نیاز به تغییر جناح سریع و پاس‌های کات‌بک دارد.»",
      en: "“Breaking down a disciplined low block requires rapid switches of play and cut-backs.”",
    },
    related: ["High Line", "Cut-Back", "Switch of Play"],
  },
  {
    term: "High Line",
    fa: "خط دفاع بالا",
    category: "football-tactics",
    definition: {
      fa: "قرار گرفتن خط چهارنفرهٔ دفاع نزدیک به میانهٔ زمین برای فشرده‌کردن فضای بازی و به تلهٔ آفساید انداختن مهاجمان حریف.",
      en: "Positioning the defensive line near the halfway mark to squeeze playing space and trap opposing forwards offside.",
    },
    analogy: {
      fa: "مثل کوچک‌کردن نصف میز بازی تا حریف جای نفس‌کشیدن نداشته باشد.",
      en: "Like shrinking the playing field in half—great for pressing, risky if you leave space behind.",
    },
    inConversation: {
      fa: "«اگر خط دفاع بالا بازی کند، دروازه‌بان حتماً باید نقش Sweeper-Keeper را مسلط باشد.»",
      en: "“If you hold a high line, you need a goalkeeper comfortable sweeping behind the defense.”",
    },
    related: ["Sweeper-Keeper", "Offside Trap", "Gegenpressing"],
  },
  {
    term: "Sweeper-Keeper",
    fa: "دروازه‌بان سوئیپر",
    category: "football-tactics",
    definition: {
      fa: "دروازه‌بانی که از محوطهٔ جریمه بیرون می‌آید تا پاس‌های بلند پشت خط دفاع بالا را قطع کند و در بازی‌سازی با پا مثل مدافع اضافی عمل کند.",
      en: "A goalkeeper who leaves the penalty box to clear through-balls behind a high defensive line and initiates buildup with their feet.",
    },
    analogy: {
      fa: "مثل نگهبانی که به‌جای ایستادن روی خط در، تا وسط حیاط برای جمع‌کردن خطر جلو می‌آید.",
      en: "Like a last defender wearing gloves who doubles as an extra outfield passer.",
    },
    inConversation: {
      fa: "«خروج به‌موقع دروازه‌بان سوئیپر دو تک‌به‌تک قطعی حریف را خنثی کرد.»",
      en: "“The sweeper-keeper sprinted 25 yards out to snuff out two dangerous through-balls.”",
    },
    related: ["High Line", "Rest Defense", "Build-Up Play"],
  },
  {
    term: "Rest Defense",
    fa: "دفاع در حال حمله",
    category: "football-tactics",
    definition: {
      fa: "آرایش بازیکنانی که هنگام حملهٔ تیم عقب می‌مانند تا اگر توپ لو رفت، بلافاصله جلوی ضدحملهٔ حریف را بگیرند.",
      en: "The positioning of defensive players staying behind the ball during an attack to prevent dangerous counterattacks upon turnover.",
    },
    analogy: {
      fa: "مثل گذاشتن دو نفر پای طناب صعود در حالی که بقیهٔ گروه به سمت قله می‌روند.",
      en: "Like keeping a safety anchor locked in place while the rest of the team pushes forward.",
    },
    inConversation: {
      fa: "«دلیل خوردن دو گل روی ضدحمله، ضعف در Rest Defense هنگام کرنرها بود.»",
      en: "“We conceded on the break because our rest defense left two attackers unmarked.”",
    },
    related: ["Gegenpressing", "Inverted Fullback", "Transition"],
  },
  {
    term: "Overlap",
    fa: "اورلپ (فرار از بیرون)",
    category: "football-tactics",
    definition: {
      fa: "حرکت سریع مدافع کناری از پشت و سمت بیرونِ وینگر صاحب توپ تا برتری ۲ در برابر ۱ روی خط طولی بسازد.",
      en: "A wide run made around the outside of the ball carrier, typically by a fullback sprinting past a winger to create a 2-vs-1.",
    },
    analogy: {
      fa: "مثل سبقت گرفتن از لاین بیرونی جاده برای باز کردن مسیر عبور.",
      en: "Like passing on the outside lane to force the defender into an impossible two-on-one choice.",
    },
    inConversation: {
      fa: "«اورلپ مدافع راست مدافع حریف را کشید و راه شوت وینگر را باز کرد.»",
      en: "“The fullback's overlap dragged the marker wide and opened a clean shooting lane.”",
    },
    related: ["Underlap", "Overload", "Cut-Back"],
  },
  {
    term: "Underlap",
    fa: "آندرلپ (فرار از داخل)",
    category: "football-tactics",
    definition: {
      fa: "حرکت بدون توپ بازیکن از فضای داخلی (نیم‌فضا) کنار وینگر صاحب توپ به سمت محوطهٔ جریمه.",
      en: "A supporting run made on the inside channel (half-space) of a wide ball carrier toward the penalty area.",
    },
    analogy: {
      fa: "برعکس اورلپ؛ به‌جای دور زدن از کنار خط، از شکاف داخلی به قلب دفاع می‌زنی.",
      en: "The mirror of an overlap—slicing through the inside seam rather than circling around the touchline.",
    },
    inConversation: {
      fa: "«وقتی وینگر روی خط چسبیده، بهترین کار آندرلپ هافبک در نیم‌فضا است.»",
      en: "“With the winger holding width, the midfielder's underlap into the half-space shreds the back four.”",
    },
    related: ["Overlap", "Half-Space", "Third-Man Run"],
  },
  {
    term: "Cut-Back",
    fa: "پاس کات‌بک (پاس رو به عقب از خط عرضی)",
    category: "football-tactics",
    definition: {
      fa: "پاس زمینی و سریع از نزدیک خط عرضی به سمت نقطهٔ پنالتی برای هم‌تیمی‌هایی که با تأخیر از خط دوم اضافه می‌شوند — از پربازده‌ترین الگوهای xG.",
      en: "A sharp ground pass pulled backward from the byline toward the penalty spot for arriving runners—one of football's highest-xG patterns.",
    },
    analogy: {
      fa: "مدافعان همه به سمت دروازه می‌دوند؛ توپ را یک قدم عقب‌تر برای کسی می‌فرستی که بی‌مزاحم ایستاده است.",
      en: "Every defender sprints toward the goal line, leaving the penalty spot wide open for a late pull-back.",
    },
    inConversation: {
      fa: "«به‌جای سانتر هوایی کور، توپ را تا خط عرضی ببر و کات‌بک بزن.»",
      en: "“Don't float a hopeful cross—reach the byline and fire a low cut-back.”",
    },
    related: ["xG (Expected Goals)", "Low Block", "Overlap"],
  },
  {
    term: "Third-Man Run",
    fa: "فرار نفر سوم",
    category: "football-tactics",
    definition: {
      fa: "ترکیب سه‌نفره: بازیکن A به B پاس می‌دهد تا B با یک ضربه توپ را به فضای خالی برای C بفرستد که قبل از رسیدن پاس استارت زده است.",
      en: "A three-player combination where Player A passes to B, who immediately lays off into space for Player C—who started running before the pass arrived.",
    },
    analogy: {
      fa: "مثل بازی دوری که دو نفر توجه نگهبان را می‌گیرند تا نفر سوم بی‌صدا از پشت رد شود.",
      en: "Like a billiard bank shot: you use one teammate as a wall to unlock a runner you couldn't reach directly.",
    },
    inConversation: {
      fa: "«دفاع یارگیر را فقط با فرارهای نفر سوم می‌توان به هم ریخت.»",
      en: "“Man-to-man marking breaks down fastest against timed third-man runs.”",
    },
    related: ["False Nine", "Underlap", "Build-Up Play"],
  },
  {
    term: "Overload",
    fa: "برتری عددی موضعی (اورلود)",
    category: "football-tactics",
    definition: {
      fa: "جمع‌کردن عمدی تعداد بیشتری از بازیکنان خودی در یک بخش کوچک زمین (مثلاً ۴ در برابر ۲) برای عبور از پرس یا خالی کردن جناح مقابل.",
      en: "Deliberately concentrating more teammates than opponents in one zone (e.g., 4-vs-2) to break pressure or free the opposite flank.",
    },
    analogy: {
      fa: "مثل جمع کردن همهٔ نور روی یک گوشهٔ صحنه تا گوشهٔ دیگر در سایه و بی‌محافظ بماند.",
      en: "Like crowding one side of a chessboard so the far side becomes undefended.",
    },
    inConversation: {
      fa: "«در سمت چپ اورلود بسازید و بعد با یک پاس بلند جناح راست را برای وینگر آزاد کنید.»",
      en: "“Overload the left flank to pull their midfield over, then switch immediately to the isolated right winger.”",
    },
    related: ["Switch of Play", "Overlap", "False Nine"],
  },
  {
    term: "Switch of Play",
    fa: "تغییر جناح بازی",
    category: "football-tactics",
    definition: {
      fa: "انتقال سریع توپ با یک پاس بلند یا دو پاس سریع از جناح شلوغ به جناح خلوت زمین تا دفاع حریف جا بماند.",
      en: "Moving the ball rapidly from a congested side of the pitch to the opposite open flank before the defense can shift across.",
    },
    analogy: {
      fa: "مثل عوض کردن ناگهانی صندوق در فروشگاه وقتی همه در یک صف شلوغ ایستاده‌اند.",
      en: "Like swinging a heavy door open on the side where nobody is pushing back.",
    },
    inConversation: {
      fa: "«با یک تغییر جناح قطری، کل خط هافبک پنج‌نفرهٔ حریف را از بازی خارج کرد.»",
      en: "“One crisp diagonal switch of play bypassed their entire five-man midfield.”",
    },
    related: ["Overload", "Low Block", "Build-Up Play"],
  },
  {
    term: "Pivot",
    fa: "هافبک محوری (پیوت)",
    category: "football-tactics",
    definition: {
      fa: "هافبک دفاعی شماره ۶ که جلوی مدافعان میانی می‌ایستد، زاویهٔ پاس می‌سازد و ریتم انتقال توپ از دفاع به حمله را تنظیم می‌کند (تک‌پیوت یا دبل‌پیوت).",
      en: "The central holding midfielder (#6) operating in front of the center-backs who anchors buildup, shields the defense, and sets tempo.",
    },
    analogy: {
      fa: "مثل لولای در؛ تمام چرخش تیم از چپ به راست و از دفاع به حمله حول او می‌چرخد.",
      en: "Like the hub of a bicycle wheel—every pass and defensive shift rotates around them.",
    },
    inConversation: {
      fa: "«تیم امروز با دبل‌پیوت بازی کرد تا خط میانی در برابر ضدحمله‌ها محکم‌تر بماند.»",
      en: "“They switched to a double pivot to stop counters through the middle.”",
    },
    related: ["Build-Up Play", "Rest Defense", "Inverted Fullback"],
  },
  {
    term: "Build-Up Play",
    fa: "بازی‌سازی از عقب زمین",
    category: "football-tactics",
    definition: {
      fa: "خارج‌کردن برنامه‌ریزی‌شدهٔ توپ از دروازه‌بان و مدافعان با پاس‌های کوتاه برای کشیدن پرس حریف به جلو و شکستن خطوط.",
      en: "Structured progression of the ball from the goalkeeper and defenders using short passes to bait the opponent's press and play through lines.",
    },
    analogy: {
      fa: "به‌جای پرتاب کور توپ به جلو، پله‌پله راهرو را باز می‌کنی تا با نظم به اتاق بعدی برسی.",
      en: "Rather than kicking and hoping, you lure pressure forward to open clean passing lanes upfield.",
    },
    inConversation: {
      fa: "«در بازی‌سازی از عقب، دروازه‌بان مثل مدافع میانی سوم عمل می‌کند.»",
      en: "“In first-phase build-up play, our keeper splits the center-backs like an extra outfielder.”",
    },
    related: ["Sweeper-Keeper", "Pivot", "Press Trap"],
  },
  {
    term: "Press Trap",
    fa: "تلهٔ پرس",
    category: "football-tactics",
    definition: {
      fa: "باز گذاشتن عمدی مسیر پاس به یک بازیکن کنار خط یا بازیکن ضعیف‌تر در بازی با پا تا به محض رسیدن توپ، چندین بازیکن روی او قفل شوند.",
      en: "Intentionally leaving one passing lane open—usually toward the touchline—so multiple defenders can swarm the receiver the instant the pass arrives.",
    },
    analogy: {
      fa: "مثل گذاشتن طعمه کنار دیوار بن‌بست؛ خط طولی زمین نقش مدافع اضافی را بازی می‌کند.",
      en: "Like funneling traffic onto a dead-end street where the sideline acts as an extra defender.",
    },
    inConversation: {
      fa: "«هر وقت توپ به مدافع راست حریف می‌رسد، سوت شروع تلهٔ پرس ما زده می‌شود.»",
      en: "“The pass to their right-back is our trigger to spring the press trap.”",
    },
    related: ["Gegenpressing", "PPDA", "Build-Up Play"],
  },
  {
    term: "Offside Trap",
    fa: "تلهٔ آفساید",
    category: "football-tactics",
    definition: {
      fa: "گام هماهنگ خط دفاع به سمت جلو درست پیش از زدن پاس توسط حریف تا مهاجم در لحظهٔ ارسال پاس در وضعیت آفساید قرار گیرد.",
      en: "A synchronized step forward by the defensive line just before a pass is played, leaving opposing attackers offside.",
    },
    analogy: {
      fa: "مثل کشیدن خط پایان به عقب درست یک میلی‌ثانیه قبل از شلیک توپ.",
      en: "Like stepping across a line in unison so the runner behind you is caught past the mark.",
    },
    inConversation: {
      fa: "«خط دفاع چهارنفره با هماهنگی کامل شش بار مهاجم حریف را در تلهٔ آفساید انداخت.»",
      en: "“Their synchronized high line caught the striker in the offside trap six times.”",
    },
    related: ["High Line", "VAR (Video Assistant Referee)", "Sweeper-Keeper"],
  },
  {
    term: "Transition",
    fa: "فاز انتقال (تغییر مالکیت)",
    category: "football-tactics",
    definition: {
      fa: "لحظه‌های حیاتی تغییر وضعیت از دفاع به حمله (ضدحمله) یا از حمله به دفاع، زمانی که هر دو تیم هنوز در آرایش کامل نیستند.",
      en: "The high-leverage moments right after possession changes—switching from defense to attack (counter) or attack to defense.",
    },
    analogy: {
      fa: "مثل لحظهٔ تعویض شیفت نگهبانی؛ بیشترین خطاها و فرصت‌ها دقیقاً در همین چند ثانیه رخ می‌دهد.",
      en: "Like the split second between exhale and inhale—when structures are most stretched and vulnerable.",
    },
    inConversation: {
      fa: "«آن‌ها در مالکیت معمولی خطرناک نیستند، اما در فاز انتقال برق‌آسا ضربه می‌زنند.»",
      en: "“They don't hurt you in slow buildup, but they are lethal in attacking transition.”",
    },
    related: ["Rest Defense", "Gegenpressing", "Low Block"],
  },
  {
    term: "Set Piece",
    fa: "ضربهٔ ایستگاهی",
    category: "football-tactics",
    definition: {
      fa: "شروع مجدد بازی از وضعیت ساکن شامل کرنر، ضربهٔ آزاد و پرتاب اوت بلند که تیم‌ها برای آن تمرین‌های دقیق مهندسی‌شده طراحی می‌کنند.",
      en: "Dead-ball restarts—corners, free kicks, and long throw-ins—choreographed like mini tactical plays that decide roughly a third of all goals.",
    },
    analogy: {
      fa: "مثل حرکات از پیش تمرین‌شده در شطرنج که در آن همه می‌دانند هر مهره کجا می‌دود.",
      en: "Like a scripted play in chess where blocking runs and screens are timed to the tenth of a second.",
    },
    inConversation: {
      fa: "«امسال مربی اختصاصی ضربات ایستگاهی استخدام کرده‌اند و ۱۲ گل فقط از کرنر زده‌اند.»",
      en: "“They hired a dedicated set-piece coach and already scored 12 goals from corners.”",
    },
    related: ["xG (Expected Goals)", "Rest Defense", "Zonal Marking"],
  },

  /* ──────────────────────── Team Ball Sports (20) ──────────────────────── */
  {
    term: "Pick and Roll",
    fa: "پیک اند رول (اسکرین و چرخش)",
    category: "team-ball",
    definition: {
      fa: "بنیادی‌ترین حرکت دو نفرهٔ بسکتبال: یک بازیکن سد (اسکرین) می‌گذارد تا مدافع صاحب توپ گیر بیفتد و سپس به سمت سبد می‌چرخد (رول) تا پاس بگیرد.",
      en: "Basketball's signature two-player action: a teammate sets a screen to free the ball handler, then rolls toward the rim for a pass.",
    },
    analogy: {
      fa: "مثل سد کردن راه تعقیب‌کننده در راهرو و بعد دویدن سریع به سمت درِ خالی.",
      en: "Like blocking a tagger for a split second so both you and your partner get an open lane.",
    },
    inConversation: {
      fa: "«دفاع حریف روی پیک اند رول سوییچ کرد و گارد ما مقابل سنتر کندتر تک‌به‌تک شد.»",
      en: "“They switched the pick and roll, giving our quick guard a mismatch against their center.”",
    },
    related: ["Switch Defense", "Zone Defense", "Triple-Double"],
  },
  {
    term: "Switch Defense",
    fa: "دفاع تعویضی (سوییچ)",
    category: "team-ball",
    definition: {
      fa: "تاکتیک دفاعی در بسکتبال که هنگام سد گذاشتن (اسکرین)، دو مدافع یارهای خود را سریع با هم عوض می‌کنند تا هیچ شوت‌زن یا نفوذکننده‌ای آزاد نماند.",
      en: "A basketball defensive tactic where two defenders immediately trade assignments on a screen to deny open shots or driving lanes.",
    },
    analogy: {
      fa: "مثل دو نگهبان که به‌جای دویدن دور مانع، سریع جای مسئولیت‌هایشان را عوض می‌کنند.",
      en: "Like two dancers swapping partners smoothly so nobody gets left behind an obstacle.",
    },
    inConversation: {
      fa: "«برای اجرای دفاع سوییچ، هر پنج بازیکن باید بتوانند هم گارد و هم فوروارد را مهار کنند.»",
      en: "“Switch-everything defense requires versatile wings who can guard multiple positions.”",
    },
    related: ["Pick and Roll", "Zone Defense", "Zonal Marking"],
  },
  {
    term: "Zone Defense",
    fa: "دفاع منطقه‌ای",
    category: "team-ball",
    definition: {
      fa: "سیستم دفاعی (مثل ۲-۳ در بسکتبال) که هر بازیکن به‌جای تعقیب یک فرد مشخص، مسئول محافظت از یک ناحیهٔ معین از زمین است.",
      en: "A defensive scheme (such as 2-3 in basketball) where each player guards a designated area of the court rather than tracking one opponent.",
    },
    analogy: {
      fa: "مثل نگهبانی از یک اتاق مشخص در موزه به‌جای تعقیب یک بازدیدکننده در کل ساختمان.",
      en: "Like guarding a specific zone of a gallery instead of shadowing one visitor everywhere.",
    },
    inConversation: {
      fa: "«چون درصد پرتاب سه‌امتیازی حریف پایین بود، مربی به دفاع منطقه‌ای ۲-۳ تغییر داد.»",
      en: "“Because they were cold from three, the coach shifted into a compact 2-3 zone defense.”",
    },
    related: ["Switch Defense", "Zonal Marking", "Pick and Roll"],
  },
  {
    term: "Zonal Marking",
    fa: "یارگیری منطقه‌ای",
    category: "team-ball",
    definition: {
      fa: "روش دفاعی در فوتبال و ورزش‌های تیمی (به‌ویژه روی کرنرها) که هر مدافع مسئول دفع توپ در فضای مشخصی است نه چسبیدن به پیراهن یک بازیکن.",
      en: "Defending assigned spaces rather than individual opponents—widely used in football corners and compact midfield blocks.",
    },
    analogy: {
      fa: "مثل تقسیم کردن زمین به مربع‌های نگهبانی؛ هر توپی وارد مربع تو شد، مال توست.",
      en: "Like assigning every defender a square of turf: whoever enters your square becomes your responsibility.",
    },
    inConversation: {
      fa: "«روی کرنرها دفاع ترکیبی می‌رویم: چهار نفر یارگیری منطقه‌ای در شش‌قدم و سه نفر یارگیر.»",
      en: "“On corners we use hybrid marking: four zonal markers in the six-yard box plus three trackers.”",
    },
    related: ["Zone Defense", "Set Piece", "Low Block"],
  },
  {
    term: "Triple-Double",
    fa: "تریپل دبل",
    category: "team-ball",
    definition: {
      fa: "ثبت عدد دورقمی (۱۰ یا بیشتر) در سه شاخص آماری بسکتبال در یک بازی — معمولاً امتیاز، ریباند و پاس گل.",
      en: "Recording double digits (10+) in three statistical categories in a single basketball game—typically points, rebounds, and assists.",
    },
    analogy: {
      fa: "مثل بازیکنی که همزمان بهترین گلزن، بهترین پاسور و بهترین توپ‌گیر میدان است.",
      en: "Like excelling simultaneously as scorer, playmaker, and rebounder in one performance.",
    },
    inConversation: {
      fa: "«سنتر تیم با ۲۸ امتیاز، ۱۴ ریباند و ۱۱ پاس گل دهمین تریپل دبل فصلش را ثبت کرد.»",
      en: "“The center posted his tenth triple-double of the season with 28 points, 14 boards, and 11 assists.”",
    },
    related: ["Pick and Roll", "Eurostep", "Shot Clock"],
  },
  {
    term: "Eurostep",
    fa: "یوروستپ (گام اروپایی)",
    category: "team-ball",
    definition: {
      fa: "حرکت فریبنده در بسکتبال هنگام نفوذ به سبد: بازیکن گام اول را به یک سمت می‌گذارد و گام دوم را ناگهان به سمت مخالف می‌پرد تا مدافع را جا بگذارد.",
      en: "A basketball finishing move where the driver plants step one in one direction and sharply cuts the opposite way on step two around a defender.",
    },
    analogy: {
      fa: "مثل جاخالی دادن در پیاده‌رو شلوغ با یک قدم به چپ و چرخش سریع به راست.",
      en: "Like a sudden sidewalk sidestep that freezes the defender in mid-air.",
    },
    inConversation: {
      fa: "«در ضدحمله با یک یوروستپ تمیز مدافع دو متری را جا گذاشت و لی‌آپ زد.»",
      en: "“He finished the fast break with a smooth Eurostep right past the rim protector.”",
    },
    related: ["Pick and Roll", "Triple-Double", "Alley-Oop"],
  },
  {
    term: "Alley-Oop",
    fa: "الی‌اوپ",
    category: "team-ball",
    definition: {
      fa: "پاس بلند قوسی به بالای حلقهٔ بسکتبال که هم‌تیمی در هوا آن را می‌گیرد و پیش از فرود با دانک یا لی‌آپ داخل سبد می‌اندازد.",
      en: "A lobbed pass near the rim that a leaping teammate catches in mid-air and finishes in one fluid motion before landing.",
    },
    analogy: {
      fa: "مثل هماهنگی دقیق دو بندباز که یکی پرتاب می‌کند و دیگری در اوج پرواز می‌گیرد.",
      en: "Like trapeze timing: the passer throws to a spot in the air, not to where the teammate stands.",
    },
    inConversation: {
      fa: "«به‌محض اینکه مدافع سنتر جلو آمد، گارد توپ را برای الی‌اوپ بالای حلقه انداخت.»",
      en: "“As soon as the help defender stepped up, the guard tossed a lob for the alley-oop.”",
    },
    related: ["Pick and Roll", "Eurostep", "Shot Clock"],
  },
  {
    term: "Shot Clock",
    fa: "ساعت شوت (زمان حمله)",
    category: "team-ball",
    definition: {
      fa: "تایمر ۲۴ ثانیه‌ای در بسکتبال (یا ۳۰ ثانیه در واترپلو) که تیم مهاجم موظف است پیش از اتمام آن شوتی بزند که به حلقه بخورد.",
      en: "A 24-second countdown in basketball (30s in water polo) forcing the offense to attempt a rim-hitting shot before losing possession.",
    },
    analogy: {
      fa: "مثل ساعت شنی روی میز بازی تا هیچ تیمی نتواند با وقت‌کشی بازی را بخواباند.",
      en: "Like a chess clock for every possession—making stalling impossible and keeping tempo electric.",
    },
    inConversation: {
      fa: "«دفاع عالی بود و حریف مجبور شد روی ثانیهٔ آخر ساعت شوت یک پرتاب سخت بزند.»",
      en: "“Great defensive possession—we forced a contested heave at the shot-clock buzzer.”",
    },
    related: ["Zone Defense", "Pick and Roll", "Eggbeater Kick"],
  },
  {
    term: "Libero",
    fa: "لیبرو",
    category: "team-ball",
    definition: {
      fa: "بازیکن متخصص دفاع عقب و دریافت سرویس در والیبال که پیراهن هم‌رنگ متفاوت می‌پوشد، نمی‌تواند سرویس بزند یا بالای تور آبشار بزند اما تعویض نامحدود دارد.",
      en: "Volleyball's back-row defensive specialist wearing a contrasting jersey—allowed unlimited substitutions for back-row players, but barred from attacking above net height.",
    },
    analogy: {
      fa: "مثل جاروبرقی هوشمند خط عقب که هر ضربهٔ سنگین حریف را به پاس تمیز تبدیل می‌کند.",
      en: "Like a fearless back-row goalkeeper who turns 110 km/h spikes into calm first passes.",
    },
    inConversation: {
      fa: "«دریافت اول بی‌نقص لیبرو باعث شد پاسور بتواند حملهٔ سرعتی وسط را اجرا کند.»",
      en: "“The libero's pinpoint serve-receive let the setter run a quick middle attack.”",
    },
    related: ["Pipe Attack", "Quick Set", "Float Serve"],
  },
  {
    term: "Pipe Attack",
    fa: "حملهٔ پایپ (حملهٔ منطقه ۶)",
    category: "team-ball",
    definition: {
      fa: "حملهٔ خط عقب از مرکز زمین (منطقه ۶) در والیبال که بازیکن از پشت خط ۳ متر می‌پرد و هم‌زمان با مدافع وسط، دفاع روی تور حریف را سردرگم می‌کند.",
      en: "A volleyball back-row spike launched from the middle behind the 3-meter attack line, disguising the attacker behind the front-row middle blocker.",
    },
    analogy: {
      fa: "مثل شلیک از طبقهٔ دوم پشت سنگر اول — مدافع روی تور هنوز منتظر بازیکن جلو است که ضربه از عقب می‌آید.",
      en: "Like a second-wave runner bursting directly behind a decoy so blockers jump too early.",
    },
    inConversation: {
      fa: "«پاسور با سرعتی وسط مدافعان را فریب داد و توپ را برای حملهٔ پایپ کاشت.»",
      en: "“The setter froze the middle blocker and set a blistering pipe attack from the back row.”",
    },
    related: ["Libero", "Quick Set", "Float Serve"],
  },
  {
    term: "Quick Set",
    fa: "پاس سرعتی (تمپو اول)",
    category: "team-ball",
    definition: {
      fa: "پاس کوتاه و بسیار سریع در والیبال که مهاجم وسط قبل از رها شدن توپ از دست پاسور در هوا پریده است و فرصت شکل‌گیری دفاع دو نفره را از بین می‌برد.",
      en: "A fast, low-trajectory volleyball set where the middle hitter is already airborne before the setter touches the ball, beating double blocks.",
    },
    analogy: {
      fa: "مثل زدن میخ در هوا قبل از اینکه دفاع حتی متوجه شود چکش بالا رفته است.",
      en: "Like striking the ball a split second after it leaves the setter's hands before blockers can jump.",
    },
    inConversation: {
      fa: "«تا زمانی که دریافت اول عالی باشد، پاس سرعتی تقریباً غیرقابل مهار است.»",
      en: "“When serve-receive is on target, a first-tempo quick set is nearly unstoppable.”",
    },
    related: ["Pipe Attack", "Libero", "Float Serve"],
  },
  {
    term: "Float Serve",
    fa: "سرویس موجی (فلوت)",
    category: "team-ball",
    definition: {
      fa: "سرویس والیبال بدون چرخش (Spinless) که به دلیل جریان هوای آشفته در مسیر پرواز ناگهان چپ، راست یا پایین می‌لغزد و دریافت آن را دشوار می‌کند.",
      en: "A spinless volleyball serve whose aerodynamic drag causes unpredictable late wobbles and drops, deceiving passers.",
    },
    analogy: {
      fa: "مثل برگ کاغذی که در باد می‌لغزد — کندتر از سنگ است اما هیچ‌کس نمی‌داند لحظهٔ آخر کجا می‌افتد.",
      en: "Like a knuckleball in baseball: slower than a jump-spin serve, yet far harder to track cleanly.",
    },
    inConversation: {
      fa: "«سرویس موجی او درست روی سینهٔ دریافت‌کننده افتاد و امتیاز مستقیم گرفت.»",
      en: "“Her float serve dipped late right in front of the receiver for an ace.”",
    },
    related: ["Libero", "Pipe Attack", "Ace"],
  },
  {
    term: "Fast Break",
    fa: "ضدحملهٔ سریع (فست بریک)",
    category: "team-ball",
    definition: {
      fa: "انتقال برق‌آسای توپ بلافاصله پس از ریباند یا توپ‌ربایی در بسکتبال و هندبال برای گلزنی پیش از بازگشت مدافعان حریف.",
      en: "Sprinting upcourt immediately after a turnover or rebound in basketball or handball to score before the opponent's defense sets.",
    },
    analogy: {
      fa: "مثل دویدن به سمت صندوق خالی قبل از اینکه صف شکل بگیرد.",
      en: "Like beating traffic before the lights turn red—scoring in 3 seconds instead of grinding 20.",
    },
    inConversation: {
      fa: "«در کوارتر سوم ۱۸ امتیاز فقط از فست بریک گرفتیم.»",
      en: "“We scored 18 points off fast breaks in the third quarter alone.”",
    },
    related: ["Transition", "Eurostep", "Kempa Trick"],
  },
  {
    term: "Kempa Trick",
    fa: "ضربهٔ هوایی کمپا (هندبال)",
    category: "team-ball",
    definition: {
      fa: "حرکت نمایشی و تاکتیکی در هندبال که بازیکن به داخل محوطهٔ ۶ متر می‌پرد، پاس هم‌تیمی را در هوا می‌گیرد و قبل از تماس پا با زمین شوت می‌زند.",
      en: "A handball aerial play where a player leaps into the 6-meter crease, catches a lobbed pass mid-air, and shoots before landing.",
    },
    analogy: {
      fa: "نسخهٔ هندبالی الی‌اوپ در بسکتبال — با این تفاوت که روی خط ممنوعهٔ دروازه‌بان انجام می‌شود.",
      en: "Handball's version of the basketball alley-oop, legally entering the forbidden 6-meter zone in flight.",
    },
    inConversation: {
      fa: "«تیم در ثانیهٔ آخر وقت اضافه با یک Kempa Trick تماشایی بازی را برد.»",
      en: "“They sealed overtime with a breathtaking Kempa trick from the right wing.”",
    },
    related: ["Alley-Oop", "Fast Break", "Passive Play"],
    spotlight: "olympic-summer",
  },
  {
    term: "Passive Play",
    fa: "بازی منفعل (هندبال)",
    category: "team-ball",
    definition: {
      fa: "هشدار داور در هندبال (با بالا بردن دست) زمانی که تیم مهاجم قصد واقعی برای شوت به دروازه ندارد؛ پس از هشدار فقط حداکثر ۴ پاس برای شوت باقی می‌ماند.",
      en: "A handball officiating warning (arm raised) when the attacking team stalls without trying to score—limiting them to a maximum of 4 remaining passes.",
    },
    analogy: {
      fa: "مثل داوری که می‌گوید «حوصلهٔ تماشاگر سر رفت؛ ۴ حرکت دیگر فرصت داری حمله کنی وگرنه نوبت حریف است».",
      en: "Handball's dynamic replacement for a fixed shot clock, forcing attacks to stay purposeful.",
    },
    inConversation: {
      fa: "«داور دستش را برای Passive Play بالا برد و تیم مجبور شد از ۹ متری شوت بزند.»",
      en: "“The referee raised the forewarning arm for passive play, forcing a hurried 9-meter shot.”",
    },
    related: ["Shot Clock", "Kempa Trick", "Scrum"],
    spotlight: "olympic-summer",
  },
  {
    term: "Scrum",
    fa: "اسکرام (راگبی)",
    category: "team-ball",
    definition: {
      fa: "روش شروع مجدد بازی در راگبی که هشت بازیکن هر تیم به‌صورت قفل‌شده سر در سر یکدیگر هل می‌دهند تا توپ انداخته‌شده به تونل وسط را با پا تصاحب کنند.",
      en: "A rugby union restart where eight forwards from each team bind tightly and push against each other to hook a ball fed into the central tunnel.",
    },
    analogy: {
      fa: "مثل مچ‌اندازی هشت‌نفره با کل وزن بدن برای بردن مالکیت توپ روی خط زمین.",
      en: "Like a synchronized eight-person tug-of-war in reverse—pushing together as one engine.",
    },
    inConversation: {
      fa: "«جلوهای راگبی ما در اسکرام حریف را عقب راندند و پنالتی گرفتند.»",
      en: "“Our pack dominated the scrum and earned a crucial penalty right in front of the posts.”",
    },
    related: ["Try", "Ruck", "Maul"],
    spotlight: "olympic-summer",
  },
  {
    term: "Try",
    fa: "ترای (امتیاز اصلی راگبی)",
    category: "team-ball",
    definition: {
      fa: "باارزش‌ترین امتیاز در راگبی (۵ امتیاز) که با گذاشتن کنترل‌شدهٔ توپ روی زمین در منطقهٔ گل حریف (In-Goal) به دست می‌آید و فرصت شوت ۲ امتیازی تبدیل را باز می‌کند.",
      en: "Rugby's primary scoring play (5 points), awarded when a player grounds the ball with downward pressure inside the opponent's in-goal area.",
    },
    analogy: {
      fa: "برعکس فوتبال آمریکایی که عبور از خط کافی است، در راگبی باید توپ را واقعاً روی چمن بکوبی.",
      en: "Unlike an American football touchdown, crossing the line isn't enough—you must press the ball onto the grass.",
    },
    inConversation: {
      fa: "«وینگر با شیرجهٔ گوشهٔ پرچم یک ترای حیاتی ثبت کرد.»",
      en: "“The winger dived into the corner flag to ground a match-winning try.”",
    },
    related: ["Scrum", "Ruck", "Maul"],
    spotlight: "olympic-summer",
  },
  {
    term: "Ruck",
    fa: "راک (نبرد تصاحب توپ در راگبی)",
    category: "team-ball",
    definition: {
      fa: "وضعیتی در راگبی بلافاصله پس از تکل، زمانی که توپ روی زمین است و یک یا چند بازیکن سرپا از هر دو تیم بالای توپ با هم درگیر می‌شوند؛ دست زدن به توپ در راک ممنوع است.",
      en: "A phase of rugby formed when the ball is on the ground after a tackle and standing players from both sides contest over it—using hands in the ruck is illegal.",
    },
    analogy: {
      fa: "مثل شکل‌گرفتن یک دروازهٔ زنده بالای توپ که فقط با هل دادن و پا می‌توان توپ را به عقب فرستاد.",
      en: "Like a mini battlefield forming over a grounded ball where players must stay on their feet and push.",
    },
    inConversation: {
      fa: "«بازیکن ما به‌موقع به راک رسید و با پاک‌سازی تمیز توپ سریع در اختیار هافبک گذاشت.»",
      en: "“Quick cleanout at the ruck gave our scrum-half lightning-fast ball.”",
    },
    related: ["Scrum", "Try", "Maul"],
    spotlight: "olympic-summer",
  },
  {
    term: "Maul",
    fa: "مال (پیشروی جمعی ایستاده در راگبی)",
    category: "team-ball",
    definition: {
      fa: "درگیری سرپا در راگبی وقتی بازیکن صاحب توپ توسط حریف نگه داشته می‌شود و هم‌تیمی‌هایش به او می‌چسبند تا مثل یک بولدوزر جمعی به جلو حرکت کنند.",
      en: "A rugby formation where the ball carrier is held upright by an opponent and teammates bind on to drive forward together like a rolling wedge.",
    },
    analogy: {
      fa: "برعکس راک که توپ روی زمین است، در مال همه سرپا هستند و توپ را در دل یک دیوار متحرک جلو می‌برند.",
      en: "Unlike a ruck, the ball stays off the ground—held inside a rolling fortress pushing toward the try line.",
    },
    inConversation: {
      fa: "«بعد از پرتاب اوت (Lineout)، یک Rolling Maul بیست متری تا خط ترای ساختند.»",
      en: "“From the lineout, they formed a driving maul that rumbled 20 meters over the line.”",
    },
    related: ["Ruck", "Scrum", "Try"],
    spotlight: "olympic-summer",
  },
  {
    term: "Touchdown",
    fa: "تاچ‌داون (فوتبال آمریکایی)",
    category: "team-ball",
    definition: {
      fa: "امتیاز ۶ امتیازی فوتبال آمریکایی با رساندن یا گرفتن توپ داخل منطقهٔ انتهایی (End Zone) حریف.",
      en: "A 6-point score in American football achieved by carrying or catching the ball inside the opponent's end zone.",
    },
    analogy: {
      fa: "مثل رساندن بستهٔ ارزشمند به خط امن پایان زمین حریف زیر فشار ۱۱ مدافع.",
      en: "Breaking the plane of the goal line with possession—worth six points plus an extra-point attempt.",
    },
    inConversation: {
      fa: "«پاس چهل یاردی کوارتربک در ثانیهٔ آخر تبدیل به تاچ‌داون پیروزی شد.»",
      en: "“The quarterback's 40-yard throw into the corner secured the game-winning touchdown.”",
    },
    related: ["Try", "Fast Break", "Set Piece"],
  },

  /* ──────────────────────── Racquet & Net Sports (18) ──────────────────────── */
  {
    term: "Deuce",
    fa: "دیوس (تساوی ۴۰–۴۰)",
    category: "racquet-net",
    definition: {
      fa: "تساوی ۴۰–۴۰ در تنیس (یا ۲۰–۲۰ در بدمینتون و ۱۰–۱۰ در تنیس روی میز) که از آن لحظه برای بردن گیم باید دو امتیاز پیاپی جلو بیفتی.",
      en: "A 40–40 tie in tennis (or 10–10 in table tennis / 20–20 in badminton) requiring a player to win two consecutive points to take the game.",
    },
    analogy: {
      fa: "مثل وقت اضافهٔ مینیاتوری در پایان هر گیم که نشان می‌دهد برنده واقعاً یک سر و گردن بهتر بوده است.",
      en: "Like a mini sudden-death buffer where a one-point edge isn't enough—you must prove a two-point margin.",
    },
    inConversation: {
      fa: "«این گیم دوازده دقیقه طول کشید و پنج بار به دیوس برگشت.»",
      en: "“That marathon service game went to deuce five times before he finally held.”",
    },
    related: ["Break Point", "Tiebreak", "Unforced Error"],
  },
  {
    term: "Break Point",
    fa: "برک پوینت (امتیاز شکستن سرویس)",
    category: "racquet-net",
    definition: {
      fa: "امتیازی در تنیس که اگر بازیکن دریافت‌کننده آن را ببرد، گیمی را که سرویسش دست حریف بوده تصاحب می‌کند (بریک می‌کند).",
      en: "A point in tennis where the receiver will win the server's service game—gaining a crucial structural advantage in the set.",
    },
    analogy: {
      fa: "مثل دزدیدن پیروزی در زمین خانگی حریف؛ در تنیس معمولاً هرکس سرویسش را حفظ کند برندهٔ گیم است.",
      en: "Like stealing a game on your opponent's home turf, since servers win the vast majority of games.",
    },
    inConversation: {
      fa: "«با یک سرویس ایـس ۲۰۰ کیلومتری دو برک پوینت پیاپی را نجات داد.»",
      en: "“She saved two consecutive break points with a 195 km/h ace down the T.”",
    },
    related: ["Deuce", "Ace", "Tiebreak"],
  },
  {
    term: "Ace",
    fa: "ایس (سرویس بی‌بازگشت)",
    category: "racquet-net",
    definition: {
      fa: "سرویس قانونی در تنیس یا والیبال که بدون اینکه راکت یا دست حریف حتی به توپ بخورد مستقیم امتیاز می‌شود.",
      en: "A legal serve in tennis or volleyball that lands in and scores outright without the receiver touching the ball.",
    },
    analogy: {
      fa: "مثل شوت آزادی که دروازه‌بان فقط با چشم مسیرش را تماشا می‌کند.",
      en: "A clean knockout punch on the very first shot of the rally.",
    },
    inConversation: {
      fa: "«در ست اول ۱۴ سرویس ایس زد و اجازه نداد رالی شکل بگیرد.»",
      en: "“He fired 14 aces in the opening set, keeping rallies under two shots.”",
    },
    related: ["Break Point", "Float Serve", "Topspin"],
  },
  {
    term: "Tiebreak",
    fa: "تای‌بریک",
    category: "racquet-net",
    definition: {
      fa: "گیم ویژهٔ پایانی هنگام تساوی ۶–۶ در ست تنیس؛ نخستین بازیکنی که با اختلاف حداقل ۲ امتیاز به ۷ (یا در ست نهایی گرنداسلم به ۱۰) برسد ست را می‌برد.",
      en: "A decisive game played at 6–6 in tennis; the first player to reach 7 points (or 10 in a Slam final set) by a 2-point margin wins the set.",
    },
    analogy: {
      fa: "مثل ضربات پنالتی در فوتبال — هر اشتباه کوچک بلافاصله می‌تواند کل ست را عوض کند.",
      en: "Tennis's equivalent of a penalty shootout—every single point carries massive leverage.",
    },
    inConversation: {
      fa: "«در تای‌بریک با دو مینی‌بریک سریع ۵–۱ جلو افتاد و ست را بست.»",
      en: "“Two early mini-breaks put her up 5–1 in the tiebreak to clinch the set.”",
    },
    related: ["Deuce", "Break Point", "Unforced Error"],
  },
  {
    term: "Topspin",
    fa: "تاپ‌اسپین (چرخش رو به جلو)",
    category: "racquet-net",
    definition: {
      fa: "چرخش سریع توپ به سمت جلو (از پایین به بالا کشیدن راکت) که به لطف اثر مگنوس باعث می‌شود توپ در هوا تندتر شیرجه بزند و بعد از برخورد با زمین بلند بجهد.",
      en: "Forward rotation imparted by brushing up the back of the ball; the Magnus effect pulls the ball sharply down into the court and makes it kick high.",
    },
    analogy: {
      fa: "مثل چرخاندن توپ با زاویه تا بتوانی محکم‌تر بزنی، اما توپ مثل آهنربا قبل از خط اوت روی زمین بنشیند.",
      en: "Like an invisible downward magnet that lets you swing harder while keeping the ball safely inside the baseline.",
    },
    inConversation: {
      fa: "«روی زمین خاک رس، تاپ‌اسپین سنگین حریف را تا چهار متر عقب‌تر از خط انتهایی هل می‌دهد.»",
      en: "“On clay, heavy topspin kicks shoulder-high and pushes opponents meters behind the baseline.”",
    },
    related: ["Slice", "Drop Shot", "Loop Drive"],
  },
  {
    term: "Slice",
    fa: "اسلایس (چرخش معکوس/برشی)",
    category: "racquet-net",
    definition: {
      fa: "ضربه‌ای با چرخش رو به عقب (Backspin) که توپ را آرام، شناور و با جهش بسیار کوتاه روی زمین نگه می‌دارد تا ریتم حریف را به هم بزند.",
      en: "An underspin shot that stays low after bouncing, floats slightly longer in flight, and disrupts an opponent's hitting rhythm.",
    },
    analogy: {
      fa: "مثل چاقویی که زیر توپ را می‌برد — توپ روی زمین سر می‌خورد و بالا نمی‌آید.",
      en: "Like skimming a flat stone over water—the ball skids low instead of sitting up.",
    },
    inConversation: {
      fa: "«با بک‌هند اسلایس ریتم رالی را شکست و حریف را مجبور کرد از زیر زانو ضربه بزند.»",
      en: "“He broke up the rally tempo with a biting backhand slice that barely bounced ankle-high.”",
    },
    related: ["Topspin", "Drop Shot", "Chop"],
  },
  {
    term: "Drop Shot",
    fa: "دراپ‌شات (ضربهٔ کوتاه پشت تور)",
    category: "racquet-net",
    definition: {
      fa: "ضربهٔ بسیار نرم و دقیق که درست پشت تور می‌افتد تا حریفی که عقب خط ایستاده مجبور به دویدن ناگهانی به جلو شود.",
      en: "A delicate, softly cushioned shot landing just over the net to catch an opponent standing deep behind the baseline.",
    },
    analogy: {
      fa: "مثل گذاشتن آرام توپ دم در وقتی حریف منتظر شوت سنگین در انتهای سالن است.",
      en: "Like whispering right after shouting—the contrast catches the opponent flat-footed.",
    },
    inConversation: {
      fa: "«بعد از سه تاپ‌اسپین سنگین، با یک دراپ‌شات ظریف امتیاز را تمام کرد.»",
      en: "“After three heavy baseline rallies, she disguised a feather-light drop shot for a clean winner.”",
    },
    related: ["Slice", "Topspin", "Nick Shot"],
  },
  {
    term: "Unforced Error",
    fa: "خطای غیرفشاری (آنفورسد ارور)",
    category: "racquet-net",
    definition: {
      fa: "اشتباه بازیکن در تنیس (زدن توپ به تور یا اوت) در حالی که توپ حریف فشار خاصی نداشته و انتظار می‌رفته ضربه به‌راحتی برگردد.",
      en: "A missed shot in tennis or squash caused by the player's own misjudgment or poor execution rather than extreme pressure from the opponent.",
    },
    analogy: {
      fa: "مثل گل به خودی یا هدیه‌دادن امتیاز رایگان به حریف بدون اینکه او زحمتی کشیده باشد.",
      en: "Giving away a free point when you had full balance and time to make the shot.",
    },
    inConversation: {
      fa: "«تعداد وینرهایشان برابر بود، اما ۳۴ خطای غیرفشاری بازی را به نفع حریف برگرداند.»",
      en: "“Winners were dead even, but 34 unforced errors handed away the match.”",
    },
    related: ["Deuce", "Tiebreak", "Break Point"],
  },
  {
    term: "Shuttlecock",
    fa: "توپ پردار بدمینتون (شاتل‌کاک)",
    category: "racquet-net",
    definition: {
      fa: "پرتابهٔ مخروطی بدمینتون ساخته‌شده از ۱۶ پر غاز یا اردک (یا نایلون) و سر چوب‌پنبه‌ای که سرعت اولیهٔ فوق‌العاده دارد اما سریع در هوا ترمز می‌گیرد.",
      en: "Badminton's feathered cone projectile (16 goose/duck feathers in a cork base) with extreme aerodynamic drag—leaving the racquet over 400 km/h before decelerating rapidly.",
    },
    analogy: {
      fa: "مثل موشک کوچک با چتر نجات داخلی: لحظهٔ شلیک سریع‌ترین پرتابهٔ ورزش‌های راکتی است و یک ثانیه بعد مثل پر می‌افتد.",
      en: "Like a rocket with a built-in parachute: fastest launch speed in racquet sports, sharpest air-brake in flight.",
    },
    inConversation: {
      fa: "«در سالن مرتفع، سرعت شاتل‌کاک را قبل از مسابقه تست می‌کنند تا از خط عقب رد نشود.»",
      en: "“Officials speed-test shuttlecocks before every tournament to match hall altitude and temperature.”",
    },
    related: ["Jump Smash", "Clear Shot", "Drop Shot"],
  },
  {
    term: "Jump Smash",
    fa: "اسمش پرشی (بدمینتون)",
    category: "racquet-net",
    definition: {
      fa: "تهاجمی‌ترین ضربهٔ بدمینتون که بازیکن به هوا می‌پرد و شاتل‌کاک را با زاویهٔ تند رو به پایین به زمین حریف می‌کوبد.",
      en: "Badminton's most explosive attacking stroke—leaping upward to strike the shuttlecock from maximum height at a steep downward angle.",
    },
    analogy: {
      fa: "مثل آبشار والیبال با راکت سبک؛ هرچه نقطهٔ تماس بالاتر باشد، حریف زمان کمتری برای واکنش دارد.",
      en: "Like a volleyball spike with a featherweight racquet, creating a steeper angle toward the floor.",
    },
    inConversation: {
      fa: "«اگر Clear حریف کوتاه بیفتد، با یک اسمش پرشی مستقیم امتیاز می‌گیری.»",
      en: "“Any short defensive clear gets punished immediately with a steep jump smash.”",
    },
    related: ["Shuttlecock", "Clear Shot", "Drop Shot"],
  },
  {
    term: "Clear Shot",
    fa: "کلیر (ضربهٔ بلند عمقی بدمینتون)",
    category: "racquet-net",
    definition: {
      fa: "ضربهٔ بلند و عمیق در بدمینتون به انتهای زمین حریف برای خرید زمان بازگشت به مرکز زمین (کلیر دفاعی) یا عقب راندن حریف (کلیر تهاجمی).",
      en: "A high, deep badminton shot sent all the way to the opponent's back boundary line to buy recovery time or push them out of position.",
    },
    analogy: {
      fa: "مثل دکمهٔ «نفس کشیدن» در یک رالی نفس‌گیر تا به مرکز زمین برگردی.",
      en: "Like hitting the reset button mid-rally so you can regain center-court balance.",
    },
    inConversation: {
      fa: "«وقتی زیر فشار هستی، یک کلیر بلند تا خط عقب بزن تا فرصت بازگشت داشته باشی.»",
      en: "“When stretched out of position, lift a deep defensive clear to buy time.”",
    },
    related: ["Shuttlecock", "Jump Smash", "Drop Shot"],
  },
  {
    term: "The T (Squash)",
    fa: "نقطهٔ T (قلب زمین اسکواش)",
    category: "racquet-net",
    definition: {
      fa: "تقاطع خطوط وسط زمین اسکواش که حکم مرکز فرماندهی دارد؛ هر بازیکنی که پس از هر ضربه سریع‌تر به نقطهٔ T برگردد، کل چهار گوشهٔ زمین را کنترل می‌کند.",
      en: "The central court intersection in squash—owning the T minimizes your running distance while forcing your opponent into every corner.",
    },
    analogy: {
      fa: "مثل تسلط بر چهار خانهٔ مرکزی در شطرنج؛ از آنجا فقط دو قدم تا هر دیوار فاصله داری.",
      en: "Like controlling the center four squares in chess—two steps reach every corner of the box.",
    },
    inConversation: {
      fa: "«قانون طلایی اسکواش: ضربه بزن و فوری به نقطهٔ T برگرد.»",
      en: "“Golden rule of squash: strike your length and recover immediately to the T.”",
    },
    related: ["Boast", "Nick Shot", "Tin"],
    spotlight: "olympic-summer",
  },
  {
    term: "Boast",
    fa: "بوست (ضربهٔ دیوارهٔ کناری اسکواش)",
    category: "racquet-net",
    definition: {
      fa: "ضربه‌ای در اسکواش که توپ ابتدا به دیوارهٔ کناری (یا عقبی) می‌خورد و سپس به دیوارهٔ روبه‌رو کمانه می‌کند تا با زاویهٔ غافلگیرکننده جلوی زمین بیفتد.",
      en: "A squash shot struck off a side (or back) wall before reaching the front wall, used either as a last-ditch rescue or an attacking disguise.",
    },
    analogy: {
      fa: "مثل ضربهٔ بانده در بیلیارد که توپ را از زاویهٔ غیرمنتظره به گوشهٔ جلو می‌رساند.",
      en: "Like a billiard bank shot off the sidewall to catch an opponent anticipating a straight drive.",
    },
    inConversation: {
      fa: "«از گوشهٔ عقب زمین که راه ضربهٔ مستقیم بسته بود، با یک بوست دو-دیواره خودش را نجات داد.»",
      en: "“Trapped deep in the back corner, she escaped with a sharp two-wall boast.”",
    },
    related: ["The T (Squash)", "Nick Shot", "Tin"],
    spotlight: "niche",
  },
  {
    term: "Nick Shot",
    fa: "ضربهٔ نیک (گوشهٔ زمین و دیوار اسکواش)",
    category: "racquet-net",
    definition: {
      fa: "ضربهٔ رویایی در اسکواش که دقیقاً به خط اتصال دیوارهٔ کناری و کف زمین (Nick) برخورد می‌کند و توپ بدون جهش روی زمین می‌غلتد و امتیاز فوری می‌گیرد.",
      en: "A precision squash shot striking the exact junction where the side wall meets the floor, causing the ball to roll flat with zero bounce.",
    },
    analogy: {
      fa: "مثل گل زدن دقیق به سه‌کنج دروازه که هیچ دروازه‌بانی به آن نمی‌رسد.",
      en: "The squash equivalent of a top-corner goal—rolling dead out of reach.",
    },
    inConversation: {
      fa: "«با یک Kill Shot دقیق به نیک سمت راست، رالی ۳۸ ضربه‌ای را تمام کرد.»",
      en: "“He ended a brutal 38-shot rally by rolling the ball straight into the right-side nick.”",
    },
    related: ["The T (Squash)", "Boast", "Tin"],
    spotlight: "niche",
  },
  {
    term: "Tin",
    fa: "تین (نوار پایینی دیوارهٔ اسکواش)",
    category: "racquet-net",
    definition: {
      fa: "صفحهٔ فلزی یا صوتی در پایین دیوارهٔ جلویی اسکواش (به ارتفاع ۴۳ سانتی‌متر در مسابقات حرفه‌ای) که حکم تور تنیس را دارد؛ برخورد توپ به آن خطا و امتیاز حریف است.",
      en: "The resonant lower board along the bottom of the squash front wall (43 cm high for pros) acting as the net—hitting it makes a metallic sound and loses the rally.",
    },
    analogy: {
      fa: "مثل تور تنیس که روی دیوار نصب شده و با صدای «تِنگ» فوری اشتباه را لو می‌دهد.",
      en: "Squash's wall-mounted net that announces a fault with an unmistakable metallic clank.",
    },
    inConversation: {
      fa: "«در امتیاز آخر، ضربهٔ کوتاهش فقط دو سانتی‌متر به تین خورد و مسابقه تمام شد.»",
      en: "“On match ball, his drop clipped the top edge of the tin by two centimeters.”",
    },
    related: ["The T (Squash)", "Boast", "Nick Shot"],
    spotlight: "niche",
  },
  {
    term: "Bandeja",
    fa: "باندخا (ضربهٔ سینی در پدل)",
    category: "racquet-net",
    definition: {
      fa: "ضربهٔ منحصربه‌فرد بالای سر در ورزش پدل با برش اسلایس کنترل‌شده تا توپ به شیشهٔ عقب برخورد کند اما بالا نجهد و شما جایگاه طلایی کنار تور را از دست ندهید.",
      en: "Padel's signature overhead sliced tray-shot—played defensively against a lob so the ball stays low off the back glass and lets your pair hold the net.",
    },
    analogy: {
      fa: "اسمش در اسپانیایی یعنی «سینی گارسون» — راکت را مثل سینی زیر توپ می‌گیری نه برای زدنِ تمام‌کننده، بلکه برای پس‌نگه‌داشتن حریف.",
      en: "Named after a waiter's tray: it's about keeping net control rather than trying to smash through the glass.",
    },
    inConversation: {
      fa: "«در پدل هر لاب را اسمش نزن؛ اگر شیشه توپ را برگرداند ضدحمله می‌خوری، به‌جایش باندخا بزن.»",
      en: "“Don't smash every lob in padel—hit a deep bandeja to keep the net.”",
    },
    related: ["Vibora", "Slice", "The T (Squash)"],
    spotlight: "arisf",
  },
  {
    term: "Vibora",
    fa: "ویبورا (ضربهٔ افعی در پدل)",
    category: "racquet-net",
    definition: {
      fa: "نسخهٔ تهاجمی‌تر و چرخشی‌تر باندخا در پدل با پیچ جانبی (Sidespin) که پس از برخورد به دیوار شیشه‌ای گوشه، با زاویهٔ تند و غیرقابل‌پیش‌بینی می‌جهد.",
      en: "Padel's aggressive sidespin overhead strike ('viper') aimed at the corner glass so the ball skids sideways and stays painfully low.",
    },
    analogy: {
      fa: "اگر باندخا سپر دفاعی حفظ تور است، ویبورا نیش مار برای تمام کردن رالی از گوشهٔ شیشه است.",
      en: "Where the bandeja protects position, the vibora adds viper-like sidespin to force weak returns off the corner glass.",
    },
    inConversation: {
      fa: "«روی لاب کوتاه حریف، با یک ویبورا به گوشهٔ شیشه امتیاز را گرفت.»",
      en: "“He punished the short lob with a vicious vibora into the corner glass.”",
    },
    related: ["Bandeja", "Slice", "Topspin"],
    spotlight: "arisf",
  },
  {
    term: "Loop Drive",
    fa: "لوپ (پینگ‌پنگ / تنیس روی میز)",
    category: "racquet-net",
    definition: {
      fa: "ضربهٔ اصلی تهاجمی تنیس روی میز با مالش سریع راکت روی توپ برای ایجاد تاپ‌اسپین فوق‌العاده که قوس مطمئن بالای تور و شتاب شدید پس از برخورد با میز می‌سازد.",
      en: "Table tennis's foundational offensive stroke—brushing thinly up the ball to generate extreme topspin that arcs safely over the net and kicks forward.",
    },
    analogy: {
      fa: "مثل پرتاب قلاب به بالای تور؛ چرخش شدید توپ را مثل آهنربا روی میز می‌کشاند.",
      en: "Like whipping pure spin onto a featherweight ball so it dips sharply onto the far edge of the table.",
    },
    inConversation: {
      fa: "«مقابل دفاعِ برشی (Chop)، باید با لوپ فورهند پرپیچ توپ را از زیر تور بالا بکشی.»",
      en: "“Against heavy backspin defense, lift the ball with a high-arcing forehand loop drive.”",
    },
    related: ["Chop", "Topspin", "Slice"],
  },
];
