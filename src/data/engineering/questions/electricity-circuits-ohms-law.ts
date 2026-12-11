import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 1/8: Electricity, Circuits & Ohm's Law (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const electricityCircuitsQuestions: InterviewField = {
  slug: "electricity-circuits-ohms-law",
  title: {
    fa: "الکتریسیته، قانون اهم و تحلیل مدارها",
    en: "Electricity, Ohm's Law & Circuit Analysis",
  },
  description: {
    fa: "از درک شهودی ولتاژ، جریان و توان تا تقسیم‌کنندهٔ ولتاژ، قوانین کیرشهف، خازن دکوپلینگ و امپدانس AC.",
    en: "From intuitive voltage, current, and power to voltage dividers, Kirchhoff's laws, decoupling capacitors, and AC impedance.",
  },
  icon: "zap",
  accent: "amber",
  questions: [
    {
      id: "eng-ec-01",
      difficulty: "junior",
      tags: ["Voltage", "Current", "Ohm's Law"],
      question: {
        fa: "تفاوت واقعی «ولتاژ (ولت)» و «جریان (آمپر)» چیست و چرا در قانون اهم به هم وابسته‌اند؟",
        en: "What is the real difference between voltage (V) and current (A), and how does Ohm's Law connect them?",
      },
      quickAnswer: {
        fa: "ولتاژ فشار الکتریکی بین دو نقطه است که الکترون‌ها را هل می‌دهد و جریان سرعت واقعی عبور بار است. قانون اهم (V = I × R) می‌گوید با مقاومت ثابت، دو برابر کردن ولتاژ جریان را دو برابر می‌کند.",
        en: "Voltage is electrical pressure pushing charge between two points, while current is the actual rate of charge flow. Ohm's Law (V = I × R) states that for a fixed resistance, doubling voltage doubles current.",
      },
      steps: [
        {
          title: { fa: "قیاس لولهٔ آب", en: "The water-pipe analogy" },
          detail: {
            fa: "ولتاژ مانند فشار پمپ، جریان مانند دبی آب (لیتر بر ثانیه) و مقاومت مانند تنگی لوله است.",
            en: "Voltage acts like pump pressure, current like flow rate, and resistance like a narrow constriction in the pipe.",
          },
        },
        {
          title: { fa: "توان حاصل‌ضرب هر دو است", en: "Power is the product of both" },
          detail: {
            fa: "توان مصرفی برابر P = V × I است؛ بنابراین بدون جریان، حتی ولتاژ بالا هیچ کاری انجام نمی‌دهد.",
            en: "Electrical power equals P = V × I—high voltage with zero current transfers zero energy.",
          },
        },
      ],
      followUps: [
        { fa: "اگر مقاومت یک مسیر تقریباً صفر شود چه اتفاقی برای جریان می‌افتد؟", en: "What happens to current when a path's resistance drops near zero?" },
      ],
      visual: "ohms-law-power-circuit",
      vocab: ["Voltage", "Current", "Resistance", "Ohm’s Law"],
    },
    {
      id: "eng-ec-02",
      difficulty: "junior",
      tags: ["LED", "Resistor", "Power"],
      question: {
        fa: "چرا اگر یک LED معمولی ۲ ولتی را مستقیم به باتری ۵ ولتی وصل کنیم فوراً می‌سوزد و مقاومت سری چطور محاسبه می‌شود؟",
        en: "Why does connecting a 2 V LED straight to a 5 V supply burn it out immediately, and how do you size its series resistor?",
      },
      quickAnswer: {
        fa: "LED یک دیود غیرخطی است؛ به محض رد شدن از ولتاژ آستانه (Vf)، مقاومت داخلی آن تقریباً صفر می‌شود و جریان عظیمی می‌کشد. با R = (Vsupply − Vf) / I، برای ۲۰ میلی‌آمپر مقاومت (۵−۲)/۰.۰۲ = ۱۵۰ اهم لازم است.",
        en: "An LED is a nonlinear diode whose impedance collapses above its forward voltage Vf, causing runaway current. Size the resistor via R = (Vsupply − Vf) / I: for 20 mA on 5 V, (5 − 2) / 0.02 = 150 Ω.",
      },
      steps: [
        {
          title: { fa: "ولتاژ اضافی روی مقاومت می‌افتد", en: "The resistor absorbs excess voltage" },
          detail: {
            fa: "در این مثال ۳ ولت روی مقاومت و ۲ ولت روی LED می‌افتد و جریان در کل شاخهٔ سری ثابت و امن می‌ماند.",
            en: "Here 3 V drops across the resistor while 2 V stays across the LED, locking current safely at 20 mA.",
          },
        },
        {
          title: { fa: "توان مقاومت را هم چک کن", en: "Always verify resistor wattage" },
          detail: {
            fa: "توان روی مقاومت ۳V × ۰.۰۲A = ۰.۰۶ وات است؛ پس یک مقاومت معمولی ۱/۴ وات (۰.۲۵W) با حاشیهٔ امن کافی است.",
            en: "Dissipation is 3 V × 0.02 A = 0.06 W, comfortably inside a standard 1/4 W (0.25 W) resistor.",
          },
        },
      ],
      followUps: [
        { fa: "آیا می‌توان دو LED را موازی با یک مقاومت مشترک بست؟ چرا خطرناک است؟", en: "Why is sharing one resistor across two parallel LEDs bad practice?" },
      ],
      visual: "ohms-law-power-circuit",
      vocab: ["LED (Light-Emitting Diode)", "Resistance", "Series Circuit", "Electrical Power (Watt)"],
    },
    {
      id: "eng-ec-03",
      difficulty: "junior",
      tags: ["Series", "Parallel", "Circuits"],
      question: {
        fa: "تفاوت اساسی مدار «سری» و «موازی» در تقسیم ولتاژ و جریان چیست و چرا پریزهای خانه موازی سیم‌کشی می‌شوند؟",
        en: "How do series and parallel circuits split voltage and current differently, and why are home wall outlets wired in parallel?",
      },
      quickAnswer: {
        fa: "در مدار سری جریان در همهٔ قطعات یکسان است اما ولتاژ تقسیم می‌شود و قطع شدن یک قطعه کل مدار را خاموش می‌کند. در مدار موازی همهٔ شاخه‌ها ولتاژ کامل منبع را می‌گیرند و هر دستگاه مستقل روشن و خاموش می‌شود.",
        en: "Series paths share identical current while dividing voltage, so one open device breaks the whole loop. Parallel branches each receive full supply voltage and operate independently.",
      },
      steps: [
        {
          title: { fa: "اثر مقاومت معادل", en: "Equivalent resistance behavior" },
          detail: {
            fa: "در سری مقاومت‌ها جمع می‌شوند (R = R1 + R2)؛ در موازی افزودن مسیر تازه مقاومت کل را کمتر و جریان کل را بیشتر می‌کند.",
            en: "Series resistances sum (R1 + R2), whereas parallel paths lower total resistance and increase total supply current.",
          },
        },
        {
          title: { fa: "خطر اضافه بار در پریز موازی", en: "Overload risk on parallel outlets" },
          detail: {
            fa: "چون جریان شاخه‌ها با هم جمع می‌شود، وصل کردن هم‌زمان چند بخاری به یک سه‌راهی می‌تواند فیوز یا سیم را داغ کند.",
            en: "Because branch currents add up, plugging multiple heaters into one strip can exceed wire ampacity and trip the breaker.",
          },
        },
      ],
      followUps: [
        { fa: "در باتری لپ‌تاپ یا خودرو برقی چرا سلول‌ها هم سری و هم موازی (مثلاً 4S2P) بسته می‌شوند؟", en: "Why do EV and laptop battery packs combine series and parallel cells (e.g., 4S2P)?" },
      ],
      visual: "ohms-law-power-circuit",
      vocab: ["Series Circuit", "Parallel Circuit", "Open Circuit", "Voltage"],
    },
    {
      id: "eng-ec-04",
      difficulty: "junior",
      tags: ["AC vs DC", "Power Grid", "Ground"],
      question: {
        fa: "تفاوت برق «DC (مستقیم)» و «AC (متناوب)» چیست و چرا شبکهٔ برق شهری AC است اما داخل گوشی ما DC؟",
        en: "What separates DC from AC, and why does the city grid deliver AC while our phones run on DC?",
      },
      quickAnswer: {
        fa: "در DC جهت جریان ثابت است (مناسب ترانزیستورها و باتری‌ها)، ولی در AC ولتاژ ۵۰ یا ۶۰ بار در ثانیه جهت عوض می‌کند. مزیت بزرگ AC این است که با ترانسفورماتور ساده می‌توان ولتاژ را برای انتقال کم‌تلفات صدها کیلومتری بالا برد و در شهر دوباره پایین آورد.",
        en: "DC flows steadily in one direction (ideal for batteries and digital silicon), while AC reverses 50 or 60 times per second. AC easily steps up to high voltage via simple transformers for low-loss long-distance transmission.",
      },
      steps: [
        {
          title: { fa: "تلفات خطوط انتقال برابر I²R است", en: "Transmission losses scale with I²R" },
          detail: {
            fa: "برای ارسال یک توان ثابت، ده برابر کردن ولتاژ جریان را یک‌دهم و تلفات گرمایی سیم را یک‌صدم می‌کند.",
            en: "Raising voltage 10× cuts current 10× for the same power, slashing resistive heat loss in cables by 100×.",
          },
        },
        {
          title: { fa: "تبدیل AC به DC در آداپتور", en: "AC-to-DC conversion inside the charger" },
          detail: {
            fa: "آداپتور شارژر ابتدا AC را با یکسوساز و خازن به DC تبدیل می‌کند و سپس با مبدل سوئیچینگ به ۵ تا ۲۰ ولت تنظیم‌شده می‌رساند.",
            en: "Your phone charger rectifies AC to DC and uses a switching converter to regulate clean 5–20 V DC.",
          },
        },
      ],
      followUps: [
        { fa: "در کابل‌های بسیار طولانی زیردریایی چرا گاهی دوباره به HVDC (جریان مستقیم فشارقوی) برمی‌گردند؟", en: "Why do ultra-long undersea cables sometimes switch back to HVDC?" },
      ],
      vocab: ["AC vs DC", "Transformer", "Rectifier", "Ground (GND)"],
    },
    {
      id: "eng-ec-05",
      difficulty: "junior",
      tags: ["Short Circuit", "Open Circuit", "Safety"],
      question: {
        fa: "تفاوت «اتصال کوتاه (Short Circuit)» و «مدار باز (Open Circuit)» چیست و چطور هر دو را در عیب‌یابی تشخیص می‌دهیم؟",
        en: "What distinguishes a short circuit from an open circuit, and how do you spot each during debugging?",
      },
      quickAnswer: {
        fa: "در مدار باز مسیر جریان قطع شده (مقاومت بی‌نهایت، جریان صفر) و دستگاه اصلاً روشن نمی‌شود. در اتصال کوتاه دو نقطه با اختلاف ولتاژ از مسیر بسیار کم‌مقاومت به هم چسبیده‌اند که جریان انفجاری، افت ولتاژ منبع و داغ شدن فوری ایجاد می‌کند.",
        en: "An open circuit breaks the path (infinite resistance, zero current) so nothing turns on. A short circuit bridges two voltages with near-zero resistance, triggering huge current, supply droop, and immediate heating.",
      },
      steps: [
        {
          title: { fa: "تست پیوستگی قبل از برق‌دار کردن", en: "Continuity check before powering on" },
          detail: {
            fa: "قبل از وصل منبع تغذیه به یک برد جدید، با حالت بوق مولتی‌متر (Continuity) بین ریل تغذیه و GND چک می‌کنیم که اتصال کوتاه نباشد.",
            en: "Before energizing a fresh PCB, probe between VCC and GND in continuity mode to verify there is no dead short.",
          },
        },
        {
          title: { fa: "استفاده از منبع تغذیه محدودکنندهٔ جریان", en: "Use a current-limited bench supply" },
          detail: {
            fa: "تنظیم محدودیت جریان (مثلاً ۱۰۰mA) روی منبع تغذیهٔ آزمایشگاهی مانع دود شدن برد هنگام اتصال کوتاه اتفاقی می‌شود.",
            en: "Setting a bench supply's current limit (e.g., 100 mA) prevents letting the magic smoke out on first bring-up.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه یک اتصال کوتاه ریز روی برد چندلایه را پیدا کنیم؟ (روش دوربین حرارتی یا تزریق جریان)", en: "How do engineers locate a tiny short on a multi-layer PCB?" },
      ],
      vocab: ["Short Circuit", "Open Circuit", "Continuity Test", "Multimeter"],
    },
    {
      id: "eng-ec-06",
      difficulty: "mid",
      tags: ["Voltage Divider", "Loading Effect", "ADC"],
      question: {
        fa: "«تقسیم‌کنندهٔ ولتاژ (Voltage Divider)» چطور کار می‌کند و چرا نباید از آن برای تغذیهٔ مستقیم یک میکروکنترلر استفاده کرد؟",
        en: "How does a resistive voltage divider work, and why should you never use it to power a microcontroller?",
      },
      quickAnswer: {
        fa: "دو مقاومت سری خروجی Vout = Vin × R2 / (R1 + R2) می‌دهند، اما به محض اینکه بار (Load) جریان بکشد، مقاومت بار با R2 موازی شده و ولتاژ خروجی افت شدید می‌کند. تقسیم‌کننده فقط برای سیگنال‌های کم‌جریان (مثل ورودی ADC) مناسب است نه تغذیه.",
        en: "Two series resistors output Vout = Vin × R2 / (R1 + R2), but any load current puts the load in parallel with R2 and collapses Vout. Use dividers for high-impedance signals like ADC sensing, never for power rails.",
      },
      steps: [
        {
          title: { fa: "اثر بارگذاری (Loading Effect)", en: "The loading effect" },
          detail: {
            fa: "جریان میکروکنترلر مدام بین خواب و پردازش تغییر می‌کند؛ در نتیجه ولتاژ تقسیم‌کننده بی‌ثبات شده و دستگاه ریست می‌شود.",
            en: "An MCU's current swings wildly between sleep and active states, causing a divider rail to sag and trigger brownouts.",
          },
        },
        {
          title: { fa: "قانون سرانگشتی انتخاب مقاومت برای ADC", en: "Rule of thumb for ADC dividers" },
          detail: {
            fa: "برای خواندن ولتاژ باتری با ADC، مقاومت‌ها را معمولاً بین ۱۰ تا ۱۰۰ کیلواهم انتخاب می‌کنند و یک خازن کوچک موازی R2 برای پایداری نمونه‌برداری می‌گذارند.",
            en: "For sensing battery voltage into an ADC, choose 10–100 kΩ resistors and add a small capacitor across R2 to feed the ADC sample-and-hold.",
          },
        },
      ],
      followUps: [
        { fa: "برای کاهش ۵ ولت به ۳.۳ ولت جهت تغذیه، جایگزین درست تقسیم‌کنندهٔ ولتاژ چیست؟", en: "What is the proper way to drop 5 V to 3.3 V for powering a board?" },
      ],
      visual: "ohms-law-power-circuit",
      vocab: ["Voltage Divider", "Linear Regulator (LDO)", "ADC (Analog-to-Digital)", "Resistance"],
    },
    {
      id: "eng-ec-07",
      difficulty: "mid",
      tags: ["Kirchhoff", "KVL", "KCL"],
      question: {
        fa: "قوانین جریان و ولتاژ «کیرشهف (KCL و KVL)» دقیقاً چه می‌گویند و چه قانون فیزیکی پشت هرکدام است؟",
        en: "What do Kirchhoff's Current Law (KCL) and Voltage Law (KVL) state, and what physics underlies each?",
      },
      quickAnswer: {
        fa: "KCL (بقای بار الکتریکی) می‌گوید مجموع جریان‌های ورودی به هر گره برابر مجموع جریان‌های خروجی است. KVL (بقای انرژی) می‌گوید مجموع جبری تمام افزایش‌ها و افت‌های ولتاژ دور هر حلقهٔ بسته دقیقاً صفر است.",
        en: "KCL (conservation of charge) states that total current entering any node equals total current leaving it. KVL (conservation of energy) states that the signed sum of all voltage rises and drops around any closed loop equals zero.",
      },
      steps: [
        {
          title: { fa: "تحلیل گره و حلقه در مدارهای پیچیده", en: "Solving multi-source networks" },
          detail: {
            fa: "وقتی مدار بیش از یک منبع تغذیه یا پل مقاومتی (مثل پل وتستون) دارد، فرمول سری/موازی کافی نیست و KCL/KVL معادلات خطی دقیق می‌سازند.",
            en: "When circuits have multiple sources or bridge networks (like a Wheatstone bridge), KCL and KVL yield exact linear equations.",
          },
        },
        {
          title: { fa: "کجا KVL ساده نقض می‌شود؟", en: "Where lumped KVL breaks down" },
          detail: {
            fa: "در فرکانس‌های بسیار بالا که میدان مغناطیسی متغیر درون حلقه شار القا می‌کند (قانون فارادی)، باید اندوکتانس پارازیتی حلقه را در مدل لحاظ کرد.",
            en: "At very high frequencies where changing magnetic flux induces voltage inside a loop, parasitic loop inductance must be modeled explicitly.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه نرم‌افزارهای شبیه‌ساز مثل SPICE از KCL برای حل مدارهای هزارقطعه استفاده می‌کنند؟", en: "How do SPICE simulators apply nodal KCL to solve thousand-component circuits?" },
      ],
      vocab: ["Kirchhoff’s Laws", "Voltage", "Current", "Inductor"],
    },
    {
      id: "eng-ec-08",
      difficulty: "mid",
      tags: ["Capacitor", "RC Filter", "Time Constant"],
      question: {
        fa: "«ثابت زمانی RC (τ = R × C)» چه چیزی را مشخص می‌کند و چگونه با یک مقاومت و خازن فیلتر پایین‌گذر می‌سازیم؟",
        en: "What does the RC time constant (τ = R × C) tell you, and how does an RC pair form a low-pass filter?",
      },
      quickAnswer: {
        fa: "ثابت زمانی τ مدتی است که خازن از طریق مقاومت به ۶۳.۲٪ ولتاژ نهایی شارژ می‌شود (و در ۵τ عملاً کامل پر می‌شود). اگر خروجی را از دو سر خازن بگیریم، سیگنال‌های کند عبور می‌کنند ولی نویزهای سریع با فرکانس بالاتر از fc = 1/(2πRC) به زمین منحرف می‌شوند.",
        en: "The time constant τ is how long a capacitor takes to charge to 63.2% of final voltage (~99% by 5τ). Taking output across the capacitor passes slow signals while shunting high-frequency noise above fc = 1/(2πRC) to ground.",
      },
      steps: [
        {
          title: { fa: "رفتار خازن در برابر فرکانس", en: "Capacitor impedance vs. frequency" },
          detail: {
            fa: "راکتانس خازن Xc = 1/(2πfC) است؛ یعنی برای DC مثل مدار باز و برای نویز فرکانس‌بالا شبیه اتصال کوتاه به زمین عمل می‌کند.",
            en: "Capacitive reactance Xc = 1/(2πfC) acts like an open circuit at DC and a low-impedance path to ground at high frequencies.",
          },
        },
        {
          title: { fa: "کاربرد عملی: ضدلرزش کلید (Debouncing)", en: "Practical use: switch debouncing" },
          detail: {
            fa: "یک فیلتر RC ساده با τ حدود ۱۰ میلی‌ثانیه، نوسان‌های مکانیکی چندمیلی‌ثانیه‌ای دکمهٔ فشاری را پیش از ورود به پین MCU صاف می‌کند.",
            en: "A ~10 ms RC filter smooths mechanical contact bounce from pushbuttons before the signal hits an MCU input.",
          },
        },
      ],
      followUps: [
        { fa: "چرا بعد از فیلتر RC روی دکمه، ورودی Schmitt Trigger کار را بسیار تمیزتر می‌کند؟", en: "Why does following an RC debouncer with a Schmitt Trigger prevent false transitions?" },
      ],
      vocab: ["Capacitor", "RC Time Constant", "Impedance", "Schmitt Trigger"],
    },
    {
      id: "eng-ec-09",
      difficulty: "mid",
      tags: ["Pull-Up", "Floating Pin", "GPIO"],
      question: {
        fa: "«پین شناور (Floating Pin)» چیست و چرا مقاومت Pull-Up یا Pull-Down برای دکمه‌های دیجیتال حیاتی است؟",
        en: "What is a floating input pin, and why are pull-up or pull-down resistors essential for digital switches?",
      },
      quickAnswer: {
        fa: "وقتی کلید باز است و پین ورودی به هیچ ولتاژی وصل نیست، مثل آنتن نویز محیط را می‌گیرد و تصادفی بین ۰ و ۱ نوسان می‌کند. یک مقاومت Pull-Up (مثلاً ۱۰kΩ به VCC) پین را در حالت عادی در سطح منطقی ۱ نگه می‌دارد تا زمان فشردن کلید که آن را به GND وصل می‌کند.",
        en: "An unconnected high-impedance input acts like an antenna, drifting randomly between 0 and 1. A pull-up resistor (e.g., 10 kΩ to VCC) holds the pin cleanly HIGH until the switch pulls it firmly to GND.",
      },
      steps: [
        {
          title: { fa: "چرا مقاومت، نه سیم مستقیم؟", en: "Why a resistor instead of a direct wire?" },
          detail: {
            fa: "اگر پین مستقیم به VCC وصل بود، فشردن دکمهٔ وصل به GND اتصال کوتاه ایجاد می‌کرد؛ مقاومت ۱۰kΩ جریان را به ۰.۳ میلی‌آمپر محدود می‌کند.",
            en: "A direct wire to VCC would short-circuit the rail when the button closes; a 10 kΩ resistor limits current to ~0.3 mA.",
          },
        },
        {
          title: { fa: "Pull-Up داخلی در برابر خارجی", en: "Internal vs. external pull-ups" },
          detail: {
            fa: "میکروکنترلرها Pull-Up داخلی (حدود ۳۰–۵۰kΩ) دارند که برای دکمه‌های نزدیک عالی است، اما برای سیم بلند یا گذرگاه سریع I2C باید مقاومت خارجی قوی‌تر (۲.۲–۴.۷kΩ) گذاشت.",
            en: "Internal 30–50 kΩ MCU pull-ups work for nearby buttons, while long wires or fast I2C buses require stronger external 2.2–4.7 kΩ pull-ups.",
          },
        },
      ],
      followUps: [
        { fa: "در باس I2C اگر مقاومت Pull-Up خیلی بزرگ (مثلاً ۱۰۰kΩ) باشد چه بلایی سر شکل موج می‌آید؟", en: "What happens to an I2C waveform if the pull-up resistor is way too large (e.g., 100 kΩ)?" },
      ],
      vocab: ["Pull-Up Resistor", "GPIO", "I2C", "Ground (GND)"],
    },
    {
      id: "eng-ec-10",
      difficulty: "mid",
      tags: ["Inductor", "Magnetic Field", "Back-EMF"],
      question: {
        fa: "تفاوت بنیادی رفتار «سلف (Inductor)» با «خازن» چیست و چرا قطع ناگهانی جریان در یک سلف جرقه یا اسپایک ولتاژ می‌سازد؟",
        en: "How does an inductor behave opposite to a capacitor, and why does abruptly interrupting inductor current create a huge voltage spike?",
      },
      quickAnswer: {
        fa: "خازن انرژی را در میدان الکتریکی ذخیره می‌کند و با تغییر ناگهانی ولتاژ می‌جنگد؛ سلف انرژی را در میدان مغناطیسی ذخیره می‌کند و با تغییر ناگهانی جریان مخالفت می‌کند (V = L × dI/dt). وقتی کلید جریان سلف را ناگهان قطع کند، dI/dt عظیم شده و سلف برای ادامهٔ جریان ولتاژ صدها ولتی می‌سازد.",
        en: "Capacitors store energy in electric fields and resist voltage jumps; inductors store energy in magnetic fields and resist current jumps (V = L × dI/dt). Cutting current instantly creates an enormous dI/dt and a destructive high-voltage spike.",
      },
      steps: [
        {
          title: { fa: "حفاظت با دیود هرزگرد (Flyback Diode)", en: "Protection with a flyback diode" },
          detail: {
            fa: "یک دیود موازی و معکوس دو سر بوبین رله یا موتور مسیر امنی برای تخلیهٔ جریان سلف هنگام خاموشی فراهم می‌کند و ماسفت را از سوختن نجات می‌دهد.",
            en: "Placing a reverse-biased flyback diode across a relay coil or motor gives stored inductive current a safe recirculation path.",
          },
        },
        {
          title: { fa: "همین خاصیت قلب مبدل‌های سوئیچینگ است", en: "The same physics powers switching converters" },
          detail: {
            fa: "در مبدل Boost دقیقاً همین پرش ولتاژ کنترل‌شدهٔ سلف برای افزایش ولتاژ باتری ۳.۷ ولتی به ۵ یا ۱۲ ولت به کار می‌رود.",
            en: "Boost converters intentionally harness this inductive voltage kick to step a 3.7 V battery up to 5 V or 12 V.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت دیود معمولی 1N4007 با دیود شاتکی در مدارهای سوئیچینگ فرکانس‌بالا چیست؟", en: "Why do fast switching circuits prefer Schottky diodes over standard 1N4007 diodes?" },
      ],
      vocab: ["Inductor", "Capacitor", "Flyback Diode", "Boost Converter"],
    },
    {
      id: "eng-ec-11",
      difficulty: "senior",
      tags: ["Decoupling", "Bypass Cap", "Power Integrity"],
      question: {
        fa: "چرا کنار تک‌تک پایه‌های تغذیهٔ یک آی‌سی دیجیتال خازن «دکوپلینگ ۱۰۰ نانوفاراد» می‌گذارند و چرا جای فیزیکی آن روی PCB حیاتی است؟",
        en: "Why do engineers place a 100 nF decoupling capacitor right next to every digital IC power pin, and why does physical placement matter?",
      },
      quickAnswer: {
        fa: "در لحظهٔ سوئیچ نانوثانیه‌ای ترانزیستورهای داخل آی‌سی، مسیرهای مسی PCB به دلیل اندوکتانس پارازیتی نمی‌توانند جریان لحظه‌ای را از منبع تغذیه برسانند و ولتاژ روی پایه افت می‌کند. خازن دکوپلینگ مانند یک مخزن محلی این جریان لحظه‌ای را تأمین و نویز فرکانس‌بالا را به زمین شنت می‌کند.",
        en: "During nanosecond CMOS switching bursts, PCB trace inductance blocks the main power supply from reacting fast enough, causing rail droop. A decoupling cap right at the pin acts as a local charge reservoir and high-frequency shunt.",
      },
      steps: [
        {
          title: { fa: "اندوکتانس حلقه دشمن اصلی است", en: "Loop inductance is the enemy" },
          detail: {
            fa: "هر میلی‌متر مسیر اضافی بین خازن، پایهٔ VCC و ویای زمین حدود ۱ نانو‌هانری اندوکتانس اضافه می‌کند؛ پس خازن باید چسبیده به پایهٔ آی‌سی با کمترین مساحت حلقه باشد.",
            en: "Every extra millimeter of trace adds ~1 nH of inductance; placing the cap tight against the IC pin with immediate ground vias minimizes impedance.",
          },
        },
        {
          title: { fa: "چرا چند مقدار مختلف (مثلاً ۱۰µF + ۱۰۰nF)؟", en: "Why combine bulk and ceramic caps (10 µF + 100 nF)?" },
          detail: {
            fa: "خازن‌های واقعی به دلیل ESL فرکانس خودتشدید (SRF) دارند؛ خازن بزرگ‌تر نوسان‌های کندتر و سرامیکی کوچک‌تر پالس‌های ده‌ها مگاهرتزی را پوشش می‌دهد.",
            en: "Real capacitors hit self-resonance due to ESL; pairing a bulk cap with small ceramics maintains low impedance across wide frequency bands.",
          },
        },
      ],
      followUps: [
        { fa: "اثر DC Bias در خازن‌های سرامیکی MLCC کلاس ۲ (مثل X5R در پکیج ۰۴۰۲) چیست؟", en: "How does DC bias derating cut the effective capacitance of small X5R MLCCs?" },
      ],
      vocab: ["Decoupling Capacitor", "Ground Plane", "Trace & Via", "Impedance"],
    },
    {
      id: "eng-ec-12",
      difficulty: "senior",
      tags: ["Impedance", "AC", "Phase"],
      question: {
        fa: "تفاوت «امپدانس (Z)» با «مقاومت (R)» چیست و چرا در مدارهای AC و خطوط سیگنال سریع، تطبیق امپدانس اهمیت دارد؟",
        en: "How does impedance (Z) differ from DC resistance (R), and why does impedance matching matter on high-speed lines?",
      },
      quickAnswer: {
        fa: "مقاومت فقط اتلاف انرژی خالص و مستقل از فرکانس است، اما امپدانس ترکیبی برداری از مقاومت و راکتانس خازنی/سلفی (Z = R + jX) است که با فرکانس تغییر می‌کند و بین ولتاژ و جریان اختلاف فاز می‌اندازد. در خطوط سریع (مثل USB یا RF)، عدم تطبیق امپدانس باعث بازتاب موج و خراب شدن سیگنال می‌شود.",
        en: "Resistance is frequency-independent dissipation, while impedance combines resistance and frequency-dependent reactance (Z = R + jX) with phase shift. On fast links like USB or RF, impedance mismatches reflect energy back and corrupt signals.",
      },
      steps: [
        {
          title: { fa: "قضیهٔ بیشینهٔ انتقال توان در RF", en: "Maximum power transfer in RF" },
          detail: {
            fa: "وقتی امپدانس آنتن (مثلاً ۵۰ اهم) با خط انتقال و فرستنده منطبق نباشد، بخشی از توان ارسالی به فرستنده برمی‌گردد (VSWR بالا) و برد مخابراتی افت می‌کند.",
            en: "If a 50 Ω transmitter feeds a mismatched antenna, reflected power degrades range and can even overheat the PA.",
          },
        },
        {
          title: { fa: "امپدانس مشخصه در PCB", en: "Controlled impedance traces on PCBs" },
          detail: {
            fa: "در USB 2.0 (۹۰ اهم تفاضلی) یا اترنت، عرض مسیر مسی و فاصلهٔ آن از Ground Plane دقیقاً طوری محاسبه می‌شود که امپدانس ثابت بماند.",
            en: "For 90 Ω differential USB or 50 Ω RF traces, trace width and dielectric height above the reference ground plane are engineered precisely.",
          },
        },
      ],
      followUps: [
        { fa: "از چه طول مسیری (نسبت به زمان خیز سیگنال) دیگر نمی‌توان سیم را «نقطه‌ای» فرض کرد و باید خط انتقال دید؟", en: "Relative to signal rise time, when does a PCB trace start behaving as a transmission line?" },
      ],
      vocab: ["Impedance", "Ground Plane", "EMI / EMC", "Oscilloscope"],
    },
    {
      id: "eng-ec-13",
      difficulty: "senior",
      tags: ["Ground", "Return Path", "Ground Loop"],
      question: {
        fa: "چرا «زمین (GND)» در دنیای واقعی صفر ولت ایده‌آل نیست و «حلقهٔ زمین (Ground Loop)» چطور نویز ایجاد می‌کند؟",
        en: "Why isn't GND an ideal 0 V everywhere in real circuits, and how do ground loops inject noise?",
      },
      quickAnswer: {
        fa: "مسیرهای زمین خودشان مقاومت و اندوکتانس دارند؛ وقتی جریان سنگین موتور از همان مسیر زمین سنسور آنالوگ برگردد، افت ولتاژ I×R روی زمین باعث می‌شود دو بخش مدار «صفرِ» متفاوتی ببینند. بعلاوه اگر دو مسیر بازگشت موازی حلقه بسازند، میدان مغناطیسی محیط در آن نویز (مثل هوم ۵۰ هرتز) القا می‌کند.",
        en: "Ground conductors have real resistance and inductance; sharing a return path between a noisy motor and an analog sensor shifts the sensor's 0 V reference. Multiple return paths also form loops that pick up magnetic interference like 50/60 Hz hum.",
      },
      steps: [
        {
          title: { fa: "مسیر بازگشت جریان در فرکانس بالا", en: "Where high-frequency return current actually flows" },
          detail: {
            fa: "جریان DC کوتاه‌ترین مسیر مقاومتی را می‌رود، ولی جریان فرکانس‌بالا مسیر کم‌ترین اندوکتانس یعنی دقیقاً زیرِ مسیر سیگنال روی صفحهٔ زمین را دنبال می‌کند.",
            en: "DC follows least resistance, whereas high-frequency return currents hug directly beneath the signal trace on the ground plane to minimize loop inductance.",
          },
        },
        {
          title: { fa: "اشتباه رایج: بریدن Ground Plane", en: "Common pitfall: splitting the ground plane" },
          detail: {
            fa: "بریدن صفحهٔ زمین به دو تکهٔ آنالوگ و دیجیتال اغلب اوضاع را بدتر می‌کند اگر سیگنالی از روی شکاف عبور کند؛ راه بهتر یک Ground Plane یکپارچه با چیدمان هوشمند قطعات است.",
            en: "Splitting analog and digital ground planes often worsens EMI if traces cross the gap; prefer one solid plane with disciplined component partitioning.",
          },
        },
      ],
      followUps: [
        { fa: "چه زمانی «زمین ستاره‌ای (Star Ground)» در تغذیهٔ صوتی یا قدرت واقعاً ضروری است؟", en: "When is a star-ground topology genuinely needed in audio or power stages?" },
      ],
      vocab: ["Ground (GND)", "Ground Plane", "EMI / EMC", "Signal-to-Noise Ratio (SNR)"],
    },
    {
      id: "eng-ec-14",
      difficulty: "senior",
      tags: ["Power Factor", "Reactive Power", "AC Grid"],
      question: {
        fa: "«ضریب توان (Power Factor)» چیست و چرا شرکت‌های برق کارخانه‌ها را به خاطر ضریب توان پایین جریمه می‌کنند؟",
        en: "What is Power Factor, and why do utilities penalize factories with a low power factor?",
      },
      quickAnswer: {
        fa: "ضریب توان نسبت توان واقعی مصرف‌شده (وات) به توان ظاهری عبوری از سیم‌ها (ولت‌آمپر) است. بارهای سلفی مثل موتورهای القایی باعث اختلاف فاز ولتاژ و جریان می‌شوند؛ در نتیجه سیم‌ها و ترانسفورماتور باید جریان بیشتری برای همان کار مفید تحمل کنند که تلفات I²R شبکه را بالا می‌برد.",
        en: "Power factor is the ratio of real work power (W) to apparent power (VA). Inductive loads like motors shift current out of phase with voltage, forcing utility cables and transformers to carry extra current for the same real work.",
      },
      steps: [
        {
          title: { fa: "مثلث توان (P، Q و S)", en: "The power triangle (P, Q, S)" },
          detail: {
            fa: "توان راکتیو (Q، بر حسب VAR) کاری انجام نمی‌دهد و فقط هر نیم‌سیکل بین منبع و میدان مغناطیسی موتور رفت‌وبرگشت می‌کند.",
            en: "Reactive power (Q, in VAR) does no net mechanical work—it merely sloshes back and forth between grid and motor windings.",
          },
        },
        {
          title: { fa: "اصلاح ضریب توان (PFC)", en: "Power Factor Correction (PFC)" },
          detail: {
            fa: "کارخانه‌ها بانک خازنی برای جبران سلف موتورها نصب می‌کنند و پاورهای کامپیوتر مدرن از مدار Active PFC برای رساندن PF به بالای ۰.۹۵ استفاده می‌کنند.",
            en: "Factories add capacitor banks to cancel motor inductance, while modern PC PSUs use Active PFC circuits to push PF above 0.95.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت ضریب توان جابه‌جایی (Displacement PF) با اعوجاج هارمونیکی (Distortion PF) در منابع تغذیهٔ سوئیچینگ چیست؟", en: "How does harmonic distortion PF differ from phase-shift displacement PF in switching supplies?" },
      ],
      vocab: ["Power Factor", "Electrical Power (Watt)", "Inductor", "AC vs DC"],
    },
    {
      id: "eng-ec-15",
      difficulty: "senior",
      tags: ["Creepage", "Clearance", "High Voltage"],
      question: {
        fa: "در طراحی بردهای متصل به برق شهر (۲۲۰ ولت)، تفاوت «فاصلهٔ هوایی (Clearance)» و «فاصلهٔ خزشی (Creepage)» چیست؟",
        en: "On a 220 V mains PCB, what is the difference between Clearance and Creepage, and why are both regulated?",
      },
      quickAnswer: {
        fa: "Clearance کوتاه‌ترین فاصلهٔ مستقیم از طریق هوا بین دو هادی است (برای جلوگیری از قوس الکتریکی هنگام اسپایک ولتاژ)، اما Creepage کوتاه‌ترین مسیر روی سطح عایق PCB است (برای جلوگیری از ردگیری جریان هنگام نشستن گردوغبار و رطوبت). ایجاد شیار (Slot) در برد Creepage را بدون تغییر Clearance افزایش می‌دهد.",
        en: "Clearance is the shortest line-of-sight air gap between conductors (preventing arcing under surges), whereas Creepage is the shortest path along the insulating PCB surface (preventing tracking under dust and humidity). Milling a PCB slot increases creepage.",
      },
      steps: [
        {
          title: { fa: "ایزولاسیون اولیه و ثانویه", en: "Primary-to-secondary isolation" },
          detail: {
            fa: "در شارژر موبایل بین بخش ۲۲۰ ولت (اولیه) و خروجی ۵ ولت لمس‌پذیر (ثانویه) باید ایزولاسیون تقویت‌شده (معمولاً ۶ تا ۸ میلی‌متر) و اپتوکوپلر استاندارد وجود داشته باشد.",
            en: "Between mains primary and touchable 5 V secondary, safety standards mandate reinforced isolation (typically 6–8 mm) across transformers and optocouplers.",
          },
        },
        {
          title: { fa: "اثر ارتفاع از سطح دریا و درجهٔ آلودگی", en: "Altitude and pollution degree factors" },
          detail: {
            fa: "در ارتفاعات بالا هوا رقیق‌تر است و Clearance بیشتری لازم است؛ در محیط‌های صنعتی مرطوب و گردآلود، Creepage بزرگ‌تر و پوشش Conformal Coating الزامی می‌شود.",
            en: "Thinner air at high altitude requires larger clearances, while dusty humid factories demand longer creepage or conformal coating.",
          },
        },
      ],
      followUps: [
        { fa: "نقش خازن ایمنی کلاس Y (Y-Capacitor) بین زمین اولیه و ثانویه در عبور از تست EMC چیست؟", en: "Why do isolated power supplies bridge primary and secondary with a safety-rated Y-capacitor?" },
      ],
      vocab: ["Creepage & Clearance", "PCB (Printed Circuit Board)", "Transformer", "FCC / CE Certification"],
    },
  ],
};
