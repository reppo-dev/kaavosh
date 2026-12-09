import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 5 (24 terms):
 *  - niche-arisf: Lesser-Known Olympic, ARISF & Global Disciplines
 *    (Orienteering, Sport Climbing, Jai Alai, Korfball, Sepak Takraw, Kabaddi,
 *    Ultimate Frisbee, Disc Golf, Lacrosse, Underwater Hockey, Equestrian,
 *    Polo, Floorball, Chess Elo, Duplicate Bridge, Tug of War, etc.)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsNicheArisfTerms: GlossaryTerm[] = [
  {
    term: "Orienteering (Control Flag)",
    fa: "جهت‌یابی ورزشی (پرچم کنترل)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش فکری-استقامتی بین‌المللی (عضو ARISF) معروف به «دویدنِ اندیشمندانه»: ورزشکار تنها با نقشهٔ توپوگرافی فوق‌دقیق و قطب‌نما (بدون GPS) باید در جنگل یا شهر مجموعه‌ای از پرچم‌های نارنجی-سفید (Control) را به ترتیب با کمترین زمان پیدا و ثبت الکترونیکی کند.",
      en: "An ARISF endurance-navigation sport ('the thinking sport'): racing solo through forest or urban terrain using only a hyper-detailed topographic map and compass (no GPS) to punch numbered orange-and-white control flags in order.",
    },
    analogy: {
      fa: "مثل حل معمای نقشهٔ گنج هم‌زمان با دویدن ۱۰ کیلومتری؛ سریع‌ترین دونده اگر ۳۰ ثانیه در جنگل اشتباه بپیچد به باهوش‌ترین نقشه‌خوان می‌بازد.",
      en: "Running a 10K while solving a live topographical puzzle—one wrong ravine costs two minutes.",
    },
    inConversation: {
      fa: "«در جهت‌یابی ورزشی، بهترین مسیر همیشه خط مستقیم نیست؛ گاهی دور زدن تپه از روی جاده سریع‌تر است.»",
      en: "“In orienteering, the straight line over a cliff is rarely fastest—route choice wins medals.”",
    },
    related: ["Attack Point", "Negative Split", "VO2 Max"],
    spotlight: "arisf",
  },
  {
    term: "Attack Point",
    fa: "نقطهٔ حمله / نشانهٔ قفل (جهت‌یابی ورزشی)",
    category: "niche-arisf",
    definition: {
      fa: "یک عارضهٔ بزرگ و غیرقابل‌اشتباه روی نقشهٔ جهت‌یابی (مثل تقاطع دو نهر یا صخرهٔ بزرگ) نزدیک پرچم کنترل که ورزشکار اول با سرعت کامل به آنجا می‌دود و سپس با دقت آرام آخرین ۵۰ متر را با قطب‌نما می‌یابد.",
      en: "A large, unmistakable terrain landmark near a hidden orienteering control flag; athletes sprint quickly to the attack point, then slow down to navigate the final 50 meters precisely.",
    },
    analogy: {
      fa: "مثل آدرس دادن با میدان بزرگ محله قبل از گشتن دنبال پلاک کوچک داخل کوچه.",
      en: "Aiming for the big roundabout first before hunting for a tiny mailbox down a wooded alley.",
    },
    inConversation: {
      fa: "«اگر مستقیم سراغ چالهٔ کوچک وسط جنگل بروی گم می‌شوی؛ اول روی تقاطع مسیرها به‌عنوان Attack Point قفل کن.»",
      en: "“Use the trail junction as your attack point, then take a clean compass bearing to the depression.”",
    },
    related: ["Orienteering (Control Flag)", "Crux", "Tacking"],
    spotlight: "arisf",
  },
  {
    term: "Bouldering (V-Scale)",
    fa: "بولدرینگ و مقیاس درجه‌بندی V (سنگ‌نوردی)",
    category: "niche-arisf",
    definition: {
      fa: "شاخهٔ کوتاه، قدرتی و بدون طناب سنگ‌نوردی روی دیوارهای حداکثر ۴.۵ متری با تشک ایمنی ضخیم؛ دشواری مسیرها (Problem) با مقیاس V (از V0 ساده تا V17 فراانسانی) یا مقیاس Font سنجیده می‌شود.",
      en: "Rope-free climbing on short walls up to 4.5 meters over thick crash pads; each short route ('problem') is graded on the V-Scale (V0 beginner to V17 elite) or Fontainebleau scale.",
    },
    analogy: {
      fa: "مثل حل یک پازل فیزیکی ۶ حرکتی که هم هوش حرکتی می‌خواهد و هم قدرت انگشت و تنه.",
      en: "Explosive gymnastic puzzle-solving—every route is literally called a 'problem' to crack.",
    },
    inConversation: {
      fa: "«امروز بالاخره مسیر V5 را با یک پاشنه‌گیری (Heel Hook) روی گیرهٔ شیب‌دار تمام کردم.»",
      en: "“I finally sent that V5 boulder problem after discovering a left heel hook on the sloper.”",
    },
    related: ["Lead Climbing (Clip)", "Crux", "Flash vs Onsight", "Dyno (Climbing)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Lead Climbing (Clip)",
    fa: "سنگ‌نوردی سرطناب (لید)",
    category: "niche-arisf",
    definition: {
      fa: "شاخهٔ استقامتی سنگ‌نوردی المپیک روی دیوار ۱۵+ متری که صعودکننده طناب را همراه خود بالا می‌برد و گام‌به‌گام درون کوئیک‌دراوهای ثابت دیوار می‌اندازد (Clip) تا در صورت سقوط، حمایت‌چی پایین او را مهار کند.",
      en: "Endurance Olympic sport climbing on 15+ meter walls where the climber drags the rope up from below and clips into bolted quickdraws along the way while a belayer manages slack.",
    },
    analogy: {
      fa: "مثل بستن کمربند ایمنیِ پله‌به‌پله در حین صعود؛ هرچه بالاتر از آخرین حلقه باشی، فاصلهٔ سقوط احتمالی بیشتر است.",
      en: "Building your own safety net as you climb—testing forearm endurance, composure, and rope discipline.",
    },
    inConversation: {
      fa: "«در مسابقه لید، هر گیره که دستت به آن برسد یک امتیاز دارد و اگر حرکتت به سمت گیرهٔ بعدی باشد یک علامت مثبت (+) می‌گیری.»",
      en: "“In Lead finals, every hold controlled scores a point—and climbing highest wins.”",
    },
    related: ["Bouldering (V-Scale)", "Crux", "Flash vs Onsight"],
    spotlight: "olympic-summer",
  },
  {
    term: "Crux",
    fa: "کراکس (سخت‌ترین حرکت مسیر سنگ‌نوردی)",
    category: "niche-arisf",
    definition: {
      fa: "دشوارترین تک‌حرکت یا بخش کوچک در یک مسیر سنگ‌نوردی یا بولدرینگ که کل درجهٔ سختی مسیر بر اساس همان نقطه تعیین می‌شود.",
      en: "The single hardest move or short sequence on a climbing route or boulder problem—determining the overall difficulty grade of the climb.",
    },
    analogy: {
      fa: "مثل قفل اصلی گاوصندوق در وسط مسیر؛ اگر از کراکس رد شوی، بقیهٔ مسیر معمولاً هموارتر است.",
      en: "The boss fight of a climbing route: pass the crux and the top chains come within reach.",
    },
    inConversation: {
      fa: "«تا نیمهٔ دیوار خوب رفتم، اما دقیقاً روی کراکسِ گیرهٔ کوچک (Crimp) ساعدم قفل کرد.»",
      en: "“I cruised the lower half, then got pumped right at the tiny crimp crux.”",
    },
    related: ["Bouldering (V-Scale)", "Lead Climbing (Clip)", "Dyno (Climbing)"],
    spotlight: "olympic-summer",
  },
  {
    term: "Flash vs Onsight",
    fa: "فلش در برابر آن‌سایت (سنگ‌نوردی)",
    category: "niche-arisf",
    definition: {
      fa: "در سنگ‌نوردی، هر دو یعنی تمام کردن مسیر در تلاش اول بدون سقوط؛ اما «فلش» زمانی است که قبلاً فیلم یا راهنمایی (Beta) دیده باشی، و «آن‌سایت» یعنی صعود بی‌نقصِ کاملاً کورکورانه بدون هیچ اطلاعات قبلی!",
      en: "Both mean climbing a route cleanly on your first try: a 'Flash' allows watching someone else or getting tips (beta) beforehand, whereas an 'Onsight' is a pure first-try send with zero prior information.",
    },
    analogy: {
      fa: "فلش مثل حل کردن معما با دیدن روش دوستت در بار اول؛ آن‌سایت یعنی حل کردنش در نگاه اول، کاملاً تنهایی و بی‌تقلب.",
      en: "Flashing is acing a puzzle after seeing a hint; onsighting is solving it sight-unseen on the first attempt.",
    },
    inConversation: {
      fa: "«در فینال المپیک سنگ‌نوردان در اتاق ایزوله می‌مانند تا مسیر را دقیقاً به‌صورت آن‌سایت بخوانند.»",
      en: "“Olympic finalists sit in isolation so every climber must read the wall true onsight.”",
    },
    related: ["Bouldering (V-Scale)", "Lead Climbing (Clip)", "Crux"],
    spotlight: "olympic-summer",
  },
  {
    term: "Dyno (Climbing)",
    fa: "داینو (پرش پویا در سنگ‌نوردی)",
    category: "niche-arisf",
    definition: {
      fa: "حرکت انفجاری و پرشی در سنگ‌نوردی که صعودکننده با پرتاب کل بدن به سمت گیره‌ای که با دسترس ایستا (Static) به آن نمی‌رسد می‌جهد؛ در «دابل داینو» هر چهار دست و پا لحظه‌ای از دیوار جدا می‌شوند.",
      en: "A dynamic, explosive leaping move in climbing to reach a hold beyond static arm span—often sending all four limbs briefly airborne before latching on.",
    },
    analogy: {
      fa: "مثل پرش پارکور روی دیوار عمودی؛ زمانی که قدرت آرام دیگر جواب نمی‌دهد، تکانه و زمان‌بندی نجاتت می‌دهد.",
      en: "Parkour on a vertical wall—trading slow balance for explosive momentum and split-second grip.",
    },
    inConversation: {
      fa: "«مسیرهای مدرن بولدرینگ المپیک پر از داینوهای هماهنگی (Coordination Dyno) روی حجم‌های بزرگ است.»",
      en: "“Modern Olympic boulder sets feature spectacular coordination dynos across massive volumes.”",
    },
    related: ["Bouldering (V-Scale)", "Crux", "Plyometrics"],
    spotlight: "olympic-summer",
  },
  {
    term: "Padel (Glass Wall)",
    fa: "پدل و بازی با دیوارهٔ شیشه‌ای",
    category: "niche-arisf",
    definition: {
      fa: "سریع‌ترین ورزش در حال رشد جهان (عضو ARISF) که همیشه دونفره در زمین محصور ۲۰×۱۰ متری با راکت جامد بدون زه بازی می‌شود؛ توپ پس از برخورد اول به زمین می‌تواند به دیوارهای شیشه‌ای بخورد و بازی ادامه یابد.",
      en: "The world's fastest-growing racquet sport (ARISF), always played doubles in an enclosed 20×10m glass-and-mesh court with solid perforated paddles—allowing balls to rebound off glass after bouncing.",
    },
    analogy: {
      fa: "فرزندِ مشترک تنیس و اسکواش: شیشهٔ عقب به تو فرصت دوم می‌دهد، پس صبر و شطرنجِ زاویه از قدرتِ محض مهم‌تر است.",
      en: "Where tennis meets squash: learning to let the ball pass you and bounce off the glass unlocks the entire game.",
    },
    inConversation: {
      fa: "«راز پدل برای تازه‌کارها این است: از دیوار شیشه‌ای نترس، اجازه بده توپ برگردد و آرام دفاع کن.»",
      en: "“The secret to padel is trusting the back glass instead of swinging wildly on the fly.”",
    },
    related: ["Bandeja", "Vibora", "The T (Squash)"],
    spotlight: "arisf",
  },
  {
    term: "Pelota Vasca (Jai Alai)",
    fa: "پلوتا باسکی / های-آلای (سریع‌ترین ورزش توپی)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش تاریخی سرزمین باسک (عضو ARISF) که بازیکنان با سبد خمیدهٔ بافته‌شده (Cesta) روی مچ دست، توپ سختی را به دیوارهٔ جلویی (Frontón) با سرعتی بیش از ۳۰۰ کیلومتر در ساعت پرتاب می‌کنند.",
      en: "Historic Basque wall-ball sport (ARISF) played with a curved wicker basket (cesta) strapped to the wrist, slingshotting a rock-hard ball against a granite frontón wall at over 300 km/h.",
    },
    analogy: {
      fa: "مثل اسکواش غول‌پیکر با منجنیق دستی؛ توپش سریع‌ترین پرتابهٔ توپی در کل دنیای ورزش‌های سالنی است.",
      en: "Supersized squash played with a wrist catapult—launching balls faster than an F1 car in a single fluid scoop.",
    },
    inConversation: {
      fa: "«در های-آلای توپ را نمی‌شود متوقف کرد؛ گرفتن و پرتاب دوباره باید در یک حرکت پیوستهٔ واحد باشد.»",
      en: "“In Jai Alai you can't hold the ball—catching and slingshotting it back must be one seamless fluid motion.”",
    },
    related: ["The T (Squash)", "Lacrosse (Cradling)", "Boast"],
    spotlight: "arisf",
  },
  {
    term: "Korfball",
    fa: "کورفبال (ورزش تیمی مختلط هلندی)",
    category: "niche-arisf",
    definition: {
      fa: "تنها ورزش تیمی کاملاً مختلط جهان (عضو ARISF، ابداع هلند ۱۹۰۲) با ۴ زن و ۴ مرد در هر تیم؛ زمین دو نیمه دارد، سبد بدون تخته روی میلهٔ ۳.۵ متری است و دریبل زدن و دفاع از جنس مخالف ممنوع است.",
      en: "The world's only fully gender-mixed team ball sport (ARISF, invented in the Netherlands): 4 women and 4 men per team shoot at a 3.5m backboard-less basket, with no dribbling and same-gender defending.",
    },
    analogy: {
      fa: "مثل بسکتبال ۳۶۰ درجه بدون دریبل که در آن همکاری پاس‌کاریِ برابر زنان و مردان تنها راه رسیدن به سبد است.",
      en: "Backboard-free 360-degree basketball with zero dribbling—making selfless passing and gender equality mandatory.",
    },
    inConversation: {
      fa: "«در کورفبال اگر مدافع به فاصلهٔ یک دست روبه‌رویت باشد (Defended Shot)، شوت زدن اصلاً قانونی نیست.»",
      en: "“In korfball, taking a closely guarded shot is illegal—you have to create genuine separation first.”",
    },
    related: ["Ultimate Frisbee (Spirit of the Game)", "Zone Defense", "Floorball"],
    spotlight: "arisf",
  },
  {
    term: "Sepak Takraw",
    fa: "سپک تاکرا (والیبال با پا در جنوب شرق آسیا)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش فوق‌اکروباتیک جنوب شرق آسیا (رشتهٔ مدال‌آور بازی‌های آسیایی) که دو تیم سه‌نفره (Regu) در زمین اندازهٔ بدمینتون یک توپ بافته‌شدهٔ سبک را فقط با پا، زانو، سینه و سر از روی تور رد می‌کنند؛ از جمله ضربهٔ قیچی برگردان (Roll Spike).",
      en: "Southeast Asia's jaw-dropping 'kick volleyball' (Asian Games staple): two three-player teams (Regu) rally a woven rattan/synthetic ball over a 1.52m net using only feet, knees, chest, and head.",
    },
    analogy: {
      fa: "مثل ترکیب والیبال، کونگ‌فو و ضربهٔ قیچی فوتبال در ارتفاع دو متری روی توری به ارتفاع بدمینتون!",
      en: "Volleyball meets martial-arts aerial acrobatics—spikers flip completely upside down mid-air to smash with their heel.",
    },
    inConversation: {
      fa: "«در سپک تاکرا بازیکن وسط (Tekong) سرویس می‌زند و مهاجم (Killer) با وارو در هوا توپ را می‌کوبد.»",
      en: "“The feeder pops the ball near the net so the 'killer' can unleash a mid-air bicycle roll spike.”",
    },
    related: ["Kabaddi (Cant)", "Libero", "Shuttlecock"],
    spotlight: "niche",
  },
  {
    term: "Kabaddi (Cant)",
    fa: "کبدی و نفس‌گیری پیوسته (کَنت)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش باستانی و پرهیجان آسیای جنوبی و ایران (رشتهٔ رسمی بازی‌های آسیایی): مهاجم (Raider) با یک نفس واحد و تکرار پیوستهٔ واژهٔ «کبدی-کبدی» (Cant) وارد زمین ۷ مدافع حریف می‌شود تا با لمس آن‌ها و بازگشت سالم به خط میانی امتیاز بگیرد.",
      en: "South Asia and Iran's electrifying contact sport (Asian Games medal event): a solo Raider crosses into 7 defenders' half while chanting 'kabaddi' nonstop on one breath, tagging opponents and escaping back across the midline.",
    },
    analogy: {
      fa: "مثل «زو» و گرگم‌به‌هوا در سطح المپیکیِ ترکیب‌شده با کشتی و تاکتیک حبس نفس!",
      en: "Full-contact tactical tag fused with wrestling and breath-hold nerves—if the 7 defenders chain-tackle the raider, they score instead.",
    },
    inConversation: {
      fa: "«وقتی فقط ۳ مدافع در زمین بمانند و مهاجم را بگیرند، به آن Super Tackle می‌گویند و ۲ امتیاز می‌گیرند.»",
      en: "“Tackling a raider with three or fewer defenders left awards a thrilling two-point Super Tackle.”",
    },
    related: ["Sepak Takraw", "Single Leg Takedown", "Static Apnea"],
    spotlight: "niche",
  },
  {
    term: "Ultimate Frisbee (Spirit of the Game)",
    fa: "آلتیمیت فریزبی و روح بازی (خودداوری)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش تیمی هفت‌نفرهٔ پرتحرک با دیسک پرنده (عضو ARISF) که حتی در فینال قهرمانی جهان داور ندارد! بازیکنان بر اساس قانون رسمی «روح بازی» (Spirit of the Game) خودشان خطاها را منصفانه اعلام و حل می‌کنند.",
      en: "A fast-paced 7-vs-7 flying-disc team sport (ARISF) played WITHOUT referees even at World Championships—governed by 'Spirit of the Game,' where players call and resolve fouls themselves with respect.",
    },
    analogy: {
      fa: "مثل ترکیب فوتبال آمریکایی و بسکتبال با یک دیسک پرنده که بزرگ‌ترین آزمونش انصاف انسانی زیر فشار فینال است.",
      en: "End-zone passing meets pure sportsmanship: every match also awards a separate Spirit score.",
    },
    inConversation: {
      fa: "«در آلتیمیت با دیسک در دست حق دویدن نداری و فقط ۱۰ ثانیه (Stall Count) برای پاس دادن فرصت داری.»",
      en: "“Once you catch the disc in Ultimate, you stop immediately and have a 10-second stall count to throw.”",
    },
    related: ["Disc Golf (Hyzer)", "Korfball", "Fair Play / Sportsmanship"],
    spotlight: "arisf",
  },
  {
    term: "Disc Golf (Hyzer)",
    fa: "دیسک گلف و زاویهٔ پرتاب هایزر",
    category: "niche-arisf",
    definition: {
      fa: "ورزش فزایندهٔ جهانی (زیرمجموعهٔ WFDF/ARISF) با قوانین گلف اما با دیسک‌های تخصصی و سبدهای زنجیردار؛ «هایزر» زاویهٔ کج کردن لبهٔ بیرونی دیسک رو به پایین هنگام رهاسازی است تا دیسک با قوس مطمئن به سمت چپ (برای راست‌دست) بپیچد.",
      en: "Played like golf using specialized flying discs and chained metal baskets; a 'Hyzer' release tilts the outside edge of the disc downward so it curves predictably along a sweeping arc.",
    },
    analogy: {
      fa: "مثل ضربهٔ کات‌دار دور درخت در گلف — دیسک‌بازان حرفه‌ای بیش از ۱۵ دیسک مختلف (درایور، میدرنج و پاتر) در کیفشان دارند.",
      en: "Shaping flight paths around trees using disc aerodynamics—hyzer curves inward, anhyzer curves outward.",
    },
    inConversation: {
      fa: "«برای رد کردن درخت‌های سمت راست، با یک پرتاب هایزر تمیز دیسک را مستقیم کنار سبد نشاند.»",
      en: "“He threw a smooth hyzer around the right-side oaks to park his disc right under the chains.”",
    },
    related: ["Ultimate Frisbee (Spirit of the Game)", "Birdie / Eagle / Par", "Handicap"],
    spotlight: "arisf",
  },
  {
    term: "Lacrosse (Cradling)",
    fa: "لاکراس و تکنیک گهواره‌ای (کریدلینگ)",
    category: "niche-arisf",
    definition: {
      fa: "قدیمی‌ترین ورزش تیمی آمریکای شمالی و رشتهٔ جدید المپیک لس‌آنجلس ۲۰۲۸ (در فرمت سریع Sixes): بازیکنان توپ لاستیکی را با چوب توری‌دار (Crosse) حمل و شوت می‌کنند و با حرکت چرخشی مچ (Cradling) به کمک نیروی گریز از مرکز توپ را داخل تور نگه می‌دارند.",
      en: "North America's oldest team sport—returning for LA 2028 Olympics in fast-paced Sixes format—where players carry and whip a solid rubber ball using netted sticks, using rhythmic wrist 'cradling' to keep the ball tucked inside.",
    },
    analogy: {
      fa: "مثل چرخاندن سطل آب بدون اینکه بریزد؛ اگر دستت بی‌حرکت بماند، توپ با کوچک‌ترین ضربه از تور بیرون می‌پرد.",
      en: "Centrifugal force in your wrist: gentle rocking glues the ball in the pocket even at full sprint.",
    },
    inConversation: {
      fa: "«در لاکراس شش‌نفره (Sixes) ساعت شوت ۳۰ ثانیه‌ای است و بازی مثل هاکی روی چمن بی‌وقفه جریان دارد.»",
      en: "“Olympic Lacrosse Sixes uses a 30-second shot clock, turning every match into nonstop end-to-end action.”",
    },
    related: ["Pelota Vasca (Jai Alai)", "Shot Clock", "Floorball"],
    spotlight: "olympic-summer",
  },
  {
    term: "Underwater Hockey (Octopush)",
    fa: "هاکی زیرآبی (اکتوپوش)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش سه‌بعدی شگفت‌انگیز (زیرمجموعهٔ CMAS/ARISF) در کف استخر به عمق ۲ تا ۴ متر: دو تیم شش‌نفره با ماسک، اسنورکل، فین و چوب کوتاه ۳۰ سانتی، بدون کپسول اکسیژن یک پاک سربی ۱.۳ کیلویی را روی کف استخر به سمت دروازهٔ فلزی حریف می‌رانند!",
      en: "A surreal 3D sport (CMAS/ARISF) played on the bottom of a 2–4m pool: two 6-player teams wearing fins, masks, and snorkels (no scuba tanks) dive on held breath to push a 1.3 kg lead puck into a floor trough goal.",
    },
    analogy: {
      fa: "مثل ترکیب هاکی، شطرنج سه‌بعدی و غواصی آزاد: در حالی که نفر اول روی کف استخر حمله می‌کند، هم‌تیمی‌اش بالای سطح نفس می‌گیرد تا لحظه‌ای بعد جای او شیرجه بزند.",
      en: "Breath-hold underwater relay hockey—teammates rotate vertically between surface breathing and floor attacks.",
    },
    inConversation: {
      fa: "«چون زیر آب نمی‌شود حرف زد، تمام هماهنگی هاکی زیرآبی با زبان بدن و نگاه از پشت ماسک است.»",
      en: "“With zero speech possible underwater, octopush teams read each other purely through positioning and eye contact.”",
    },
    related: ["Dynamic Apnea", "Icing (Ice Hockey)", "Floorball"],
    spotlight: "arisf",
  },
  {
    term: "Dressage",
    fa: "درساژ (سوارکاری نمایشی-هماهنگی)",
    category: "niche-arisf",
    definition: {
      fa: "هنرترین رشتهٔ سوارکاری المپیک (موسوم به «بالهٔ اسب») که سوارکار با فرمان‌های تقریباً نامرئیِ وزن، ساق پا و دست، اسب را به اجرای حرکات دقیق و موزون مثل پیـاف (تروپ درجا) و تغییر قدم در هوا هدایت می‌کند.",
      en: "Often called 'horse ballet,' this Olympic equestrian discipline tests total harmony between rider and horse executing intricate movements (like piaffe and passage) through nearly invisible weight and leg cues.",
    },
    analogy: {
      fa: "مثل رقص دونفره‌ای که اگر داور ببیند سوارکار با فشار آشکار اسب را هل می‌دهد، امتیاز کسر می‌کند — هدف، هماهنگی بی‌صداست.",
      en: "The highest art of riding: the better the partnership, the more effortless and invisible the rider's cues look.",
    },
    inConversation: {
      fa: "«در بخش Freestyle درساژ، اسب دقیقاً هماهنگ با ریتم موسیقی اختصاصی حرکات را اجرا می‌کند.»",
      en: "“In Olympic Dressage Freestyle, horse and rider perform custom-choreographed routines synced to music.”",
    },
    related: ["Eventing", "Polo (Chukka)", "D-Score & E-Score"],
    spotlight: "olympic-summer",
  },
  {
    term: "Eventing",
    fa: "ایونتینگ (سه‌گانهٔ سوارکاری المپیک)",
    category: "niche-arisf",
    definition: {
      fa: "سه‌گانهٔ سوارکاری که یک سوارکار و همان یک اسب در سه روز پیاپی باید در سه آزمون کاملاً متضاد رقابت کنند: درساژ (دقت و آرامش)، صحرانوردی با موانع ثابت (شجاعت و استقامت) و پرش از مانع (چابکی).",
      en: "Equestrian's demanding triathlon where the same horse-and-rider pair competes across three contrasting tests: Dressage (precision), Cross-Country over solid natural obstacles (bravery/stamina), and Show Jumping (agility).",
    },
    analogy: {
      fa: "مثل اینکه یک خودرو باید هم‌زمان در نمایشگاه زیبایی، رالی بیابان و اسلالوم دقیق اول شود — آن هم بدون تعویض اسب!",
      en: "Asking the exact same equine partner to perform calm ballet on Friday, gallop over logs Saturday, and clear delicate rails Sunday.",
    },
    inConversation: {
      fa: "«در ایونتینگ، مانند گلف، کمترین امتیاز منفی (Penalty) برندهٔ مدال طلا می‌شود.»",
      en: "“Like golf, Eventing is scored by penalties—the lowest score after all three phases takes gold.”",
    },
    related: ["Dressage", "Polo (Chukka)", "Modern Pentathlon"],
    spotlight: "olympic-summer",
  },
  {
    term: "Polo (Chukka)",
    fa: "چوگان و چوکه (چوکا)",
    category: "niche-arisf",
    definition: {
      fa: "کهن‌ترین ورزش تیمی جهان با ریشهٔ ایرانی (ثبت‌شده در میراث جهانی یونسکو و عضو ARISF): بازی روی اسب در زمین چمن غول‌پیکر (معادل ۹ زمین فوتبال) در دوره‌های ۷ دقیقه‌ای به نام «چوکا» (Chukka)؛ به دلیل خستگی اسب‌ها در هر چوکا اسب تعویض می‌شود.",
      en: "The world's oldest team sport with ancient Persian roots (ARISF): played on horseback across a field nine football pitches wide, divided into 7-minute periods called 'chukkas' where players change horses between periods.",
    },
    analogy: {
      fa: "چوگان یعنی ترکیب استراتژی شطرنج، سرعت ۵۵ کیلومتری اسب و هماهنگی شگفت‌انگیز بین سوار و چندین اسب تازه‌نفس.",
      en: "High-speed chess on horseback—and notably, every player must hold the mallet in their right hand for collision safety.",
    },
    inConversation: {
      fa: "«یک مسابقهٔ چوگان استاندارد ۶ چوکا دارد و هر بازیکن حداقل ۴ تا ۶ اسب آموزش‌دیده آماده نگه می‌دارد.»",
      en: "“High-goal polo spans six intense chukkas, requiring a string of fresh ponies for every player.”",
    },
    related: ["Dressage", "Eventing", "Handicap"],
    spotlight: "arisf",
  },
  {
    term: "Chop",
    fa: "چاپ (دفاع برشی عقب میز در تنیس روی میز)",
    category: "niche-arisf",
    definition: {
      fa: "سبک دفاعی کلاسیک و نادر در تنیس روی میز مدرن که بازیکن ۲ تا ۳ متر عقب‌تر از میز می‌ایستد و با حرکت رو به پایین راکت (معمولاً با رویهٔ پیمپل بلند) تاپ‌اسپین پرقدرت حریف را به بک‌اسپین سنگین تبدیل می‌کند.",
      en: "A classic, rare defensive table-tennis style standing meters behind the table and slicing downward (often with long-pips rubber) to turn fiery topspin attacks into heavy backspin.",
    },
    analogy: {
      fa: "مثل هنر جودو روی میز پینگ‌پنگ: هرچه حریف محکم‌تر حمله کند، چرخش معکوس توپ تو سنگین‌تر برمی‌گردد.",
      en: "Table tennis's judo—borrowing the attacker's own topspin energy and returning it as wicked underspin.",
    },
    inConversation: {
      fa: "«دیدن یک مدافع چاپر (Chopper) واقعی مقابل مهاجمان لوپ‌زن جذاب‌ترین تضاد سبک در پینگ‌پنگ است.»",
      en: "“A modern chopper facing an all-out looper produces the best stylistic chess match in table tennis.”",
    },
    related: ["Loop Drive", "Slice", "Topspin"],
    spotlight: "niche",
  },
  {
    term: "Elo Rating",
    fa: "ریتینگ الو (نظام رتبه‌بندی شطرنج و ورزش‌های فکری)",
    category: "niche-arisf",
    definition: {
      fa: "سیستم ریاضی ارزیابی مهارت نسبی (ابداع آرباد الو برای شطرنج FIDE/ARISF و امروز پرکاربرد در فوتبال و ورزش‌های الکترونیک): بردن حریف قوی‌تر امتیاز زیادی می‌دهد و باخت به حریف ضعیف‌تر امتیاز زیادی کم می‌کند.",
      en: "A mathematical skill-rating system created by Arpad Elo for FIDE chess (ARISF) and now used across football and esports—calculating expected win probability so upsets move ratings far more than expected wins.",
    },
    analogy: {
      fa: "مثل ترازوی هوشمند قدرت: اختلاف ۴۰۰ امتیاز Elo یعنی بازیکن قوی‌تر به‌طور آماری ۹۱٪ شانس پیروزی دارد.",
      en: "A living balance scale: a 400-point Elo gap predicts roughly a 91% win rate for the stronger player.",
    },
    inConversation: {
      fa: "«عبور از ریتینگ الو ۲۵۰۰ به همراه سه نُرم رسمی شرط دریافت عنوان استادبزرگ (GM) است.»",
      en: "“Crossing 2500 Elo alongside three tournament norms earns the Chess Grandmaster title.”",
    },
    related: ["Handicap", "Duplicate Bridge", "Seeded Bracket"],
    spotlight: "arisf",
  },
  {
    term: "Duplicate Bridge",
    fa: "بریج تکراری (ورزش فکری المپیکی-ARISF)",
    category: "niche-arisf",
    definition: {
      fa: "نسخهٔ کاملاً مسابقه‌ای و بدون شانسِ بازی ورق بریج (عضو رسمی ARISF): دقیقاً همان دست‌های یکسان در میزهای متعدد بین جفت‌های مختلف بازی می‌شود تا عنصر «شانس کارت خوب» به صفر برسد و صرفاً هوش مزایده و منطق بازی مقایسه شود.",
      en: "The competitive, luck-neutralized format of Bridge (ARISF mind sport): every table plays the exact same pre-dealt hands so luck disappears and pairs are scored solely against rivals holding identical cards.",
    },
    analogy: {
      fa: "اگر در بازی عادی می‌گویی «شانسم بد بود کارت خوب نیامد»، در Duplicate Bridge همه دقیقاً همان کارت بد تو را می‌گیرند تا معلوم شود چه کسی بهتر مدیریتش می‌کند!",
      en: "Eliminating card luck completely: winning isn't about being dealt aces, it's about outscoring everyone else dealt your exact bad hand.",
    },
    inConversation: {
      fa: "«در بریج تکراری، زبان مزایده (Bidding) یک سیستم کدگذاری دقیق اطلاعات بین دو یار است.»",
      en: "“In duplicate bridge, the bidding phase is a disciplined information-sharing protocol between partners.”",
    },
    related: ["Elo Rating", "Handicap", "Fair Play / Sportsmanship"],
    spotlight: "arisf",
  },
  {
    term: "Floorball",
    fa: "فلوربال (هاکی سالنی فوق‌سریع)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش سالنی پرطرفدار در شمال اروپا (عضو ARISF): دو تیم شش‌نفره در زمین محصور با دیوارهٔ ۵۰ سانتی‌متری با چوب‌های سبک کربنی و توپ پلاستیکی سوراخ‌دار بازی می‌کنند — سریع مثل هاکی اما بدون برخورد خشن بدنی و بدون اسکیت.",
      en: "A blistering-fast indoor hockey sport hugely popular in Scandinavia (ARISF): 6-vs-6 inside a 50cm rink using featherweight carbon sticks and a perforated plastic ball—high skill, minimal body checking.",
    },
    analogy: {
      fa: "مثل هاکی روی یخ اما با کفش ورزشی روی کفپوش سالن و سرعت گردش توپ بی‌وقفه.",
      en: "Ice hockey's speed and puck-like rebounds brought onto a gym floor with sneakers and razor-sharp stickwork.",
    },
    inConversation: {
      fa: "«در فلوربال دروازه‌بان چوب ندارد و فقط با کلاه ایمنی و دستکش‌های چسبنده جلوی شوت‌های ۱۸۰ کیلومتری می‌ایستد.»",
      en: "“Floorball goalkeepers play on their knees without a stick, stopping 180 km/h wrist shots bare-gloved.”",
    },
    related: ["Korfball", "Lacrosse (Cradling)", "Underwater Hockey (Octopush)"],
    spotlight: "arisf",
  },
  {
    term: "Tug of War",
    fa: "طناب‌کشی مسابقه‌ای (ورزش المپیکی تاریخی و ARISF)",
    category: "niche-arisf",
    definition: {
      fa: "ورزش قدرتی-تاکتیکی کاملاً علمی (رشتهٔ المپیک از ۱۹۰۰ تا ۱۹۲۰ و امروز عضو رسمی ARISF): دو تیم هشت‌نفره با سقف وزن مجموع دقیق، کفش‌های تخت ویژه و ریتم هماهنگ زاویهٔ بدن روی طناب رقابت می‌کنند؛ کشیدن ۴ متر علامت وسط مساوی پیروزی است.",
      en: "An Olympic sport from 1900–1920 and thriving ARISF discipline today: two 8-athlete teams matched by strict combined weight class use synchronized leaning angles, heel-lock footwork, and endurance to pull the center mark 4 meters.",
    },
    analogy: {
      fa: "برعکس بازی حیاط مدرسه که فقط زور بازو است، در طناب‌کشی حرفه‌ای، اصطکاک کفش، زاویهٔ ۴۵ درجه و استقامت ۱۰ دقیقه‌ای حریف را می‌شکند.",
      en: "Far from a playground heave—pro tug of war is pure friction physics, weight-class strategy, and lactic-acid grit.",
    },
    inConversation: {
      fa: "«در طناب‌کشی حرفه‌ای نفر آخر تیم (Anchor) طناب را به شکل ویژه دور کمر و شانه‌اش قفل می‌کند.»",
      en: "“The anchor at the back of the rope locks the line diagonally across their back to stabilize every heave.”",
    },
    related: ["Scrum", "Valsalva Maneuver", "Progressive Overload"],
    spotlight: "arisf",
  },
];
