import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 3/8: Power Electronics, Motors & Batteries (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const powerMotorsBatteriesQuestions: InterviewField = {
  slug: "power-electronics-motors-batteries",
  title: {
    fa: "الکترونیک قدرت، موتورها و سیستم‌های باتری",
    en: "Power Electronics, Motors & Battery Systems",
  },
  description: {
    fa: "از LDO و مبدل‌های Buck/Boost و PWM تا پل H، موتورهای BLDC و استپر، نرخ C، سیستم BMS و ایمنی حرارتی باتری.",
    en: "From LDOs, Buck/Boost converters, and PWM to H-bridges, BLDC/stepper motors, C-rates, BMS, and thermal runaway prevention.",
  },
  icon: "battery-charging",
  accent: "lime",
  questions: [
    {
      id: "eng-pm-01",
      difficulty: "junior",
      tags: ["LDO", "Buck Converter", "Efficiency"],
      question: {
        fa: "تفاوت «رگولاتور خطی (LDO)» و «مبدل کاهندهٔ سوئیچینگ (Buck Converter)» چیست و چه زمانی کدام را انتخاب کنیم؟",
        en: "What separates a Linear Regulator (LDO) from a switching Buck Converter, and when should you pick each?",
      },
      quickAnswer: {
        fa: "LDO ولتاژ اضافی را مستقیماً به گرما تبدیل می‌کند (تلفات = (Vin − Vout) × I)؛ ارزان، کوچک و بسیار کم‌نویز است. مبدل Buck با سوئیچ سریع و سلف، انرژی را با راندمان ۸۵ تا ۹۵٪ پایین می‌آورد؛ پس هرجا اختلاف ولتاژ یا جریان زیاد باشد (مثلاً ۱۲V به ۳.۳V در ۱ آمپر) Buck ضروری است.",
        en: "An LDO burns excess voltage directly as heat ((Vin − Vout) × I)—cheap, tiny, and ultra-quiet. A Buck converter switches rapidly through an inductor at 85–95% efficiency, making it essential whenever voltage drop or load current is high.",
      },
      steps: [
        {
          title: { fa: "محاسبهٔ سریع گرمای LDO", en: "Quick LDO heat check" },
          detail: {
            fa: "تبدیل ۱۲V به ۳.۳V در جریان ۱ آمپر با LDO برابر ۸.۷ وات گرما تولید می‌کند (قطعه می‌سوزد!)، در حالی که با Buck کمتر از ۰.۴ وات تلف می‌شود.",
            en: "Dropping 12 V to 3.3 V at 1 A wastes 8.7 W in an LDO (instant overheat), versus under 0.4 W in a 90%-efficient Buck.",
          },
        },
        {
          title: { fa: "ترکیب طلایی در سیستم‌های دقیق", en: "The golden hybrid architecture" },
          detail: {
            fa: "در بسیاری از بردها ابتدا Buck ولتاژ را با راندمان بالا به ۳.۶ ولت می‌آورد و سپس یک LDO کم‌نویز آن را برای بخش آنالوگ یا RF به ۳.۳ ولت تمیز تبدیل می‌کند.",
            en: "Many boards step down efficiently with a Buck to 3.6 V, then follow with a quiet LDO to feed clean 3.3 V to analog or RF stages.",
          },
        },
      ],
      followUps: [
        { fa: "معنای «Dropout Voltage» در یک LDO چیست و چه تأثیری روی حداقل ولتاژ باتری دارد؟", en: "What is an LDO's dropout voltage, and how does it determine usable battery runtime?" },
      ],
      vocab: ["Linear Regulator (LDO)", "Buck Converter", "Inductor", "Electrical Power (Watt)"],
    },
    {
      id: "eng-pm-02",
      difficulty: "junior",
      tags: ["PWM", "Duty Cycle", "Motor Control"],
      question: {
        fa: "«PWM (مدولاسیون پهنای پالس)» چطور با یک خروجی تمام‌دیجیتال (فقط ۰ و ۵ ولت) سرعت موتور یا نور LED را پیوسته تنظیم می‌کند؟",
        en: "How does Pulse-Width Modulation (PWM) smoothly control LED brightness or motor speed using only digital ON/OFF states?",
      },
      quickAnswer: {
        fa: "PWM ولتاژ را صدها یا هزاران بار در ثانیه کاملاً روشن و کاملاً خاموش می‌کند. نسبت زمان روشن بودن به کل دوره (Duty Cycle) توان میانگین را تعیین می‌کند؛ چون چشم انسان و اینرسی موتور تغییرات سریع را میانگین می‌گیرند، حرکتی نرم با کمترین تلفات گرمایی در ترانزیستور به دست می‌آید.",
        en: "PWM switches fully ON and fully OFF hundreds or thousands of times per second. The ON-time percentage (Duty Cycle) sets average power; because eyes and motor inertia average fast pulses, you get smooth control with minimal transistor heat.",
      },
      steps: [
        {
          title: { fa: "چرا مقاومت متغیر نه؟", en: "Why not just use a variable resistor?" },
          detail: {
            fa: "در روش خطی، ترانزیستور نیمه‌باز مثل مقاومت داغ می‌شود؛ در PWM ترانزیستور یا کاملاً خاموش است (جریان صفر) یا کاملاً روشن (ولتاژ دو سرش نزدیک صفر).",
            en: "Linear throttling dissipates wasted power as heat; PWM keeps the MOSFET either fully OFF (zero current) or fully ON (tiny voltage drop).",
          },
        },
        {
          title: { fa: "انتخاب فرکانس PWM مناسب", en: "Choosing the right PWM frequency" },
          detail: {
            fa: "برای LED بالای ۵۰۰ هرتز تا چشم سوسو نبیند؛ برای موتور DC معمولاً بالای ۲۰ کیلوهرتز تا سیم‌پیچ موتور صدای سوت آزاردهندهٔ قابل شنیدن تولید نکند.",
            en: "Use >500 Hz for flicker-free LEDs, and >20 kHz for DC motors so windings stay above human hearing and don't whine.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه یک فیلتر RC ساده می‌تواند سیگنال PWM میکروکنترلر را به یک ولتاژ آنالوگ (شبه-DAC) تبدیل کند؟", en: "How can a simple RC low-pass filter turn a microcontroller's PWM output into an analog voltage?" },
      ],
      visual: "pwm-duty-cycle-signals",
      vocab: ["PWM (Pulse-Width Modulation)", "MOSFET", "Brushed DC Motor", "RC Time Constant"],
    },
    {
      id: "eng-pm-03",
      difficulty: "junior",
      tags: ["H-Bridge", "DC Motor", "Direction"],
      question: {
        fa: "مدار «پل H (H-Bridge)» چطور جهت چرخش موتور DC را معکوس می‌کند و خطر «Shoot-Through» در آن چیست؟",
        en: "How does an H-Bridge reverse a DC motor's direction, and what is the 'shoot-through' hazard?",
      },
      quickAnswer: {
        fa: "پل H از چهار کلید ترانزیستوری در دو بازوی چپ و راست تشکیل شده که موتور بین آن‌ها قرار دارد. با بستن کلیدهای قطری (بالا-چپ و پایین-راست) جریان از چپ به راست می‌رود و با قطری معکوس جهت چرخش برعکس می‌شود. اگر دو کلید یک سمت هم‌زمان روشن شوند، اتصال کوتاه مستقیم بین VCC و GND (Shoot-Through) رخ می‌دهد.",
        en: "An H-Bridge places four switches around the motor in an 'H' layout; closing opposite diagonal pairs reverses current and spin direction. Turning on both top and bottom switches on the same side simultaneously creates a destructive VCC-to-GND short called shoot-through.",
      },
      steps: [
        {
          title: { fa: "زمان مرده (Dead Time)", en: "Insert Dead Time between transitions" },
          detail: {
            fa: "چون ماسفت‌ها چند ده نانوثانیه طول می‌کشد تا خاموش شوند، کنترلرها هنگام تغییر جهت یک مکث کوتاه (Dead Time) می‌دهند تا هر دو کلید یک بازو هم‌زمان روشن نشوند.",
            en: "Because MOSFETs take tens of nanoseconds to turn off, motor drivers insert a brief dead-time pause before turning the complementary switch on.",
          },
        },
        {
          title: { fa: "ترمز الکتریکی (Dynamic Braking)", en: "Dynamic braking mode" },
          detail: {
            fa: "اگر هر دو کلید پایینی را هم‌زمان روشن کنیم، دو سر موتور به هم وصل می‌شود و جریان Back-EMF موتور را خیلی سریع متوقف می‌کند.",
            en: "Closing both low-side switches shorts the motor terminals together, using its own back-EMF to brake rapidly.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در تراشه‌های قدیمی مثل L298N افت ولتاژ حدود ۲ ولت است ولی درایورهای مدرن ماسفتی (مثل DRV8871) بسیار خنک‌ترند؟", en: "Why does the classic BJT-based L298N lose ~2 V as heat compared to modern MOSFET drivers?" },
      ],
      vocab: ["H-Bridge", "Brushed DC Motor", "MOSFET", "Back-EMF"],
    },
    {
      id: "eng-pm-04",
      difficulty: "junior",
      tags: ["Battery", "mAh", "Wh", "C-Rate"],
      question: {
        fa: "تفاوت «میلی‌آمپرساعت (mAh)» با «وات‌ساعت (Wh)» چیست و چرا نرخ «C-Rate» برای پهپاد و ابزار شارژی حیاتی است؟",
        en: "Why is Watt-hours (Wh) more universal than mAh for battery energy, and what does C-Rate tell you?",
      },
      quickAnswer: {
        fa: "mAh فقط ظرفیت بار است و بدون دانستن ولتاژ، انرژی واقعی را نشان نمی‌دهد؛ انرژی واقعی برابر Wh = (mAh / 1000) × V است. C-Rate حداکثر سرعت امن شارژ یا دشارژ نسبت به ظرفیت است: یک باتری ۲Ah با نرخ ۲۰C می‌تواند تا ۴۰ آمپر لحظه‌ای به موتور پهپاد برساند.",
        en: "mAh only measures charge—true stored energy is Wh = (mAh / 1000) × V. C-Rate defines safe discharge/charge speed relative to capacity: a 2 Ah pack rated at 20C can safely deliver 40 A bursts to drone motors.",
      },
      steps: [
        {
          title: { fa: "قانون ۱۰۰ وات‌ساعت در پروازها", en: "Why airlines specify 100 Wh, not mAh" },
          detail: {
            fa: "یک پاوربانک ۲۰,۰۰۰ میلی‌آمپرساعت در ۳.۷ ولت ۷۴Wh است، ولی همان ۲۰,۰۰۰mAh در ۱۲ ولت ۲۴۰Wh انرژی دارد؛ به همین دلیل قوانین ایمنی همیشه بر حسب Wh بیان می‌شوند.",
            en: "A 20,000 mAh cell at 3.7 V holds 74 Wh, whereas 20,000 mAh at 12 V holds 240 Wh—which is why aviation limits use Wh.",
          },
        },
        {
          title: { fa: "افت ولتاژ زیر بار سنگین", en: "Voltage sag under high C-rate" },
          detail: {
            fa: "کشیدن جریان بالاتر از C-Rate مجاز، باعث افت شدید ولتاژ روی مقاومت داخلی باتری، داغ شدن سلول و کاهش سریع عمر چرخه‌ای آن می‌شود.",
            en: "Exceeding rated C-rate causes severe voltage sag across internal resistance, rapid heating, and permanent capacity fade.",
          },
        },
      ],
      followUps: [
        { fa: "شارژر سریع ۲C در مقایسه با شارژ ۰.۵C چه اثری روی طول عمر باتری لیتیومی می‌گذارد؟", en: "How does 2C fast charging affect lithium-ion cycle life compared to 0.5C charging?" },
      ],
      vocab: ["Battery Capacity (mAh / Wh)", "C-Rate", "Electrical Power (Watt)", "Li-Ion vs LiFePO4"],
    },
    {
      id: "eng-pm-05",
      difficulty: "junior",
      tags: ["Motors", "BLDC", "Stepper", "Servo"],
      question: {
        fa: "تفاوت کاربردی موتورهای «DC جاروبک‌دار»، «BLDC (براشلس)»، «استپر» و «سروو» در پروژه‌های مهندسی چیست؟",
        en: "When should an engineer pick a Brushed DC, BLDC, Stepper, or Servo motor?",
      },
      quickAnswer: {
        fa: "DC جاروبک‌دار ارزان و ساده است اما جاروبک‌هایش فرسوده می‌شوند. BLDC با کنترلر الکترونیکی راندمان، توان‌به‌وزن و عمر عالی دارد (پهپاد، خودرو برقی). استپر در گام‌های دقیق (مثلاً ۱.۸ درجه) برای چاپگر سه‌بعدی حرکت می‌کند، و سروو با انکودر و کنترلر داخلی به زاویه یا موقعیت دقیق فرمان‌برداری می‌کند.",
        en: "Brushed DC is cheap and simple but brushes wear out. BLDC uses electronic commutation for top efficiency and power-to-weight (drones, EVs). Steppers move in discrete angular steps (3D printers), while servos combine motor + feedback sensor for closed-loop positioning.",
      },
      steps: [
        {
          title: { fa: "چرا پرینتر سه‌بعدی استپر دارد؟", en: "Why 3D printers love steppers" },
          detail: {
            fa: "استپر در حالت حلقه-باز بدون سنسور اضافی موقعیت بسیار دقیق و گشتاور نگه‌دارندهٔ بالا در سرعت پایین می‌دهد—تا وقتی که زیر بار بیش‌ازحد گام گم (Skip Step) نکند.",
            en: "Steppers deliver high low-speed torque and precise open-loop positioning—so long as load doesn't exceed torque and cause skipped steps.",
          },
        },
        {
          title: { fa: "تفاوت سرووی سرگرمی و سرووی صنعتی", en: "Hobby RC servo vs. industrial servo" },
          detail: {
            fa: "سرووی سرگرمی محدود به ۱۸۰ درجه با پتانسیومتر ساده است، ولی سرووموتور صنعتی در بازوهای رباتیک چرخش پیوسته با انکودر چندده‌هزار پالسی و حلقهٔ PID سریع دارد.",
            en: "RC servos span ~180° with a potentiometer, whereas industrial servos spin continuously with high-resolution encoders and fast PID drives.",
          },
        },
      ],
      followUps: [
        { fa: "میکرواستپینگ (Microstepping) در درایور استپر چطور حرکت را نرم‌تر می‌کند اما چه اثری روی گشتاور گامی دارد؟", en: "How does microstepping smooth stepper motion, and what happens to incremental step torque?" },
      ],
      vocab: ["Brushed DC Motor", "Brushless DC Motor (BLDC)", "Stepper Motor", "Servo Motor"],
    },
    {
      id: "eng-pm-06",
      difficulty: "mid",
      tags: ["Back-EMF", "Stall Current", "Motors"],
      question: {
        fa: "«نیروی ضدمحرکه (Back-EMF)» چیست و چرا جریان لحظهٔ راه‌اندازی یا قفل شدن موتور (Stall Current) چندین برابر جریان عادی است؟",
        en: "What is Back-EMF, and why is a motor's startup or stall current many times higher than its free-running current?",
      },
      quickAnswer: {
        fa: "هر موتور در حال چرخش هم‌زمان مثل یک ژنراتور عمل کرده و ولتاژی مخالف منبع تغذیه (Back-EMF) می‌سازد که متناسب با سرعت چرخش است. وقتی محور موتور قفل یا در لحظهٔ شروع ساکن باشد، Back-EMF صفر است و کل ولتاژ منبع فقط به مقاومت بسیار کوچک سیم‌پیچ می‌افتد و جریان عظیم Stall جاری می‌شود.",
        en: "A spinning motor simultaneously acts as a generator producing Back-EMF proportional to speed, opposing the supply voltage. At startup or mechanical stall, speed and Back-EMF are zero, so full voltage hits tiny winding resistance and drives huge stall current.",
      },
      steps: [
        {
          title: { fa: "معادلهٔ جریان موتور", en: "Motor current equation" },
          detail: {
            fa: "I = (Vsupply − Vbemf) / Rwinding؛ بنابراین هرچه بار مکانیکی سرعت را کم کند، Back-EMF کمتر شده و موتور خودکار جریان و گشتاور بیشتری می‌کشد.",
            en: "I = (Vsupply − Vbemf) / Rwinding; when mechanical load slows the rotor, Back-EMF drops and the motor automatically draws more current and torque.",
          },
        },
        {
          title: { fa: "کاربرد در کنترلر BLDC بدون سنسور", en: "Sensorless BLDC commutation" },
          detail: {
            fa: "کنترلرهای ESC پهپاد با اندازه‌گیری عبور از صفر Back-EMF روی فاز آزاد، موقعیت روتور را بدون نیاز به سنسور اثر هال تشخیص می‌دهند.",
            en: "Drone ESCs read zero-crossings of Back-EMF on the unpowered phase to track rotor position without Hall-effect sensors.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه یک مدار راه‌انداز نرم (Soft-Start) یا محدودکنندهٔ جریان از آسیب دیدن درایور هنگام استارت موتور جلوگیری می‌کند؟", en: "How does PWM soft-start or current limiting protect motor drivers during startup?" },
      ],
      vocab: ["Back-EMF", "Brushed DC Motor", "Brushless DC Motor (BLDC)", "Hall-Effect Sensor"],
    },
    {
      id: "eng-pm-07",
      difficulty: "mid",
      tags: ["BMS", "Cell Balancing", "Lithium Battery"],
      question: {
        fa: "«سیستم مدیریت باتری (BMS)» دقیقاً چه وظایفی بر عهده دارد و چرا در پک‌های چندسلولی (مثل 4S) «بالانس سلول‌ها» ضروری است؟",
        en: "What core protections does a Battery Management System (BMS) provide, and why is cell balancing mandatory in multi-series packs?",
      },
      quickAnswer: {
        fa: "BMS از شارژ بیش‌ازحد (بالای ۴.۲V)، دشارژ عمیق (زیر ~۲.۸V)، اتصال کوتاه، جریان بیش‌ازحد و دمای خطرناک جلوگیری می‌کند. در پک‌های سری، اختلاف ریز ظرفیت سلول‌ها باعث می‌شود یک سلول زودتر پر یا خالی شود؛ بالانس کردن ولتاژ همهٔ سلول‌ها را برابر نگه می‌دارد تا هم ظرفیت پک حفظ شود و هم سلولی اورشارژ نگردد.",
        en: "A BMS guards against overcharge (>4.2 V), over-discharge (<~2.8 V), overcurrent, shorts, and extreme temperatures. In series packs, slight cell variations cause one cell to hit limits early; balancing equalizes cell voltages to maximize capacity and prevent dangerous overcharge.",
      },
      steps: [
        {
          title: { fa: "بالانس غیرفعال در برابر فعال", en: "Passive vs. active balancing" },
          detail: {
            fa: "بالانس غیرفعال (ارزان و رایج) انرژی اضافهٔ سلول پرتر را روی مقاومت به گرما تبدیل می‌کند؛ بالانس فعال انرژی را با مبدل به سلول ضعیف‌تر منتقل می‌کند.",
            en: "Passive balancing bleeds excess charge from high cells through resistors as heat; active balancing shuttles energy to lower cells.",
          },
        },
        {
          title: { fa: "اندازه‌گیری دما با ترمیستور NTC", en: "NTC thermistor temperature gating" },
          detail: {
            fa: "شارژ کردن باتری لیتیومی زیر صفر درجهٔ سانتی‌گراد باعث رسوب فلز لیتیوم (Lithium Plating) و اتصال کوتاه داخلی می‌شود؛ BMS خوب شارژ در سرما را قطع می‌کند.",
            en: "Charging Li-Ion below 0 °C causes metallic lithium plating and internal shorts; a proper BMS blocks freezing-temperature charge.",
          },
        },
      ],
      followUps: [
        { fa: "چطور BMS درصد شارژ باقی‌مانده (State of Charge / SoC) را با ترکیب ولتاژ و شمارش کولن (Coulomb Counting) تخمین می‌زند؟", en: "How does a fuel-gauge IC combine voltage lookup with Coulomb counting to estimate State of Charge?" },
      ],
      vocab: ["BMS (Battery Management System)", "Li-Ion vs LiFePO4", "Thermocouple vs Thermistor", "Thermal Runaway"],
    },
    {
      id: "eng-pm-08",
      difficulty: "mid",
      tags: ["Li-Ion", "LiFePO4", "Chemistry"],
      question: {
        fa: "تفاوت مهندسی باتری «لیتیوم-یون NMC» با «لیتیوم آهن فسفات (LiFePO4)» چیست و هرکدام برای چه محصولی مناسب‌ترند؟",
        en: "How do Li-Ion (NMC) and LiFePO4 battery chemistries trade off energy density, safety, and cycle life?",
      },
      quickAnswer: {
        fa: "NMC چگالی انرژی بسیار بالایی دارد (سبک‌تر و کوچک‌تر برای گوشی، لپ‌تاپ و پهپاد)، اما عمر حدود ۵۰۰ تا ۱۰۰۰ چرخه و آستانهٔ فرار حرارتی پایین‌تری دارد. LiFePO4 حدود ۳۰٪ سنگین‌تر است ولی پایداری شیمیایی فوق‌العاده، ایمنی بسیار بالا در برابر آتش‌سوزی و عمر ۳۰۰۰ تا ۶۰۰۰ چرخه (عالی برای ذخیرهٔ خورشیدی و خودروی اقتصادی) دارد.",
        en: "NMC packs top energy density (lighter for phones, drones, long-range EVs) with ~500–1,000 cycles and lower thermal runaway onset. LiFePO4 is ~30% heavier but offers exceptional thermal stability, far lower fire risk, and 3,000–6,000+ cycles (ideal for solar storage and EVs).",
      },
      steps: [
        {
          title: { fa: "اختلاف ولتاژ نامی", en: "Nominal voltage differences" },
          detail: {
            fa: "ولتاژ نامی NMC برابر ۳.۶–۳.۷V (حداکثر ۴.۲V) است، اما LiFePO4 برابر ۳.۲V (حداکثر ۳.۶۵V) است؛ بنابراین هیچ‌گاه نباید شارژر NMC را به LiFePO4 وصل کرد!",
            en: "NMC sits at 3.6–3.7 V nominal (4.2 V max) while LiFePO4 is 3.2 V nominal (3.65 V max)—never use an NMC charger on LiFePO4.",
          },
        },
        {
          title: { fa: "منحنی تخلیهٔ بسیار تخت LiFePO4", en: "Flat discharge curve of LiFePO4" },
          detail: {
            fa: "ولتاژ LiFePO4 از ۲۰٪ تا ۸۰٪ شارژ تقریباً ثابت می‌ماند، که تخمین درصد شارژ صرفاً از روی ولتاژ را سخت و استفاده از Coulomb Counter را ضروری می‌کند.",
            en: "LiFePO4 holds a nearly flat voltage from 20% to 80% SoC, making Coulomb counting essential for accurate battery percentages.",
          },
        },
      ],
      followUps: [
        { fa: "چرا پک ۴ سلول LiFePO4 (۱۲.۸ ولت) جایگزین مستقیمی برای باتری‌های اسید-سربی ۱۲ ولتی شده است؟", en: "Why is a 4S LiFePO4 pack (12.8 V) such a clean drop-in upgrade for 12 V lead-acid batteries?" },
      ],
      vocab: ["Li-Ion vs LiFePO4", "BMS (Battery Management System)", "Thermal Runaway", "Battery Capacity (mAh / Wh)"],
    },
    {
      id: "eng-pm-09",
      difficulty: "mid",
      tags: ["Boost Converter", "Buck-Boost", "Power"],
      question: {
        fa: "«مبدل افزاینده (Boost Converter)» چگونه ولتاژ را بالا می‌برد و چه زمانی برای یک دستگاه باتری‌خور به «Buck-Boost» نیاز است؟",
        en: "How does a Boost Converter step voltage up, and when does a battery-powered product require a Buck-Boost topology?",
      },
      quickAnswer: {
        fa: "در Boost، کلید ابتدا جریان را در سلف ذخیره می‌کند و هنگام باز شدن کلید، ولتاژ القایی سلف با منبع جمع شده و از طریق دیود خازن خروجی را به ولتاژ بالاتری شارژ می‌کند. وقتی ولتاژ باتری لیتیومی از ۴.۲V تا ۳.۰V افت کند و سیستم دقیقاً ۳.۳V بخواهد، یک مبدل Buck-Boost در هر دو حالت بالا و پایین بودن ورودی خروجی را ثابت نگه می‌دارد.",
        en: "A Boost converter energizes an inductor when its switch closes, then adds the inductor's flyback voltage to Vin when opening to charge the output higher. When a Li-Ion cell sweeps from 4.2 V down to 3.0 V around a 3.3 V rail, a Buck-Boost regulates smoothly across the crossover.",
      },
      steps: [
        {
          title: { fa: "قانون بقای توان را فراموش نکن", en: "Conservation of power always holds" },
          detail: {
            fa: "مبدل Boost انرژی خلق نمی‌کند؛ اگر ولتاژ ۳.۷V را به ۷.۴V (دو برابر) برسانید، جریان ورودی از باتری بیش از دو برابر جریان خروجی خواهد بود.",
            en: "Boosting 3.7 V to 7.4 V (2× voltage) draws more than 2× the output current from the battery once efficiency is factored in.",
          },
        },
        {
          title: { fa: "خطر اتصال مستقیم در Boost هنگام خاموشی", en: "Boost pass-through path when disabled" },
          detail: {
            fa: "در Boost ساده، حتی وقتی کلید خاموش است مسیر سلف-دیود ولتاژ ورودی را به خروجی می‌رساند؛ مبدل‌های True-Disconnect این نشتی را قطع می‌کنند.",
            en: "A basic Boost topology still passes Vin through its inductor and diode when disabled unless it includes true-disconnect switching.",
          },
        },
      ],
      followUps: [
        { fa: "چرا حلقهٔ جریان سوئیچینگ در Layout مبدل Buck/Boost باید تا حد ممکن کوچک باشد؟", en: "Why must the hot switching current loop in a Buck or Boost PCB layout be minimized?" },
      ],
      vocab: ["Boost Converter", "Buck Converter", "Inductor", "Diode"],
    },
    {
      id: "eng-pm-10",
      difficulty: "mid",
      tags: ["Fuse", "Circuit Breaker", "Protection"],
      question: {
        fa: "تفاوت «فیوز معمولی»، «فیوز خودترمیم PTC» و «کلید مینیاتوری (Breaker)» چیست و فیوز دقیقاً از چه چیزی محافظت می‌کند؟",
        en: "How do glass/SMD fuses, resettable PTC polyfuses, and circuit breakers differ, and what does a fuse really protect?",
      },
      quickAnswer: {
        fa: "فیوز اساساً برای جلوگیری از آتش‌سوزی سیم‌ها و برد هنگام خطای شدید است (معمولاً برای نجات ترانزیستورهای حساس به اندازهٔ کافی سریع نیست!). فیوز ذوب‌شونده سریع و قطعی عمل می‌کند، فیوز PTC با گرم شدن مقاومتش بالا می‌رود و پس از سرد شدن برمی‌گردد، و کلید مینیاتوری هم اضافه-بار حرارتی و هم اتصال کوتاه مغناطیسی را قطع می‌کند.",
        en: "A fuse primarily prevents wires and PCBs from catching fire during faults (rarely fast enough to save delicate silicon). One-shot fuses blow cleanly, PTC polyfuses trip to high resistance and self-reset after cooling, and breakers combine thermal overload with instant magnetic short-circuit trips.",
      },
      steps: [
        {
          title: { fa: "فیوز تندکار در برابر کندکار (Slow-Blow)", en: "Fast-acting vs. slow-blow fuses" },
          detail: {
            fa: "موتورها و خازن‌های ورودی بزرگ در لحظهٔ روشن شدن جریان هجومی (Inrush) کوتاه دارند؛ فیوز Slow-Blow این لحظه را تحمل می‌کند ولی در خطای مداوم قطع می‌شود.",
            en: "Motors and large input caps draw brief inrush surges; slow-blow fuses ride through startup while still tripping on sustained faults.",
          },
        },
        {
          title: { fa: "رتبهٔ ولتاژ DC فیوز مهم است", en: "DC voltage rating matters" },
          detail: {
            fa: "قطع کردن قوس الکتریکی در DC خیلی سخت‌تر از AC (که ۱۰۰ بار در ثانیه از صفر رد می‌شود) است؛ فیوز ۲۵۰V AC لزوماً برای ۴۸V DC ایمن نیست!",
            en: "Extinguishing a DC arc is much harder than AC (which crosses zero 100–120×/sec); an AC-only fuse can arc dangerously on high-voltage DC.",
          },
        },
      ],
      followUps: [
        { fa: "در حفاظت بردهای مدرن USB، چرا آی‌سی‌های eFuse محبوب‌تر از فیوز PTC شده‌اند؟", en: "Why are solid-state eFuse ICs replacing PTC polyfuses on modern USB-powered boards?" },
      ],
      vocab: ["Fuse & Circuit Breaker", "Short Circuit", "AC vs DC", "Electrical Power (Watt)"],
    },
    {
      id: "eng-pm-11",
      difficulty: "senior",
      tags: ["Inverter", "FOC", "BLDC"],
      question: {
        fa: "در کنترل موتورهای BLDC یا PMSM (مثل خودروی برقی و ربات)، تفاوت کنترل ذوزنقه‌ای (6-Step) با «کنترل برداری میدان‌گرا (FOC)» چیست؟",
        en: "How does Field-Oriented Control (FOC) outperform classic 6-step trapezoidal commutation on BLDC/PMSM motors?",
      },
      quickAnswer: {
        fa: "در کنترل ۶-گام هر لحظه فقط دو فاز با موج مربعی تغذیه می‌شوند که گشتاور پله‌ای (Torque Ripple) و صدای مکانیکی ایجاد می‌کند. در FOC، اینورتر سه-فاز با اندازه‌گیری دقیق زاویهٔ روتور و جریان فازها، بردار میدان استاتور را همیشه دقیقاً ۹۰ درجه عمود بر مغناطیس روتور نگه می‌دارد؛ نتیجه: حرکت ابریشمی، گشتاور حداکثری در سرعت صفر و راندمان بالاتر.",
        en: "6-step commutation energizes two phases with square steps, causing torque ripple and audible whine. FOC measures exact rotor angle and phase currents via a 3-phase inverter to hold stator flux locked 90° orthogonal to rotor flux—delivering silky-smooth torque even at zero RPM and higher efficiency.",
      },
      steps: [
        {
          title: { fa: "تبدیل‌های کلارک و پارک (Clarke & Park)", en: "Clarke and Park transforms" },
          detail: {
            fa: "FOC جریان‌های سینوسی سه-فاز را به دو مؤلفهٔ DC در قاب چرخان روتور تبدیل می‌کند: Iq (تولیدکنندهٔ گشتاور) و Id (شار، معمولاً صفر) تا دو کنترلر PI ساده آن‌ها را کنترل کنند.",
            en: "Mathematical transforms convert 3-phase AC currents into two DC values in the rotor frame—Iq (torque) and Id (flux, held at 0)—regulated by fast PI loops.",
          },
        },
        {
          title: { fa: "نیاز به سنسور موقعیت و شنت جریان", en: "Hardware requirements for FOC" },
          detail: {
            fa: "پیاده‌سازی FOC نیازمند انکودر یا سنسور زاویهٔ مغناطیسی، مقاومت‌های شنت نمونه‌برداری جریان و تایمر PWM سه‌فاز مکمل با زمان مرده است.",
            en: "FOC needs a high-res encoder (or observer), inline/low-side current sense shunts, and complementary 3-phase PWM timers.",
          },
        },
      ],
      followUps: [
        { fa: "در خودروی برقی، تکنیک «تضعیف میدان (Field Weakening)» با منفی کردن Id چطور سرعت را از حد Back-EMF بالاتر می‌برد؟", en: "How does Field Weakening (negative Id) allow EV motors to spin past their base Back-EMF speed?" },
      ],
      vocab: ["Brushless DC Motor (BLDC)", "Inverter", "Rotary Encoder", "PID Controller"],
    },
    {
      id: "eng-pm-12",
      difficulty: "senior",
      tags: ["Thermal Runaway", "Battery Safety", "EV"],
      question: {
        fa: "«فرار حرارتی (Thermal Runaway)» در باتری لیتیومی چگونه آغاز می‌شود و مهندسان سخت‌افزار چه لایه‌های دفاعی در برابر آن طراحی می‌کنند؟",
        en: "How does Thermal Runaway initiate in a lithium-ion cell, and what multi-layer defenses do engineers design against it?",
      },
      quickAnswer: {
        fa: "ضربهٔ مکانیکی، اتصال کوتاه داخلی، یا شارژ بیش‌ازحد باعث گرم شدن سلول می‌شود؛ بالای حدود ۱۳۰ تا ۱۵۰ درجه لایهٔ SEI و کاتد تجزیه شده و خودشان گرما و اکسیژن آزاد می‌کنند، که واکنش زنجیره‌ای خودتقویت‌شونده و آتش‌سوزی شدید می‌سازد. دفاع شامل BMS دقیق، جداکنندهٔ سرامیکی، دریچهٔ تخلیهٔ فشار (CID/Vent) و موانع حرارتی بین سلول‌هاست.",
        en: "Abuse, internal shorts, or overcharge heat the cell past ~130–150 °C where SEI and cathode decomposition release heat and oxygen in a self-accelerating chain reaction. Multi-layer defense pairs a strict BMS with pressure vents (CID), ceramic separators, and thermal barriers between cells.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از سرایت به سلول مجاور (Propagation)", en: "Stopping cell-to-cell propagation" },
          detail: {
            fa: "حتی اگر یک سلول معیوب دچار فرار حرارتی شود، پک استاندارد با فوم‌های ضدحریق، ورق میکا و کانال هدایت گاز داغ مانع سرایت به کل پک می‌شود.",
            en: "Even if one defective cell vents, mica sheets, intumescent potting, and exhaust channels prevent neighboring cells from igniting.",
          },
        },
        {
          title: { fa: "رلهٔ قطع‌کنندهٔ مستقل (Secondary Protection)", en: "Secondary protection IC" },
          detail: {
            fa: "در پک‌های لپ‌تاپ و خودرو علاوه بر BMS اصلی، یک تراشهٔ ثانویهٔ کاملاً مستقل وجود دارد که در صورت هنگ کردن میکروکنترلر، فیوز شیمیایی دائمی را می‌سوزاند.",
            en: "Laptop and EV packs add an independent secondary protector IC that blows a permanent chemical fuse if the primary BMS locks up.",
          },
        },
      ],
      followUps: [
        { fa: "چرا خاموش کردن آتش باتری لیتیومی با کپسول معمولی سخت است و نیاز به خنک‌سازی ممتد با حجم بالای آب دارد؟", en: "Why can't you starve a lithium-ion battery fire of air alone, requiring massive continuous water cooling?" },
      ],
      vocab: ["Thermal Runaway", "BMS (Battery Management System)", "Li-Ion vs LiFePO4", "Fuse & Circuit Breaker"],
    },
    {
      id: "eng-pm-13",
      difficulty: "senior",
      tags: ["Switching Supply", "Ripple", "Layout"],
      question: {
        fa: "در طراحی PCB یک مبدل Buck پرجریان، کدام حلقهٔ جریان («Hot Loop») بیشترین تشعشع EMI را تولید می‌کند و چطور باید چیدمان شود؟",
        en: "In a high-current Buck converter PCB layout, which 'hot loop' radiates the worst EMI and how must it be routed?",
      },
      quickAnswer: {
        fa: "حلقهٔ ورودی شامل خازن ورودی سرامیکی، ماسفت بالایی و ماسفت/دیود پایینی جریان ناپیوسته با لبه‌های نانوثانیه‌ای (di/dt بسیار بالا) دارد. این حلقه باید با کوتاه‌ترین و پهن‌ترین مسیر ممکن روی یک لایه بدون هیچ ویایی در مسیر اصلی و روی صفحهٔ زمین یکپارچه چیده شود.",
        en: "The input switching loop—input ceramic cap, high-side FET, and low-side FET/diode—carries choppy current with huge di/dt. Route this entire loop as compactly as possible on a single copper layer over a solid ground plane.",
      },
      steps: [
        {
          title: { fa: "گرهٔ سوئیچ (SW Node) را کوچک نگه دار", en: "Keep the SW node compact" },
          detail: {
            fa: "گرهٔ بین کلید و سلف ولتاژ پرشی سریع (dv/dt بالا) دارد؛ پهن کردن بیش‌ازحد آن مثل آنتن میدان الکتریکی عمل می‌کند. از طرف دیگر پایهٔ فیدبک (FB) باید دور از سلف و SW باشد.",
            en: "The switch node swings rapidly (high dv/dt) and radiates if oversized, while the sensitive feedback (FB) trace must stay far away from the inductor.",
          },
        },
        {
          title: { fa: "انتخاب سلف شیلددار با جریان اشباع کافی", en: "Shielded inductor with saturation headroom" },
          detail: {
            fa: "اگر جریان قلهٔ سلف به Isat برسد، هستهٔ مغناطیسی اشباع شده و اندوکتانس سقوط می‌کند که باعث جریان انفجاری و سوختن آی‌سی Buck می‌شود.",
            en: "If peak current hits inductor Isat, core saturation collapses inductance and sends a destructive current spike through the switch.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت حالت کار پیوسته (CCM) و ناپیوسته (DCM) در مبدل Buck روی راندمان در بار کم چیست؟", en: "How does switching from CCM to DCM/PFM improve Buck efficiency at light loads?" },
      ],
      vocab: ["Buck Converter", "Inductor", "Ground Plane", "EMI / EMC"],
    },
    {
      id: "eng-pm-14",
      difficulty: "senior",
      tags: ["Regenerative Braking", "Power", "Inverter"],
      question: {
        fa: "در «ترمز احیاکننده (Regenerative Braking)» خودروی برقی یا ربات، چه خطری برای منبع تغذیهٔ آزمایشگاهی یا باتری پر وجود دارد؟",
        en: "During Regenerative Braking in an EV or robot, what electrical hazard threatens a bench power supply or a 100%-full battery?",
      },
      quickAnswer: {
        fa: "هنگام ترمز، موتور به ژنراتور تبدیل شده و انرژی جنبشی را به صورت جریان به سمت باس DC برمی‌گرداند. اگر منبع تغذیهٔ آزمایشگاهی نتواند جریان جذب کند یا باتری ۱۰۰٪ پر باشد، ولتاژ باس DC به سرعت بالا می‌رود و خازن‌ها و ماسفت‌های درایور را می‌سوزاند.",
        en: "When braking, the motor acts as a generator pushing kinetic energy back onto the DC bus. A bench power supply (or a 100%-full battery whose BMS blocks charge) cannot sink that energy, causing DC bus voltage to skyrocket and blow FETs and caps.",
      },
      steps: [
        {
          title: { fa: "مقاومت ترمز (Brake Chopper / Dump Resistor)", en: "Add a brake chopper dump resistor" },
          detail: {
            fa: "درایورهای صنعتی به محض بالا رفتن ولتاژ باس از حد مجاز، یک ماسفت را روشن کرده و انرژی اضافه را در یک مقاومت قدرت بزرگ به گرما تبدیل می‌کنند.",
            en: "Industrial motor drives sense DC bus overvoltage and switch a chopper FET to dump excess braking energy into a power resistor.",
          },
        },
        {
          title: { fa: "محدودیت ترمز احیاکننده در باتری سرد یا پر", en: "Why EV regen weakens on a cold or full battery" },
          detail: {
            fa: "در خودروی برقی وقتی شارژ بالای ۹۵٪ یا باتری یخ‌زده است، BMS جریان شارژ مجاز را کم می‌کند و سیستم ترمز مکانیکی دیسکی را جایگزین می‌کند.",
            en: "When an EV pack is >95% full or freezing cold, the BMS throttles regen current and blends in friction brakes seamlessly.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه یک دیود سری روی منبع تغذیهٔ آزمایشگاهی و یک کلَمپ TVS مانع سوختن منبع هنگام تست موتور می‌شوند؟", en: "How do a blocking diode and brake resistor protect a bench PSU during motor deceleration tests?" },
      ],
      vocab: ["Inverter", "Back-EMF", "BMS (Battery Management System)", "MOSFET"],
    },
    {
      id: "eng-pm-15",
      difficulty: "senior",
      tags: ["Transformer", "Flyback", "Isolation"],
      question: {
        fa: "در منابع تغذیهٔ سوئیچینگ ایزوله (مثل شارژر ۶۵ وات لپ‌تاپ)، چرا ترانسفورماتور آن بسیار کوچک‌تر از ترانس ۵۰ هرتز قدیمی است؟",
        en: "Why is the isolation transformer inside a 65 W USB-C GaN charger tiny compared to an old 50 Hz iron transformer?",
      },
      quickAnswer: {
        fa: "اندازهٔ هستهٔ ترانسفورماتور نسبت معکوس با فرکانس کار دارد. ترانس قدیمی در ۵۰ هرتز کار می‌کرد و به هستهٔ آهنی سنگین نیاز داشت، اما شارژر سوئیچینگ (معمولاً توپولوژی Flyback) در فرکانس ۱۰۰ کیلوهرتز تا بالای ۱ مگاهرتز (با ترانزیستور GaN) سوئیچ می‌کند و با یک هستهٔ فریت بندانگشتی همان ۶۵ وات را منتقل می‌کند.",
        en: "Transformer core size shrinks inversely with switching frequency. Old 50 Hz supplies needed bulky laminated iron, whereas modern Flyback chargers switch at 100 kHz to >1 MHz (especially with GaN FETs), transferring 65 W through a thumbnail-sized ferrite core.",
      },
      steps: [
        {
          title: { fa: "ایزولاسیون گالوانیک و فیدبک نوری", en: "Galvanic isolation and optical feedback" },
          detail: {
            fa: "ترانس فریت نه‌تنها ولتاژ را کاهش می‌دهد بلکه کاربر را از برق ۲۲۰ ولت کاملاً جدا می‌کند و سیگنال تنظیم ولتاژ از طریق اپتوکوپلر به سمت اولیه برمی‌گردد.",
            en: "The ferrite transformer both steps down voltage and galvanically isolates the user from mains, while an optocoupler returns regulation feedback.",
          },
        },
        {
          title: { fa: "مزیت ترانزیستورهای GaN (گالیوم نیترید)", en: "Why GaN shrinks chargers even further" },
          detail: {
            fa: "GaN خازن گیت و تلفات سوئیچینگ بسیار کمتری نسبت به سیلیکون دارد؛ پس می‌توان فرکانس را چند برابر کرد و ترانس و خازن‌ها را باز هم کوچک‌تر ساخت.",
            en: "GaN switches have far lower gate charge and switching loss than silicon, enabling higher frequency and even smaller magnetics.",
          },
        },
      ],
      followUps: [
        { fa: "نقش مدار Snubber (RCD) در سمت اولیهٔ مبدل Flyback برای مهار اندوکتانس نشتی ترانس چیست؟", en: "Why does every Flyback converter need a primary-side RCD snubber to absorb leakage inductance?" },
      ],
      vocab: ["Transformer", "Rectifier", "Creepage & Clearance", "Electrical Power (Watt)"],
    },
  ],
};
