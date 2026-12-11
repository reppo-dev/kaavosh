import type { InterviewField } from "../../schema";

/**
 * DATA FILE — Engineering Questions Track 8/8: Robotics, PID Control, Testing & Hardware Product Launch (15 Qs: 5 junior, 5 mid, 5 senior).
 * Consumed by: src/data/engineering/questions/index.ts
 */
export const roboticsPidHardwareProductQuestions: InterviewField = {
  slug: "robotics-pid-testing-evt-dvt-pvt",
  title: {
    fa: "رباتیک، کنترل PID، تست قابلیت‌اطمینان و تولید محصول سخت‌افزاری",
    en: "Robotics, PID Control, Reliability Testing & Hardware Launch",
  },
  description: {
    fa: "از کنترل حلقه-بسته و تنظیم PID تا سینماتیک معکوس، فیلتر کالمن و SLAM، تست‌های EMC/IP/HALT و چرخهٔ EVT/DVT/PVT تا تولید انبوه.",
    en: "From closed-loop PID tuning to inverse kinematics, Kalman filters, SLAM, EMC/IP/HALT testing, and EVT/DVT/PVT mass production.",
  },
  icon: "bot",
  accent: "rose",
  questions: [
    {
      id: "eng-rp-01",
      difficulty: "junior",
      tags: ["Open-Loop", "Closed-Loop", "Feedback"],
      question: {
        fa: "تفاوت کنترل «حلقه-باز (Open-Loop)» و «حلقه-بسته (Closed-Loop)» چیست و چه زمانی حلقه-باز دیگر پاسخگو نیست؟",
        en: "What separates Open-Loop from Closed-Loop control, and when does an open-loop system fail?",
      },
      quickAnswer: {
        fa: "در حلقه-باز فرمان ثابت داده می‌شود بدون آنکه خروجی واقعی اندازه‌گیری شود (مثل توستر تایمری یا موتور استپر ساده). در حلقه-بسته، سنسور پیوسته خروجی واقعی را با هدف (Setpoint) مقایسه می‌کند و خطا را اصلاح می‌کند (مثل کروز کنترل در سربالایی). هرگاه اغتشاش خارجی (باد، شیب، تغییر بار) وجود داشته باشد، حلقه-بسته ضروری است.",
        en: "Open-loop sends commands without measuring the result (a timed toaster or basic stepper). Closed-loop continuously reads a sensor, compares against the setpoint, and corrects error (cruise control climbing a hill). Whenever external disturbances or changing loads exist, closed-loop feedback is mandatory.",
      },
      steps: [
        {
          title: { fa: "هزینهٔ حلقه-بسته: ریسک ناپایداری!", en: "Closed-loop trade-off: instability risk" },
          detail: {
            fa: "حلقه-باز هیچ‌گاه دچار نوسان کنترلر نمی‌شود، اما در حلقه-بسته اگر بهره بیش‌ازحد زیاد یا تأخیر سنسور بالا باشد سیستم شروع به لرزش و واگرایی می‌کند.",
            en: "Open-loop never oscillates from feedback, whereas too much gain or sensor lag in a closed loop can drive violent instability.",
          },
        },
        {
          title: { fa: "ترکیب برنده: Feedforward + Feedback", en: "Winning combo: Feedforward + Feedback" },
          detail: {
            fa: "در بازوهای رباتیک مدرن، مدل فیزیکی (Feedforward) ۹۰٪ گشتاور لازم برای غلبه بر جاذبه را فوری می‌دهد و حلقهٔ بسته فقط ۱۰٪ خطای باقی‌مانده را جمع می‌کند.",
            en: "Modern robots use physics-based feedforward to supply ~90% of gravity/inertia torque immediately while feedback trims the remaining 10%.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در چاپگرهای سه‌بعدی اقتصادی از موتور استپر حلقه-باز استفاده می‌شود اما در CNC صنعتی از سرووی حلقه-بسته؟", en: "Why do budget 3D printers get away with open-loop steppers while industrial CNC mills require closed-loop servos?" },
      ],
      visual: "pid-control-loop-response",
      vocab: ["Open-Loop vs Closed-Loop", "PID Controller", "Actuator", "Rotary Encoder"],
    },
    {
      id: "eng-rp-02",
      difficulty: "junior",
      tags: ["PID", "Kp", "Overshoot"],
      question: {
        fa: "سه جملهٔ «P (تناسبی)»، «I (انتگرالی)» و «D (مشتقی)» در کنترلر PID هرکدام به زبان شهودی چه کاری انجام می‌دهند؟",
        en: "Intuitively, what role do the Proportional (P), Integral (I), and Derivative (D) terms each play in a PID controller?",
      },
      quickAnswer: {
        fa: "P به «خطای الان» واکنش نشان می‌دهد (هرچه از هدف دورتری محکم‌تر هل بده). I «خطاهای انباشتهٔ گذشته» را جمع می‌کند تا خطای ماندگار (Steady-State Error) را به صفر برساند. D به «سرعت نزدیک شدن (آینده)» نگاه می‌کند و مثل کمک‌فنر ترمز می‌گیرد تا از پرش بیش‌ازحد (Overshoot) و نوسان جلوگیری کند.",
        en: "P reacts to present error (push harder when farther away). I accumulates past error to eliminate stubborn Steady-State Error. D tracks how fast error is changing—acting like a damper to brake early and prevent overshoot and ringing.",
      },
      steps: [
        {
          title: { fa: "قیاس پارک کردن خودرو", en: "The car-parking analogy" },
          detail: {
            fa: "فشار گاز متناسب با فاصله تا خط پارک = P؛ فشار ملایم اضافی برای رد شدن از شیب جزئی پارکینگ = I؛ گرفتن ترمز وقتی خیلی سریع به خط نزدیک می‌شوید = D.",
            en: "Gas proportional to distance = P; gentle extra push up a slight curb = I; braking early as you approach fast = D.",
          },
        },
        {
          title: { fa: "ترتیب کلاسیک تنظیم دستی PID", en: "Classic manual tuning order" },
          detail: {
            fa: "ابتدا I و D را صفر بگذارید، Kp را بالا ببرید تا پاسخ سریع ولی با کمی نوسان شود؛ سپس Kd را اضافه کنید تا Overshoot را بخواباند؛ در آخر کمی Ki برای حذف خطای ماندگار اضافه کنید.",
            en: "Zero I and D, raise Kp for brisk response, add Kd to damp overshoot, and finally dial in just enough Ki to clear steady-state offset.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در کنترلرهای سرعت یا دما بسیاری از مهندسان فقط از PI (بدون D) استفاده می‌کنند؟", en: "Why do many slow temperature or noisy flow loops run PI-only with Derivative turned off?" },
      ],
      visual: "pid-control-loop-response",
      vocab: ["PID Controller", "Proportional Gain (Kp)", "Overshoot & Settling Time", "Steady-State Error"],
    },
    {
      id: "eng-rp-03",
      difficulty: "junior",
      tags: ["Kinematics", "DOF", "End Effector"],
      question: {
        fa: "تفاوت «سینماتیک مستقیم (Forward Kinematics)» و «سینماتیک معکوس (Inverse Kinematics)» در یک بازوی رباتیک ۶ درجهٔ آزادی (6-DOF) چیست؟",
        en: "What is the difference between Forward Kinematics and Inverse Kinematics on a 6-DOF robot arm?",
      },
      quickAnswer: {
        fa: "در سینماتیک مستقیم، زاویهٔ تک‌تک موتورهای مفاصل را داریم و به سادگی مختصات سه‌بعدی نوک بازو (End Effector) را حساب می‌کنیم—همیشه یک پاسخ یکتا دارد. در سینماتیک معکوس، می‌خواهیم نوک بازو به نقطهٔ (x, y, z) با جهت مشخص برود و باید زاویهٔ مفاصل را بیابیم—که سخت‌تر است، ممکن است چند جواب (آرنج بالا/پایین) یا هیچ جوابی نداشته باشد.",
        en: "Forward Kinematics takes known joint angles and computes exact 3D End Effector pose—straightforward with one unique answer. Inverse Kinematics starts from a desired (x, y, z, orientation) target and solves the required joint angles—harder, with multiple solutions (elbow-up/down) or unreachable singularities.",
      },
      steps: [
        {
          title: { fa: "چرا ۶ درجهٔ آزادی (6-DOF) عدد جادویی است؟", en: "Why 6-DOF is the magic number in 3D space" },
          detail: {
            fa: "یک جسم صلب در فضا دقیقاً ۶ آزادی دارد: ۳ انتقال (X, Y, Z) و ۳ چرخش (Roll, Pitch, Yaw)؛ بنابراین یک بازوی 6-DOF می‌تواند ابزار را در هر نقطه و با هر زاویه‌ای در فضای کاری قرار دهد.",
            en: "A rigid body has 3 translations (X, Y, Z) and 3 rotations (Roll, Pitch, Yaw), so 6-DOF reaches any position and orientation inside its workspace.",
          },
        },
        {
          title: { fa: "نقاط تکینه (Kinematic Singularities)", en: "Watch out for kinematic singularities" },
          detail: {
            fa: "وقتی دو محور مفصل هم‌راستا شوند (مثل باز شدن کامل آرنج)، ربات یک درجه آزادی از دست می‌دهد و معادلات IK سرعت‌های نامحدود به موتورها فرمان می‌دهند.",
            en: "When two joint axes align (like a fully straight arm), the robot loses a DOF and IK commands infinite joint speeds.",
          },
        },
      ],
      followUps: [
        { fa: "بازوی ۷ درجهٔ آزادی (7-DOF، مثل دست انسان) چه مزیت اضافی نسبت به 6-DOF هنگام کار کنار موانع دارد؟", en: "What extra capability does a redundant 7-DOF arm gain when working around obstacles?" },
      ],
      vocab: ["Forward Kinematics", "Inverse Kinematics (IK)", "Degrees of Freedom (DOF)", "End Effector"],
    },
    {
      id: "eng-rp-04",
      difficulty: "junior",
      tags: ["IP Rating", "IP67", "Testing"],
      question: {
        fa: "در استاندارد «IP67» یا «IP68» هر دو رقم دقیقاً چه معنایی دارند و چرا یک ساعت IP67 لزوماً در برابر شست‌وشوی فشارقوی کارواش ایمن نیست؟",
        en: "What do the two digits in IP67 / IP68 mean, and why isn't an IP67 enclosure automatically safe against high-pressure water jets?",
      },
      quickAnswer: {
        fa: "رقم اول مقاومت در برابر جامدات و گردوغبار (۰ تا ۶؛ ۶ = کاملاً ضدغبار) و رقم دوم مقاومت در برابر آب است (۷ = غوطه‌وری موقت تا عمق ۱ متر برای ۳۰ دقیقه؛ ۸ = غوطه‌وری عمیق‌تر/طولانی‌تر). اما IP67 فقط فشار آرام غوطه‌وری را تست می‌کند، نه جت پرفشار آب (IP66 / IP69K) که می‌تواند واشر را کنار بزند!",
        en: "The first digit rates dust/solid ingress (0–6; 6 = dust-tight) and the second rates water (7 = 1 m immersion for 30 min; 8 = deeper/longer immersion). Crucially, IP67 does NOT automatically cover high-pressure water jets (IP66 or hot-jet IP69K)—products needing both must pass and list both.",
      },
      steps: [
        {
          title: { fa: "واشر اورینگ (O-Ring) و نسبت فشردگی", en: "O-ring groove compression design" },
          detail: {
            fa: "برای آب‌بندی IP67، واشر سیلیکونی باید حدود ۲۰ تا ۳۰٪ فشرده شود و فضای خالی جانبی در شیار برای انبساط داشته باشد؛ اگر بیش از حد له شود پاره می‌شود و اگر کم فشرده شود نشت می‌کند.",
            en: "Static O-rings target ~20–30% squeeze with groove room for thermal expansion—too little leaks, too much shears the seal.",
          },
        },
        {
          title: { fa: "نقاط ضعف همیشگی: کانکتورها و دکمه‌ها", en: "Usual failure spots: ports and seams" },
          detail: {
            fa: "آب‌بندی پورت USB-C، میکروفون (ممبران آکوستیک ePTFE) و پیچ‌های بدنه سخت‌ترین بخش‌های طراحی IP67 هستند.",
            en: "USB-C ports, microphones (ePTFE acoustic membranes), and screw bosses are where most IP67 prototypes leak first.",
          },
        },
      ],
      followUps: [
        { fa: "چگونه در خط تولید انبوه بدون خیس کردن تک‌تک گوشی‌ها، تست ضدآب IP67 را ظرف ۵ ثانیه با افت فشار هوا (Air Decay Leak Test) انجام می‌دهند؟", en: "How do smartphone factories verify IP67 waterproofing in 5 seconds without dunking every phone in water?" },
      ],
      vocab: ["IP Rating (IP67 / IP68)", "Drop & Vibration Test", "DFM (Design for Manufacturability)", "Yield Rate (FPY)"],
    },
    {
      id: "eng-rp-05",
      difficulty: "junior",
      tags: ["EVT", "DVT", "PVT", "Hardware Launch"],
      question: {
        fa: "مراحل چهارگانهٔ ساخت محصول سخت‌افزاری «POC ← EVT ← DVT ← PVT» چیست و هدف اصلی هر مرحله چیست؟",
        en: "What are the POC → EVT → DVT → PVT hardware development gates, and what question does each stage answer?",
      },
      quickAnswer: {
        fa: "POC (بردبورد/نمونهٔ اولیه): آیا ایده از نظر فیزیکی ممکن است؟ EVT (اعتبارسنجی مهندسی، ۱۰–۵۰ عدد): آیا PCB و مکانیک واقعی کار می‌کنند؟ DVT (اعتبارسنجی طراحی، ۵۰–۳۰۰ عدد): آیا محصول با قطعات و قالب نهایی از تمام تست‌های سخت (EMC، سقوط، گرما، عمر) سربلند بیرون می‌آید؟ PVT (اعتبارسنجی تولید، ۵۰۰–۲۰۰۰ عدد): آیا خط کارخانه می‌تواند آن را سریع، تکرارپذیر و با Yield بالا (بالای ۹۵٪) تولید کند؟",
        en: "POC proves the core physics works. EVT (10–50 units) proves real PCBs and enclosures function functionally. DVT (50–300 units) runs tooling-intent units through brutal reliability, drop, thermal, and FCC/CE certification tests. PVT (500–2,000 units) validates that the factory line hits target cycle time and >95% yield before mass production.",
      },
      steps: [
        {
          title: { fa: "قفل کردن طراحی پیش از DVT", en: "Design freeze before DVT" },
          detail: {
            fa: "تغییر قالب فولادی یا برد PCB بعد از DVT یعنی تکرار آزمایش‌های پرهزینهٔ FCC/CE و تأخیر چندماهه در عرضهٔ محصول.",
            en: "Changing steel molds or PCBs after DVT triggers expensive re-certification and months of launch slip.",
          },
        },
        {
          title: { fa: "نمونهٔ طلایی (Golden Sample) در PVT", en: "Sign off the Golden Sample in PVT" },
          detail: {
            fa: "در پایان DVT/PVT چند واحد کاملاً بی‌نقص مهروموم و امضا می‌شوند (Golden Sample) تا مرجع رسمی کنترل کیفیت کارخانه در تولید انبوه باشند.",
            en: "Signed Golden Samples serve as the factory's physical quality reference for color, fit, finish, and performance during mass production.",
          },
        },
      ],
      followUps: [
        { fa: "چرا ساختن یک نمونهٔ اولیهٔ کارا روی میز کار فقط ۲۰٪ راه تا تولید انبوه سخت‌افزاری است؟", en: "Why do hardware veterans say a working benchtop prototype is only 20% of the journey to shipping a product?" },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
      vocab: ["POC / Breadboard Prototype", "EVT (Engineering Validation)", "DVT (Design Validation)", "PVT (Production Validation)"],
    },
    {
      id: "eng-rp-06",
      difficulty: "mid",
      tags: ["Integral Windup", "Derivative Kick", "PID"],
      question: {
        fa: "دو باگ معروف پیاده‌سازی واقعی کنترلر PID یعنی «انباشت انتگرال (Integral Windup)» و «ضربهٔ مشتقی (Derivative Kick)» چیستند و چطور در کد اصلاح می‌شوند؟",
        en: "What are Integral Windup and Derivative Kick in real PID firmware, and how do you fix both cleanly?",
      },
      quickAnswer: {
        fa: "Integral Windup وقتی رخ می‌دهد که عملگر به سقف توان (مثلاً ۱۰۰٪ PWM) رسیده اما جملهٔ انتگرال همچنان خطا را جمع و بزرگ‌تر می‌کند؛ پس وقتی سیستم به هدف می‌رسد، انتگرال عظیم باعث Overshoot شدید می‌شود (راه حل: محدود کردن/توقف انتگرال هنگام اشباع — Anti-Windup). Derivative Kick پرش ناگهانی خروجی هنگام تغییر پله‌ای هدف (Setpoint) است (راه حل: مشتق‌گیری فقط از مقدار سنسور، نه از خطا).",
        en: "Integral Windup happens when the actuator saturates (100% PWM) while the integral keeps piling up, causing massive overshoot once the target is reached—fix it by clamping/pausing integration during saturation. Derivative Kick spikes output whenever the setpoint jumps—fix it by taking the derivative on measurement (`-d(PV)/dt`) instead of error.",
      },
      steps: [
        {
          title: { fa: "فیلتر کردن جملهٔ مشتقی (D)", en: "Low-pass filter the Derivative term" },
          detail: {
            fa: "مشتق‌گیری از سیگنال سنسور پرنویز، نویزهای فرکانس بالا را به شدت تقویت و موتور را ویبره‌دار می‌کند؛ همیشه یک فیلتر پایین‌گذر ملایم روی جملهٔ D می‌گذارند.",
            en: "Differentiating raw sensor noise amplifies high-frequency jitter into actuator chatter—always pair D with a low-pass filter.",
          },
        },
        {
          title: { fa: "نرخ اجرای ثابت (Fixed dt)", en: "Run PID at a strictly fixed sample rate" },
          detail: {
            fa: "اگر حلقهٔ PID با تایمر سخت‌افزاری در فرکانس دقیقاً ثابت (مثلاً ۱ کیلوهرتز) اجرا شود، رفتار Ki و Kd کاملاً تکرارپذیر و بدون لرزش خواهد بود.",
            en: "Executing the PID loop on a fixed hardware timer interrupt keeps Ki and Kd scaling deterministic.",
          },
        },
      ],
      followUps: [
        { fa: "در یک ربات با دو حلقهٔ تودرتو (Cascaded PID: موقعیت بیرون، سرعت یا جریان درون)، چرا حلقهٔ درونی باید ۵ تا ۱۰ برابر سریع‌تر باشد؟", en: "In a cascaded motor control loop (position outer, velocity/current inner), why must the inner loop run 5–10× faster?" },
      ],
      visual: "pid-control-loop-response",
      vocab: ["Integral Windup", "Derivative Kick", "PID Controller", "Overshoot & Settling Time"],
    },
    {
      id: "eng-rp-07",
      difficulty: "mid",
      tags: ["SLAM", "LiDAR", "Kalman Filter"],
      question: {
        fa: "«SLAM (مکان‌یابی و نقشه‌برداری هم‌زمان)» در ربات جاروبرقی یا خودروی خودران چه معمایی را حل می‌کند و نقش «LiDAR»، «IMU» و «فیلتر کالمن» چیست؟",
        en: "What chicken-and-egg problem does SLAM solve in robot vacuums and autonomous cars, and how do LiDAR, IMU, and Kalman Filters cooperate?",
      },
      quickAnswer: {
        fa: "برای دانستن مکان خود به نقشه نیاز دارید و برای ساخت نقشه باید مکان خود را بدانید! SLAM با ترکیب تخمین حرکت (انکودر چرخ + IMU از طریق فیلتر کالمن) و اسکن محیط (LiDAR یا دوربین)، هم‌زمان نقشه می‌سازد و هنگام برگشتن به یک اتاق آشنا (Loop Closure) تمام خطاهای انباشتهٔ مسیر را یک‌جا اصلاح می‌کند.",
        en: "To map an unknown building you need your location, yet to know your location you need a map! SLAM fuses short-term odometry (encoders + IMU via Kalman/EKF) with LiDAR/camera scans, using Loop Closure when revisiting landmarks to snap accumulated drift back into global alignment.",
      },
      steps: [
        {
          title: { fa: "چرا ادومتری چرخ به تنهایی شکست می‌خورد؟", en: "Why wheel odometry alone drifts fast" },
          detail: {
            fa: "لغزش ریز چرخ روی فرش یا خطای ۱ میلی‌متری قطر تایر پس از ۱۰ متر حرکت باعث چند ده سانتی‌متر انحراف زاویه و مکان می‌شود.",
            en: "Tiny tire slip or 1 mm wheel-diameter error compounds into huge heading and position drift within meters.",
          },
        },
        {
          title: { fa: "نقش ROS 2 در معماری نرم‌افزار ربات", en: "ROS 2 as the robotics middleware" },
          detail: {
            fa: "ROS 2 گره‌های مستقل درایور LiDAR، کنترل موتور، الگوریتم SLAM و برنامه‌ریز مسیر را با پیام‌رسانی بلادرنگ (DDS) به هم وصل می‌کند.",
            en: "ROS 2 connects modular LiDAR drivers, motor controllers, SLAM nodes, and path planners over real-time DDS topics.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در راهروهای بسیار بلند و بی‌نشان (بدون در و پنجره)، الگوریتم LiDAR SLAM ممکن است دچار خطای لغزش طولی شود؟", en: "Why do featureless long hallways challenge 2D LiDAR SLAM?" },
      ],
      vocab: ["SLAM", "LiDAR", "Sensor Fusion (Kalman Filter)", "ROS 2"],
    },
    {
      id: "eng-rp-08",
      difficulty: "mid",
      tags: ["EMI", "EMC", "FCC", "CE"],
      question: {
        fa: "تفاوت «تست تشعشع (Emissions)» و «تست مصونیت (Immunity)» در گواهینامه‌های «FCC / CE» چیست و چه چیزی بیشترین نرخ رد شدن را در آزمایشگاه EMC دارد؟",
        en: "What separates Emissions from Immunity in FCC/CE EMC certification, and what most commonly causes a hardware product to fail?",
      },
      quickAnswer: {
        fa: "تشعشع (Emissions) بررسی می‌کند دستگاه شما نویز رادیویی مزاحم (تشعشعی یا از طریق سیم برق) پخش نکند که رادیو یا وای‌فای همسایه را مختل کند. مصونیت (Immunity) بررسی می‌کند خود دستگاه شما زیر بمباران امواج رادیویی، ESD و نوسان برق شهر ریست نشود. بیشترین شکست‌ها ناشی از کابل‌های شیلدنشده که نقش آنتن بازی می‌کنند، نبود Ground Plane یکپارچه و مبدل‌های سوئیچینگ بدون فیلتر است.",
        en: "Emissions tests ensure your device doesn't radiate or conduct RF noise that jams nearby radios. Immunity tests verify your product survives ESD zaps, RF fields, and power surges without glitching. The #1 cause of lab failures is unshielded cables acting as dipole antennas driven by noisy switching regulators or split ground planes.",
      },
      steps: [
        {
          title: { fa: "تست پیش‌انطباق (Pre-Compliance) پیش از آزمایشگاه رسمی", en: "Run pre-compliance before booking the official lab" },
          detail: {
            fa: "آزمایشگاه رسمی روزی چند هزار دلار هزینه دارد؛ با یک Spectrum Analyzer ارزان و پروب میدان نزدیک (Near-Field Probe) در دفتر کار می‌توانید ۹۰٪ نقاط داغ EMI را قبل از DVT اصلاح کنید.",
            en: "Accredited chambers cost thousands per day; checking boards in-house with a spectrum analyzer and near-field probes catches 90% of hot spots before DVT.",
          },
        },
        {
          title: { fa: "فریت بید، چوک مد مشترک و ماژول‌های پیش‌گواهی", en: "Pre-certified RF modules & common-mode chokes" },
          detail: {
            fa: "استفاده از ماژول وای‌فای/بلوتوث دارای گواهی FCC آماده (مثل ماژول شیلددار ESP32) و چوک مد مشترک روی USB/پاور ده‌ها هزار دلار در هزینهٔ گواهینامه صرفه‌جویی می‌کند.",
            en: "Using pre-certified shielded BLE/Wi-Fi modules plus common-mode chokes on USB and mains saves tens of thousands in RF certification.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت نویز «مد تفاضلی (Differential Mode)» و «مد مشترک (Common Mode)» چیست و چرا مد مشترک عامل اصلی تشعشع از کابل‌هاست؟", en: "Why does tiny common-mode current on a cable radiate far more EMI than large differential-mode current?" },
      ],
      vocab: ["EMI / EMC", "FCC / CE Certification", "Spectrum Analyzer", "Ground Plane"],
    },
    {
      id: "eng-rp-09",
      difficulty: "mid",
      tags: ["FMEA", "8D", "Quality"],
      question: {
        fa: "تفاوت «FMEA (تحلیل پیشگیرانهٔ حالات شکست)» و «تحلیل ریشه‌ای 8D» چیست و هرکدام در چه مرحله‌ای از عمر محصول به کار می‌روند؟",
        en: "How do FMEA and 8D Root Cause Analysis differ, and at which stage of a hardware product's life is each used?",
      },
      quickAnswer: {
        fa: "FMEA پیشگیرانه و قبل از تولید است: تیم تمام خرابی‌های احتمالی را فهرست می‌کند و با ضرب شدت (Severity) × احتمال وقوع (Occurrence) × قابلیت کشف (Detection) عدد ریسک (RPN) می‌سازد تا خطرات بحرانی را در طراحی حذف کند. روش 8D واکنشی است: وقتی خرابی واقعی در کارخانه یا دست مشتری رخ داد، ابتدا قطعات معیوب را مهار (Containment) می‌کند، علت ریشه‌ای واقعی را می‌یابد و با تغییر دائمی مانع تکرار می‌شود.",
        en: "FMEA is proactive before launch: rank potential failures by Severity × Occurrence × Detection (RPN) to design out top risks early. 8D is reactive when real failures strike: immediately contain bad stock, isolate true root cause, implement permanent corrective actions, and verify it never recurs.",
      },
      steps: [
        {
          title: { fa: "تلهٔ رایج در 8D: قانع شدن به علامت ظاهری", en: "Don't stop at surface symptoms in 8D" },
          detail: {
            fa: "«اپراتور پیچ را شل بست» علت ریشه‌ای نیست! با تکنیک «۵ چرا» به علت سیستمی می‌رسیم (مثلاً پیچ‌گوشتی گشتاوری کالیبره نبود یا نبود Poka-Yoke).",
            en: "'Operator left screw loose' is not a root cause—5-Whys uncovers missing torque-driver calibration or lack of Poka-Yoke.",
          },
        },
        {
          title: { fa: "تفاوت DFMEA (طراحی) و PFMEA (فرآیند تولید)", en: "DFMEA vs. PFMEA" },
          detail: {
            fa: "DFMEA خطاهای طراحی (مثل گرمای بیش‌ازحد باتری) و PFMEA خطاهای خط کارخانه (مثل جابه‌جا چیدن قطعه یا چسب ناکافی) را پوشش می‌دهد.",
            en: "DFMEA tackles design flaws (e.g., thermal overload), while PFMEA prevents factory process defects (e.g., wrong adhesive cure).",
          },
        },
      ],
      followUps: [
        { fa: "چرا در FMEA حتی اگر عدد RPN متوسط باشد، هر خطایی با شدت ایمنی ۹ یا ۱۰ (خطر آتش‌سوزی یا برق‌گرفتگی) باید اولویت مطلق بگیرد؟", en: "Why must any FMEA Severity 9–10 safety hazard be mitigated regardless of its total RPN score?" },
      ],
      vocab: ["FMEA", "Root Cause Analysis (8D)", "Yield Rate (FPY)", "ECO (Engineering Change Order)"],
    },
    {
      id: "eng-rp-10",
      difficulty: "mid",
      tags: ["BOM", "MOQ", "NRE", "Supply Chain"],
      question: {
        fa: "در برنامه‌ریزی مالی یک استارتاپ سخت‌افزاری، تفاوت «BOM Cost»، «هزینهٔ NRE / قالب‌سازی (Tooling)»، «MOQ» و «Lead Time» چیست؟",
        en: "In hardware product economics, how do BOM Cost, NRE / Tooling Cost, MOQ, and Lead Time shape your launch budget and schedule?",
      },
      quickAnswer: {
        fa: "BOM Cost هزینهٔ قطعات هر واحد محصول است (که با بالا رفتن تیراژ کاهش می‌یابد). NRE و Tooling هزینه‌های یک‌بارهٔ پیش از تولید هستند (طراحی، قالب‌های فولادی، جیگ تست و گواهینامه). MOQ حداقل تعداد سفارش کارخانه یا تأمین‌کننده است، و Lead Time زمان انتظار از سفارش تا تحویل (گاهی ۱۶ تا ۲۶ هفته برای تراشه‌های خاص) که باید خیلی جلوتر پیش‌خرید شوند.",
        en: "BOM Cost is the per-unit parts cost (dropping with volume). NRE and Tooling are one-time upfront fees (molds, test fixtures, certification). MOQ is the minimum order quantity a supplier accepts, and Lead Time is the wait from PO to delivery (often 12–26 weeks for specialty ICs).",
      },
      steps: [
        {
          title: { fa: "قانون سرانگشتی قیمت خرده‌فروشی (۴ تا ۵ برابر COGS)", en: "The 4–5× COGS retail pricing rule" },
          detail: {
            fa: "هزینهٔ BOM تنها بخشی از بهای تمام‌شده (COGS) است؛ مونتاژ، تست، بسته‌بندی، حمل، گمرک، ضایعات و مرجوعی را هم باید اضافه کرد تا حاشیهٔ سود سالم بماند.",
            en: "Raw BOM is only part of landed COGS—add assembly, test, packaging, freight, tariffs, scrap, and RMA returns.",
          },
        },
        {
          title: { fa: "ریسک تک‌تأمین‌کننده و Second Sourcing", en: "Mitigate shortages with Second Sourcing" },
          detail: {
            fa: "اگر کل تولید ۱۰۰ هزار دلاری شما معطل یک رگولاتور ۵۰ سنتیِ تک‌منبعی شود که Lead Time آن ناگهان ۵۰ هفته شد، خط تولید می‌خوابد؛ برای قطعات حیاتی همیشه قطعهٔ جایگزین سازگار (Second Source) تعریف می‌کنند.",
            en: "One $0.50 single-sourced regulator jumping to a 50-week lead time can halt a $100k factory run—qualify drop-in second sources early.",
          },
        },
      ],
      followUps: [
        { fa: "در کار با «کارخانهٔ قراردادی (CM)»، چرا باید مالکیت قالب‌های فولادی (Tooling Ownership) صریحاً در قرارداد به نام شما ثبت شود؟", en: "When working with a Contract Manufacturer (CM), why must your contract explicitly guarantee your legal ownership of custom molds and test fixtures?" },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
      vocab: ["BOM (Bill of Materials)", "NRE (Non-Recurring Engineering)", "MOQ (Minimum Order Quantity)", "Lead Time"],
    },
    {
      id: "eng-rp-11",
      difficulty: "senior",
      tags: ["Bode Plot", "Control Theory", "Stability"],
      question: {
        fa: "در نظریهٔ کنترل، «نمودار بُد (Bode Plot)»، «حاشیهٔ فاز (Phase Margin)» و «حاشیهٔ بهره (Gain Margin)» چطور پایداری یک سیستم حلقه-بسته (موتور یا مبدل سوئیچینگ) را پیش‌بینی می‌کنند؟",
        en: "How do a Bode Plot, Phase Margin, and Gain Margin predict whether a closed-loop motor drive or switching power supply will stay stable?",
      },
      quickAnswer: {
        fa: "نمودار بُد پاسخ فرکانسی بهره (دسی‌بل) و تغییر فاز (درجه) حلقهٔ باز را نشان می‌دهد. اگر در فرکانسی که تغییر فاز به ۱۸۰− درجه می‌رسد (فیدبک منفی به فیدبک مثبت تبدیل می‌شود!) بهره هنوز ≥ ۰ dB (برابر ۱ یا بیشتر) باشد، سیستم نوسانگر و ناپایدار می‌شود. حاشیهٔ فاز (فاصلهٔ فاز از ۱۸۰− در نقطهٔ ۰ dB) باید معمولاً بالای ۴۵ تا ۶۰ درجه و حاشیهٔ بهره بالای ۶ تا ۱۰ dB باشد.",
        en: "A Bode plot graphs open-loop gain (dB) and phase (degrees) vs. frequency. If phase hits −180° (flipping negative feedback into positive feedback) while gain is still ≥0 dB, the system oscillates. Designers target >45–60° Phase Margin (at 0 dB crossover) and >6–10 dB Gain Margin for crisp, well-damped stability.",
      },
      steps: [
        {
          title: { fa: "چرا تأخیر زمانی (Time Delay) قاتل حاشیهٔ فاز است؟", en: "Time delay eats phase margin rapidly" },
          detail: {
            fa: "تأخیر نمونه‌برداری دیجیتال یا فیلتر سنگین بدون آنکه بهره را کم کند، فاز منفی خطی با فرکانس اضافه می‌کند و حاشیهٔ فاز را در فرکانس‌های بالا به سرعت نابود می‌کند.",
            en: "Digital sampling delay adds pure negative phase lag without cutting gain, rapidly eroding phase margin at higher bandwidths.",
          },
        },
        {
          title: { fa: "محدودیت پهنای باند روی رزونانس مکانیکی", en: "Notch filters for mechanical resonances" },
          detail: {
            fa: "اگر کوپلینگ یا اسکلت ربات در ۲۰۰ هرتز تشدید مکانیکی داشته باشد، مهندس کنترل یک فیلتر شکاف (Notch Filter) دقیقاً روی ۲۰۰ هرتز می‌گذارد تا حلقهٔ PID آن را تحریک نکند.",
            en: "If a robot shaft resonates at 200 Hz, adding a digital notch filter at 200 Hz lets you push servo gain higher without exciting mechanical ringing.",
          },
        },
      ],
      followUps: [
        { fa: "مفهوم «تابع تبدیل (Transfer Function)» و محل قطب‌ها (Poles) در نیم‌صفحهٔ چپ صفحهٔ s چه ارتباطی با پایداری دارد؟", en: "How do the poles of a Transfer Function in the left-half s-plane determine system stability and damping?" },
      ],
      vocab: ["Bode Plot", "Transfer Function", "Open-Loop vs Closed-Loop", "PID Controller"],
    },
    {
      id: "eng-rp-12",
      difficulty: "senior",
      tags: ["HALT", "HASS", "MTBF", "Reliability"],
      question: {
        fa: "تفاوت تست‌های «HALT (تست تسریع‌شدهٔ عمر)» و «HASS» با تست‌های عادی چیست و چرا در HALT عمداً دستگاه را تا نقطهٔ شکست تحت فشار می‌گذارند؟",
        en: "How do HALT and HASS testing differ from standard pass/fail qualification, and why does HALT intentionally push hardware until it breaks?",
      },
      quickAnswer: {
        fa: "تست عادی فقط چک می‌کند محصول در محدودهٔ مشخصات (مثلاً ۰ تا ۵۰°C) زنده می‌ماند، اما حاشیهٔ ایمنی واقعی را نشان نمی‌دهد. در HALT (مرحلهٔ DVT)، دما را پله‌پله از ۱۰۰− تا ۱۵۰+ درجه و ارتعاش ۶-محوره را بالا می‌برند تا عمداً ضعیف‌ترین حلقهٔ طراحی (لحیم سرد، خازن ضعیف، ترک پلاستیک) کشف و تقویت شود. سپس HASS نسخهٔ ملایم‌تر آن است که در خط تولید برای غربالگری قطعات معیوب اجرا می‌شود.",
        en: "Standard tests only check spec limits (0–50 °C) and hide fragile margins. HALT (during DVT) steps temperature (−100 to +150 °C) and 6-DOF vibration far past spec until the weakest link breaks, letting engineers harden design margins. HASS then runs a gentler production screen to weed out factory defects.",
      },
      steps: [
        {
          title: { fa: "کج‌فهمی رایج دربارهٔ MTBF", en: "Common misconception about MTBF" },
          detail: {
            fa: "MTBF برابر ۵۰,۰۰۰ ساعت به این معنا نیست که یک دستگاه ۵.۷ سال بدون خرابی کار می‌کند! بلکه یعنی در جمعیت ۱۰۰۰ دستگاه در عمر مفیدشان (کف منحنی وان حمام)، به‌طور میانگین هر ۵۰ ساعت یکی خراب می‌شود.",
            en: "An MTBF of 50,000 hours doesn't mean one unit lasts 5.7 years—it means out of 1,000 units in steady useful life, roughly one fails every 50 hours.",
          },
        },
        {
          title: { fa: "حذف مرگ‌ومیر نوزادی (Infant Mortality)", en: "Eliminating infant mortality" },
          detail: {
            fa: "بخش بزرگی از مرجوعی‌های ماه اول مشتریان به خاطر خطاهای ریز مونتاژ است؛ تست Burn-In یا HASS پیش از ارسال، این واحدهای معیوب را در کارخانه شکار می‌کند.",
            en: "Early field returns mostly come from latent factory flaws; HASS or burn-in catches infant mortality before units ever ship.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در تست «ارتعاش تصادفی (Random Vibration)» تمام فرکانس‌ها هم‌زمان تحریک می‌شوند و واقعی‌تر از سینوسی تک‌فرکانس است؟", en: "Why does Random Vibration testing mimic real truck shipping and vehicle mounting far better than single-tone sine sweeps?" },
      ],
      vocab: ["HALT / HASS Testing", "MTBF", "Thermal Cycling", "Drop & Vibration Test"],
    },
    {
      id: "eng-rp-13",
      difficulty: "senior",
      tags: ["Kalman Filter", "Sensor Fusion", "Robotics"],
      question: {
        fa: "«فیلتر کالمن (Kalman Filter)» در دو گام «پیش‌بینی (Predict)» و «به‌روزرسانی (Update)» چگونه تخمین بهینهٔ حالت ربات را از سنسورهای پرنویز به دست می‌آورد؟",
        en: "How does a Kalman Filter combine noisy physics models and noisy sensors across its Predict and Update steps?",
      },
      quickAnswer: {
        fa: "در گام Predict، مدل فیزیکی (مثلاً سرعت × زمان) موقعیت جدید و «عدم‌قطعیت (واریانس)» آن را پیش‌بینی می‌کند. در گام Update، اندازهٔ جدید سنسور (مثلاً GPS یا LiDAR) با توجه به نسبت نویز مدل و نویز سنسور (بهرهٔ کالمن K) با پیش‌بینی ترکیب می‌شود: هرکدام دقیق‌تر و کم‌نویزتر باشد، وزن بیشتری در نتیجهٔ نهایی می‌گیرد و عدم‌قطعیت دوباره کوچک می‌شود.",
        en: "In Predict, the motion model projects the next state and grows its uncertainty covariance. In Update, a new sensor reading (GPS/LiDAR) is blended via the Kalman Gain K based on relative noise: whichever source is more trustworthy gets more weight, shrinking overall uncertainty.",
      },
      steps: [
        {
          title: { fa: "فیلتر کالمن تعمیم‌یافته (EKF) برای سیستم‌های غیرخطی", en: "Extended Kalman Filter (EKF) for nonlinear robotics" },
          detail: {
            fa: "چون چرخش ربات شامل توابع غیرخطی sin و cos است، در رباتیک واقعی از EKF (خطی‌سازی لحظه‌ای با ژاکوبین) یا UKF استفاده می‌کنند.",
            en: "Because 2D/3D rotations involve nonlinear sin/cos terms, real robots use EKF (Jacobian linearization) or UKF.",
          },
        },
        {
          title: { fa: "تنظیم ماتریس‌های Q (نویز فرآیند) و R (نویز سنسور)", en: "Tuning Q (process) and R (measurement) covariance" },
          detail: {
            fa: "اگر R را خیلی کوچک فرض کنید، فیلتر کورکورانه دنبال نویز سنسور می‌دود؛ اگر Q را خیلی کوچک فرض کنید، پاسخ به تغییر ناگهانی حرکت کند و تنبل می‌شود.",
            en: "Setting R too small chases raw sensor noise; setting Q too small makes the filter sluggish during sudden maneuvers.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت فیلتر کالمن با «فیلتر ذره‌ای (Particle Filter / AMCL)» در مکان‌یابی رباتی که ناگهان جابه‌جا شده (Kidnapped Robot) چیست؟", en: "Why can a Particle Filter recover from a 'kidnapped robot' teleport whereas a single-Gaussian EKF cannot?" },
      ],
      vocab: ["Sensor Fusion (Kalman Filter)", "IMU (Accelerometer & Gyro)", "SLAM", "LiDAR"],
    },
    {
      id: "eng-rp-14",
      difficulty: "senior",
      tags: ["ECO", "Yield", "Mass Production"],
      question: {
        fa: "در تولید انبوه سخت‌افزار، چرا هر تغییر کوچک پس از PVT باید از فرآیند «ECO (دستور تغییر مهندسی)» عبور کند و چطور «نرخ بازده بار اول (FPY)» را مدیریت می‌کنند؟",
        en: "In mass hardware production, why must even minor post-PVT tweaks go through a formal ECO, and how do engineers manage First-Pass Yield (FPY)?",
      },
      quickAnswer: {
        fa: "یک تغییر ظاهراً ساده (مثل عوض کردن نوع چسب یا یک مقاومت) ممکن است صدها هزار قطعهٔ انبارشده، فریمور، دستورالعمل خط، گواهینامهٔ ایمنی و خدمات پس از فروش را تحت تأثیر قرار دهد. ECO بررسی متقابل تیم‌های مهندسی، خرید، کیفیت و کارخانه را اجباری و تاریخ اعمال (Cut-In Serial Number) را ردیابی می‌کند. FPY درصد محصولاتی است که در همان بار اول بدون نیاز به دوباره‌کاری (Rework) از همهٔ ایستگاه‌های تست قبول می‌شوند.",
        en: "Even swapping a glue or resistor can ripple across warehouse stock, firmware, test jigs, safety certifications, and RMAs. An Engineering Change Order (ECO) enforces cross-functional sign-off and tracks exact cut-in serial numbers. First-Pass Yield (FPY) tracks the percentage of units passing every test station on the first try without costly rework.",
      },
      steps: [
        {
          title: { fa: "اثر ضرب‌شوندهٔ FPY در چند ایستگاه تست", en: "Rolled Throughput Yield multiplies across stations" },
          detail: {
            fa: "اگر ۵ ایستگاه متوالی هرکدام ۹۵٪ بازده داشته باشند، بازده کل خط (۰.۹۵⁵) فقط ۷۷٪ است—یعنی تقریباً یک‌چهارم کل محصولات باید به دست تکنسین تعمیر شوند!",
            en: "Five consecutive stations at 95% yield each compound to 0.95⁵ = 77% rolled yield—nearly a quarter of production stuck in rework!",
          },
        },
        {
          title: { fa: "نمودار پارتو (Pareto Chart) برای بالا بردن Yield", en: "Pareto analysis drives yield recovery" },
          detail: {
            fa: "در مرحلهٔ PVT، مهندس تولید هر شب خطاهای روز را دسته‌بندی می‌کند و ۸۰٪ خرابی‌ها معمولاً فقط از ۲ یا ۳ علت اصلی (مثلاً لحیم‌کاری یک کانکتور خاص) می‌آیند.",
            en: "During PVT ramp, nightly Pareto charts typically reveal 80% of defects stemming from just 2–3 fixable root causes.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت RoHS و REACH در انطباق زیست‌محیطی BOM برای صادرات محصول سخت‌افزاری به اروپا چیست؟", en: "How do RoHS and REACH environmental compliance affect BOM component selection for European exports?" },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
      vocab: ["ECO (Engineering Change Order)", "Yield Rate (FPY)", "CM (Contract Manufacturer)", "RoHS Compliance"],
    },
    {
      id: "eng-rp-15",
      difficulty: "senior",
      tags: ["Hardware Product", "Golden Sample", "Second Source"],
      question: {
        fa: "وقتی کارخانهٔ قراردادی (CM) پیشنهاد می‌دهد برای کاهش هزینه یا حل کمبود بازار، یک قطعهٔ BOM را با برند ارزان‌تر عوض کند، مهندس سخت‌افزار چه پروتکل اعتبارسنجی‌ای باید اجرا کند؟",
        en: "When your Contract Manufacturer proposes swapping a BOM component for a cheaper or more available alternate, what qualification protocol must you run?",
      },
      quickAnswer: {
        fa: "هیچ جایگزینی هرگز بدون آزمون «شکل، انطباق و عملکرد (Form, Fit, Function)» تأیید نمی‌شود: مقایسهٔ خط‌به‌خط دیتاشیت (دما، ESR، تلرانس، حاشیهٔ ایمنی)، تست الکتریکی و حرارتی روی نمونهٔ واقعی، بررسی دوبارهٔ انطباق RoHS و EMC (در صورت تغییر قطعات تغذیه یا کلاک)، و صدور ECO رسمی برای ثبت آن به‌عنوان Second Source مجاز در BOM.",
        en: "Never approve an unverified swap—run full Form, Fit, and Function qualification: line-by-line datasheet audit (temp rating, ESR, DC bias, isolation), bench electrical/thermal tests on real boards, EMC/safety impact check (critical for power/clock parts), and a formal ECO adding it as an approved Second Source.",
      },
      steps: [
        {
          title: { fa: "تلهٔ قطعات ظاهراً یکسان (مثل خازن MLCC یا MOSFET)", en: "The 'same value, hidden spec' trap" },
          detail: {
            fa: "دو خازن ۱۰µF/16V ممکن است یکی با دی‌الکتریک X7R و دیگری Y5V باشد که در گرمای ۶۰ درجه ۸۰٪ ظرفیتش را از دست بدهد و مبدل Buck را ناپایدار کند!",
            en: "Two '10 µF 16 V' caps can differ wildly in dielectric (X7R vs. Y5V) or DC-bias collapse, destabilizing a Buck regulator at 60 °C.",
          },
        },
        {
          title: { fa: "مقایسهٔ مستقیم با Golden Sample", en: "Benchmark side-by-side against the Golden Sample" },
          detail: {
            fa: "برد دارای قطعهٔ جایگزین باید در مصرف جریان، ریپل تغذیه، دمای حداکثر و عملکرد رادیویی مستقیماً با Golden Sample مقایسه شود.",
            en: "Compare ripple, standby draw, peak temperature, and RF sensitivity side-by-side against your signed Golden Sample.",
          },
        },
      ],
      followUps: [
        { fa: "در قرارداد با CM، چرا فهرست «تأمین‌کنندگان مجاز (AVL — Approved Vendor List)» جلوی جایگزینی‌های بی‌اجازه را می‌گیرد؟", en: "How does maintaining an Approved Vendor List (AVL) prevent unauthorized gray-market substitutions on the factory floor?" },
      ],
      visual: "hardware-evt-dvt-pvt-pipeline",
      vocab: ["Second Sourcing", "Golden Sample", "BOM (Bill of Materials)", "CM (Contract Manufacturer)"],
    },
  ],
};
