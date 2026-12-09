import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Sports Glossary Batch 6 (34 terms):
 *  - physiology-training: Exercise Physiology, Strength & Biomechanics (20 terms)
 *  - nutrition-officiating: Sports Nutrition, Anti-Doping & Officiating (14 terms)
 * Consumed by: src/data/sports/glossary/index.ts
 */
export const sportsPhysiologyRulesTerms: GlossaryTerm[] = [
  /* ──────────────────────── Exercise Physiology & Training (20) ──────────────────────── */
  {
    term: "VO2 Max",
    fa: "حداکثر اکسیژن مصرفی",
    category: "physiology-training",
    definition: {
      fa: "بیشترین حجم اکسیژن (میلی‌لیتر به ازای هر کیلوگرم وزن بدن در دقیقه) که قلب، ریه و عضلات بدن می‌توانند هنگام فعالیت بیشینه جذب و مصرف کنند؛ مهم‌ترین شاخص علمی ظرفیت هوازی و طول عمر قلبی-عروقی.",
      en: "The maximum volume of oxygen (mL/kg/min) your heart, lungs, and muscles can uptake and utilize during maximal exertion—the gold-standard metric of aerobic engine size and longevity.",
    },
    analogy: {
      fa: "مثل حجم موتور خودرو (سی‌سی): هرچه VO2 Max بالاتر باشد، سقف سرعتی که با سوخت اکسیژن می‌روی بزرگ‌تر است.",
      en: "Your body's aerobic engine displacement—dictating the upper ceiling of sustainable endurance performance.",
    },
    inConversation: {
      fa: "«برای بالا بردن VO2 Max، تمرینات اینتروال ۳ تا ۵ دقیقه‌ای در ناحیهٔ ۵ (مثل ۴×۴ نروژی) فوق‌العاده مؤثرند.»",
      en: "“Norwegian 4×4 intervals in Zone 5 are among the fastest proven ways to lift VO2 max.”",
    },
    related: ["Lactate Threshold", "Zone 2 Training", "HIIT"],
  },
  {
    term: "Lactate Threshold",
    fa: "آستانهٔ لاکتات",
    category: "physiology-training",
    definition: {
      fa: "شدتی از تمرین که از آن به بعد تولید لاکتات در خون سریع‌تر از توان بدن برای پاک‌سازی و بازمصرف آن می‌شود؛ نقطهٔ مرزی میان سرعتی که می‌توانی یک ساعت حفظ کنی و سرعتی که ظرف چند دقیقه عضلات را می‌سوزاند.",
      en: "The exercise intensity above which blood lactate accumulates faster than the body can clear and recycle it—marking the boundary between sustainable hour-long pace and rapid fatigue.",
    },
    analogy: {
      fa: "مثل سینک ظرفشویی که شیر آبش باز است: تا قبل از آستانه، چاه آب را تخلیه می‌کند؛ از آستانه که بگذری آب سرریز می‌شود!",
      en: "Like a sink with the faucet open: below threshold the drain keeps up; above it, fatigue overflows rapidly.",
    },
    inConversation: {
      fa: "«دو دونده با VO2 Max برابر ممکن است رکورد متفاوتی بزنند چون آستانهٔ لاکتات یکی بالاتر است.»",
      en: "“Two runners with identical VO2 max finish minutes apart when one holds a higher lactate threshold.”",
    },
    related: ["VO2 Max", "Zone 2 Training", "FTP (Functional Threshold Power)"],
  },
  {
    term: "Zone 2 Training",
    fa: "تمرین ناحیهٔ ۲ (هوازی پایه)",
    category: "physiology-training",
    definition: {
      fa: "تمرین هوازی با شدت ملایم و پیوسته (حدود ۶۰–۷۰٪ حداکثر ضربان قلب، جایی که می‌توانی در جملات کوتاه صحبت کنی)؛ محرک اصلی افزایش تعداد میتوکندری‌ها، چربی‌سوزی سلولی و ساخت پایهٔ استقامت بدون فرسودگی.",
      en: "Steady, conversational aerobic exercise (~60–70% max heart rate) that maximizes mitochondrial density, capillary growth, and fat oxidation while allowing high weekly volume with low injury risk.",
    },
    analogy: {
      fa: "مثل ساختن پیِ پهن برای یک آسمان‌خراش؛ تقریباً ۸۰ درصد حجم تمرین قهرمانان ماراتن و دوچرخه‌سواری در همین ناحیهٔ آرام است.",
      en: "Pouring a wide concrete foundation: elite endurance athletes spend ~80% of their weekly hours right here.",
    },
    inConversation: {
      fa: "«تست سادهٔ Zone 2 تست گفتگو است: اگر نفس‌نفس می‌زنی و نمی‌توانی یک جمله بگویی، وارد ناحیهٔ ۳ شده‌ای.»",
      en: "“Use the talk test for Zone 2: if you can't speak in full sentences, slow down.”",
    },
    related: ["VO2 Max", "Lactate Threshold", "HIIT"],
  },
  {
    term: "HIIT",
    fa: "تمرین تناوبی با شدت بالا",
    category: "physiology-training",
    definition: {
      fa: "High-Intensity Interval Training: تناوب میان بازه‌های کوتاه فعالیت بسیار شدید (۸۵–۹۵٪ توان) و استراحت‌های کوتاه فعال برای ارتقای سریع VO2 Max و ظرفیت بی‌هوازی در زمان محدود.",
      en: "High-Intensity Interval Training—alternating short bursts of near-maximal effort (85–95% HRmax) with brief recovery intervals to drive rapid cardiovascular and anaerobic gains.",
    },
    analogy: {
      fa: "مثل فشار دادن پدال گاز تا انتها برای ۳۰ ثانیه و بعد آزاد کردنش؛ اما مثل ادویه باید کم و حساب‌شده (۱ تا ۲ بار در هفته) مصرف شود.",
      en: "High-octane spice for your training plan: hugely potent once or twice a week, counterproductive if abused daily.",
    },
    inConversation: {
      fa: "«دو جلسه HIIT در کنار سه جلسه Zone 2 مدل تمرین قطبی‌شدهٔ (۸۰/۲۰) فوق‌العاده‌ای می‌سازد.»",
      en: "“Pairing two weekly HIIT sessions with three Zone 2 days creates a classic 80/20 polarized block.”",
    },
    related: ["Zone 2 Training", "VO2 Max", "Fartlek"],
  },
  {
    term: "Progressive Overload",
    fa: "اضافه‌بار تدریجی",
    category: "physiology-training",
    definition: {
      fa: "طلایی‌ترین قانون تمام علوم تمرین و بدنسازی: برای رشد مداوم قدرت، عضله یا استقامت باید در طول هفته‌ها به‌تدریج محرک تمرین را افزایش داد — با وزن بیشتر، تکرار بیشتر، ست بیشتر یا تکنیک کنترل‌شده‌تر.",
      en: "The foundational law of adaptation in strength and endurance: to keep getting stronger or fitter, training stimulus must gradually increase over time via weight, reps, sets, or range of motion.",
    },
    analogy: {
      fa: "داستان میلو و گوساله: هر روز همان کار تکراری را کردن فقط وضع موجود را حفظ می‌کند؛ یک قدم کوچک سخت‌تر بدن را وادار به ارتقا می‌کند.",
      en: "Your body only upgrades when asked to do slightly more than last week—never leaping recklessly, always nudging forward.",
    },
    inConversation: {
      fa: "«اضافه‌بار تدریجی فقط بالا بردن وزنه نیست؛ زدن ۱۰ تکرار تمیز به‌جای ۸ تکرار با همان وزنه هم اضافه‌بار است.»",
      en: "“Progressive overload isn't just adding plates—turning 8 clean reps into 10 at the same weight counts too.”",
    },
    related: ["Hypertrophy", "Deload Week", "Periodization"],
  },
  {
    term: "Hypertrophy",
    fa: "هایپرتروفی (رشد حجم عضله)",
    category: "physiology-training",
    definition: {
      fa: "افزایش سطح مقطع فیبرهای عضلانی در پاسخ به تنش مکانیکی نزدیک به ناتوانی (معمولاً در بازهٔ ۵ تا ۳۰ تکرار)، تغذیهٔ کافی پروتئین و خواب منظم.",
      en: "Enlargement of muscle fiber cross-sectional area driven by high mechanical tension taken close to muscular failure (typically across 5–30 reps), adequate protein, and sleep.",
    },
    analogy: {
      fa: "مثل کلفت‌تر کردن طناب پس از هر بار کشش سنگین تا دفعهٔ بعد همان بار را راحت‌تر تحمل کند.",
      en: "Reinforcing cables after heavy tension so the muscle can handle greater mechanical work next time.",
    },
    inConversation: {
      fa: "«پژوهش‌های جدید نشان داده حجم ۱۰ تا ۲۰ ست سخت در هفته برای هر گروه عضلانی، نقطهٔ طلایی هایپرتروفی است.»",
      en: "“Research points to 10–20 hard weekly sets per muscle group as the hypertrophy sweet spot.”",
    },
    related: ["Progressive Overload", "Protein Synthesis (MPS)", "RPE (Rate of Perceived Exertion)"],
  },
  {
    term: "RPE (Rate of Perceived Exertion)",
    fa: "شاخص درک فشار تمرین (و RIR)",
    category: "physiology-training",
    definition: {
      fa: "مقیاس ۱ تا ۱۰ برای سنجش دشواری یک ست یا جلسهٔ تمرینی: در بدنسازی RPE 8 یعنی ۲ تکرار دیگر در ذخیره (2 RIR) مانده بود و RPE 10 یعنی رسیدن به ناتوانی مطلق.",
      en: "A 1-to-10 self-regulation scale of effort: in strength training, RPE 8 means you had roughly 2 reps left in reserve (2 RIR), while RPE 10 means absolute failure.",
    },
    analogy: {
      fa: "مثل آمپر بنزینِ داخلی بدن که کمک می‌کند در روزهای خسته وزنه را کمی سبک‌تر کنی بدون اینکه برنامه‌ات خراب شود.",
      en: "An internal tachometer letting you auto-regulate loads based on daily readiness instead of blindly chasing fixed percentages.",
    },
    inConversation: {
      fa: "«بیشتر ست‌های اسکات را روی RPE 8 بزن تا هم محرک رشد بگیری و هم سیستم عصبی‌ات نسوزد.»",
      en: "“Keep most working squat sets around RPE 8 (two reps in reserve) to grow without frying recovery.”",
    },
    related: ["One-Rep Max (1RM)", "Progressive Overload", "Deload Week"],
  },
  {
    term: "One-Rep Max (1RM)",
    fa: "یک تکرار بیشینه",
    category: "physiology-training",
    definition: {
      fa: "سنگین‌ترین وزنه‌ای که فرد می‌تواند تنها یک‌بار با تکنیک صحیح و کامل در یک حرکت (مثل اسکات، پرس سینه یا ددلیفت) جابه‌جا کند؛ معیار پایه برای محاسبهٔ درصدهای برنامهٔ قدرتی.",
      en: "The heaviest load an athlete can lift for a single strict repetition of an exercise—serving as the benchmark for programming percentage-based strength blocks.",
    },
    analogy: {
      fa: "مثل سقف سرعت رسمی ماشین؛ برای تمرین روزانه معمولاً روی ۷۰ تا ۸۵ درصد این عدد کار می‌کنی نه هر روز روی ۱۰۰ درصد.",
      en: "Your true strength ceiling—usually estimated safely from 3-to-5-rep sets rather than tested every week.",
    },
    inConversation: {
      fa: "«امروز ۴ ست ۵ تکراری با ۸۰ درصد 1RM پرس سینه داریم.»",
      en: "“Today's strength block calls for 4 sets of 5 at 80% of your 1RM.”",
    },
    related: ["RPE (Rate of Perceived Exertion)", "Snatch", "Clean and Jerk"],
  },
  {
    term: "DOMS",
    fa: "کوفتگی عضلانی با شروع تأخیری",
    category: "physiology-training",
    definition: {
      fa: "Delayed Onset Muscle Soreness: درد و سفتی طبیعی عضلات که ۲۴ تا ۷۲ ساعت پس از تمرین جدید یا حرکات اکسنتریک سنگین ظاهر می‌شود؛ برعکس باور قدیمی، ربطی به اسید لاکتیک ندارد و نشانهٔ الزاماً بهتر بودن تمرین نیست!",
      en: "Delayed Onset Muscle Soreness peaking 24–72 hours after novel or eccentric-heavy training—caused by microscopic tissue remodeling, NOT lactic acid, and NOT required for muscle growth.",
    },
    analogy: {
      fa: "مثل نوسازی دیوار: فقط وقتی حرکت جدیدی وارد برنامه می‌شود صدای تخریب و بازسازی‌اش (درد) بیشتر حس می‌شود.",
      en: "A sign of novelty rather than workout quality—you can build plenty of muscle without limping down stairs.",
    },
    inConversation: {
      fa: "«اسید لاکتیک ظرف یک ساعت پس از تمرین پاک می‌شود؛ درد دو روز بعد صرفاً DOMS است.»",
      en: "“Lactate clears within an hour after training; soreness two days later is pure DOMS.”",
    },
    related: ["Eccentric vs Concentric", "Hypertrophy", "Deload Week"],
  },
  {
    term: "Deload Week",
    fa: "هفتهٔ کاهش بار (دی‌لود)",
    category: "physiology-training",
    definition: {
      fa: "یک هفتهٔ برنامه‌ریزی‌شده (معمولاً هر ۴ تا ۸ هفته) که حجم یا شدت تمرین حدود ۴۰ تا ۵۰ درصد کمتر می‌شود تا خستگی پنهان سیستم عصبی و مفاصل تخلیه شده و عملکرد در چرخهٔ بعدی جهش کند.",
      en: "A planned recovery week (typically every 4–8 weeks) reducing training volume or load by 40–50% to shed accumulated fatigue so strength and fitness rebound higher.",
    },
    analogy: {
      fa: "مثل عقب کشیدن تیر در کمان؛ یک هفته عقب‌تر می‌ایستی تا هفتهٔ بعد بسیار دورتر پرتاب شوی.",
      en: "Pulling back the bowstring: resting strategically unlocks the strength gains hidden under fatigue.",
    },
    inConversation: {
      fa: "«بعد از شش هفته رکوردزنی، مفاصل شانه سنگین شده‌اند؛ وقت یک هفته Deload است.»",
      en: "“Joints feel beat up after six hard weeks—schedule a deload week before the next progression.”",
    },
    related: ["Periodization", "Taper", "Overtraining Syndrome"],
  },
  {
    term: "Periodization",
    fa: "دوره‌بندی تمرین (پریودایزیشن)",
    category: "physiology-training",
    definition: {
      fa: "تقسیم هوشمندانهٔ سال تمرینی به فصل‌ها (Macrocycle)، بلوک‌های چند هفته‌ای (Mesocycle) و هفته‌های تمرینی (Microcycle) تا ورزشکار دقیقاً در روز مسابقه به اوج آمادگی برسد نه یک ماه زودتر.",
      en: "Structuring training into Macrocycles (season), Mesocycles (monthly blocks), and Microcycles (weeks) so an athlete systematically builds base, strength, and speed to peak right on race day.",
    },
    analogy: {
      fa: "مثل معماری ساختمان: نمی‌توانی هم‌زمان پی‌ریزی، سقف‌سازی و نقاشی کنی؛ هر فصل هدف مشخص خودش را دارد.",
      en: "Blueprinting your athletic year so volume, intensity, and recovery align instead of clashing.",
    },
    inConversation: {
      fa: "«در دوره‌بندی خطی، ابتدا حجم تمرین بالاست و نزدیک مسابقه حجم کم و شدت زیاد می‌شود.»",
      en: "“In classic periodization, high-volume base blocks gradually transition into race-specific intensity.”",
    },
    related: ["Deload Week", "Taper", "Progressive Overload"],
  },
  {
    term: "Taper",
    fa: "تیپرینگ (کاهش حجم پیش از مسابقه)",
    category: "physiology-training",
    definition: {
      fa: "دورهٔ ۱ تا ۳ هفته‌ای درست پیش از مسابقهٔ اصلی (ماراتن، شنا، وزنه‌برداری) که حجم تمرین به‌تدریج کم می‌شود اما شدت حفظ می‌گردد تا خستگی به صفر برسد و عملکرد ۲ تا ۴ درصد جهش یابد.",
      en: "A 1-to-3-week pre-competition phase progressively trimming training volume while keeping short bursts of race intensity—flushing fatigue for a measurable 2–4% performance boost.",
    },
    analogy: {
      fa: "مثل تیز کردن چاقو پیش از مسابقه بدون اینکه تیغه را بسایی — بیشترین اشتباه تازه‌کارها «ترس از تیپر» و تمرین اضافه در هفتهٔ آخر است!",
      en: "Sharpening the blade before race day: you can't gain new fitness in the final 10 days, only freshen what you built.",
    },
    inConversation: {
      fa: "«در دو هفتهٔ تیپر ماراتن، مسافت هفتگی را ۵۰ درصد کم کرد تا روز مسابقه پاهایش فنری باشند.»",
      en: "“Cutting weekly mileage by half during a two-week marathon taper left his legs springy at the start line.”",
    },
    related: ["Periodization", "Deload Week", "Carb Loading"],
  },
  {
    term: "Plyometrics",
    fa: "تمرینات پلایومتریک (پرشی-انفجاری)",
    category: "physiology-training",
    definition: {
      fa: "تمرینات جهشی سریع (مثل پرش روی جعبه، عمقی‌جهش و پرش‌های متوالی) که چرخهٔ کشش-کوتاه‌شدن (Stretch-Shortening Cycle) تاندون‌ها را آموزش می‌دهند تا توان انفجاری و سرعت استارت بالا برود.",
      en: "Explosive jumping and bounding drills (box jumps, depth jumps, pogo hops) training the tendon stretch-shortening cycle to release elastic energy in milliseconds.",
    },
    analogy: {
      fa: "مثل تبدیل کردن تاندون آشیل از یک کشِ شل به یک فنر فولادی پرشتاب.",
      en: "Turning muscles and tendons into coiled springs—minimizing ground contact time for higher vertical and faster sprints.",
    },
    inConversation: {
      fa: "«پلایومتریک را باید ابتدای تمرین با سیستم عصبی سرحال انجام داد، نه وقتی پاها کاملاً خسته‌اند.»",
      en: "“Always perform plyometrics fresh at the start of a session—never fatigued at the end.”",
    },
    related: ["Fosbury Flop", "Triple Jump", "Dyno (Climbing)"],
  },
  {
    term: "Eccentric vs Concentric",
    fa: "انقباض برون‌گرا (اکسنتریک) در برابر درون‌گرا (کانسنتریک)",
    category: "physiology-training",
    definition: {
      fa: "در هر حرکت بدنسازی، فاز کانسنتریک زمانی است که عضله کوتاه می‌شود و وزنه را بالا می‌برد، و فاز اکسنتریک زمانی است که عضله زیر بار کشیده می‌شود و وزنه را با کنترل پایین می‌آورد (جایی که قدرت بیشتری تولید می‌شود).",
      en: "Concentric contraction shortens the muscle to lift a load; eccentric contraction lengthens the muscle under tension to brake and lower the load—generating higher force and strong hypertrophy stimulus.",
    },
    analogy: {
      fa: "مثل بالا رفتن از پله (کانسنتریک) در برابر کنترل کردن بدن هنگام پایین آمدن از کوه شیب‌دار (اکسنتریک).",
      en: "Lifting a dumbbell up is concentric; lowering it slowly over 3 seconds is eccentric—don't drop half your gains with gravity.",
    },
    inConversation: {
      fa: "«اگر در جلوبازو وزنه را ول کنی پایین بیفتد، بهترین بخش تمرین یعنی فاز اکسنتریک را دور ریخته‌ای.»",
      en: "“Letting the bar crash down throws away the eccentric phase—control the descent for two to three seconds.”",
    },
    related: ["DOMS", "Hypertrophy", "Progressive Overload"],
  },
  {
    term: "Valsalva Maneuver",
    fa: "مانور والسالوا (حبس تنفس شکمی در لیفت سنگین)",
    category: "physiology-training",
    definition: {
      fa: "تکنیک تنفسی تخصصی در اسکات و ددلیفت سنگین: گرفتن یک نفس عمیق به داخل شکم (Bracing ۳۶۰ درجه) و نگه داشتن آن در بخش سخت حرکت برای ایجاد فشار داخل‌شکمی که مثل کمربند طبیعی از ستون فقرات محافظت می‌کند.",
      en: "Taking a deep 360-degree diaphragmatic breath and bracing against a closed airway during heavy squats or deadlifts to raise intra-abdominal pressure and rigidly protect the spine.",
    },
    analogy: {
      fa: "یک قوطی نوشابهٔ درِبسته زیر پا له نمی‌شود، اما قوطی درباز فوری مچاله می‌شود — مانور والسالوا تنهٔ تو را مثل قوطی پرفشار و محکم می‌کند!",
      en: "A sealed soda can supports immense weight while an empty open can crushes instantly—bracing seals your core.",
    },
    inConversation: {
      fa: "«قبل از پایین رفتن در اسکات سنگین نفس شکمی بگیر، والسالوا بزن و بعد از عبور از نقطهٔ سخت بازدم کن.»",
      en: "“Brace your ribs down, hold a brief Valsalva through the sticking point, and exhale near lockout.”",
    },
    related: ["Clean and Jerk", "One-Rep Max (1RM)", "Compound vs Isolation"],
  },
  {
    term: "Mobility vs Flexibility",
    fa: "تحرک‌پذیری (موبیلیتی) در برابر انعطاف‌پذیری",
    category: "physiology-training",
    definition: {
      fa: "انعطاف‌پذیری توانایی غیرفعال یک عضله برای کش آمدن است (مثلاً دستت به نوک پا برسد)، اما موبیلیتی توانایی فعال مفصل برای حرکت همراه با قدرت و کنترل در تمام دامنهٔ حرکتی است.",
      en: "Flexibility is passive muscle length (how far someone can stretch your leg); mobility is active strength and motor control across a joint's full range of motion.",
    },
    analogy: {
      fa: "اگر کسی پایت را تا سرت بالا ببرد «انعطاف» داری؛ اگر خودت بدون دست پایت را همان‌جا نگه داری «موبیلیتی» داری!",
      en: "Flexibility is owning a wide doorway; mobility is being strong enough to walk through every inch of it yourself.",
    },
    inConversation: {
      fa: "«برای اسکات عمیق و یک‌ضرب وزنه‌برداری، موبیلیتی مچ پا و شانه حیاتی‌تر از کشش ایستا است.»",
      en: "“Deep overhead squats require active ankle and thoracic mobility, not just passive hamstring stretching.”",
    },
    related: ["Snatch", "Plyometrics", "Compound vs Isolation"],
  },
  {
    term: "HRV (Heart Rate Variability)",
    fa: "تغییرپذیری ضربان قلب",
    category: "physiology-training",
    definition: {
      fa: "تفاوت میکروسکوپی (به میلی‌ثانیه) در فاصلهٔ زمانی میان ضربان‌های متوالی قلب؛ برخلاف تصور عامه، قلب سالم مثل مترونوم خشک نمی‌زند و HRV بالاتر معمولاً نشانهٔ ریکاوری بهتر و آرامش سیستم عصبی پاراسمپاتیک است.",
      en: "Millisecond-level variation between consecutive heartbeats—counterintuitively, a healthy recovered heart is NOT a rigid metronome; higher personal HRV signals strong parasympathetic recovery.",
    },
    analogy: {
      fa: "مثل داشبورد آمادگی سیستم عصبی: افت چندروزهٔ HRV نسبت به میانگین خودت هشدار می‌دهد که استرس، کم‌خوابی یا فشار تمرین زیاد شده است.",
      en: "Your nervous system's morning weather forecast—a multi-day dip below your baseline flags hidden stress or poor sleep.",
    },
    inConversation: {
      fa: "«چون سه صبح متوالی HRVام ۲۰ درصد پایین‌تر از میانگین بود، تمرین HIIT را به یک پیاده‌روی سبک تبدیل کردم.»",
      en: "“Three mornings of suppressed HRV convinced me to swap intervals for an easy recovery spin.”",
    },
    related: ["Overtraining Syndrome", "Deload Week", "Zone 2 Training"],
  },
  {
    term: "ATP-PC System",
    fa: "سیستم انرژی فسفاژن (۰ تا ۱۰ ثانیه)",
    category: "physiology-training",
    definition: {
      fa: "سریع‌ترین و انفجاری‌ترین سیستم سوخت‌رسانی سلول‌های عضلانی که بدون نیاز به اکسیژن، انرژی حرکات حداکثری زیر ۱۰ ثانیه (مثل دو ۱۰۰ متر، پرش، یک‌ضرب وزنه‌برداری و پرتاب نیزه) را تأمین می‌کند.",
      en: "The body's fastest anaerobic energy pathway using stored phosphocreatine to power maximal 0-to-10-second bursts like 100m sprints, Olympic lifts, and vertical jumps.",
    },
    analogy: {
      fa: "مثل «نیترو» در ماشین مسابقه: برق‌آسا و فوق‌قدرتمند است اما ظرف ۱۰ ثانیه خالی می‌شود و حدود ۲ تا ۳ دقیقه برای شارژ دوباره زمان می‌خواهد.",
      en: "Pure nitro boost—unmatched instantaneous horsepower that empties in 10 seconds and needs 2–3 minutes to recharge.",
    },
    inConversation: {
      fa: "«مکمل کراتین دقیقاً ذخایر همین سیستم ATP-PC را پرتر می‌کند تا در تکرارهای انفجاری توان بیشتری داشته باشی.»",
      en: "“Creatine supplementation directly tops up ATP-PC stores for repeated explosive efforts.”",
    },
    related: ["Creatine Monohydrate", "VO2 Max", "Snatch"],
  },
  {
    term: "Compound vs Isolation",
    fa: "حرکت چندمفصلی (کامپاند) در برابر تک‌مفصلی",
    category: "physiology-training",
    definition: {
      fa: "حرکات کامپاند (مثل اسکات، ددلیفت، بارفیکس، پرس سینه) هم‌زمان چند مفصل و چندین عضلهٔ بزرگ را درگیر می‌کنند، در حالی که حرکات ایزوله (مثل جلوبازو دمبل یا پشت‌ران دستگاه) روی یک مفصل و یک عضلهٔ خاص تمرکز دارند.",
      en: "Compound lifts (squats, deadlifts, pull-ups, presses) move multiple joints and large muscle groups at once; isolation exercises (bicep curls, leg extensions) target a single joint and muscle.",
    },
    analogy: {
      fa: "کامپاندها «غذاهای اصلی» برنامهٔ بدنسازی هستند و حرکات ایزوله «چاشنی‌ها و جزئیات نهایی» برای نقاط ضعیف‌تر.",
      en: "Compounds are the heavy pillars of your workout; isolations polish lagging muscles without draining systemic energy.",
    },
    inConversation: {
      fa: "«همیشه تمرین را با حرکات کامپاند شروع کن و در انتها با دو حرکت ایزوله تمامش کن.»",
      en: "“Lead your workout with heavy compound lifts while fresh, then finish with targeted isolation work.”",
    },
    related: ["Hypertrophy", "Progressive Overload", "Valsalva Maneuver"],
  },
  {
    term: "Overtraining Syndrome",
    fa: "سندرم بیش‌تمرینی",
    category: "physiology-training",
    definition: {
      fa: "افت مزمن عملکرد ورزشی، اختلال خواب، تحریک‌پذیری، افت ایمنی و خستگی مداوم در اثر عدم تعادل طولانی‌مدت بین فشار شدید تمرین و ناکافی بودن خواب، تغذیه و ریکاوری.",
      en: "Chronic performance decline, disturbed sleep, mood shifts, and elevated resting fatigue caused by prolonged high training stress combined with insufficient recovery and fueling.",
    },
    analogy: {
      fa: "مثل برداشتن مداوم از حساب بانکی بدون واریز پول؛ بدن تو حین تمرین رشد نمی‌کند، حین استراحت و خواب رشد می‌کند!",
      en: "Overdrawing your recovery bank account for months—fitness is built during rest, not just during sweat.",
    },
    inConversation: {
      fa: "«بیشتر وقت‌ها مشکل «بیش‌تمرینی» نیست بلکه «کم‌خوابی و کم‌خوری» (Under-recovery) است.»",
      en: "“Most burnout isn't just overtraining—it's chronic under-eating and under-sleeping.”",
    },
    related: ["HRV (Heart Rate Variability)", "Deload Week", "Periodization"],
  },

  /* ──────────────────────── Nutrition, Anti-Doping & Officiating (14) ──────────────────────── */
  {
    term: "Carb Loading",
    fa: "بارگیری کربوهیدرات",
    category: "nutrition-officiating",
    definition: {
      fa: "استراتژی علمی ۲۴ تا ۴۸ ساعت پیش از مسابقات استقامتی طولانی‌تر از ۹۰ دقیقه (مثل ماراتن و دوچرخه‌سواری جاده) برای مصرف کربوهیدرات بیشتر (۸–۱۰ گرم به ازای هر کیلو وزن) جهت پر کردن حداکثری مخازن گلیکوژن عضلات.",
      en: "A scientific 24–48 hour pre-race protocol before events over 90 minutes increasing carbohydrate intake (8–10 g/kg/day) alongside taper to super-saturate muscle glycogen stores.",
    },
    analogy: {
      fa: "پر کردن باک بنزین تا خرخره شب قبل از سفر جاده‌ایِ بی‌ایستگاه تا در کیلومتر ۳۲ به دیوار نخوری.",
      en: "Topping the fuel tank to the brim before a marathon so you don't bonk at mile 20.",
    },
    inConversation: {
      fa: "«بارگیری کربوهیدرات یعنی خوردن برنج، پاستا و نوشیدنی کربوهیدراتی کم‌فیبر در دو روز آخر، نه یک بشقاب پاستای سنگین شب قبل!»",
      en: "“True carb loading spans 48 hours of low-fiber carbs—not just one giant pasta dinner the night before.”",
    },
    related: ["Bonking", "Taper", "Electrolytes"],
  },
  {
    term: "Electrolytes",
    fa: "الکترولیت‌ها (سدیم، پتاسیم و منیزیم)",
    category: "nutrition-officiating",
    definition: {
      fa: "املاح معدنی باردار الکتریکی در خون و عرق (به‌ویژه سدیم) که تعادل آب سلولی، انتقال پیام‌های عصبی و انقباض منظم عضلات را کنترل می‌کنند؛ نوشیدن آب خالی در عرق‌ریزی شدید بدون سدیم می‌تواند خطرناک باشد.",
      en: "Electrically charged minerals (chiefly sodium, potassium, and magnesium) governing fluid balance, nerve firing, and muscle contraction—vital to replace during heavy sweating.",
    },
    analogy: {
      fa: "اگر آب «جاده» است، الکترولیت‌ها «سیم‌کشی برق» بدن‌اند که فرمان انقباض را بدون گرفتگی عضله به پاها می‌رسانند.",
      en: "Water hydrates the volume; sodium and electrolytes keep the electrical wiring and absorption working.",
    },
    inConversation: {
      fa: "«در گرمای تابستان هر لیتر عرق می‌تواند بیش از ۱۰۰۰ میلی‌گرم سدیم دفع کند؛ آب خالی کافی نیست.»",
      en: "“Heavy sweaters can lose over 1,000 mg of sodium per liter—plain water alone won't replace electrolytes.”",
    },
    related: ["Hydration (Sweat Rate)", "Carb Loading", "Bonking"],
  },
  {
    term: "Protein Synthesis (MPS)",
    fa: "سنتز پروتئین عضلانی",
    category: "nutrition-officiating",
    definition: {
      fa: "فرایند بیولوژیکی ترمیم و ساخت فیبرهای جدید عضلانی پس از تمرین مقاومتی که با دریافت کافی پروتئین باکیفیت (معمولاً ۱.۶ تا ۲.۲ گرم به ازای هر کیلو وزن بدن در روز) و اسیدآمینهٔ لوسین تحریک می‌شود.",
      en: "Muscle Protein Synthesis—the cellular process of repairing and building new muscle tissue after training, maximized by hitting daily protein targets (~1.6–2.2 g/kg) spaced across meals.",
    },
    analogy: {
      fa: "تمرین بدنسازی مثل فرستادن «نقشهٔ ساخت‌وساز» است و پروتئین مثل «آجر و سیمان»؛ بدون آجر، سازه‌ای بالا نمی‌رود.",
      en: "Training sends the blueprint to the construction site; dietary protein delivers the bricks.",
    },
    inConversation: {
      fa: "«برعکس افسانهٔ قدیمی «پنجرهٔ آنابولیک ۳۰ دقیقه‌ای»، مجموع پروتئین کل روز مهم‌ترین عامل سنتز پروتئین است.»",
      en: "“Total daily protein matters far more for MPS than panicking over a 30-minute post-workout window.”",
    },
    related: ["Hypertrophy", "Creatine Monohydrate", "Progressive Overload"],
  },
  {
    term: "Creatine Monohydrate",
    fa: "کراتین مونوهیدرات",
    category: "nutrition-officiating",
    definition: {
      fa: "پرمطالعه‌ترین، ایمن‌ترین و مؤثرترین مکمل مجاز ورزشی جهان که ذخایر فسفوکراتین عضلات (سیستم ATP-PC) را بالا می‌برد و توان انفجاری، ریکاوری بین ست‌ها و حجم عضلانی را به‌طور مستند بهبود می‌دهد.",
      en: "The most heavily researched, safe, and WADA-legal sports supplement—boosting intramuscular phosphocreatine to improve repeated sprint power, strength volume, and lean mass.",
    },
    analogy: {
      fa: "مثل اضافه کردن یک باتری کمکی ۵ ثانیه‌ای به هر ست سنگین تا تکرار هشتم را هم مثل تکرار ششم بزنی.",
      en: "Adding an extra couple of seconds to your nitro tank so you squeeze out one or two extra quality reps.",
    },
    inConversation: {
      fa: "«روزانه ۳ تا ۵ گرم کراتین مونوهیدرات ساده (بدون نیاز به نوع‌های گران‌قیمت) استاندارد طلایی پژوهش‌هاست.»",
      en: "“Plain creatine monohydrate at 3–5 grams daily remains the undisputed evidence-based gold standard.”",
    },
    related: ["ATP-PC System", "Protein Synthesis (MPS)", "WADA"],
  },
  {
    term: "Hydration (Sweat Rate)",
    fa: "هیدراتاسیون و نرخ تعریق",
    category: "nutrition-officiating",
    definition: {
      fa: "اندازه‌گیری میزان آب ازدست‌رفتهٔ بدن در هر ساعت تمرین (از طریق توزین پیش و پس از یک ساعت دویدن)؛ افت بیش از ۲ درصد وزن بدن به دلیل کم‌آبی، ضربان قلب را بالا برده و عملکرد هوازی و شناختی را افت می‌دهد.",
      en: "Measuring individual fluid loss per hour of exercise via pre/post weigh-ins—losing more than ~2% of bodyweight in sweat thickens blood, spikes heart rate, and impairs endurance and decision-making.",
    },
    analogy: {
      fa: "مثل رادیاتور خودرو در روز گرم: وقتی مایع خنک‌کننده کم می‌شود، موتور سریع داغ می‌کند و توانش افت می‌کند.",
      en: "Your body's cooling radiator—even mild dehydration makes the exact same pace feel brutally harder.",
    },
    inConversation: {
      fa: "«با وزن کردن قبل و بعد از یک ساعت دویدن فهمید نرخ تعریقش ۱.۲ لیتر در ساعت است.»",
      en: "“Pre- and post-run weigh-ins revealed a sweat rate of 1.2 liters per hour in summer heat.”",
    },
    related: ["Electrolytes", "Carb Loading", "Bonking"],
  },
  {
    term: "WADA",
    fa: "آژانس جهانی مبارزه با دوپینگ (وادا)",
    category: "nutrition-officiating",
    definition: {
      fa: "نهاد مستقل بین‌المللی (تأسیس ۱۹۹۹) که فهرست سالانهٔ مواد و روش‌های ممنوعه (Prohibited List)، کد جهانی مبارزه با دوپینگ و تست‌های سرزدهٔ خارج از مسابقه را در سراسر ورزش جهان مدیریت می‌کند.",
      en: "World Anti-Doping Agency—the global body governing the annual Prohibited List, out-of-competition drug testing, and the World Anti-Doping Code across Olympic and international sports.",
    },
    analogy: {
      fa: "مثل پلیس علمی و بی‌طرف ورزش جهان که سالانه فهرست قوانین را به‌روز می‌کند تا رقابت روی تلاش واقعی بماند نه دارو.",
      en: "Global sport's independent integrity referee keeping competition grounded in human effort rather than pharmacology.",
    },
    inConversation: {
      fa: "«ورزشکاران نخبه موظف‌اند هر فصل مکان دقیق خود را (Whereabouts) به وادا اعلام کنند تا هر صبح امکان تست سرزده باشد.»",
      en: "“Registered elite athletes file daily whereabouts with WADA for unannounced out-of-competition testing.”",
    },
    related: ["Biological Passport", "TUE (Therapeutic Use Exemption)", "Creatine Monohydrate"],
  },
  {
    term: "Biological Passport",
    fa: "گذرنامهٔ بیولوژیکی ورزشکار (ABP)",
    category: "nutrition-officiating",
    definition: {
      fa: "پایش طولی نشانگرهای خونی و هورمونی هر ورزشکار در طول ماه‌ها و سال‌ها؛ به‌جای اینکه فقط دنبال خودِ مادهٔ ممنوعه در ادرار بگردند، هر نوسان غیرطبیعی در هموگلوبین یا پروفایل استروئیدی را به‌عنوان اثر انگشت دوپینگ کشف می‌کند.",
      en: "Longitudinal tracking of an athlete's personal blood and steroid biomarkers over time—detecting indirect physiological footprints of doping (like EPO or blood transfusions) even after a substance leaves the body.",
    },
    analogy: {
      fa: "اگر دزد خودش فرار کرده اما ردپای گِلی روی فرش گذاشته، گذرنامهٔ بیولوژیکی همان ردپاهای خونی را ثبت و آشکار می‌کند.",
      en: "Catching the footprint rather than the intruder—flagging sudden unnatural blood shifts against your own baseline.",
    },
    inConversation: {
      fa: "«گذرنامهٔ بیولوژیکی دوپینگ خونی در دوچرخه‌سواری و دوومیدانی را بسیار سخت‌تر از گذشته کرده است.»",
      en: "“The Athlete Biological Passport transformed anti-doping by catching micro-dosing through baseline anomalies.”",
    },
    related: ["WADA", "TUE (Therapeutic Use Exemption)", "VO2 Max"],
    spotlight: "niche",
  },
  {
    term: "TUE (Therapeutic Use Exemption)",
    fa: "معافیت مصرف درمانی (TUE)",
    category: "nutrition-officiating",
    definition: {
      fa: "مجوز پزشکی سخت‌گیرانه و رسمی از وادا که تنها زمانی صادر می‌شود که یک ورزشکار برای بیماری واقعی (مثل دیابت نوع ۱ یا آسم شدید) ناچار به مصرف دارویی از فهرست ممنوعه باشد بدون اینکه برتری ورزشی اضافه ایجاد کند.",
      en: "Therapeutic Use Exemption—a strict medical clearance permitting an athlete with a documented condition (such as Type 1 diabetes or severe asthma) to take a necessary prohibited medication without gaining unfair enhancement.",
    },
    analogy: {
      fa: "مثل نسخهٔ پزشکی تأییدشده توسط هیئت سه پزشک مستقل که فقط فرد بیمار را به سطح عادی انسان سالم برمی‌گرداند، نه بالاتر.",
      en: "A rigorously audited medical pass designed strictly to restore normal health—never to boost performance above baseline.",
    },
    inConversation: {
      fa: "«ورزشکار پیش از مصرف هر اسپری آسم یا داروی نسخه‌ای باید وضعیت آن را بررسی و در صورت نیاز درخواست TUE ثبت کند.»",
      en: "“Athletes must verify every prescription against the Prohibited List and apply for a TUE well before competition.”",
    },
    related: ["WADA", "Biological Passport", "Fair Play / Sportsmanship"],
    spotlight: "niche",
  },
  {
    term: "VAR (Video Assistant Referee)",
    fa: "کمک‌داور ویدیویی (VAR)",
    category: "nutrition-officiating",
    definition: {
      fa: "تیم داوران مستقر در اتاق مانیتور در فوتبال که تنها در چهار موقعیت سرنوشت‌ساز (گل/آفساید، پنالتی، کارت قرمز مستقیم و اشتباه هویت بازیکن) در صورت «خطای آشکار و واضح» به داور زمین هشدار می‌دهند.",
      en: "Football's video review officiating team permitted to intervene ONLY for 'clear and obvious errors' in four match-changing areas: goals/offsides, penalties, direct red cards, and mistaken identity.",
    },
    analogy: {
      fa: "قرار نیست VAR هر خطای کوچک وسط زمین را سوت بزند؛ مثل ترمز اضطراری برای اصلاح اشتباهات بزرگ و سرنوشت‌ساز است.",
      en: "A high-bar safety net for game-changing calls—not a microscope for every minor midfield tug.",
    },
    inConversation: {
      fa: "«تکنولوژی آفساید نیمه‌خودکار (SAOT) زمان بررسی صحنه‌های آفساید در VAR را به کمتر از ۳۰ ثانیه رساند.»",
      en: "“Semi-automated offside technology slashed VAR offside check times down to under 30 seconds.”",
    },
    related: ["Hawk-Eye", "Photo Finish", "Offside Trap"],
  },
  {
    term: "Hawk-Eye",
    fa: "چشم شاهین (هاک‌آی)",
    category: "nutrition-officiating",
    definition: {
      fa: "سیستم رهگیری نوری با ۱۰+ دوربین فوق‌سریع که مسیر سه‌بعدی توپ را با دقت چند میلی‌متر در تنیس (خطوط زمین)، کریکت (LBW)، والیبال و تکنولوژی خط دروازهٔ فوتبال بازسازی می‌کند.",
      en: "A multi-camera high-speed optical tracking system reconstructing 3D ball trajectories to millimeter accuracy—powering line calls in tennis, LBW reviews in cricket, and goal-line tech in football.",
    },
    analogy: {
      fa: "ده چشم با سرعت هزار فریم در ثانیه که مسیر توپ را دقیق‌تر از چشم انسان مثلث‌بندی می‌کنند.",
      en: "Ten ultra-high-speed eyes triangulating whether a 200 km/h serve kissed the outer millimeter of white paint.",
    },
    inConversation: {
      fa: "«در گرنداسلم‌های مدرن، Hawk-Eye Live کاملاً جایگزین داوران خط شده و در کسری از ثانیه فریاد Out می‌زند.»",
      en: "“Electronic Hawk-Eye Live now handles every line call instantly without human line judges.”",
    },
    related: ["VAR (Video Assistant Referee)", "Photo Finish", "Ace"],
  },
  {
    term: "Photo Finish",
    fa: "فتوفینیش (دوربین خط پایان)",
    category: "nutrition-officiating",
    definition: {
      fa: "دوربین اسکن‌خطی فوق‌سریع (تا ۱۰٬۰۰۰ خط تصویر در ثانیه) دقیقاً هم‌راستای خط پایان در دوومیدانی، دوچرخه‌سواری و قایقرانی که تفاوت میان نفر اول و دوم را تا یک‌هزارم ثانیه ثبت می‌کند؛ در دویدن ملاک عبور «تنه» (Torso) است نه سر یا دست!",
      en: "A slit-scan line camera capturing up to 10,000 vertical slices per second right along the finish line in track and cycling; in sprinting, the athlete's TORSO—not head, arms, or foot—decides the winner.",
    },
    analogy: {
      fa: "برعکس عکس عادی، فتوفینیش فیلمی از «زمان» روی یک خط یک‌میلی‌متری است — به همین دلیل دوندگان خط آخر سینه را جلو می‌دهند (Dip).",
      en: "A photograph of time itself along a one-millimeter strip—explaining why sprinters lunge chest-first at the tape.",
    },
    inConversation: {
      fa: "«در فینال ۱۰۰ متر المپیک پاریس ۲۰۲۴، طلا و نقره در فتوفینیش فقط با ۵ هزارم ثانیه (۰.۰۰۵s) جدا شدند.»",
      en: "“The Paris 2024 men's 100m photo finish separated gold and silver by just 0.005 seconds based on torso alignment.”",
    },
    related: ["Hawk-Eye", "VAR (Video Assistant Referee)", "Luge"],
  },
  {
    term: "Red Card / Yellow Card",
    fa: "کارت زرد و کارت قرمز (نظام انضباطی)",
    category: "nutrition-officiating",
    definition: {
      fa: "نظام زبان بصری جهانی داوری (ابداع کن آستون انگلیسی با الهام از چراغ راهنمایی در جام جهانی ۱۹۷۰): کارت زرد به معنی اخطار جدی و کارت قرمز (یا دو کارت زرد) به معنی اخراج فوری از زمین بدون جایگزین در فوتبال است.",
      en: "Sport's universal traffic-light disciplinary language (invented by referee Ken Aston for the 1970 World Cup): yellow warns of cautionable conduct; red (or two yellows) ejects the player immediately.",
    },
    analogy: {
      fa: "مثل چراغ راهنمایی خیابان که حتی وقتی داور و بازیکن زبان هم را نمی‌فهمند، پیامش در ۰.۱ ثانیه در سراسر دنیا روشن است.",
      en: "A wordless traffic-light system designed so players and fans of any language understand discipline instantly.",
    },
    inConversation: {
      fa: "«در شمشیربازی کارت زرد اخطار، کارت قرمز یک امتیاز جریمه و کارت سیاه به معنی اخراج کامل از تورنمنت است.»",
      en: "“While football uses yellow and red, fencing adds a black card for full tournament expulsion.”",
    },
    related: ["VAR (Video Assistant Referee)", "Exclusion Foul", "Fair Play / Sportsmanship"],
  },
  {
    term: "Fair Play / Sportsmanship",
    fa: "بازی جوانمردانه (فیرپلی)",
    category: "nutrition-officiating",
    definition: {
      fa: "اصل اخلاقی بنیادین ورزش: احترام به قوانین، داور، حریف و هم‌تیمی، پذیرش محترمانهٔ شکست و پیروزی، و پرهیز از تقلب و فریب — حتی زمانی که داور صحنه را ندیده است.",
      en: "Sport's ethical bedrock: honoring rules, officials, teammates, and opponents with grace in victory or defeat—even when nobody is watching.",
    },
    analogy: {
      fa: "بدون بازی جوانمردانه، ورزش فقط نمایشی پوچ از برنده شدن به هر قیمت است؛ روح ورزش دقیقاً در احترام متقابل معنا می‌گیرد.",
      en: "The unwritten contract that makes competition meaningful—exemplified by Pierre de Coubertin medals and Spirit of the Game.",
    },
    inConversation: {
      fa: "«در تنیس و آلتیمیت فریزبی، بازیکنان بارها امتیاز به ضرر خودشان را داوطلبانه به حریف برگردانده‌اند.»",
      en: "“True sportsmanship shines when athletes concede a point or help up an injured rival mid-race.”",
    },
    related: ["Ultimate Frisbee (Spirit of the Game)", "WADA", "Red Card / Yellow Card"],
  },
  {
    term: "Seeded Bracket",
    fa: "جدول سیدبندی‌شده (حذفی)",
    category: "nutrition-officiating",
    definition: {
      fa: "چیدمان هوشمندانهٔ جدول مسابقات حذفی (مثل تنیس و المپیک) بر اساس رنکینگ جهانی تا بهترین تیم‌ها یا بازیکنان (سید ۱ و ۲) در دورهای اول به هم نخورند و در صورت پیروزی تا فینال از هم جدا بمانند.",
      en: "Arranging a knockout tournament bracket by world ranking so top contenders (#1 and #2 seeds) sit on opposite halves and can only meet in the final.",
    },
    analogy: {
      fa: "مثل چیدن درخت تورنمنت طوری که فینال واقعی در روز آخر برگزار شود نه در دور اول!",
      en: "Preventing a blockbuster final from happening in round one so the climax builds naturally to championship day.",
    },
    inConversation: {
      fa: "«چون سید شماره ۱ و سید شماره ۴ در یک نیمهٔ جدول افتادند، نیمه‌نهایی حکم فینال زودرس را دارد.»",
      en: "“With the #1 and #4 seeds landing in the top half, the semifinal feels like an early final.”",
    },
    related: ["Elo Rating", "Handicap", "Tiebreak"],
  },
];
