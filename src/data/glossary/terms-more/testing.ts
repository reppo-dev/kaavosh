import type { GlossaryTerm } from "../../schema";

/** Testing & QA glossary category — test pyramid, automation, mocks, contract & performance testing. Consumed by: src/data/glossary/terms.ts. */
export const testingTerms: GlossaryTerm[] = [
  {
    term: "Test Pyramid",
    fa: "هرم تست (Test Pyramid)",
    category: "testing",
    definition: {
      fa: "مدل راهبردی تست که توصیه می‌کند بیشترین تعداد تست‌ها سریع و ارزان باشند (تست واحد)، لایهٔ میانی شامل تست‌های یکپارچه‌سازی باشد و کمترین تعداد به تست‌های سرتاسری مرورگر (E2E) اختصاص یابد.",
      en: "A testing strategy model recommending a broad base of fast, cheap unit tests, a middle layer of integration tests, and a small top layer of slower end-to-end browser tests.",
    },
    analogy: {
      fa: "مثل کنترل کیفیت خودرو: پیچ‌ومهره‌ها را هزار بار در کارگاه چک می‌کنی، موتور را روی میز تست می‌گذاری و در نهایت فقط چند خودرو را در پیست واقعی می‌رانی.",
      en: "Like car manufacturing QA: test thousands of bolts quickly on the bench, verify assembled engines next, and run a focused set of full track drives at the end.",
    },
    related: ["Unit Testing", "Integration Testing", "E2E Testing"],
  },
  {
    term: "E2E Testing",
    fa: "تست سرتاسری (End-to-End)",
    category: "testing",
    definition: {
      fa: "آزمودن یک جریان کامل کاربری (مثل ثبت‌نام تا پرداخت) در محیطی شبیه تولید با مرورگر واقعی، API و پایگاه‌داده تا اطمینان حاصل شود کل سامانه هماهنگ کار می‌کند.",
      en: "Testing a full user journey (such as signup through checkout) in a production-like environment with a real browser, backend API, and database to verify the entire system works together.",
    },
    analogy: {
      fa: "مثل مشتری ناشناس که وارد فروشگاه می‌شود، جنس برمی‌دارد، کارت می‌کشد و با فاکتور بیرون می‌آید تا ببیند کل فرایند بدون مشکل است.",
      en: "Like a mystery shopper walking into a store, picking an item, paying at checkout, and leaving with a receipt to verify the whole experience.",
    },
    related: ["Test Pyramid", "Playwright", "Cypress"],
  },
  {
    term: "Playwright",
    fa: "پلی‌رایت (Playwright)",
    category: "testing",
    definition: {
      fa: "فریم‌ورک مدرن اتوماسیون مرورگر و تست سرتاسری (ساخت مایکروسافت) که Chromium، Firefox و WebKit را با انتظار خودکار (Auto-waiting)، اجرای موازی و Trace Viewer پشتیبانی می‌کند.",
      en: "A modern cross-browser automation and end-to-end testing framework by Microsoft supporting Chromium, Firefox, and WebKit with built-in auto-waiting, parallel execution, and trace inspection.",
    },
    analogy: {
      fa: "مثل کارگردان دقیق تست که هم‌زمان در سه مرورگر مختلف دکمه‌ها را می‌زند، صبر می‌کند صفحه واقعاً آماده شود و اگر خطایی رخ داد فیلم لحظه‌به‌لحظه‌اش را ضبط می‌کند.",
      en: "Like a disciplined test robot operating three browsers in parallel, waiting until buttons are truly ready, and recording a full replay whenever a test fails.",
    },
    related: ["E2E Testing", "Cypress", "Flaky Test"],
  },
  {
    term: "Cypress",
    fa: "سایپرس (Cypress)",
    category: "testing",
    definition: {
      fa: "ابزار تست خودکار فرانت‌اند که مستقیماً داخل حلقهٔ اجرای مرورگر کار می‌کند و با بازپخش لحظه‌ای مراحل (Time-Travel Debugging) برای تست کامپوننت‌ها و جریان‌های وب محبوب است.",
      en: "A frontend test automation tool that runs directly inside the browser execution loop, popular for component and web E2E testing with interactive time-travel debugging.",
    },
    analogy: {
      fa: "مثل رانندهٔ آزمایشی که داخل خود کابین نشسته و می‌تواند هر ثانیه از رانندگی را عقب بزند تا ببیند چراغ هشدار دقیقاً کجا روشن شده است.",
      en: "Like a test driver sitting inside the cockpit with a rewind button to inspect every millisecond of DOM state.",
    },
    related: ["E2E Testing", "Playwright", "DOM"],
  },
  {
    term: "Mocking",
    fa: "ماک‌کردن (Mocking)",
    category: "testing",
    definition: {
      fa: "جایگزین کردن یک وابستگی خارجی (مثل درگاه پرداخت یا سرویس ایمیل) با شبیه‌سازی کنترل‌شده در تست که علاوه بر بازگرداندن پاسخ دلخواه، نحوهٔ صدا زده شدنش را هم بررسی می‌کند.",
      en: "Replacing an external dependency (like a payment gateway or email client) with a controlled test substitute that returns predefined responses and lets you assert how it was called.",
    },
    analogy: {
      fa: "مثل تمرین جراحی روی مانکن هوشمند: نیازی به بیمار واقعی نیست و مانکن دقیقاً ثبت می‌کند برش چند بار و در چه زاویه‌ای زده شده است.",
      en: "Like practicing surgery on an instrumented training dummy that gives realistic feedback and records every move you made.",
    },
    related: ["Stub", "Test Double", "Unit Testing"],
  },
  {
    term: "Stub",
    fa: "استاب (Stub)",
    category: "testing",
    definition: {
      fa: "نسخهٔ ساده‌شدهٔ یک وابستگی در تست که صرفاً پاسخ‌های از پیش تعیین‌شده (مثلاً نرخ ارز ثابت یا خطای شبکه) برمی‌گرداند بدون آنکه تعداد یا ترتیب فراخوانی‌ها را راستی‌آزمایی کند.",
      en: "A simplified test substitute that returns canned responses (such as a fixed exchange rate or simulated error) to drive the code under test without asserting call behavior.",
    },
    analogy: {
      fa: "مثل بازیگر بدل که فقط یک دیالوگ ثابت را در تمرین تئاتر می‌خواند تا بازیگر اصلی بتواند نقش خودش را تمرین کند.",
      en: "Like a script reader delivering fixed cue lines during rehearsal so the lead actor can practice their response.",
    },
    related: ["Mocking", "Test Double", "Unit Testing"],
  },
  {
    term: "Test Double",
    fa: "بدل تست (Test Double)",
    category: "testing",
    definition: {
      fa: "اصطلاح چتری برای تمام اشیای جایگزین وابستگی‌های واقعی در تست خودکار شامل Dummy، Stub، Spy، Mock و Fake که هرکدام سطح متفاوتی از رفتار و بررسی دارند.",
      en: "The umbrella term for any stand-in replacing a real dependency during automated tests — covering Dummies, Stubs, Spies, Mocks, and Fakes.",
    },
    analogy: {
      fa: "مثل بدل‌کاران سینما در صحنه‌های پرخطر: بسته به صحنه، از ماکت ساده تا بدل‌کار حرفه‌ای جای بازیگر اصلی قرار می‌گیرد.",
      en: "Like stunt doubles in film production — depending on the scene, a mannequin or skilled double steps in for the lead actor.",
    },
    related: ["Mocking", "Stub", "Unit Testing"],
  },
  {
    term: "Contract Testing",
    fa: "تست قرارداد (Contract Testing)",
    category: "testing",
    definition: {
      fa: "آزمودن توافق ساختاری بین سرویس مصرف‌کننده (Consumer) و ارائه‌دهنده (Provider) مثل فرمت JSON و فیلدهای API تا تغییرات ناسازگار بدون نیاز به اجرای هم‌زمان کل میکروسرویس‌ها کشف شوند.",
      en: "Verifying the agreed API schema and expectations between a consumer service and provider service so breaking changes are caught early without spinning up the entire microservice estate.",
    },
    analogy: {
      fa: "مثل تست کردن اندازهٔ دوشاخه و پریز بر اساس استاندارد مشترک، بدون اینکه لازم باشد کل نیروگاه برق را به اتاق بیاورید.",
      en: "Like checking that a plug and socket follow the exact same blueprint without having to wire up the whole power grid first.",
    },
    related: ["Microservices", "Integration Testing", "API"],
  },
  {
    term: "Flaky Test",
    fa: "تست ناپایدار (Flaky Test)",
    category: "testing",
    definition: {
      fa: "تستی که بدون هیچ تغییری در کد، گاهی قبول و گاهی رد می‌شود؛ معمولاً به‌دلیل شرایط مسابقه (Race Condition)، وابستگی به ساعت سیستم، شبکهٔ واقعی یا اشتراک وضعیت بین تست‌ها.",
      en: "A non-deterministic test that passes and fails unpredictably on the exact same code, usually caused by race conditions, wall-clock dependence, external networks, or shared mutable state.",
    },
    analogy: {
      fa: "مثل دزدگیر ماشینی که با رد شدن هر نسیمی بی‌دلیل آژیر می‌کشد؛ بعد از مدتی دیگر هیچ‌کس آژیر واقعی را هم جدی نمی‌گیرد.",
      en: "Like a car alarm that goes off randomly in the wind — soon everyone ignores it, even when a real break-in happens.",
    },
    related: ["Playwright", "Race Condition", "CI/CD"],
  },
  {
    term: "Load Testing",
    fa: "تست بار (Load Testing)",
    category: "testing",
    definition: {
      fa: "شبیه‌سازی ترافیک واقعی و مورد انتظار کاربران روی سیستم (مثلاً با k6 یا Locust) برای سنجش زمان پاسخ (p95/p99)، توان عملیاتی و گلوگاه‌ها پیش از استقرار.",
      en: "Simulating expected real-world user traffic (using tools like k6 or Locust) to measure response latency (p95/p99), throughput, and resource bottlenecks before release.",
    },
    analogy: {
      fa: "مثل افتتاح آزمایشی یک رستوران با تعداد مهمان واقعی شب جمعه تا مشخص شود آشپزخانه چند دقیقه طول می‌کشد غذا را آماده کند.",
      en: "Like a soft-opening dinner with a full Friday-night crowd to see whether the kitchen keeps pace.",
    },
    related: ["Stress Testing", "Latency", "Observability"],
  },
  {
    term: "Stress Testing",
    fa: "تست استرس (Stress Testing)",
    category: "testing",
    definition: {
      fa: "افزایش عمدی بار کاری فراتر از ظرفیت معمول سیستم برای یافتن نقطهٔ شکست، بررسی نحوهٔ افت تدریجی کیفیت (Graceful Degradation) و اطمینان از بازیابی سالم پس از کاهش بار.",
      en: "Deliberately pushing a system beyond normal operating capacity to find its breaking point, verify graceful degradation, and confirm it recovers cleanly once load subsides.",
    },
    analogy: {
      fa: "مثل گذاشتن وزنه‌های سنگین‌تر از حد مجاز روی پل آزمایشی تا مهندسان دقیقاً بدانند کجا خم می‌شود و آیا پس از برداشتن بار به حالت اول برمی‌گردد.",
      en: "Like loading a prototype bridge beyond its rated weight to see where it yields and whether safety margins hold.",
    },
    related: ["Load Testing", "Chaos Engineering", "Circuit Breaker"],
  },
  {
    term: "Smoke Testing",
    fa: "تست دود (Smoke Testing)",
    category: "testing",
    definition: {
      fa: "مجموعه‌ای بسیار کوتاه و سریع از تست‌های حیاتی (مثل بالا آمدن صفحهٔ اصلی و ورود کاربر) که بلافاصله پس از بیلد یا استقرار اجرا می‌شود تا بیلدهای کاملاً خراب سریع رد شوند.",
      en: "A tiny, fast suite of critical checks (app boots, login works, health check passes) run right after a build or deployment to reject severely broken releases immediately.",
    },
    analogy: {
      fa: "مثل روشن کردن دستگاه برقی تازه‌ساخت برای چند ثانیه: اگر همان لحظه دود بلند شد، دیگر نیازی به آزمایش‌های چندساعتهٔ بعدی نیست.",
      en: "Originating in hardware: power the board on first — if smoke comes out immediately, don't waste hours running detailed diagnostics.",
    },
    related: ["Regression Testing", "CI/CD", "Health Check"],
  },
  {
    term: "Regression Testing",
    fa: "تست رگرسیون (Regression Testing)",
    category: "testing",
    definition: {
      fa: "اجرای دوبارهٔ تست‌های موجود پس از افزودن ویژگی جدید یا رفع باگ تا مطمئن شویم تغییر جدید ناخواسته بخش‌های سالم قبلی را خراب نکرده است.",
      en: "Re-running existing test suites after adding features or fixing bugs to ensure recent changes did not inadvertently break previously working functionality.",
    },
    analogy: {
      fa: "مثل چک کردن چراغ‌ها و ترمز خودرو پس از تعمیر رادیو، تا مطمئن شوی سیم‌کشی جدید جای دیگری را قطع نکرده باشد.",
      en: "Like checking the headlights and brakes after wiring a new car stereo to confirm nothing else was accidentally disconnected.",
    },
    related: ["Smoke Testing", "CI/CD", "Unit Testing"],
  },
  {
    term: "Code Coverage",
    fa: "پوشش کد (Code Coverage)",
    category: "testing",
    definition: {
      fa: "معیاری که درصد خطوط، شاخه‌ها (Branches) یا توابعی از کد را که حین اجرای تست‌ها اجرا شده‌اند نشان می‌دهد؛ ابزار خوبی برای یافتن نقاط تست‌نشده است اما به‌تنهایی کیفیت ادعاهای تست (Assertions) را تضمین نمی‌کند.",
      en: "A metric showing the percentage of lines, branches, or functions executed during tests — helpful for spotting untested areas, though high coverage alone does not guarantee strong assertions.",
    },
    analogy: {
      fa: "مثل نقشه‌ای که نشان می‌دهد نگهبان از کدام اتاق‌ها عبور کرده، اما به‌تنهایی ثابت نمی‌کند قفل پنجره‌ها را هم واقعاً چک کرده باشد.",
      en: "Like a map of rooms a security guard walked through — it shows where they went, not whether they actually checked the locks.",
    },
    related: ["Mutation Testing", "Unit Testing", "TDD"],
  },
  {
    term: "Boundary Value Analysis",
    fa: "تحلیل مقادیر مرزی",
    category: "testing",
    definition: {
      fa: "تکنیک طراحی تست جعبه‌سیاه که روی مرزهای ورودی تمرکز می‌کند (مثل ۰، ۱، حداکثر مجاز و یک واحد بیش از حداکثر)، زیرا بیشترین خطاهای off-by-one دقیقاً روی مرزها رخ می‌دهند.",
      en: "A black-box test design technique targeting values right on and adjacent to input limits (min-1, min, max, max+1), where off-by-one bugs most frequently hide.",
    },
    analogy: {
      fa: "اگر آسانسور تا ۵۰۰ کیلوگرم ظرفیت دارد، به‌جای تست ۴۲ عدد وسط، دقیقاً روی ۴۹۹، ۵۰۰ و ۵۰۱ کیلوگرم آزمایش می‌کنی.",
      en: "If an elevator is rated for 500 kg, test 499, 500, and 501 kg rather than dozens of middle values.",
    },
    related: ["Equivalence Partitioning", "Unit Testing", "Validation"],
  },
  {
    term: "Equivalence Partitioning",
    fa: "افراز هم‌ارزی (Equivalence Partitioning)",
    category: "testing",
    definition: {
      fa: "تقسیم دامنهٔ ورودی‌ها به دسته‌هایی که انتظار می‌رود برنامه با همهٔ اعضای یک دسته رفتار یکسان داشته باشد، تا با انتخاب یک نماینده از هر دسته، تعداد تست‌ها بهینه و پوشش کامل بماند.",
      en: "Dividing input domains into valid and invalid groups expected to behave identically, so testing one representative per partition covers wide behavior without redundant test cases.",
    },
    analogy: {
      fa: "به‌جای تست کردن تک‌تک سن‌های ۱ تا ۱۷ برای بررسی «زیر سن قانونی»، یک نمونه از این بازه، یک نمونه از ۱۸ تا ۶۵ و یک نمونه منفی تست می‌کنی.",
      en: "Instead of testing every age from 1 to 17 for an 'underage' rule, pick one representative from each distinct age bracket.",
    },
    related: ["Boundary Value Analysis", "Unit Testing", "Validation"],
  },
  {
    term: "Shift-Left Testing",
    fa: "تست زودهنگام (Shift-Left)",
    category: "testing",
    definition: {
      fa: "آوردن فعالیت‌های کیفیت، تست و امنیت به مراحل ابتدایی چرخهٔ توسعه (طراحی، کدنویسی و Pull Request) به‌جای موکول کردن آن‌ها به پایان پروژه، که هزینهٔ رفع باگ را به‌شدت کاهش می‌دهد.",
      en: "Moving testing, quality checks, and security validation earlier in the development lifecycle (design, coding, and PR review) rather than waiting until pre-release, drastically lowering bug-fix cost.",
    },
    analogy: {
      fa: "مثل چک کردن دستور پخت و تازگی مواد قبل از روشن کردن اجاق، نه زمانی که غذا سوخته روی میز مهمان می‌رود.",
      en: "Like tasting ingredients and checking the recipe before cooking rather than discovering a mistake when plating for guests.",
    },
    related: ["CI/CD", "TDD", "Code Review"],
  },
  {
    term: "Testcontainers",
    fa: "تست‌کانتینرز (Testcontainers)",
    category: "testing",
    definition: {
      fa: "کتابخانه‌ای که در زمان اجرای تست‌های یکپارچه‌سازی، نمونه‌های واقعی و موقت پایگاه‌داده یا صف پیام (مثل PostgreSQL، Redis یا Kafka) را داخل کانتینر Docker بالا می‌آورد و پس از پایان پاک می‌کند.",
      en: "A library that spins up real, throwaway Docker containers (PostgreSQL, Redis, Kafka, etc.) during integration tests and cleans them up automatically afterward.",
    },
    analogy: {
      fa: "مثل آوردن یک آشپزخانهٔ سیار واقعی برای آزمون سرآشپز و جمع کردن کامل آن بعد از امتحان، به‌جای استفاده از اجاق اسباب‌بازی.",
      en: "Like rolling in a real pop-up kitchen for a cooking test and packing it away afterward, rather than pretending with toy appliances.",
    },
    related: ["Integration Testing", "Docker", "SQL"],
  },
  {
    term: "MSW (Mock Service Worker)",
    fa: "ام‌اس‌دابلیو (MSW)",
    category: "testing",
    definition: {
      fa: "کتابخانهٔ رهگیری درخواست‌های شبکه در سطح Service Worker مرورگر و Node.js که اجازه می‌دهد APIها را بدون تغییر کد اپلیکیشن و بدون وابستگی به جزئیات پیاده‌سازی fetch یا axios شبیه‌سازی کنید.",
      en: "An API mocking library that intercepts real HTTP/GraphQL requests at the network boundary (via Service Worker or Node interceptors) without patching your app's fetch or HTTP client code.",
    },
    analogy: {
      fa: "مثل پستچی آزمایشی که نامه‌های واقعی را در صندوق محله تحویل می‌گیرد و پاسخ آزمایشی برمی‌گرداند، بدون اینکه فرستنده بفهمد پست‌خانهٔ اصلی تعطیل است.",
      en: "Like a test mail carrier intercepting real envelopes at the mailbox and returning scripted replies without changing how you write or send mail.",
    },
    related: ["Mocking", "Service Worker", "Fetch API"],
  },
  {
    term: "Snapshot Testing",
    fa: "تست اسنپ‌شات (Snapshot Testing)",
    category: "testing",
    definition: {
      fa: "ذخیرهٔ خروجی سریال‌شدهٔ یک کامپوننت یا ساختار داده در فایل و مقایسهٔ اجراهای بعدی با آن برای کشف تغییرات ناخواسته؛ برای خروجی‌های کوچک و پایدار عالی است اما اسنپ‌شات‌های بزرگ شکننده می‌شوند.",
      en: "Saving a serialized copy of a component or data output and comparing future runs against it to spot unintended changes — useful for compact outputs, though oversized snapshots easily become noisy.",
    },
    analogy: {
      fa: "مثل عکس گرفتن از چیدمان ویترین فروشگاه و مقایسهٔ عکس هر روز با عکس دیروز تا بفهمی چیزی ناخواسته جابه‌جا شده است.",
      en: "Like photographing a display shelf and comparing tomorrow's photo pixel-by-pixel to spot anything knocked out of place.",
    },
    related: ["Visual Regression Testing", "Unit Testing", "Component"],
  },
  {
    term: "Mutation Testing",
    fa: "تست جهش (Mutation Testing)",
    category: "testing",
    definition: {
      fa: "تکنیک سنجش قدرت خود تست‌ها از طریق تزریق خودکار باگ‌های کوچک به کد (مثل تغییر `>` به `>=` یا حذف یک شرط) و بررسی اینکه آیا تست‌ها این جهش‌ها را کشف و رد می‌کنند یا خیر.",
      en: "Evaluating test suite effectiveness by automatically injecting tiny faults ('mutants' like flipping `>` to `>=`) into production code and verifying that tests catch and 'kill' them.",
    },
    analogy: {
      fa: "مثل گذاشتن عمدی یک بستهٔ تقلبی در چمدان آزمایشی در فرودگاه برای سنجش هوشیاری دستگاه اسکنر و مأموران بازرسی.",
      en: "Like slipping a harmless test object into luggage during an airport security drill to verify the scanners actually catch it.",
    },
    related: ["Code Coverage", "Unit Testing", "TDD"],
  },
  {
    term: "Visual Regression Testing",
    fa: "تست رگرسیون بصری",
    category: "testing",
    definition: {
      fa: "گرفتن اسکرین‌شات خودکار از صفحات یا کامپوننت‌های رابط کاربری در هر تغییر کد و مقایسهٔ پیکسلی یا ادراکی با تصویر مرجع برای کشف به‌هم‌ریختگی CSS، هم‌پوشانی متن یا تغییر فونت.",
      en: "Capturing automated screenshots of UI pages or components on every code change and diffing them against approved baselines to catch broken CSS, overlapping text, or shifted layouts.",
    },
    analogy: {
      fa: "مثل گذاشتن دو برگ شفاف چاپ‌شده روی هم زیر نور تا کوچک‌ترین جابه‌جایی حاشیه یا تیتر فوراً به چشم بیاید.",
      en: "Like holding two printed transparencies up to the light so even a 2-pixel layout shift jumps right out.",
    },
    related: ["Snapshot Testing", "Playwright", "Responsive Design"],
  },
  {
    term: "BDD",
    fa: "توسعهٔ رفتاری (Behavior-Driven Development)",
    category: "testing",
    definition: {
      fa: "روش توسعه‌ای که نیازمندی‌ها و تست‌ها را به زبان طبیعی ساختاری (Given / When / Then) می‌نویسد تا برنامه‌نویسان، QA و مدیران محصول درک مشترکی از رفتار مورد انتظار سیستم داشته باشند.",
      en: "A collaborative development practice expressing requirements and executable tests in plain Given / When / Then scenarios so engineers, QA, and product stakeholders share one clear specification.",
    },
    analogy: {
      fa: "مثل نوشتن سناریوی قابل اجرا برای قرارداد: «اگر موجودی کافی بود، وقتی دکمه خرید زده شد، آن‌گاه رسید صادر شود».",
      en: "Like writing a shared user contract everyone can read and a computer can run: Given a funded balance, When checkout is clicked, Then issue a receipt.",
    },
    related: ["TDD", "Acceptance Criteria", "E2E Testing"],
  },
  {
    term: "Acceptance Criteria",
    fa: "معیارهای پذیرش (Acceptance Criteria)",
    category: "testing",
    definition: {
      fa: "فهرست شرایط مشخص، قابل آزمون و بدون ابهام که یک ویژگی باید پیش از «تکمیل‌شده» تلقی شدن و تحویل به کاربر برآورده کند، شامل حالت‌های عادی و خطاهای مرزی.",
      en: "Explicit, testable conditions a feature must satisfy before being considered done — covering both happy paths and key edge or error cases.",
    },
    analogy: {
      fa: "مثل چک‌لیست تحویل خانهٔ نوساز: فشار آب، کارکرد همهٔ کلیدها و قفل درها باید تایید شود تا کلید تحویل گرفته شود.",
      en: "Like a home-inspection checklist before handover: water pressure, outlets, and locks must all pass before signing off.",
    },
    related: ["BDD", "Agile & Scrum", "Scope Creep"],
  },
];
