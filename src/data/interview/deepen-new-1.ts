import type { InterviewQuestion } from "../schema";

/**
 * DATA FILE — Curated bilingual interview expansions for QA & Testing (+12 → 20 total)
 * and Data Engineering & Analytics (+12 → 20 total).
 * Consumed by: src/data/interview/index.ts.
 */
export const extraQaTestingQuestions: InterviewQuestion[] = [
  {
    id: "qa-smoke-sanity-regression-differences",
    question: {
      fa: "تفاوت Smoke Testing، Sanity Testing و Regression Testing در چرخهٔ انتشار چیست؟",
      en: "How do Smoke Testing, Sanity Testing, and Regression Testing differ during a release cycle?",
    },
    difficulty: "junior",
    tags: ["qa", "smoke", "regression", "release"],
    quickAnswer: {
      fa: "تست دود (Smoke) بررسی سطحی و سریع کل سیستم است تا ببیند بیلد اصلاً قابل تست هست یا نه؛ Sanity بررسی متمرکز یک باگ‌فیکس یا تغییر مشخص است؛ و Regression اجرای جامع تست‌ها برای اطمینان از سالم ماندن بخش‌های قبلی پس از تغییر کد است.",
      en: "Smoke testing is a shallow, wide check verifying a new build boots and core flows work; Sanity testing narrowly verifies a specific fix or change; Regression testing thoroughly re-runs existing suites to confirm nothing else broke.",
    },
    steps: [
      {
        title: { fa: "چه زمانی هرکدام را اجرا می‌کنیم؟", en: "When each one runs" },
        detail: {
          fa: "Smoke بلافاصله پس از بیلد روی محیط تست اجرا می‌شود (اگر رد شود بیلد برگردانده می‌شود). Sanity پس از رفع یک باگ مشخص برای تأیید همان تغییر، و Regression به‌طور خودکار در CI و پیش از انتشار کامل اجرا می‌شود.",
          en: "Smoke runs immediately after deploy to reject broken builds fast; Sanity verifies a targeted patch; Regression runs continuously in CI and before production releases.",
        },
      },
      {
        title: { fa: "اولویت‌بندی رگرسیون در تیم‌های بزرگ", en: "Keeping regression fast" },
        detail: {
          fa: "برای جلوگیری از کندشدن پایپلاین، تست‌های رگرسیون را بر اساس ریسک دسته‌بندی می‌کنند: مجموعهٔ حیاتی روی هر PR و مجموعهٔ کامل‌تر به‌صورت شبانه یا پیش از Release.",
          en: "Tag suites by risk: run critical regression checks on every PR and the exhaustive cross-browser matrix nightly or on release branches.",
        },
      },
    ],
    followUps: [
      { fa: "تست Exploratory چه تفاوتی با تست‌های اسکریپت‌شده دارد؟", en: "How does exploratory testing complement scripted regression suites?" },
    ],
    visual: "test-pyramid",
    source: "hctestedu/software-test-interview",
    sources: ["https://www.istqb.org/"],
  },
  {
    id: "qa-severity-vs-priority-bug-report",
    question: {
      fa: "تفاوت Severity و Priority در گزارش باگ چیست؟ یک مثال بزنید که یکی بالا و دیگری پایین باشد.",
      en: "What is the difference between Bug Severity and Priority? Give an example where one is high and the other is low.",
    },
    difficulty: "junior",
    tags: ["qa", "bug-triage", "stlc", "process"],
    quickAnswer: {
      fa: "Severity شدت اثر فنی باگ بر کارکرد سیستم است (مثلاً کرش کامل) و معمولاً توسط QA تعیین می‌شود؛ Priority فوریت تجاری رفع باگ در زمان‌بندی اسپرینت است و توسط محصول/تیم تعیین می‌شود.",
      en: "Severity measures the technical impact of a defect on system behavior, while Priority defines how urgently the business needs it fixed in the schedule.",
    },
    steps: [
      {
        title: { fa: "مثال Severity بالا ولی Priority پایین", en: "High Severity, Low Priority" },
        detail: {
          fa: "صفحهٔ «دربارهٔ شرکت» در یک مرورگر بسیار قدیمی یا لینک منسوخ‌شده کرش کامل می‌دهد؛ از نظر فنی کرش شدید است اما تقریباً هیچ کاربری آن را نمی‌بیند.",
          en: "A crash on a legacy admin archive page visited once a year: technically severe, yet low business urgency compared to checkout issues.",
        },
      },
      {
        title: { fa: "مثال Severity پایین ولی Priority بالا", en: "Low Severity, High Priority" },
        detail: {
          fa: "غلط املایی در نام برند یا لوگوی اشتباه در صفحهٔ اصلی درست قبل از کمپین تبلیغاتی بزرگ: هیچ کارکرد فنی خراب نشده اما باید فوری قبل از انتشار اصلاح شود.",
          en: "A misspelled company name or wrong promo discount text on the homepage right before a launch campaign: zero functional crash, but urgent business priority.",
        },
      },
    ],
    followUps: [
      { fa: "یک گزارش باگ استاندارد و قابل‌تکرار باید شامل چه بخش‌هایی باشد؟", en: "What elements make a bug report immediately actionable for developers?" },
    ],
    visual: "test-pyramid",
    source: "hctestedu/software-test-interview",
    sources: ["https://www.istqb.org/"],
  },
  {
    id: "qa-api-testing-checklist-status-schema",
    question: {
      fa: "در تست خودکار یک REST API فراتر از چک‌کردن کد وضعیت ۲۰۰ چه چیزهایی را باید بررسی کنید؟",
      en: "Beyond asserting HTTP 200, what must a thorough automated REST API test suite validate?",
    },
    difficulty: "junior",
    tags: ["qa", "api-testing", "http", "schema"],
    quickAnswer: {
      fa: "علاوه بر کد وضعیت، باید اسکیما و نوع داده‌های پاسخ (JSON Schema)، هدرهای امنیتی و کش، خطاهای ۴xx برای ورودی‌های نامعتبر، مجوز دسترسی (۴۰۱ در برابر ۴۰۳)، ایدمپوتنسی و اثر واقعی در پایگاه‌داده را آزمود.",
      en: "Validate response JSON schemas and types, negative 4xx error payloads, authentication vs authorization (401 vs 403), pagination/filtering edge cases, idempotency, rate limits, and persisted side effects.",
    },
    steps: [
      {
        title: { fa: "تست‌های منفی و مرزی", en: "Negative and boundary checks" },
        detail: {
          fa: "فیلدهای اجباری خالی، نوع دادهٔ اشتباه، رشته‌های بسیار طولانی و تلاش برای دسترسی به رکورد کاربر دیگر (BOLA) را ارسال کنید تا مطمئن شوید سرور خطای ۵۰۰ نمی‌دهد و داده نشت نمی‌کند.",
          en: "Send missing fields, malformed types, oversized strings, and another user's resource ID (BOLA) to confirm graceful 4xx responses instead of 500s or data leaks.",
        },
      },
      {
        title: { fa: "بررسی قرارداد و Idempotency", en: "Schema and idempotency checks" },
        detail: {
          fa: "ارسال تکراری درخواست `PUT` یا `POST` با یک `Idempotency-Key` نباید رکورد تکراری بسازد؛ و اعتبارسنجی اسکیما با Zod/JSON Schema تغییرات ناخواستهٔ کلیدها را سریع می‌گیرد.",
          en: "Verify repeated `PUT` or idempotency-keyed `POST` requests do not duplicate records, and validate response payloads against strict JSON schemas.",
        },
      },
    ],
    followUps: [
      { fa: "تست API را در چه مرحله‌ای از CI اجرا می‌کنید و چطور داده‌های تست را ایزوله نگه می‌دارید؟", en: "How do you isolate test data when running API tests in parallel?" },
    ],
    visual: "http-request",
    source: "hctestedu/software-test-interview",
    sources: ["https://developer.mozilla.org/en-US/docs/Web/HTTP/Status"],
  },
  {
    id: "qa-playwright-locators-resilient-selectors",
    question: {
      fa: "در Playwright و Testing Library چرا انتخابگرهای مبتنی بر نقش (Role/Label) از CSS و XPath شکننده بهترند؟",
      en: "Why do Playwright and Testing Library recommend user-facing locators (`getByRole`, `getByLabel`) over CSS classes or XPath?",
    },
    difficulty: "mid",
    tags: ["qa", "playwright", "accessibility", "locators"],
    quickAnswer: {
      fa: "انتخابگرهای مبتنی بر نقش (`getByRole`) و برچسب دقیقاً همان‌طور صفحه را پیدا می‌کنند که کاربر و صفحه‌خوان می‌بینند؛ بنابراین با بازآرایی CSS یا تغییر DOM نمی‌شکنند و هم‌زمان دسترس‌پذیری (a11y) را هم تست می‌کنند.",
      en: "User-facing locators (`getByRole`, `getByLabel`) query elements the way real users and screen readers find them, surviving CSS/DOM refactors while automatically verifying accessibility semantics.",
    },
    steps: [
      {
        title: { fa: "سلسله‌مراتب انتخابگرها", en: "Locator priority hierarchy" },
        detail: {
          fa: "اولویت اول: `getByRole` و `getByLabel` و `getByText`؛ اولویت دوم در صورت نبود متن پایدار (مثلاً آیکون یا چارت): `data-testid`؛ و پرهیز از کلاس‌های Tailwind یا مسیرهای طولانی XPath.",
          en: "Prefer `getByRole` / `getByLabel` first, fall back to `data-testid` only for dynamic/non-semantic regions, and avoid fragile utility classes or deep XPath chains.",
        },
      },
    ],
    followUps: [
      { fa: "در سایت‌های دوزبانه (فارسی/انگلیسی) چطور از شکستن تست‌ها با تغییر متن ترجمه جلوگیری می‌کنید؟", en: "How do you keep locators stable across localized i18n copy changes?" },
    ],
    visual: "dom-render",
    source: "playwright.dev",
    sources: ["https://playwright.dev/docs/locators"],
  },
  {
    id: "qa-testcontainers-vs-inmemory-db",
    question: {
      fa: "چرا در تست‌های یکپارچه‌سازی بک‌اند استفاده از Testcontainers با دیتابیس واقعی بهتر از دیتابیس درون‌حافظه‌ای (مثل H2/SQLite) است؟",
      en: "Why is running a real database via Testcontainers superior to using an in-memory substitute like SQLite/H2 in integration tests?",
    },
    difficulty: "mid",
    tags: ["qa", "integration-testing", "testcontainers", "database"],
    quickAnswer: {
      fa: "دیتابیس‌های درون‌حافظه‌ای تفاوت‌های رفتاری جدی در گویش SQL، نوع‌های JSONB، قفل‌گذاری، تراکنش و مایگریشن دارند؛ Testcontainers دقیقاً همان نسخهٔ PostgreSQL یا Redis تولید را در کانتینر موقت بالا می‌آورد و باگ‌های محیطی واقعی را کشف می‌کند.",
      en: "In-memory databases differ in SQL dialect, JSONB/index behavior, locking, and migrations; Testcontainers runs the exact production database engine in a clean Docker container so integration tests catch real production bugs.",
    },
    steps: [
      {
        title: { fa: "حفظ سرعت با وجود دیتابیس واقعی", en: "Keeping real-DB tests fast" },
        detail: {
          fa: "یک کانتینر مشترک در ابتدای اجرا بالا بیاورید، مایگریشن‌ها را یک‌بار اجرا کنید و هر تست را در یک تراکنش Rollback‌شده یا اسکیما/دیتابیس ایزوله پاک‌سازی کنید.",
          en: "Start one container per test run, apply migrations once, and isolate individual tests with transaction rollbacks or fast table truncation.",
        },
      },
    ],
    followUps: [
      { fa: "در محیط CI که دسترسی مستقیم به Docker-in-Docker محدود است چه راهکاری دارید؟", en: "How do you run Testcontainers reliably in restricted CI environments?" },
    ],
    visual: "docker-containers",
    source: "testcontainers.com",
    sources: ["https://testcontainers.com/"],
  },
  {
    id: "qa-code-coverage-vs-mutation-testing",
    question: {
      fa: "چرا پوشش کد ۱۰۰٪ (Code Coverage) تضمینی برای کیفیت تست‌ها نیست و Mutation Testing چه چیزی را می‌سنجد؟",
      en: "Why does 100% Code Coverage not guarantee bug-free code, and how does Mutation Testing expose weak tests?",
    },
    difficulty: "mid",
    tags: ["qa", "coverage", "mutation-testing", "unit-testing"],
    quickAnswer: {
      fa: "Code Coverage فقط نشان می‌دهد کدام خطوط حین تست «اجرا» شده‌اند، حتی اگر هیچ Assertion معناداری روی خروجی وجود نداشته باشد. Mutation Testing عمداً باگ‌های کوچک (مثل تبدیل `>` به `>=`) تزریق می‌کند و می‌سنجد چند درصدشان توسط تست‌ها شکار می‌شوند.",
      en: "Code coverage only proves lines executed — even with zero assertions. Mutation testing injects tiny faults (like flipping `>` to `>=` or removing a condition) and measures what percentage of mutants your tests actually catch and fail on.",
    },
    steps: [
      {
        title: { fa: "چه زمانی Mutation Testing به‌صرفه است؟", en: "Where mutation testing shines" },
        detail: {
          fa: "اجرای Mutation Testing روی کل ریپو کند است، اما روی ماژول‌های حیاتی (محاسبهٔ قیمت، مجوز دسترسی، الگوریتم پرداخت) با ابزارهایی مثل Stryker یا PITest شکاف‌های پنهان تست را آشکار می‌کند.",
          en: "Because it runs slowly across giant repos, target mutation tools (Stryker, PITest) at high-risk domain logic like billing, pricing, and authorization rules.",
        },
      },
    ],
    followUps: [
      { fa: "پوشش شاخه‌ای (Branch Coverage) چه مزیتی نسبت به پوشش خطی (Line Coverage) دارد؟", en: "Why is branch coverage more informative than line coverage?" },
    ],
    visual: "test-pyramid",
    source: "stryker-mutator.io",
    sources: ["https://stryker-mutator.io/docs/"],
  },
  {
    id: "qa-visual-regression-testing-strategy",
    question: {
      fa: "تست رگرسیون بصری (Visual Regression Testing) چطور کار می‌کند و چگونه جلوی هشدارهای کاذب آن را می‌گیرید؟",
      en: "How does Visual Regression Testing work, and how do you keep pixel diffs from producing constant false positives?",
    },
    difficulty: "mid",
    tags: ["qa", "visual-testing", "playwright", "css"],
    quickAnswer: {
      fa: "ابزار از صفحه یا کامپوننت اسکرین‌شات می‌گیرد و با تصویر مرجع مقایسه می‌کند تا بهم‌ریختگی CSS یا هم‌پوشانی متن را بیابد. برای حذف خطای کاذب، اسکرین‌شات‌ها را در محیط Docker یکسان (فونت و OS ثابت) می‌گیرند، انیمیشن‌ها را متوقف و نواحی پویا (ساعت/آواتار) را ماسک می‌کنند.",
      en: "It diffs automated UI screenshots against approved baselines to catch CSS breaks. Prevent false positives by running inside consistent Linux Docker containers (identical fonts/rendering), disabling animations, and masking dynamic timestamps or charts.",
    },
    steps: [
      {
        title: { fa: "مرز استفاده بین Storybook و E2E", en: "Component vs full-page snapshots" },
        detail: {
          fa: "تست بصری کامپوننت‌ها در Storybook (در حالت‌های مختلف RTL/LTR و موبایل/دسکتاپ) بسیار سریع‌تر و پایدارتر از اسکرین‌شات ده‌ها صفحهٔ کامل E2E است.",
          en: "Snapshotting isolated states in Storybook (empty, loading, RTL/LTR, mobile) is far faster and less noisy than diffing dozens of live E2E pages.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت مقایسهٔ پیکسلی دقیق با مقایسهٔ ادراکی (Perceptual / Threshold) چیست؟", en: "When should you allow a small pixel-diff threshold vs strict 0% matching?" },
    ],
    visual: "dom-render",
    source: "playwright.dev",
    sources: ["https://playwright.dev/docs/test-snapshots"],
  },
  {
    id: "qa-test-data-management-parallel-isolation",
    question: {
      fa: "در اجرای موازی صدها تست خودکار، چطور داده‌های تست (Test Data) را مدیریت می‌کنید تا تست‌ها روی هم اثر نگذارند؟",
      en: "How do you manage Test Data so hundreds of parallel automated tests never collide or pollute each other?",
    },
    difficulty: "mid",
    tags: ["qa", "test-data", "parallelism", "isolation"],
    quickAnswer: {
      fa: "هر تست باید داده‌های اختصاصی و یکتای خودش را از طریق API یا Factory بسازد (نه اتکا به یک کاربر مشترک از پیش‌ساخته)، از شناسه‌های تصادفی/UUID استفاده کند و به ترتیب اجرای تست‌های دیگر وابسته نباشد.",
      en: "Each test should provision its own isolated entities via API/factories with unique IDs rather than sharing seeded accounts, making every test order-independent and safe for parallel workers.",
    },
    steps: [
      {
        title: { fa: "ساخت داده از API به‌جای UI", en: "Seed state via API, not UI" },
        detail: {
          fa: "برای تست صفحهٔ پرداخت، به‌جای کلیک در فرم ثبت‌نام در هر تست، کاربر و سبد خرید را با یک درخواست سریع API آماده کنید و فقط همان جریان هدف را در مرورگر تست کنید.",
          en: "When testing checkout, create the user and cart via API calls instead of clicking through signup screens every time — faster and far less brittle.",
        },
      },
    ],
    followUps: [
      { fa: "در محیط‌های Staging چطور از نشت داده‌های واقعی مشتریان (PII) به تست جلوگیری می‌کنید؟", en: "How do you avoid using real customer PII in staging test databases?" },
    ],
    visual: "ci-cd-pipeline",
    source: "playwright.dev",
    sources: ["https://playwright.dev/docs/test-parallel"],
  },
  {
    id: "qa-accessibility-testing-automated-vs-manual",
    question: {
      fa: "ابزارهای خودکار دسترس‌پذیری (مثل axe-core) چه درصدی از مشکلات a11y را می‌گیرند و چه چیزهایی هنوز تست دستی می‌خواهند؟",
      en: "What accessibility issues can automated tools like axe-core catch, and what still requires manual QA verification?",
    },
    difficulty: "mid",
    tags: ["qa", "accessibility", "wcag", "a11y"],
    quickAnswer: {
      fa: "ابزارهایی مثل axe-core حدود ۳۰ تا ۵۰ درصد خطاها (کنتراست رنگ، نبود `alt` یا `label`، خطاهای ARIA و تکراری بودن `id`) را خودکار در CI می‌گیرند؛ اما ترتیب منطقی Tab، تلهٔ فوکوس مودال، معنادار بودن متن `alt` و تجربهٔ واقعی صفحه‌خوان نیازمند بررسی دستی است.",
      en: "Automated scanners like axe-core catch roughly 30–50% of WCAG issues (contrast, missing labels/alt attributes, invalid ARIA), while logical keyboard tab order, modal focus traps, meaningful alt text, and screen-reader announcements still need manual checks.",
    },
    steps: [
      {
        title: { fa: "چک‌لیست ۵ دقیقه‌ای تست دستی QA", en: "5-minute manual a11y smoke check" },
        detail: {
          fa: "ماوس را کنار بگذارید و کل جریان اصلی را فقط با `Tab`، `Shift+Tab`، `Enter` و `Escape` طی کنید؛ مطمئن شوید حلقهٔ فوکوس همیشه دیده می‌شود و صفحه در زوم ۲۰۰٪ شکسته نمی‌شود.",
          en: "Unplug the mouse and complete the core flow using only Tab, Shift+Tab, Enter, and Escape, confirming visible focus rings and clean reflow at 200% zoom.",
        },
      },
    ],
    followUps: [
      { fa: "چطور اسکن axe را داخل تست‌های Playwright در CI ادغام می‌کنید؟", en: "How do you wire `@axe-core/playwright` into CI without breaking existing pages overnight?" },
    ],
    visual: "dom-render",
    source: "w3.org",
    sources: ["https://www.w3.org/WAI/test-evaluate/"],
  },
  {
    id: "qa-security-testing-sast-dast-iast",
    question: {
      fa: "تفاوت تست امنیت SAST، DAST و SCA در پایپلاین CI/CD چیست و هرکدام چه باگی را کشف می‌کنند؟",
      en: "How do SAST, DAST, and SCA differ in a DevSecOps testing pipeline, and what classes of flaws does each catch?",
    },
    difficulty: "senior",
    tags: ["qa", "security-testing", "sast", "dast", "ci-cd"],
    quickAnswer: {
      fa: "SAST کد منبع را بدون اجرا تحلیل می‌کند (تزریق SQL، رمز هاردکدشده)؛ SCA کتابخانه‌های شخص‌ثالث و آسیب‌پذیری‌های CVE را چک می‌کند؛ و DAST به اپلیکیشن در حال اجرا مثل یک مهاجم خارجی درخواست می‌فرستد تا خطاهای پیکربندی، هدرها و احراز هویت را پیدا کند.",
      en: "SAST analyzes source code statically for insecure patterns; SCA audits third-party dependencies for known CVEs; DAST probes the running application from the outside to uncover auth, header, and runtime configuration flaws.",
    },
    steps: [
      {
        title: { fa: "جایگاه هر ابزار در چرخهٔ توسعه", en: "Where each scanner runs" },
        detail: {
          fa: "SAST و SCA سریع‌اند و روی هر Pull Request اجرا می‌شوند؛ DAST (مثل OWASP ZAP) روی محیط Staging زنده اجرا می‌شود تا ریسک‌های واقعی زمان اجرا را بسنجد.",
          en: "Run fast SAST and SCA checks on every PR, and schedule DAST tools (like OWASP ZAP) against deployed staging builds.",
        },
      },
    ],
    followUps: [
      { fa: "چطور با حجم بالای False Positive در ابزارهای SAST برخورد می‌کنید تا تیم آن‌ها را نادیده نگیرد؟", en: "How do you tune SAST rules to avoid alert fatigue from false positives?" },
    ],
    visual: "ci-cd-pipeline",
    source: "owasp.org",
    sources: ["https://owasp.org/www-community/Vulnerability_Scanning_Tools"],
  },
  {
    id: "qa-testing-in-production-feature-flags-canary",
    question: {
      fa: "مفهوم «تست در تولید» (Testing in Production) چیست و چطور بدون آسیب به کاربران واقعی انجام می‌شود؟",
      en: "What does 'Testing in Production' actually mean, and how do teams do it safely without hurting real users?",
    },
    difficulty: "senior",
    tags: ["qa", "canary", "feature-flags", "observability"],
    quickAnswer: {
      fa: "تست در تولید جایگزین تست پیش از انتشار نیست، بلکه مکمل آن برای شرایطی است که شبیه‌سازی ترافیک واقعی ناممکن است: با Feature Flag (نمایش فقط به تیم داخلی)، انتشار قناری (Canary 1%)، Shadow Traffic و پایش خودکار Rollback انجام می‌شود.",
      en: "It does not replace pre-prod testing; it validates real-world traffic safely using feature flags (staff-only dark launches), 1% canary rollouts, synthetic probes, and automated rollback triggered by error-rate SLOs.",
    },
    steps: [
      {
        title: { fa: "تراکنش‌های ساختگی (Synthetic Monitoring)", en: "Synthetic checks in production" },
        detail: {
          fa: "تست‌های سبک با اکانت‌های تست ایزوله هر چند دقیقه مسیرهای حیاتی (ورود، جست‌وجو) را در تولید چک می‌کنند تا قبل از تماس کاربران، قطعی را خبر دهند.",
          en: "Lightweight synthetic monitors run dedicated test accounts through critical user journeys every few minutes to detect outages before customers report them.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت انتشار Canary با Blue-Green و Shadow Traffic چیست؟", en: "How do Canary releases, Blue-Green deploys, and Shadow Traffic differ?" },
    ],
    visual: "load-balance",
    source: "martinfowler.com",
    sources: ["https://martinfowler.com/articles/feature-toggles.html"],
  },
  {
    id: "qa-chaos-testing-fault-injection",
    question: {
      fa: "تست تاب‌آوری و تزریق خطا (Fault Injection / Chaos Testing) چه باگ‌هایی را آشکار می‌کند که تست‌های عادی نمی‌بینند؟",
      en: "What failure modes do Fault Injection and Chaos Testing uncover that standard functional tests miss?",
    },
    difficulty: "senior",
    tags: ["qa", "chaos-engineering", "resilience", "timeouts"],
    quickAnswer: {
      fa: "تست‌های عادی معمولاً در شبکهٔ سریع و ایده‌آل اجرا می‌شوند؛ تزریق تأخیر مصنوعی، قطع یک سرویس پایین‌دستی یا پرشدن دیسک نشان می‌دهد آیا Timeoutها، Retry با Backoff، Circuit Breaker و پیام‌های خطای کاربر به‌درستی عمل می‌کنند یا کل سیستم دومینووار سقوط می‌کند.",
      en: "Standard tests run on clean, fast networks; injecting artificial latency, dropped packets, or dependency outages reveals missing timeouts, retry storms, broken circuit breakers, and cascading failures before production outages occur.",
    },
    steps: [
      {
        title: { fa: "شروع امن با شعاع انفجار کوچک", en: "Start with minimal blast radius" },
        detail: {
          fa: "ابتدا در محیط Staging یا فقط روی یک Pod و با دکمهٔ توقف فوری (Kill Switch) فرضیهٔ حالت پایدار (Steady State) را تعریف کنید و سپس خطا تزریق کنید.",
          en: "Define steady-state metrics first, inject faults on a single staging pod or tiny traffic slice, and always keep an automated abort trigger.",
        },
      },
    ],
    followUps: [
      { fa: "چرا Retry بدون Jitter در زمان اختلال می‌تواند باعث طوفان درخواست (Retry Storm) شود؟", en: "Why can retries without exponential backoff and jitter worsen an outage?" },
    ],
    visual: "k8s-cluster",
    source: "principlesofchaos.org",
    sources: ["https://principlesofchaos.org/"],
  },
];

export const extraDataEngineeringQuestions: InterviewQuestion[] = [
  {
    id: "de-sql-joins-nulls-count-pitfalls",
    question: {
      fa: "تفاوت `COUNT(*)` با `COUNT(col)` و دام رایج قرار دادن شرط جدول سمت راست در `WHERE` به‌جای `ON` در `LEFT JOIN` چیست؟",
      en: "What is the difference between `COUNT(*)` and `COUNT(col)`, and what happens if you filter the right table in `WHERE` instead of `ON` during a `LEFT JOIN`?",
    },
    difficulty: "junior",
    tags: ["sql", "joins", "nulls", "analytics"],
    quickAnswer: {
      fa: "`COUNT(*)` همهٔ سطرها (حتی `NULL`) را می‌شمارد اما `COUNT(col)` فقط مقادیر غیرخالی آن ستون را می‌شمارد. همچنین گذاشتن شرط روی ستون جدول سمت راست در `WHERE` سطرهای بدون تطابق (`NULL`) را حذف کرده و عملاً `LEFT JOIN` را به `INNER JOIN` تبدیل می‌کند.",
      en: "`COUNT(*)` counts every row including NULLs, whereas `COUNT(col)` ignores NULL values in `col`. Filtering the right table's columns in `WHERE` discards unmatched NULL rows and silently turns a `LEFT JOIN` into an `INNER JOIN`.",
    },
    steps: [
      {
        title: { fa: "قانون طلایی `LEFT JOIN`", en: "Golden rule for LEFT JOIN filters" },
        detail: {
          fa: "اگر می‌خواهید همهٔ کاربران حفظ شوند و فقط سفارش‌های سال ۲۰۲۶ به آن‌ها وصل شود، شرط `orders.year = 2026` را داخل `ON` بگذارید نه `WHERE`.",
          en: "Place filters on the optional right table inside the `ON` clause so unmatched left rows stay in the result set with NULLs.",
        },
      },
    ],
    followUps: [
      { fa: "در SQL چرا `col = NULL` همیشه نتیجهٔ False/Unknown می‌دهد و باید از `IS NULL` استفاده کرد؟", en: "How does SQL three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`) affect `NOT IN` when NULLs exist?" },
    ],
    visual: "sql-join",
    source: "datadriven-io/data-engineering-interview-questions",
    sources: ["https://www.postgresql.org/docs/current/queries-table-expressions.html"],
  },
  {
    id: "de-partitioning-vs-clustering-warehouse",
    question: {
      fa: "تفاوت Partitioning و Clustering (یا Sort Key) در انبارهای داده مثل BigQuery و Snowflake چیست؟",
      en: "How do Partitioning and Clustering (or Sort Keys) differ in cloud data warehouses like BigQuery and Snowflake?",
    },
    difficulty: "junior",
    tags: ["data-warehouse", "partitioning", "clustering", "cost"],
    quickAnswer: {
      fa: "Partitioning جدول را به تکه‌های مجزا (معمولاً بر اساس تاریخ رویداد) می‌شکند تا کوئری فقط روزهای مورد نیاز را بخواند؛ Clustering داده‌ها را درون هر پارتیشن بر اساس ستون‌های پرتکرار فیلتر (مثل `country` یا `user_id`) مرتب می‌کند تا بلوک‌های بی‌ربط رد شوند.",
      en: "Partitioning splits a table into coarse physical segments (usually by date) so queries prune whole days; Clustering sorts data within partitions by high-cardinality filter columns (like `tenant_id` or `country`) to skip irrelevant micro-partitions.",
    },
    steps: [
      {
        title: { fa: "خطای رایج پارتیشن‌بندی بیش‌ازحد", en: "Avoiding over-partitioning" },
        detail: {
          fa: "پارتیشن‌بندی روی ستون با میلیون‌ها مقدار یکتا (مثل `user_id`) باعث تولید میلیون‌ها فایل بسیار کوچک (Small Files Problem) و افت شدید سرعت متادیتا می‌شود؛ برای چنین ستون‌هایی Clustering مناسب است.",
          en: "Never partition by high-cardinality columns like `user_id` — it causes the small-files problem; partition by date and cluster by `user_id` instead.",
        },
      },
    ],
    followUps: [
      { fa: "مشکل Small Files در Data Lake چیست و Compaction چطور آن را حل می‌کند؟", en: "What is the Small Files Problem in data lakes and how does compaction fix it?" },
    ],
    visual: "etl-pipeline",
    source: "datadriven-io/data-engineering-interview-questions",
    sources: ["https://cloud.google.com/bigquery/docs/partitioned-tables"],
  },
  {
    id: "de-medallion-bronze-silver-gold-layers",
    question: {
      fa: "معماری Medallion (لایه‌های Bronze، Silver و Gold) در Lakehouse چیست و چه مشکلی را حل می‌کند؟",
      en: "What is Medallion Architecture (Bronze, Silver, Gold), and why do modern Lakehouse teams structure pipelines this way?",
    },
    difficulty: "junior",
    tags: ["lakehouse", "medallion", "dbt", "architecture"],
    quickAnswer: {
      fa: "Medallion داده را در سه لایهٔ شفاف سازمان می‌دهد: Bronze دادهٔ خام و دست‌نخورده (برای بازپخش و حسابرسی)، Silver دادهٔ پاک‌سازی‌شده، استاندارد و بدون تکرار، و Gold جداول تجمیع‌شده و آماده برای داشبورد و مدل‌های کسب‌وکار.",
      en: "Medallion separates data into Bronze (immutable raw ingestion for replayability), Silver (cleaned, deduplicated, conformed entities), and Gold (business-level aggregates optimized for BI dashboards and ML features).",
    },
    steps: [
      {
        title: { fa: "مزیت کلیدی حفظ لایهٔ Bronze", en: "Why keeping raw Bronze saves teams" },
        detail: {
          fa: "وقتی ماه‌ها بعد متوجه باگی در منطق تبدیل شوید یا نیاز به فیلد جدیدی از JSON خام داشته باشید، بدون فشار مجدد به سرویس‌های تولید می‌توانید Silver و Gold را مستقیم از Bronze بازسازی کنید.",
          en: "When a transformation bug is discovered months later, you can recompute Silver and Gold straight from immutable Bronze without re-extracting from production databases.",
        },
      },
    ],
    followUps: [
      { fa: "آیا تیم‌های تحلیلگر باید به لایهٔ Bronze دسترسی مستقیم داشته باشند؟", en: "Should BI dashboards query Bronze tables directly, or only Silver/Gold?" },
    ],
    visual: "etl-pipeline",
    source: "datadriven-io/data-engineering-interview-questions",
    sources: ["https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview"],
  },
  {
    id: "de-cdc-log-based-vs-polling",
    question: {
      fa: "Change Data Capture (CDC) مبتنی بر لاگ تراکنش (مثل Debezium روی WAL) چه مزیتی بر خواندن دوره‌ای با `updated_at` دارد؟",
      en: "Why is log-based Change Data Capture (e.g., Debezium reading Postgres WAL) preferred over periodic `updated_at` polling?",
    },
    difficulty: "mid",
    tags: ["cdc", "kafka", "postgres", "streaming"],
    quickAnswer: {
      fa: "خواندن دوره‌ای با `updated_at` رکوردهای حذف‌شده (`DELETE`) را از دست می‌دهد، تغییرات میانی بین دو بازه را نمی‌بیند و بار کوئری سنگین به دیتابیس تولید تحمیل می‌کند؛ CDC مبتنی بر لاگ، هر Insert/Update/Delete را با تأخیر کم و حداقل فشار از WAL می‌خواند.",
      en: "Polling `updated_at` misses hard `DELETE`s, loses intermediate updates between polls, and adds query load to OLTP databases; log-based CDC streams every insert, update, and delete directly from the transaction log with near-zero impact.",
    },
    steps: [
      {
        title: { fa: "ریسک عملیاتی مهم در CDC پستگرس", en: "Critical operational risk with WAL slots" },
        detail: {
          fa: "اگر مصرف‌کنندهٔ Debezium متوقف شود و Replication Slot باز بماند، PostgreSQL فایل‌های WAL را پاک نمی‌کند و ممکن است دیسک سرور تولید پر شود؛ بنابراین پایش Lag اسلات حیاتی است.",
          en: "If a CDC consumer stalls while holding a Postgres replication slot, unconsumed WAL files can fill the primary disk — always monitor slot lag and set `max_slot_wal_keep_size`.",
        },
      },
    ],
    followUps: [
      { fa: "در تغییر اسکیمای جدول مبدأ (Schema Evolution)، پایپلاین CDC را چطور بدون توقف مدیریت می‌کنید؟", en: "How do you handle upstream DDL schema changes in a Debezium + Kafka pipeline?" },
    ],
    visual: "message-queue",
    source: "debezium.io",
    sources: ["https://debezium.io/documentation/reference/stable/architecture.html"],
  },
  {
    id: "de-iceberg-delta-open-table-formats",
    question: {
      fa: "فرمت‌های جدول باز مانند Apache Iceberg و Delta Lake چه قابلیتی روی فایل‌های Parquet اضافه می‌کنند؟",
      en: "What capabilities do open table formats like Apache Iceberg and Delta Lake add on top of raw Parquet files?",
    },
    difficulty: "mid",
    tags: ["iceberg", "delta-lake", "parquet", "lakehouse"],
    quickAnswer: {
      fa: "فایل‌های خام Parquet تراکنش اتمی، حذف و به‌روزرسانی (`MERGE/DELETE`) و کنترل هم‌زمانی ندارند؛ Iceberg و Delta یک لایهٔ فراداده و لاگ اسنپ‌شات اضافه می‌کنند تا تراکنش ACID، تکامل امن اسکیما، Partition Evolution و سفر در زمان (Time Travel) ممکن شود.",
      en: "Plain Parquet files lack atomic updates, concurrency control, and row-level deletes; Iceberg and Delta add a transactional metadata/snapshot layer delivering ACID writes, safe schema evolution, hidden partitioning, and time-travel queries.",
    },
    steps: [
      {
        title: { fa: "سفر در زمان و بازتولید مدل ML", en: "Time travel for ML reproducibility" },
        detail: {
          fa: "با اشاره به یک Snapshot ID مشخص می‌توانید دقیقاً همان نسخهٔ داده‌ای را بخوانید که ماه گذشته مدل هوش مصنوعی با آن آموزش دیده یا در گزارش مالی استفاده شده است.",
          en: "Querying a specific snapshot ID reproduces the exact dataset used to train an ML model or generate a financial audit report last quarter.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Copy-on-Write و Merge-on-Read در به‌روزرسانی ردیف‌های Iceberg چیست؟", en: "How do Copy-on-Write and Merge-on-Read trade off write latency vs read latency in Iceberg?" },
    ],
    visual: "etl-pipeline",
    source: "iceberg.apache.org",
    sources: ["https://iceberg.apache.org/spec/"],
  },
  {
    id: "de-batch-vs-streaming-watermarks-late-data",
    question: {
      fa: "در پردازش جریانی (Stream Processing مثل Flink/Spark) تفاوت Event Time و Processing Time چیست و Watermark چه نقشی دارد؟",
      en: "In Stream Processing (Flink/Spark), how do Event Time and Processing Time differ, and what problem do Watermarks solve?",
    },
    difficulty: "mid",
    tags: ["streaming", "watermarks", "event-time", "kafka"],
    quickAnswer: {
      fa: "Event Time لحظهٔ واقعی وقوع رویداد در دستگاه کاربر و Processing Time لحظهٔ رسیدن آن به سرور است (که به‌دلیل آفلاین‌بودن موبایل ممکن است ساعت‌ها تأخیر داشته باشد). Watermark آستانهٔ پیشرفت زمان رویداد است که به موتور می‌گوید چه زمانی پنجرهٔ زمانی را ببندد و داده‌های دیررس را مدیریت کند.",
      en: "Event Time is when an event actually happened on the client, whereas Processing Time is when the server received it. Watermarks track event-time progress so the engine knows when to close time windows and handle out-of-order late events.",
    },
    steps: [
      {
        title: { fa: "مصالحهٔ تأخیر در برابر کامل‌بودن", en: "Latency vs completeness trade-off" },
        detail: {
          fa: "Watermark سخت‌گیر خروجی سریع‌تر می‌دهد ولی داده‌های دیررس بیشتری را کنار می‌گذارد؛ Allowed Lateness و خروجی جانبی (Side Output) اجازه می‌دهند رکوردهای خیلی دیر بدون شکستن سیستم ثبت شوند.",
          en: "Tight watermarks yield lower latency at the risk of dropping late events; pairing allowed lateness with a side output captures stragglers safely.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت پنجره‌های Tumbling، Sliding و Session در پردازش جریانی چیست؟", en: "Compare Tumbling, Sliding, and Session windows in stream analytics." },
    ],
    visual: "message-queue",
    source: "flink.apache.org",
    sources: ["https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"],
  },
  {
    id: "de-dbt-incremental-models-merge-pitfalls",
    question: {
      fa: "مدل‌های Incremental در dbt چطور کار می‌کنند و هنگام نوشتن آن‌ها چه نکته‌ای برای جلوگیری از دادهٔ تکراری حیاتی است؟",
      en: "How do dbt Incremental models work, and how do you prevent duplicate rows or missed late-arriving records?",
    },
    difficulty: "mid",
    tags: ["dbt", "elt", "incremental", "sql"],
    quickAnswer: {
      fa: "مدل Incremental به‌جای بازسازی کل جدول در هر اجرا، فقط سطرهای جدید پس از آخرین زمان ثبت‌شده (`is_incremental()`) را پردازش می‌کند. برای جلوگیری از تکرار و جاافتادن داده‌های دیررس، از `unique_key` با استراتژی `merge` یا `delete+insert` همراه با یک پنجرهٔ نگاه‌به‌عقب (مثلاً ۳ روز اخیر) استفاده می‌کنند.",
      en: "Incremental models process only newly arrived rows inside `is_incremental()` instead of rebuilding the whole table. Prevent duplicates and late-arriving gaps by defining a `unique_key` with `merge` or partition overwrite plus a rolling lookback window (e.g., last 3 days).",
    },
    steps: [
      {
        title: { fa: "چه زمانی باید Full Refresh اجرا کرد؟", en: "When to run `--full-refresh`" },
        detail: {
          fa: "هرگاه منطق محاسبهٔ یک ستون تغییر کرد یا ستون تاریخی جدیدی اضافه شد، اجرای افزایشی فقط روی روزهای جدید اعمال می‌شود و باید با `--full-refresh` کل جدول هماهنگ شود.",
          en: "Whenever business logic changes retroactively, incremental runs only affect new rows — trigger a controlled `--full-refresh` (or batched backfill) to keep history consistent.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Materializationهای View، Table، Ephemeral و Incremental در dbt چیست؟", en: "When should a dbt model be a View vs Table vs Ephemeral vs Incremental?" },
    ],
    visual: "etl-pipeline",
    source: "docs.getdbt.com",
    sources: ["https://docs.getdbt.com/docs/build/incremental-models"],
  },
  {
    id: "de-spark-broadcast-join-aqe",
    question: {
      fa: "در Apache Spark چه زمانی Broadcast Hash Join از Sort-Merge Join بهتر است و Adaptive Query Execution (AQE) چه کمکی می‌کند؟",
      en: "In Apache Spark, when does a Broadcast Hash Join outperform a Sort-Merge Join, and how does Adaptive Query Execution (AQE) help?",
    },
    difficulty: "mid",
    tags: ["spark", "joins", "performance", "distributed"],
    quickAnswer: {
      fa: "وقتی یک جدول کوچک (مثلاً زیر ۱۰ تا ۵۰ مگابایت) با یک جدول چندترابایتی Join می‌شود، Broadcast Join جدول کوچک را به حافظهٔ تمام Executorها می‌فرستد و Shuffle سنگین جدول بزرگ را حذف می‌کند. AQE در زمان اجرا بر اساس آمار واقعی مراحل قبلی، به‌طور خودکار به Broadcast سوئیچ کرده و پارتیشن‌های Skew را می‌شکند.",
      en: "When joining a massive table with a small lookup table, Broadcast Join copies the small table to every executor and eliminates shuffling the huge table. AQE uses runtime stage statistics to dynamically switch join strategies, coalesce small partitions, and split skewed partitions.",
    },
    steps: [
      {
        title: { fa: "خطر OOM در Broadcast اشتباه", en: "Avoiding driver/executor OOM" },
        detail: {
          fa: "اجبار به Broadcast روی جدولی که در حافظه بسیار بزرگ‌تر از حجم فشردهٔ Parquet است باعث خطای Out-Of-Memory روی Driver و Executorها می‌شود.",
          en: "Never force broadcast hints on tables that expand hugely in memory compared to their compressed Parquet size, or the driver and executors will OOM.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت `repartition()` و `coalesce()` در Spark چیست؟", en: "How do `repartition()` and `coalesce()` differ in Apache Spark?" },
    ],
    visual: "etl-pipeline",
    source: "spark.apache.org",
    sources: ["https://spark.apache.org/docs/latest/sql-performance-tuning.html"],
  },
  {
    id: "ds-sample-ratio-mismatch-novelty-effect",
    question: {
      fa: "در تحلیل آزمایش A/B، پدیدهٔ Sample Ratio Mismatch (SRM) چیست و چرا نتایج آزمایش را فوراً بی‌اعتبار می‌کند؟",
      en: "In A/B Testing, what is Sample Ratio Mismatch (SRM), and why does it immediately invalidate experiment conclusions?",
    },
    difficulty: "mid",
    tags: ["data-science", "ab-testing", "statistics", "experimentation"],
    quickAnswer: {
      fa: "اگر تقسیم ترافیک ۵۰/۵۰ تنظیم شده اما در عمل ۵۲٪ در گروه A و ۴۸٪ در گروه B با p-value بسیار کوچک (تست Chi-Square) مشاهده شود، SRM رخ داده و نشانهٔ باگ در تخصیص، کرش یک نسخه یا از دست رفتن لاگ تله‌متری است؛ بنابراین مقایسهٔ متریک‌ها دچار سوگیری انتخاب است.",
      en: "SRM occurs when observed group counts deviate significantly (via a Chi-Square test) from the intended split (e.g., 50/50). It signals a bucketing bug, client crash, bot filter mismatch, or telemetry loss that introduces selection bias and invalidates the experiment.",
    },
    steps: [
      {
        title: { fa: "عوامل رایج دیگر در خطای A/B Testing", en: "Other classic A/B pitfalls" },
        detail: {
          fa: "علاوه بر SRM، مراقب اثر تازگی (Novelty Effect)، تداخل شبکه‌ای (Network Effect بین کاربران دو گروه) و مشکل آزمون‌های چندگانه (Multiple Comparisons) باشید.",
          en: "Also guard against novelty effects (short-lived curiosity spikes), network interference between control and treatment users, and multiple-testing inflation.",
        },
      },
    ],
    followUps: [
      { fa: "وقتی کاربران روی یک بازار دوطرفه (مثل تاکسی اینترنتی) با هم تداخل دارند، چطور آزمایش می‌گیرید؟", en: "How do you run experiments in a two-sided marketplace with network interference (Switchback/Cluster tests)?" },
    ],
    visual: "ml-training",
    source: "alexeygrigorev/data-science-interviews",
    sources: ["https://exp-platform.com/"],
  },
  {
    id: "de-exactly-once-vs-at-least-once-pipelines",
    question: {
      fa: "در پایپلاین‌های داده چرا تحویل «دقیقاً یک‌بار» (Exactly-Once) واقعی در سیستم‌های توزیع‌شده سخت است و در عمل چطور به اثر معادل آن می‌رسند؟",
      en: "Why is true End-to-End Exactly-Once delivery hard in distributed data pipelines, and how do teams achieve Effectively-Once semantics?",
    },
    difficulty: "senior",
    tags: ["distributed-systems", "kafka", "idempotency", "pipelines"],
    quickAnswer: {
      fa: "به‌دلیل خطای شبکه و کرش پس از نوشتن ولی پیش از ثبت Offset، پیام‌ها ممکن است دوباره تحویل شوند (At-Least-Once). راهکار عملی ترکیب تحویل At-Least-Once با مصرف‌کنندهٔ ایدمپوتنت (مثل `UPSERT` با کلید یکتا یا حذف تکرار بر اساس `event_id`) است.",
      en: "Network timeouts and crashes between sink writes and offset commits cause redeliveries. In practice, engineers achieve Effectively-Once results by pairing At-Least-Once transport with idempotent sinks (`UPSERT`/`MERGE` on a deterministic `event_id` or atomic partition swap).",
    },
    steps: [
      {
        title: { fa: "الگوی Write-Audit-Publish (WAP)", en: "Write-Audit-Publish pattern" },
        detail: {
          fa: "در جداول Iceberg یا انبار داده، ابتدا داده در یک شاخه یا جدول موقت نوشته می‌شود، تست‌های کیفیت (نبود تکرار و NULL) اجرا می‌شوند و تنها در صورت موفقیت به‌صورت اتمی منتشر می‌شود.",
          en: "Write into a staging branch/table, run automated uniqueness and null-rate audits, and atomically swap/publish to production only if checks pass.",
        },
      },
    ],
    followUps: [
      { fa: "تراکنش‌های داخلی Kafka (EOS) دقیقاً کدام مرز را پوشش می‌دهند و کجا کافی نیستند؟", en: "Where do Kafka's built-in exactly-once transactions apply, and where do they stop?" },
    ],
    visual: "message-queue",
    source: "kafka.apache.org",
    sources: ["https://kafka.apache.org/documentation/#semantics"],
  },
  {
    id: "de-data-lineage-governance-pii-gdpr",
    question: {
      fa: "در یک سازمان با صدها جدول، چطور Data Lineage و حذف داده‌های شخصی (GDPR Right to be Forgotten) را پیاده‌سازی می‌کنید؟",
      en: "Across hundreds of warehouse tables, how do you implement Data Lineage and GDPR deletion ('Right to be Forgotten') cleanly?",
    },
    difficulty: "senior",
    tags: ["governance", "pii", "lineage", "privacy"],
    quickAnswer: {
      fa: "با استانداردهایی مثل OpenLineage/dbt Docs تبارشناسی ستون‌ها را خودکار ثبت می‌کنند؛ برای حریم خصوصی، داده‌های PII را در یک جدول رمزنگاری‌شدهٔ ایزوله (PII Vault) جدا نگه می‌دارند و در جداول تحلیلی فقط شناسهٔ ناشناس (Token/Pseudonym) ذخیره می‌کنند تا با پاک‌کردن کلید یا ردیف Vault، بازشناسی ناممکن شود (Crypto-Shredding).",
      en: "Capture automated column-level lineage via OpenLineage/dbt, isolate PII into a restricted vault table, and store tokenized pseudonyms in analytical tables — enabling fast compliance via vault deletion or per-user crypto-shredding without rewriting terabytes of historical Parquet files.",
    },
    steps: [
      {
        title: { fa: "کنترل دسترسی در سطح ستون و سطر", en: "Row- and column-level masking" },
        detail: {
          fa: "با Dynamic Data Masking در انبار داده، ایمیل و شمارهٔ تلفن برای نقش تحلیلگر به‌صورت خودکار هش یا پوشانده می‌شود و فقط سرویس‌های مجاز مقدار اصلی را می‌بینند.",
          en: "Apply dynamic column masking policies in the warehouse so analysts see hashed/redacted contact fields by default.",
        },
      },
    ],
    followUps: [
      { fa: "در جداول Iceberg با Time Travel، بعد از حذف کاربر چه نکته‌ای دربارهٔ اسنپ‌شات‌های قدیمی باید رعایت شود؟", en: "Why must you expire old Iceberg/Delta snapshots after running a GDPR delete?" },
    ],
    visual: "encryption",
    source: "openlineage.io",
    sources: ["https://openlineage.io/docs/"],
  },
  {
    id: "ds-feature-store-training-serving-skew",
    question: {
      fa: "انحراف بین آموزش و استنتاج (Training-Serving Skew) و نشت داده (Data Leakage) در پایپلاین‌های ML چیست و Feature Store چطور آن را حل می‌کند؟",
      en: "What are Training-Serving Skew and Point-in-Time Data Leakage in ML pipelines, and how does a Feature Store prevent them?",
    },
    difficulty: "senior",
    tags: ["mlops", "feature-store", "data-leakage", "data-engineering"],
    quickAnswer: {
      fa: "Training-Serving Skew زمانی است که کد ساخت ویژگی در آموزش (SQL/Spark) با کد زمان استنتاج آنلاین (Python/Go) تفاوت جزئی داشته باشد و دقت مدل در تولید افت کند. Feature Store تعریف واحدی برای ویژگی‌ها نگه می‌دارد، آن‌ها را به Offline و Online همگام می‌کند و Join زمانی دقیق (Point-in-Time) را تضمین می‌کند تا اطلاعات آینده به گذشته نشت نکند.",
      en: "Training-Serving Skew happens when offline training feature logic diverges from online inference code. A Feature Store centralizes one feature definition across offline and low-latency online stores while enforcing point-in-time joins so future values never leak into historical training rows.",
    },
    steps: [
      {
        title: { fa: "مثال کلاسیک نشت زمانی (Point-in-Time Leakage)", en: "Classic point-in-time leakage example" },
        detail: {
          fa: "اگر برای آموزش مدل کشف تقلب روی تراکنش‌های دیروز، از «میانگین امتیاز امروز کاربر» استفاده کنید، مدل در تست ۹۹٪ دقیق است اما در تولید شکست می‌خورد.",
          en: "Joining yesterday's transactions with a user's current lifetime chargeback count leaks future outcomes into training labels.",
        },
      },
    ],
    followUps: [
      { fa: "چه زمانی واقعاً به یک Feature Store اختصاصی نیاز دارید و چه زمانی جداول dbt + Redis کافی است؟", en: "When is a dedicated Feature Store justified vs simpler dbt tables plus Redis?" },
    ],
    visual: "ml-training",
    source: "alexeygrigorev/data-science-interviews",
    sources: ["https://docs.feast.dev/"],
  },
];
