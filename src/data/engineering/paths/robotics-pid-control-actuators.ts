import type { LearningPath } from "../../schema";

/**
 * DATA FILE — Engineering Learning Path 7/8: Robotics, Actuators, PID Control & Autonomous Navigation (5 stages).
 * Consumed by: src/data/engineering/paths/index.ts
 */
export const roboticsControlPath: LearningPath = {
  slug: "robotics-pid-control-actuators",
  icon: "bot",
  accent: "indigo",
  title: {
    fa: "رباتیک، عملگرها، کنترل PID و ناوبری خودران",
    en: "Robotics, Actuators, PID Control & Autonomous Navigation",
  },
  tagline: {
    fa: "از انتخاب موتور و گیربکس و تنظیم عملی PID تا سینماتیک بازوی ربات، فیلتر کالمن، SLAM و ROS 2",
    en: "From motor/gear sizing and practical PID tuning to robot kinematics, Kalman sensor fusion, SLAM, and ROS 2",
  },
  description: {
    fa: "نقشهٔ راه کامل ساخت ربات‌های واقعی که دقیق حرکت می‌کنند، تعادل خود را حفظ می‌کنند و مسیرشان را می‌یابند — ترکیب عملی مکانیک، الکترونیک قدرت و الگوریتم‌های کنترل.",
    en: "Build robots that actually move smoothly, balance, and navigate—combining actuator sizing, closed-loop PID tuning, kinematics, sensor fusion, and ROS 2.",
  },
  level: "intermediate",
  totalDuration: { fa: "۸ تا ۱۰ هفته", en: "8–10 weeks" },
  roles: [
    { fa: "مهندس رباتیک و مکاترونیک", en: "Robotics / Mechatronics Engineer" },
    { fa: "مهندس سیستم‌های کنترل (Control Engineer)", en: "Control Systems Engineer" },
    { fa: "مهندس خودرو و ربات خودران", en: "Autonomy / Navigation Engineer" },
  ],
  stages: [
    {
      id: "rob-stage-1",
      title: { fa: "عملگرها: انتخاب موتور، گیربکس و درایور توان", en: "Actuators: Sizing Motors, Gearboxes & Drivers" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "مقایسهٔ موتور DC، براشلس (BLDC)، استپر و سروو؛ محاسبهٔ گشتاور لازم در مفاصل و انتخاب گیربکس سیاره‌ای یا هارمونیک و باتری با C-Rate مناسب.",
        en: "Size torque and RPM budgets, pick between brushed, BLDC, stepper, and servo motors, and match gear reduction plus battery C-rate.",
      },
      topics: ["Actuator", "Brushless DC Motor (BLDC)", "Stepper Motor", "Servo Motor", "Harmonic Drive", "Gear Ratio"],
      skills: [
        { fa: "محاسبهٔ گشتاور پیک و دائمی (RMS) برای مفصل یک بازوی رباتیک یا چرخ ربات سیار", en: "Calculate peak stall and continuous RMS torque for any robotic joint" },
      ],
      resources: [
        {
          title: { fa: "درس آنلاین رباتیک مدرن — Northwestern Modern Robotics", en: "Modern Robotics (Lynch & Park — Free Book & Videos)" },
          url: "https://hades.mech.northwestern.edu/index.php/Modern_Robotics",
          type: "course",
        },
      ],
      visual: "torque-gear-ratio-mechanics",
    },
    {
      id: "rob-stage-2",
      title: { fa: "کنترل حلقه بسته و تنظیم عملی کنترل‌کنندهٔ PID", en: "Closed-Loop Feedback & Hands-On PID Tuning" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "تبدیل انکودر و IMU به حلقهٔ بازخورد؛ درک ملموس P، I و D، رفع Overshoot، خطای ماندگار، Integral Windup و Derivative Kick.",
        en: "Turn encoders and IMUs into rock-steady feedback loops—tune Kp/Ki/Kd systematically and eliminate windup and derivative kick.",
      },
      topics: ["Open-Loop vs Closed-Loop", "PID Controller", "Proportional Gain (Kp)", "Integral Windup", "Overshoot & Settling Time"],
      skills: [
        { fa: "تنظیم گام‌به‌گام PID روی موتور یا پهپاد بدون نوسان و با زمان نشست سریع", en: "Tune a real PID loop cleanly from P-only oscillation to crisp critically damped tracking" },
        { fa: "پیاده‌سازی Anti-Windup (کلمپ کردن جملهٔ انتگرال) در کد کنترلر", en: "Implement integrator clamping to prevent saturation windup" },
      ],
      resources: [
        {
          title: { fa: "مجموعه آموزش مصور سیستم‌های کنترل — MATLAB Tech Talks", en: "Control Systems & PID Tutorials (University of Michigan)" },
          url: "https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID",
          type: "docs",
        },
      ],
      visual: "pid-control-loop-response",
    },
    {
      id: "rob-stage-3",
      title: { fa: "سینماتیک مستقیم و معکوس (FK & IK) و مسیرسازی", en: "Forward & Inverse Kinematics (FK/IK) & Trajectories" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "تبدیل زوایای مفصل به مکان ۳بعدی ابزار (FK)، حل معکوس برای رسیدن به هدف (IK)، اجتناب از نقاط تکینگی و پروفیل سرعت نرم S-Curve.",
        en: "Map joint angles to tool poses (FK), solve target poses back to joints (IK), avoid singularities, and generate jerk-limited trajectories.",
      },
      topics: ["Degrees of Freedom (DOF)", "Forward Kinematics", "Inverse Kinematics (IK)", "End Effector"],
      skills: [
        { fa: "حل سینماتیک معکوس یک بازوی ۲ یا ۳ مفصله در کد و هدایت نرم نوک ابزار", en: "Compute analytical IK for planar arms and plan smooth trapezoidal velocity curves" },
      ],
      resources: [
        {
          title: { fa: "دورهٔ رباتیک MIT 6.4210 (Manipulation)", en: "MIT Robotic Manipulation Open Course" },
          url: "https://manipulation.csail.mit.edu/",
          type: "book",
        },
      ],
      visual: "torque-gear-ratio-mechanics",
    },
    {
      id: "rob-stage-4",
      title: { fa: "ادغام حسگرها (Sensor Fusion)، فیلتر کالمن و لیدار", en: "Sensor Fusion, Kalman Filtering & LiDAR Perception" },
      duration: { fa: "۱ تا ۲ هفته", en: "1–2 weeks" },
      summary: {
        fa: "ترکیب ژیروسکوپ، شتاب‌سنج و انکودر با فیلتر مکمّل و کالمن برای حذف دریفت، و پردازش ابرِ نقاط سنسور لیدار.",
        en: "Fuse noisy accelerometers, drifting gyros, and wheel encoders via Complementary/Kalman filters and interpret 2D/3D LiDAR scans.",
      },
      topics: ["IMU (Accelerometer & Gyro)", "Sensor Fusion (Kalman Filter)", "LiDAR", "Rotary Encoder"],
      skills: [
        { fa: "محاسبهٔ زاویهٔ دقیق ربات خودتراز بدون دریفت با ترکیب ژیرو و شتاب‌سنج", en: "Estimate drift-free tilt angle by fusing IMU gyro and accelerometer channels" },
      ],
      resources: [
        {
          title: { fa: "کتاب رایگان و تعاملی فیلتر کالمن در پایتون", en: "Kalman and Bayesian Filters in Python (Open Book)" },
          url: "https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python",
          type: "book",
        },
      ],
      visual: "pid-control-loop-response",
    },
    {
      id: "rob-stage-5",
      title: { fa: "نقشه‌برداری SLAM، سیستم‌عامل ROS 2 و شبیه‌سازی", en: "SLAM Mapping, ROS 2 Middleware & Simulation" },
      duration: { fa: "۲ هفته", en: "2 weeks" },
      summary: {
        fa: "ساخت گره‌های ROS 2، شبیه‌سازی ربات در Gazebo و اجرای ناوبری خودران با SLAM و Nav2 پیش از انتقال به سخت‌افزار واقعی.",
        en: "Build modular ROS 2 nodes, simulate sensors in Gazebo, and deploy autonomous SLAM + path planning on real mobile robots.",
      },
      topics: ["ROS 2", "SLAM", "LiDAR", "State Machine (FSM)"],
      skills: [
        { fa: "اتصال لیدار و کنترلر موتور در ROS 2 برای نقشه‌برداری خودکار از محیط", en: "Wire LiDAR and motor odometry in ROS 2 to build live SLAM maps" },
      ],
      resources: [
        {
          title: { fa: "مستندات و آموزش‌های رسمی ROS 2", en: "Official ROS 2 Documentation & Tutorials" },
          url: "https://docs.ros.org/en/jazzy/Tutorials.html",
          type: "docs",
        },
      ],
      visual: "pid-control-loop-response",
    },
  ],
};
