import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Engineering Glossary Batch 5/6: Embedded MCUs, Sensors, Buses, Control Systems & Robotics (36 terms).
 * Consumed by: src/data/engineering/glossary/index.ts
 */
export const engineeringTermsEmbeddedRobotics: GlossaryTerm[] = [
  {
    term: "Microcontroller (MCU)",
    fa: "میکروکنترلر (MCU)",
    category: "embedded-sensors",
    definition: {
      fa: "یک کامپیوتر کوچک یکپارچه روی یک تراشه (CPU + رم + حافظهٔ فلش + پین‌های GPIO/ADC/PWM مثل STM32 و ESP32) برای کنترل بلادرنگ سخت‌افزار.",
      en: "A self-contained single-chip computer (CPU + RAM + Flash + GPIO/ADC/timers, e.g. STM32, ESP32) engineered for real-time hardware control.",
    },
    related: ["FPGA", "SoC (System on Chip)", "GPIO", "Interrupt (ISR)"],
  },
  {
    term: "FPGA",
    fa: "تراشهٔ منطقی قابل برنامه‌ریزی (FPGA)",
    category: "embedded-sensors",
    definition: {
      fa: "تراشه‌ای که به‌جای اجرای کد ترتیبی، سیم‌کشی داخلی مدارهای منطقی آن با زبان Verilog/VHDL بازآرایی می‌شود تا صدها پردازش را کاملاً موازی در نانوثانیه انجام دهد.",
      en: "A reconfigurable silicon fabric programmed via Verilog/VHDL to wire custom parallel digital hardware running with deterministic nanosecond latency.",
    },
    spotlight: "niche",
    related: ["Microcontroller (MCU)", "SoC (System on Chip)", "State Machine (FSM)"],
  },
  {
    term: "SoC (System on Chip)",
    fa: "سیستم روی تراشه (SoC)",
    category: "embedded-sensors",
    definition: {
      fa: "تراشهٔ مجتمع پرقدرت شامل چند هستهٔ پردازنده، GPU، رادیو Wi-Fi/BLE و کنترلر نمایشگر (در رزبری‌پای و موبایل‌ها) که سیستم‌عامل کامل لینوکس اجرا می‌کند.",
      en: "A high-integration chip combining multi-core CPUs, GPU, memory controllers, and radios (Raspberry Pi, smartphones) capable of running full Linux.",
    },
    related: ["Microcontroller (MCU)", "FPGA", "ROS 2"],
  },
  {
    term: "GPIO",
    fa: "پایهٔ ورودی/خروجی همه‌منظوره (GPIO)",
    category: "embedded-sensors",
    definition: {
      fa: "پایه‌های دیجیتال میکروکنترلر که در نرم‌افزار می‌توان آن‌ها را به‌عنوان ورودی خواندن کلید یا خروجی روشن‌کردن LED و رله تنظیم کرد.",
      en: "General-Purpose Input/Output pins configurable in firmware to read switches/sensors or drive LEDs, relays, and digital logic.",
    },
    related: ["Microcontroller (MCU)", "Pull-Up Resistor", "PWM (Pulse-Width Modulation)"],
  },
  {
    term: "ADC (Analog-to-Digital)",
    fa: "مبدل آنالوگ به دیجیتال (ADC)",
    category: "embedded-sensors",
    definition: {
      fa: "واحدی که ولتاژ پیوستهٔ دنیای واقعی (مثلاً ۰ تا ۳٫۳V از سنسور دما) را به یک عدد دیجیتال (مثلاً ۰ تا ۴۰۹۵ در ADC دوازده‌بیتی) تبدیل می‌کند.",
      en: "Converts continuous real-world sensor voltages (e.g. 0–3.3 V) into discrete integers (e.g. 0–4095 for 12-bit) that firmware can process.",
    },
    related: ["DAC (Digital-to-Analog)", "Voltage Divider", "Thermocouple vs Thermistor"],
  },
  {
    term: "DAC (Digital-to-Analog)",
    fa: "مبدل دیجیتال به آنالوگ (DAC)",
    category: "embedded-sensors",
    definition: {
      fa: "عکس ADC: یک عدد دیجیتال را به ولتاژ آنالوگ صاف و پیوسته تبدیل می‌کند (کاربرد در خروجی صدا، سیگنال‌های کنترلی آنالوگ و منبع مرجع).",
      en: "Converts digital numbers back into smooth continuous analog voltages—used for audio waveforms, precision actuator references, and test signals.",
    },
    related: ["ADC (Analog-to-Digital)", "PWM (Pulse-Width Modulation)", "Op-Amp (Operational Amplifier)"],
  },
  {
    term: "UART",
    fa: "ارتباط سریال ناهمگام (UART)",
    category: "embedded-sensors",
    definition: {
      fa: "ساده‌ترین پروتکل ارتباط دو‌سیمه (TX و RX بدون سیم کلاک) با نرخ Baud مشترک؛ استاندارد طلایی برای دیباگ کنسول، ماژول GPS و پل USB-Serial.",
      en: "Simple two-wire asynchronous serial link (TX/RX sharing a Baud rate)—standard for debug logs, GPS modules, and Bluetooth bridges.",
    },
    related: ["SPI", "I2C", "Logic Analyzer"],
  },
  {
    term: "SPI",
    fa: "گذرگاه سریع SPI",
    category: "embedded-sensors",
    definition: {
      fa: "پروتکل چهارسیمهٔ همگام و تمام‌دوطرفه (MOSI, MISO, SCLK, CS) با سرعت بالا (۱۰ تا ۵۰+ MHz)؛ ایده‌آل برای نمایشگرهای TFT، کارت SD و حافظهٔ فلش.",
      en: "Fast full-duplex four-wire synchronous bus (MOSI, MISO, SCLK, CS) reaching tens of MHz—ideal for displays, SD cards, and high-rate IMUs.",
    },
    related: ["I2C", "UART", "Logic Analyzer", "DMA (Direct Memory Access)"],
  },
  {
    term: "I2C",
    fa: "گذرگاه دوسیمهٔ آدرس‌پذیر I2C",
    category: "embedded-sensors",
    definition: {
      fa: "پروتکل دوسیمه (SDA و SCL با مقاومت‌های Pull-Up) که به میکروکنترلر اجازه می‌دهد ده‌ها سنسور مختلف را روی همان دو سیم با آدرس ۷بیتی بخواند.",
      en: "Two-wire open-drain bus (SDA, SCL + pull-up resistors) letting one MCU address dozens of sensors on a single shared pair of traces.",
    },
    related: ["SPI", "UART", "Pull-Up Resistor", "IMU (Accelerometer & Gyro)"],
  },
  {
    term: "CAN Bus",
    fa: "شبکهٔ صنعتی و خودرویی CAN Bus",
    category: "embedded-sensors",
    definition: {
      fa: "گذرگاه تفاضلی فوق‌العاده مقاوم در برابر نویز الکتریکی (دو سیم به‌هم‌تابیده CAN-H/CAN-L) که ECUهای خودرو، پهپاد و ربات‌های صنعتی را مطمئن به هم وصل می‌کند.",
      en: "Differential twisted-pair bus with built-in priority arbitration and CRC error handling—the rugged backbone of cars, EVs, and industrial robots.",
    },
    spotlight: "niche",
    related: ["I2C", "EMI / EMC", "BMS (Battery Management System)"],
  },
  {
    term: "Interrupt (ISR)",
    fa: "وقفهٔ سخت‌افزاری (ISR)",
    category: "embedded-sensors",
    definition: {
      fa: "سیگنالی که به‌جای چک کردن مداوم (Polling)، اجرای عادی CPU را لحظه‌ای متوقف کرده و بلافاصله به یک رویداد فوری (مثل پالس انکودر یا دکمهٔ توقف اضطراری) واکنش می‌دهد.",
      en: "Hardware signal pausing main code immediately to run a tiny Interrupt Service Routine (ISR) for time-critical events like encoder ticks.",
    },
    spotlight: "niche",
    related: ["Microcontroller (MCU)", "Rotary Encoder", "DMA (Direct Memory Access)"],
  },
  {
    term: "Watchdog Timer",
    fa: "تایمر نگهبان (Watchdog)",
    category: "embedded-sensors",
    definition: {
      fa: "شمارندهٔ سخت‌افزاری مستقلی که برنامه باید مرتب آن را صفر کند (Kick/Pet)؛ اگر فریمور قفل یا هنگ کند، واچ‌داگ دستگاه را خودکار ریست می‌کند.",
      en: "An independent hardware countdown timer that automatically reboots the MCU if firmware freezes and stops resetting ('petting') it.",
    },
    spotlight: "niche",
    related: ["Microcontroller (MCU)", "MTBF", "Interrupt (ISR)"],
  },
  {
    term: "DMA (Direct Memory Access)",
    fa: "دسترسی مستقیم به حافظه (DMA)",
    category: "embedded-sensors",
    definition: {
      fa: "موتور سخت‌افزاری که داده‌های پرحجم (مثل نمونهٔ ADC یا فریم SPI نمایشگر) را مستقیم میان جانبی و RAM جابه‌جا می‌کند تا CPU آزاد بماند.",
      en: "Hardware engine streaming blocks of ADC, SPI, or UART data straight to RAM in the background without burning CPU cycles.",
    },
    spotlight: "niche",
    related: ["Microcontroller (MCU)", "SPI", "Interrupt (ISR)"],
  },
  {
    term: "IMU (Accelerometer & Gyro)",
    fa: "واحد اندازه‌گیری اینرسی (IMU)",
    category: "embedded-sensors",
    definition: {
      fa: "تراشهٔ ۶ یا ۹ محورهٔ ترکیب شتاب‌سنج (حسگر گرانش و شتاب) و ژیروسکوپ (سرعت چرخش)؛ قلب تعادل پهپاد، گیمبال دوربین و ربات‌های خودتراز.",
      en: "A 6- or 9-axis MEMS sensor fusing an accelerometer and gyroscope to measure tilt, rotation rate, and motion in drones and gimbals.",
    },
    related: ["Sensor Fusion (Kalman Filter)", "I2C", "PID Controller"],
  },
  {
    term: "Rotary Encoder",
    fa: "انکودر چرخشی (سنجش زاویه)",
    category: "embedded-sensors",
    definition: {
      fa: "سنسور نوری یا مغناطیسی روی شفت موتور که با ارسال دو پالس با اختلاف فاز ۹۰ درجه (Quadrature A/B) هم زاویهٔ دقیق و هم جهت چرخش را به کنترلر می‌دهد.",
      en: "Optical or magnetic shaft sensor outputting quadrature A/B pulses so a controller tracks exact angular position, RPM, and direction.",
    },
    related: ["Servo Motor", "Interrupt (ISR)", "Hall-Effect Sensor", "Open-Loop vs Closed-Loop"],
  },
  {
    term: "Strain Gauge / Load Cell",
    fa: "کرنش‌سنج و لودسل (توزین)",
    category: "embedded-sensors",
    definition: {
      fa: "الگوی مسی فوق‌العاده نازک چسبیده به قطعه که با کش‌آمدن میکرونی، مقاومتش تغییر می‌کند و در پل وتستون + آپ‌امپ نیروی دقیق (ترازو و حسگر گشتاور) را می‌سنجد.",
      en: "Foil resistor whose resistance shifts microscopically under strain—wired in a Wheatstone bridge to measure weight and force accurately.",
    },
    spotlight: "niche",
    related: ["Strain", "Op-Amp (Operational Amplifier)", "ADC (Analog-to-Digital)"],
  },
  {
    term: "Thermocouple vs Thermistor",
    fa: "ترموکوپل در برابر ترمیستور",
    category: "embedded-sensors",
    definition: {
      fa: "ترمیستور (NTC) ارزان و دقیق در دمای معمولی (‎-40 تا ‎+250°C مثل هات‌اند چاپگر سه‌بعدی)؛ ترموکوپل با دو فلز مختلف تا ۱۰۰۰°C+ را در کوره و موتور جت می‌سنجد.",
      en: "NTC thermistors offer high sensitivity up to ~250°C (3D printer nozzles); thermocouples generate microvolts across dissimilar metals up to 1,000°C+.",
    },
    related: ["ADC (Analog-to-Digital)", "3D Printing (FDM)", "Calibration"],
  },
  {
    term: "Hall-Effect Sensor",
    fa: "سنسور اثر هال (مغناطیسی)",
    category: "embedded-sensors",
    definition: {
      fa: "سنسور بدون تماس که شدت میدان مغناطیسی را به ولتاژ تبدیل می‌کند؛ برای تشخیص موقعیت روتور موتور براشلس، لیمیت‌سوئیچ ضدگردوغبار و جوی‌استیک بدون دریفت.",
      en: "Contactless solid-state sensor measuring magnetic fields—used for BLDC rotor commutation, wear-free joysticks, and current sensing.",
    },
    related: ["Brushless DC Motor (BLDC)", "Rotary Encoder", "ADC (Analog-to-Digital)"],
  },
  {
    term: "Open-Loop vs Closed-Loop",
    fa: "کنترل حلقه باز در برابر حلقه بسته",
    category: "control-robotics",
    definition: {
      fa: "در حلقهٔ باز (مثل توستر تایمری یا استپر معمولی) سیستم فرمان می‌دهد و نتیجه را چک نمی‌کند؛ در حلقهٔ بسته (مثل ترموستات یا سروو) سنسور خروجی واقعی را خوانده و خطا را اصلاح می‌کند.",
      en: "Open-loop executes blind commands (timed toaster); closed-loop measures actual output via sensors and continuously corrects error.",
    },
    analogy: {
      fa: "رانندگی با چشم بسته (حلقه باز) در برابر رانندگی با نگاه به خط جاده و اصلاح فرمان (حلقه بسته).",
      en: "Walking across a room with eyes closed (open-loop) versus watching your target and steering smoothly (closed-loop).",
    },
    related: ["PID Controller", "Stepper Motor", "Servo Motor"],
  },
  {
    term: "PID Controller",
    fa: "کنترل‌کنندهٔ PID",
    category: "control-robotics",
    definition: {
      fa: "الگوریتم کلاسیک کنترل بازخوردی که خروجی را از جمع سه جمله می‌سازد: تناسبی P (خطای فعلی)، انتگرالی I (مجموع خطاهای گذشته) و مشتقی D (ترمز برای سرعت تغییر خطا).",
      en: "Classic feedback algorithm summing Proportional (present error), Integral (accumulated past error), and Derivative (rate-of-change damping).",
    },
    analogy: {
      fa: "مثل راننده‌ای که وقتی از خط فاصله می‌گیرد فرمان می‌دهد (P)، در باد جانبی فرمان را کمی کج نگه می‌دارد (I) و هنگام نزدیک‌شدن سریع به خط فرمان را نرم می‌کند (D).",
      en: "Like steering back to lane center (P), compensating for steady crosswind (I), and easing off before overshooting (D).",
    },
    related: ["Proportional Gain (Kp)", "Integral Windup", "Derivative Kick", "Overshoot & Settling Time"],
  },
  {
    term: "Proportional Gain (Kp)",
    fa: "ضریب تناسبی (Kp)",
    category: "control-robotics",
    definition: {
      fa: "قدرت واکنش فوری PID به اندازهٔ خطای لحظه‌ای: Kp خیلی کم سیستم را کند و تنبل می‌کند؛ Kp بیش‌ازحد باعث رد شدن از هدف و نوسان شدید می‌شود.",
      en: "Scales immediate correction proportionally to current error—too low feels sluggish; too high triggers violent overshoot and ringing.",
    },
    related: ["PID Controller", "Overshoot & Settling Time", "Steady-State Error"],
  },
  {
    term: "Integral Windup",
    fa: "اشباع انتگرال (Integral Windup)",
    category: "control-robotics",
    definition: {
      fa: "وقتی عملگر به حداکثر توان رسیده (مثلاً موتور روی ۱۰۰٪ قفل است) اما جملهٔ I همچنان خطا را جمع می‌زند و پس از رسیدن به هدف باعث Overshoot عظیم می‌شود.",
      en: "When an actuator saturates at 100% while the Integral term keeps accumulating error, causing huge delayed overshoot once the target is reached.",
    },
    spotlight: "niche",
    related: ["PID Controller", "Steady-State Error", "Overshoot & Settling Time"],
  },
  {
    term: "Derivative Kick",
    fa: "ضربهٔ مشتق‌گیر (Derivative Kick)",
    category: "control-robotics",
    definition: {
      fa: "جهش ناگهانی و خشن در خروجی PID هنگام تغییر ناگهانی هدف (Setpoint)، چون مشتق تغییر پله‌ای بی‌نهایت است؛ با محاسبهٔ D روی «اندازه‌گیری» به‌جای «خطا» حل می‌شود.",
      en: "A sudden violent output spike when the setpoint jumps sharply—cured by taking Derivative on the measured process variable rather than error.",
    },
    spotlight: "niche",
    related: ["PID Controller", "Overshoot & Settling Time", "Signal-to-Noise Ratio (SNR)"],
  },
  {
    term: "Overshoot & Settling Time",
    fa: "فراجهش و زمان نشست",
    category: "control-robotics",
    definition: {
      fa: "Overshoot درصد عبور خروجی از هدف پیش از بازگشت است؛ Settling Time مدتی است که سیستم برای آرام‌گرفتن در بازهٔ ۲٪ هدف نیاز دارد.",
      en: "Overshoot is how far a system flies past its setpoint; Settling Time is how long it takes to stabilize permanently within ±2% of target.",
    },
    related: ["PID Controller", "Proportional Gain (Kp)", "Steady-State Error"],
  },
  {
    term: "Steady-State Error",
    fa: "خطای حالت ماندگار",
    category: "control-robotics",
    definition: {
      fa: "اختلاف کوچکِ باقی‌مانده میان هدف و مقدار واقعی پس از آرام‌گرفتن سیستم (مثلاً افت بازوی ربات زیر وزن خودش در کنترل P خالص) که با افزودن جملهٔ I به صفر می‌رسد.",
      en: "Persistent residual offset between target and actual value after settling (e.g. gravity droop in P-only control), eliminated by Integral gain.",
    },
    related: ["PID Controller", "Proportional Gain (Kp)", "Integral Windup"],
  },
  {
    term: "Transfer Function",
    fa: "تابع تبدیل سیستم",
    category: "control-robotics",
    definition: {
      fa: "مدل ریاضی نسبت خروجی به ورودی سیستم در حوزهٔ فرکانس (لاپلاس) که اجازه می‌دهد پایداری و رزونانس کل سیستم را پیش از ساخت پیش‌بینی کنیم.",
      en: "Mathematical ratio of output to input in the Laplace domain predicting natural frequencies, damping, and closed-loop stability.",
    },
    spotlight: "niche",
    related: ["Bode Plot", "PID Controller", "Open-Loop vs Closed-Loop"],
  },
  {
    term: "Bode Plot",
    fa: "نمودار بُود (بهره و فاز)",
    category: "control-robotics",
    definition: {
      fa: "جفت نمودار پاسخ دامنه (dB) و تأخیر فاز (درجه) در برابر فرکانس؛ ابزار استاندارد مهندسان کنترل و الکترونیک برای سنجش حاشیهٔ فاز و پیشگیری از ناپایداری.",
      en: "Paired magnitude (dB) and phase (degrees) plots versus log frequency showing filter cutoffs and stability Phase Margin.",
    },
    spotlight: "niche",
    related: ["Transfer Function", "PID Controller", "Oscilloscope"],
  },
  {
    term: "Forward Kinematics",
    fa: "سینماتیک مستقیم",
    category: "control-robotics",
    definition: {
      fa: "محاسبهٔ مکان دقیق نوک بازوی ربات (X, Y, Z) وقتی زوایای تمام مفاصل آن مشخص باشد؛ معادلهٔ ساده و یکتا با ضرب ماتریس‌های چرخش.",
      en: "Computing exact end-effector position (X, Y, Z) directly from known joint angles via straightforward transformation matrices.",
    },
    related: ["Inverse Kinematics (IK)", "Degrees of Freedom (DOF)", "End Effector"],
  },
  {
    term: "Inverse Kinematics (IK)",
    fa: "سینماتیک معکوس (IK)",
    category: "control-robotics",
    definition: {
      fa: "مسئلهٔ سخت‌تر و کاربردی‌تر رباتیک: وقتی می‌خواهیم پنجهٔ ربات به یک نقطهٔ مشخص در فضا برود، زاویهٔ هر مفصل چقدر باید باشد؟ (اغلب چند جواب یا تکینگی دارد).",
      en: "Solving which joint angles move a robot’s gripper to a desired 3D point—far trickier than forward kinematics due to multiple solutions and singularities.",
    },
    spotlight: "niche",
    related: ["Forward Kinematics", "Degrees of Freedom (DOF)", "End Effector"],
  },
  {
    term: "Sensor Fusion (Kalman Filter)",
    fa: "ادغام حسگرها و فیلتر کالمن",
    category: "control-robotics",
    definition: {
      fa: "ترکیب هوشمندانهٔ چند سنسور ناقص (مثلاً ژیروسکوپِ سریع ولی دارای دریفت + شتاب‌سنجِ بدون دریفت ولی نویزی) برای تخمین دقیق‌تر از هر سنسور به‌تنهایی.",
      en: "Optimally blending complementary noisy sensors (fast-drifting gyro + noisy drift-free accelerometer/GPS) into one crisp state estimate.",
    },
    spotlight: "niche",
    related: ["IMU (Accelerometer & Gyro)", "SLAM", "Signal-to-Noise Ratio (SNR)"],
  },
  {
    term: "SLAM",
    fa: "مکان‌یابی و نقشه‌برداری هم‌زمان (SLAM)",
    category: "control-robotics",
    definition: {
      fa: "الگوریتم ربات‌های خودران و جاروبرقی‌های هوشمند که در یک محیط ناشناخته هم‌زمان هم نقشهٔ اتاق را می‌سازد و هم جای دقیق خودش را روی آن نقشه پیدا می‌کند.",
      en: "Simultaneous Localization and Mapping: letting an autonomous robot build a map of an unknown space while tracking its own pose inside it.",
    },
    spotlight: "niche",
    related: ["LiDAR", "Sensor Fusion (Kalman Filter)", "ROS 2"],
  },
  {
    term: "LiDAR",
    fa: "لیدار (سنجش فاصله با لیزر)",
    category: "control-robotics",
    definition: {
      fa: "سنسور چرخان یا حالت‌جامد که با اندازه‌گیری زمان رفت‌وبرگشت پالس‌های لیزر (Time-of-Flight)، ابرِ نقاط سه‌بعدی دقیق از موانع اطراف ربات یا خودرو می‌سازد.",
      en: "Laser time-of-flight scanner generating high-precision 2D/3D point clouds of surrounding obstacles for autonomous vehicles and mobile robots.",
    },
    related: ["SLAM", "ROS 2", "Sensor Fusion (Kalman Filter)"],
  },
  {
    term: "End Effector",
    fa: "مجری نهایی (گریپر/ابزار ربات)",
    category: "control-robotics",
    definition: {
      fa: "ابزار نصب‌شده روی مچ بازوی ربات که کار واقعی را انجام می‌دهد: پنجهٔ گیرنده، مکندهٔ خلاء، مشعل جوشکاری یا پیچ‌گوشتی خودکار.",
      en: "The tool mounted at the wrist of a robotic arm that interacts with the world—grippers, vacuum cups, welding torches, or dispensers.",
    },
    related: ["Forward Kinematics", "Inverse Kinematics (IK)", "Pneumatic System"],
  },
  {
    term: "ROS 2",
    fa: "سیستم‌عامل رباتیک ROS 2",
    category: "control-robotics",
    definition: {
      fa: "استاندارد متن‌باز میان‌افزار رباتیک برای اتصال ماژول‌های دوربین، لیدار، مسیریابی، کنترل موتور و شبیه‌ساز Gazebo با پیام‌رسانی بلادرنگ DDS.",
      en: "The industry-standard open-source robotics middleware linking sensors, SLAM, motion planning, and actuators over real-time DDS messaging.",
    },
    related: ["SLAM", "LiDAR", "SoC (System on Chip)"],
  },
  {
    term: "Actuator",
    fa: "عملگر (محرک مکانیکی)",
    category: "control-robotics",
    definition: {
      fa: "هر قطعه‌ای که انرژی الکتریکی، هیدرولیکی یا هوای فشرده را به حرکت فیزیکی (چرخشی یا خطی) تبدیل می‌کند؛ عضلهٔ سیستم‌های مهندسی.",
      en: "Any device converting electrical, hydraulic, or pneumatic energy into physical motion—the muscles of a machine or robot.",
    },
    related: ["Servo Motor", "Hydraulic System", "Pneumatic System", "Harmonic Drive"],
  },
  {
    term: "State Machine (FSM)",
    fa: "ماشین حالت متناهی (FSM)",
    category: "control-robotics",
    definition: {
      fa: "معماری تمیز و بدون باگ برای کنترل سخت‌افزار که سیستم را به حالت‌های مشخص (IDLE، RUNNING، FAULT، E-STOP) و گذارهای مجاز بین آن‌ها تفکیک می‌کند.",
      en: "A rock-solid embedded/robotics control pattern organizing behavior into explicit states (IDLE, HOMING, RUN, FAULT) and safe transitions.",
    },
    related: ["Microcontroller (MCU)", "FPGA", "Watchdog Timer"],
  },
];
