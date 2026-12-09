import type { InterviewField } from "../schema";

/**
 * DATA FILE — QA & Software Testing interview field.
 * Grounded in hctestedu/software-test-interview, sachindhule-qa/qa-interview-prep,
 * Playwright Docs, and Martin Fowler's testing patterns.
 * Consumed by: src/data/interview/index.ts
 */
export const qaTestingInterview: InterviewField = {
  slug: "qa-testing",
  title: { fa: "مصاحبه QA و تست نرم‌افزار", en: "QA & software testing interviews" },
  description: {
    fa: "هرم تست، تست دستی و STLC، اتوماسیون با Playwright/Cypress، تست API، تست بار و عملکرد، Mocking و جلوگیری از Flaky Tests.",
    en: "The testing pyramid, STLC and test design, Playwright/Cypress automation, API & contract testing, load testing, mocking, and taming flaky CI suites.",
  },
  icon: "flask-conical",
  accent: "emerald",
  questions: [
    {
      id: "qa-testing-pyramid-and-trophy",
      question: {
        fa: "هرم تست (Testing Pyramid) چیست و چه زمانی مدل Testing Trophy برای اپ‌های وب مدرن منطقی‌تر است؟",
        en: "What is the Testing Pyramid, and when does the Testing Trophy make more sense for modern web apps?",
      },
      difficulty: "junior",
      tags: ["qa", "testing-pyramid", "unit-test", "e2e"],
      quickAnswer: {
        fa: "هرم تست می‌گوید بیشترین تعداد تست باید تست واحدِ سریع و ارزان باشد، لایهٔ میانی تست یکپارچگی (Integration) و کمترین تعداد تست سراسری (E2E) چون کند و شکننده‌تر است. در وب مدرن، مدل Testing Trophy تأکید بیشتری روی تست‌های یکپارچگی (همراه با تحلیل ایستا مثل TypeScript) دارد چون بیشترین اطمینان را به‌ازای هر دقیقه نوشتن و اجرا می‌دهد.",
        en: "The Testing Pyramid recommends a wide base of fast, isolated unit tests, a middle layer of integration tests, and a thin top of slower E2E tests. In modern web apps, the Testing Trophy shifts weight toward static analysis (TypeScript) and integration tests because they deliver the highest confidence per unit of maintenance cost.",
      },
      steps: [
        {
          title: { fa: "ضدالگوی «قیف بستنی» (Ice-Cream Cone)", en: "The Ice-Cream Cone anti-pattern" },
          detail: {
            fa: "تیم‌هایی که بیشتر به تست دستی و E2E سنگین تکیه می‌کنند، با پایپلاین‌های کند، خطاهای کاذب (Flaky) و کشف دیرهنگام باگ روبه‌رو می‌شوند.",
            en: "Inverted suites heavy on slow UI/manual checks create sluggish CI pipelines, flaky builds, and late defect discovery.",
          },
        },
        {
          title: { fa: "توازن عملی در تولید", en: "Practical production balance" },
          detail: {
            fa: "منطق ریاضی/قوانین کسب‌وکار را با Unit، اتصال سرویس به دیتابیس/API را با Integration، و ۵ تا ۱۰ جریان درآمدزا (ثبت‌نام، پرداخت) را با E2E پوشش دهید.",
            en: "Unit-test pure business rules, integration-test API/DB boundaries, and reserve E2E for the top critical user journeys (auth, checkout).",
          },
        },
      ],
      followUps: [
        { fa: "آیا پوشش کد (Code Coverage) ۱۰۰٪ به معنای نبودن باگ در نرم‌افزار است؟", en: "Does 100% code coverage guarantee bug-free software?" },
        { fa: "تست دود (Smoke Test) و تست سلامت (Sanity Test) چه تفاوتی دارند؟", en: "How do Smoke Testing and Sanity Testing differ?" },
      ],
      visual: "test-pyramid",
      source: "hctestedu/software-test-interview / Martin Fowler",
      sources: ["https://martinfowler.com/articles/practical-test-pyramid.html"],
    },
    {
      id: "qa-blackbox-bva-equivalence-partitioning",
      question: {
        fa: "تکنیک‌های طراحی تست Black-Box مثل Equivalence Partitioning و Boundary Value Analysis چطور تعداد تست‌ها را کم ولی شکار باگ را بیشتر می‌کنند؟",
        en: "How do Equivalence Partitioning and Boundary Value Analysis shrink test suites while catching more bugs?",
      },
      difficulty: "junior",
      tags: ["qa", "manual-testing", "test-design", "stlc"],
      quickAnswer: {
        fa: "به‌جای تست تمام ورودی‌های ممکن، در Equivalence Partitioning ورودی‌ها را به کلاس‌های هم‌ارز (معتبر و نامعتبر) تقسیم می‌کنیم و از هر کلاس یک نماینده تست می‌زنیم. چون بیشتر باگ‌های برنامه‌نویسی روی شرط‌های مرزی (`<` به‌جای `<=`) رخ می‌دهد، Boundary Value Analysis دقیقاً روی مرزها (`min-1, min, max, max+1`) متمرکز می‌شود.",
        en: "Equivalence Partitioning groups inputs into valid and invalid classes so one sample represents each class. Because off-by-one bugs (`<` vs `<=`) cluster at edges, Boundary Value Analysis specifically targets `min-1, min, min+1, max-1, max, max+1`—maximizing defect detection with minimal test cases.",
      },
      steps: [
        {
          title: { fa: "مثال عملی فیلد سن (۱۸ تا ۶۵ سال)", en: "Concrete example: age field (18–65)" },
          detail: {
            fa: "کلاس‌های هم‌ارز: زیر ۱۸ (نامعتبر)، ۱۸ تا ۶۵ (معتبر)، بالای ۶۵ (نامعتبر) + ورودی غیرعددی/خالی. مقادیر مرزی کلیدی: `17, 18, 19` و `64, 65, 66`.",
            en: "Partitions: `<18` (invalid), `18..65` (valid), `>65` (invalid), plus empty/non-numeric. Boundary values: `17, 18, 19, 64, 65, 66`.",
          },
        },
        {
          title: { fa: "تکمیل با جدول تصمیم (Decision Table)", en: "Combining rules with Decision Tables" },
          detail: {
            fa: "وقتی چند شرط هم‌زمان بر نتیجه اثر دارند (مثلاً کد تخفیف + کاربر ویژه + حداقل خرید)، جدول تصمیم تمام ترکیبات معنادار را بدون جاانداختن حالتی پوشش می‌دهد.",
            en: "When multiple conditions interact (coupon + VIP tier + minimum spend), a Decision Table ensures no edge combination is missed.",
          },
        },
      ],
      followUps: [
        { fa: "فرق Severity و Priority در گزارش باگ چیست؟ یک مثال بزنید که Severity بالا و Priority پایین باشد.", en: "Explain Severity vs Priority with an example of high severity / low priority." },
      ],
      visual: "test-pyramid",
      source: "sachindhule-qa/qa-interview-prep / ISTQB",
      sources: ["https://www.istqb.org/"],
    },
    {
      id: "qa-flaky-e2e-playwright-auto-wait",
      question: {
        fa: "چرا تست‌های E2E (Playwright/Cypress/Selenium) Flaky (ناپایدار) می‌شوند و چطور یک بار برای همیشه ریشه‌کنشان می‌کنید؟",
        en: "Why do E2E browser tests become flaky, and how do you eliminate flakiness systematically?",
      },
      difficulty: "mid",
      tags: ["playwright", "cypress", "e2e", "automation"],
      quickAnswer: {
        fa: "علت اصلی Flaky بودن شامل انتظارهای ثابت (`sleep(3000)`)، انتخابگرهای شکنندهٔ CSS، دادهٔ تست مشترک بین تست‌های موازی و وابستگی به سرویس‌های خارجی است. راهکار قطعی: استفاده از Web-first Assertions و Auto-waiting در Playwright، انتخابگرهای معنایی (`getByRole`)، ایزوله‌سازی دادهٔ هر تست و شبیه‌سازی APIهای ناپایدار ثالث.",
        en: "Flakiness stems from hardcoded sleeps (`waitForTimeout`), brittle CSS/XPath locators, shared mutable test data across parallel workers, and live third-party dependencies. Fix it with Playwright's web-first auto-retrying assertions, role-based locators (`getByRole`), isolated per-test data/auth state, and tracing on failure.",
      },
      steps: [
        {
          title: { fa: "حذف کامل `sleep` و استفاده از Auto-waiting", en: "Ban hardcoded waits; use web-first assertions" },
          detail: {
            fa: "`await expect(page.getByRole('alert')).toBeVisible()` تا زمان برقراری شرط به‌صورت هوشمند تکرار می‌شود و هم سریع‌تر است هم روی CI کند نمی‌شکند.",
            en: "`await expect(locator).toBeVisible()` polls cleanly until actionable instead of guessing arbitrary millisecond delays.",
          },
        },
        {
          title: { fa: "ایزوله‌سازی کامل هر تست", en: "Isolate test state and data" },
          detail: {
            fa: "هر تست باید کاربر یا دادهٔ یکتای خودش را از طریق API بسازد (نه کلیک در UI) و داخل BrowserContext مستقل اجرا شود تا ترتیب اجرای تست‌ها اثری نداشته باشد.",
            en: "Seed unique test entities via API inside isolated BrowserContexts so parallel tests never collide or depend on execution order.",
          },
        },
      ],
      codeExample: {
        language: "typescript",
        code: `// ❌ Brittle & flaky
await page.click(".btn-primary:nth-child(2)");
await page.waitForTimeout(3000);

// ✅ Resilient Playwright pattern
await page.getByRole("button", { name: "Checkout" }).click();
await expect(page.getByRole("heading", { name: "Order confirmed" })).toBeVisible();`,
        caption: {
          fa: "استفاده از Locator معنایی و Assertion خودکار به‌جای sleep و کلاس CSS",
          en: "Accessible role locators + web-first auto-waiting assertions",
        },
      },
      followUps: [
        { fa: "الگوی Page Object Model (POM) چه مزیت و چه محدودیتی در پروژه‌های بزرگ دارد؟", en: "What are the pros and pitfalls of the Page Object Model (POM)?" },
        { fa: "چطور با Playwright Trace Viewer یک شکست فقط-در-CI را دیباگ می‌کنید؟", en: "How does Playwright Trace Viewer help debug CI-only failures?" },
      ],
      visual: "test-pyramid",
      source: "Playwright Official Docs / sachindhule-qa/qa-interview-prep",
      sources: ["https://playwright.dev/docs/best-practices"],
    },
    {
      id: "qa-test-doubles-mock-stub-spy-fake",
      question: {
        fa: "تفاوت Mock، Stub، Spy و Fake در تست‌نویسی چیست و زیاده‌روی در Mocking چه خطری دارد؟",
        en: "What is the difference between a Mock, Stub, Spy, and Fake, and why is over-mocking dangerous?",
      },
      difficulty: "mid",
      tags: ["mocking", "unit-test", "tdd", "qa"],
      quickAnswer: {
        fa: "Stub فقط پاسخ از پیش تعیین‌شده برمی‌گرداند تا تست اجرا شود. Spy تماس‌های واقعی را ثبت می‌کند تا بعداً بررسی شوند. Mock علاوه بر پاسخ، انتظار دارد دقیقاً چه متدهایی با چه آرگومان‌هایی صدا زده شوند. Fake یک پیاده‌سازی سبک ولی واقعی است (مثل دیتابیس در حافظه). زیاده‌روی در Mock باعث می‌شود به‌جای رفتار سیستم، فقط Mockهای خودتان را تست کنید.",
        en: "A Stub returns canned answers, a Spy records call history, a Mock asserts specific interaction expectations, and a Fake provides a lightweight working implementation (e.g. in-memory repository). Over-mocking couples tests to internal wiring and lets real integration bugs slip through with green tests.",
      },
      steps: [
        {
          title: { fa: "قانون طلایی: فقط مرزهای سیستم را Mock کنید", en: "Mock only true system boundaries" },
          detail: {
            fa: "درگاه پرداخت خارجی، سرویس ایمیل یا ساعت سیستم را Mock/Stub کنید، اما منطق داخلی خودتان و تا حد امکان دیتابیس (با Testcontainers) را واقعی تست کنید.",
            en: "Mock third-party payment gateways, email APIs, or clocks—keep internal collaborators and database queries real (e.g. via Testcontainers).",
          },
        },
      ],
      followUps: [
        { fa: "تست با Testcontainers چه مزیتی نسبت به دیتابیس درون‌حافظه‌ای (مثل SQLite به‌جای Postgres) دارد؟", en: "Why is Testcontainers with real PostgreSQL safer than faking with SQLite?" },
      ],
      visual: "test-pyramid",
      source: "Martin Fowler — Mocks Aren't Stubs / hctestedu/software-test-interview",
      sources: ["https://martinfowler.com/bliki/TestDouble.html"],
    },
    {
      id: "qa-api-contract-testing-pact",
      question: {
        fa: "در معماری میکروسرویس، تست قرارداد (Contract Testing) چیست و چه مشکلی را حل می‌کند که تست E2E نمی‌تواند؟",
        en: "What is Consumer-Driven Contract Testing in microservices, and what problem does it solve over E2E tests?",
      },
      difficulty: "senior",
      tags: ["api-testing", "contract-testing", "microservices", "qa"],
      quickAnswer: {
        fa: "بالاآوردن ۵۰ میکروسرویس هم‌زمان برای تست E2E کند، پرهزینه و ناپایدار است. در Contract Testing (مثل Pact)، سرویس مصرف‌کننده انتظار خود از ساختار درخواست/پاسخ API را به‌عنوان «قرارداد» ثبت می‌کند و سرویس ارائه‌دهنده در CI خودش بدون نیاز به محیط یکپارچه، پایبندی به آن قرارداد را در چند ثانیه تایید می‌کند.",
        en: "Spinning up dozens of microservices for full E2E runs is slow and brittle. In Consumer-Driven Contract Testing (e.g. Pact), each consumer publishes its exact API expectations as a contract, and the provider verifies it in isolation during CI in seconds—catching breaking schema changes before deployment.",
      },
      steps: [
        {
          title: { fa: "کشف سریع تغییرات شکنندهٔ API", en: "Catching breaking changes before deploy" },
          detail: {
            fa: "اگر تیم بک‌اند فیلد `price` را به `amount` تغییر نام دهد، تست قرارداد در همان Pull Request شکست می‌خورد، پیش از آنکه اپ موبایل یا فرانت‌اند در تولید کرش کند.",
            en: "Renaming a JSON field breaks the provider's contract verification right inside the PR before reaching staging or production.",
          },
        },
        {
          title: { fa: "تست API فراتر از کد وضعیت 200", en: "Thorough API validation beyond HTTP 200" },
          detail: {
            fa: "در تست API باید اسکیما (JSON Schema/OpenAPI)، کدهای خطای 4xx/401/403/429، Idempotency، صفحه‌بندی و زمان پاسخ بررسی شوند.",
            en: "Validate response schemas, auth boundaries (401/403), rate limits (429), idempotency, and pagination—not just status 200.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت تست قرارداد مبتنی بر مصرف‌کننده (Pact) با اعتبارسنجی OpenAPI Schema چیست؟", en: "How does consumer-driven Pact testing compare with OpenAPI schema validation?" },
      ],
      visual: "http-request",
      source: "Pact Docs / sachindhule-qa/qa-interview-prep",
      sources: ["https://docs.pact.io/"],
    },
    {
      id: "qa-performance-load-stress-soak-testing",
      question: {
        fa: "تفاوت Load Testing، Stress Testing، Spike Testing و Soak Testing چیست و در ابزارهایی مثل k6 چه متریک‌هایی را رصد می‌کنید؟",
        en: "How do Load, Stress, Spike, and Soak testing differ, and which metrics matter most in tools like k6?",
      },
      difficulty: "mid",
      tags: ["performance-testing", "k6", "qa", "reliability"],
      quickAnswer: {
        fa: "Load Test رفتار سیستم زیر بار عادی موردانتظار است؛ Stress Test بار را فراتر از ظرفیت می‌برد تا نقطهٔ شکست و نحوهٔ بازیابی مشخص شود؛ Spike Test جهش ناگهانی ترافیک (مثل حراج بلک‌فرایدی) را شبیه‌سازی می‌کند؛ و Soak Test بار ثابت را برای ساعت‌ها نگه می‌دارد تا نشت حافظه و پرشدن کانکشن‌پول کشف شود. به‌جای میانگین، باید صدک‌های `p95/p99`، نرخ خطا و توان عملیاتی (RPS) را سنجید.",
        en: "Load tests validate expected peak traffic; Stress tests push past capacity to find breaking points; Spike tests simulate sudden traffic surges; Soak tests run sustained load for hours to uncover memory leaks and connection-pool exhaustion. Always track `p95`/`p99` tail latency, error rate, and throughput (RPS)—never rely on averages alone.",
      },
      steps: [
        {
          title: { fa: "چرا میانگین زمان پاسخ گمراه‌کننده است؟", en: "Why average latency hides user pain" },
          detail: {
            fa: "اگر ۹۹٪ کاربران در ۲۰ms پاسخ بگیرند و ۱٪ کاربران ۵ ثانیه منتظر بمانند، میانگین حدود ۷۰ms و ظاهراً خوب است، اما بدترین تجربهٔ کاربران (`p99`) فاجعه‌بار است.",
            en: "A 70ms average can mask a 5-second `p99` tail that ruins experience for your most active users.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Throughput و Latency چیست و قانون Little's Law چه رابطه‌ای بین آن‌ها برقرار می‌کند؟", en: "How do throughput and latency relate under Little's Law?" },
      ],
      visual: "load-balance",
      source: "Grafana k6 Docs / kashirhasnain/SQA-Notes",
      sources: ["https://grafana.com/docs/k6/latest/testing-guides/test-types/"],
    },
    {
      id: "qa-shift-left-ci-quality-gates",
      question: {
        fa: "مفهوم Shift-Left Testing چیست و چطور Quality Gateها را در CI بدون کندکردن تیم پیاده می‌کنید؟",
        en: "What is Shift-Left Testing, and how do you wire CI quality gates without slowing developers down?",
      },
      difficulty: "senior",
      tags: ["shift-left", "cicd", "qa", "engineering-culture"],
      quickAnswer: {
        fa: "Shift-Left یعنی تست و کیفیت از مرحلهٔ طراحی و نوشتن PR شروع شود، نه هفتهٔ آخر پیش از انتشار — چون هزینهٔ رفع باگ در طراحی ده‌ها برابر کمتر از محیط تولید است. در CI از اجرای لایه‌ای استفاده می‌کنیم: تست‌های سریع (Lint + Unit) روی هر کامیت در زیر ۳ دقیقه، تست‌های Integration/E2E روی PR و تست‌های سنگین شبانه (Nightly) یا پیش از انتشار.",
        en: "Shift-Left moves quality checks earlier into design review and every Pull Request instead of a late manual QA phase, dramatically cutting defect cost. Implement tiered CI gates: fast lint/type/unit suites (<3 min) blocking every PR, targeted integration/E2E on merge, and full regression/load suites nightly.",
      },
      steps: [
        {
          title: { fa: "مسئولیت مشترک کیفیت (Whole-Team Quality)", en: "Quality is a shared team responsibility" },
          detail: {
            fa: "مهندس QA در جلسات Refinement معیارهای پذیرش (Acceptance Criteria) و حالت‌های مرزی را پیش از کدنویسی مشخص می‌کند و ابزار/چارچوب تست را برای توسعه‌دهندگان هموار می‌سازد.",
            en: "QA engineers partner during planning to surface edge cases early and build test harnesses that empower every developer to ship safely.",
          },
        },
      ],
      followUps: [
        { fa: "Shift-Right Testing (مثل Feature Flags و Canary Monitoring) چطور مکمل Shift-Left است؟", en: "How does Shift-Right testing (feature flags, synthetic monitoring) complement Shift-Left?" },
      ],
      visual: "ci-cd-pipeline",
      source: "hctestedu/software-test-interview / Google Testing Blog",
      sources: ["https://testing.googleblog.com/"],
    },
    {
      id: "qa-tdd-vs-bdd-gherkin",
      question: {
        fa: "تفاوت TDD و BDD چیست و چه زمانی نوشتن سناریوهای Gherkin (Given-When-Then) مفید است؟",
        en: "How do TDD and BDD differ, and when is writing Given-When-Then (Gherkin) scenarios actually valuable?",
      },
      difficulty: "junior",
      tags: ["tdd", "bdd", "qa", "agile"],
      quickAnswer: {
        fa: "در TDD (توسعهٔ تست‌محور) برنامه‌نویس در چرخهٔ Red → Green → Refactor ابتدا تست واحدِ شکست‌خورده می‌نویسد و سپس کمترین کد را برای پاس‌شدن آن پیاده می‌کند تا طراحی کد تمیز شود. در BDD (توسعهٔ رفتارمحور) محصول، QA و برنامه‌نویس با زبان مشترک (Given-When-Then) رفتار کسب‌وکار را تعریف می‌کنند؛ این روش وقتی ذی‌نفعان غیرفنی در بازبینی قوانین پیچیده مشارکت دارند ارزشمند است، اما برای CRUD ساده سربار اضافه می‌سازد.",
        en: "TDD follows Red → Green → Refactor at the code level to drive clean, testable design. BDD aligns product, QA, and engineering around shared executable specifications (Given-When-Then). BDD shines for complex business rules reviewed with domain experts, but adds unnecessary ceremony for trivial CRUD flows.",
      },
      steps: [
        {
          title: { fa: "چرخهٔ سه مرحله‌ای TDD", en: "The Red-Green-Refactor loop" },
          detail: {
            fa: "اول Red (اثبات اینکه تست واقعاً خطا را می‌گیرد)، بعد Green (پاس‌کردن تست)، و در نهایت Refactor (تمیزکردن کد زیر چتر امن تست‌ها).",
            en: "Red proves the test can fail, Green satisfies the requirement simply, and Refactor improves structure safely under test protection.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت تست رگرسیون (Regression) با تست مجدد (Retesting) چیست؟", en: "What is the difference between Regression Testing and Retesting?" },
      ],
      visual: "test-pyramid",
      source: "sachindhule-qa/qa-interview-prep / Cucumber Docs",
      sources: ["https://cucumber.io/docs/bdd/"],
    },
  ],
};
