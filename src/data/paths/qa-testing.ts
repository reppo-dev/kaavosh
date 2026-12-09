import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: QA & Software Testing.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const qaTestingPath: LearningPath = {
  slug: "qa-testing",
  icon: "flask-conical",
  accent: "emerald",
  title: { fa: "تضمین کیفیت و اتوماسیون تست (QA)", en: "QA & Test Automation" },
  tagline: {
    fa: "باگ‌ها را پیش از رسیدن به کاربر شکار کنید و چتر امن انتشار بسازید",
    en: "Catch bugs before users ever see them and build a reliable release safety net",
  },
  description: {
    fa: "مهندسی کیفیت فقط کلیک‌کردن دستی روی صفحه نیست؛ از طراحی علمی سناریوهای تست و شناخت API شروع می‌کنید، به اتوماسیون مدرن مرورگر با Playwright و تست بار می‌رسید و در نهایت دروازه‌های کیفیت (Quality Gates) را داخل پایپلاین CI/CD می‌سازید.",
    en: "Modern QA engineering goes far beyond manual clicking: start with structured test design and HTTP/API validation, advance into Playwright browser automation and k6 load testing, and finish by embedding fast quality gates directly into CI/CD pipelines.",
  },
  level: "beginner",
  totalDuration: { fa: "حدود ۵ تا ۸ ماه", en: "About 5–8 months" },
  roles: [
    { fa: "مهندس QA جونیور", en: "Junior QA Engineer" },
    { fa: "مهندس اتوماسیون تست (SDET)", en: "Test Automation Engineer (SDET)" },
    { fa: "مهندس تست عملکرد", en: "Performance Test Engineer" },
  ],
  stages: [
    {
      id: "qa-fundamentals-stlc",
      title: { fa: "مبانی تضمین کیفیت و طراحی تست", en: "QA fundamentals & test design" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "یاد می‌گیرید چطور مثل شکارچی باگ فکر کنید: چرخهٔ STLC، نوشتن گزارش باگ شفاف، تکنیک‌های Black-Box مثل Boundary Value Analysis و تفکیک Severity از Priority.",
        en: "Learn to think like a systematic bug hunter: STLC, actionable bug reports, Black-Box techniques like Boundary Value Analysis, and Severity vs Priority.",
      },
      topics: ["STLC", "Test Pyramid", "BVA", "Equivalence Partitioning", "Bug Lifecycle"],
      skills: [
        { fa: "سناریوهای تست جامع برای فرم‌ها و قوانین پیچیده طراحی کنید", en: "Design thorough test cases for complex forms and business rules" },
        { fa: "گزارش باگ قابل‌تکرار همراه با شواهد و اولویت دقیق بنویسید", en: "Write reproducible bug reports with clear steps, evidence, and severity" },
        { fa: "انواع تست (Smoke، Sanity، Regression، Exploratory) را به‌جا به کار ببرید", en: "Apply Smoke, Sanity, Regression, and Exploratory testing appropriately" },
      ],
      resources: [
        { title: { fa: "roadmap.sh مهندس QA", en: "roadmap.sh QA Engineer" }, url: "https://roadmap.sh/qa", type: "roadmap" },
        { title: { fa: "مقالهٔ هرم تست مارتین فاولر", en: "Martin Fowler — Practical Test Pyramid" }, url: "https://martinfowler.com/articles/practical-test-pyramid.html", type: "docs" },
        { title: { fa: "سرفصل رسمی ISTQB Foundation", en: "ISTQB Foundation Syllabus" }, url: "https://www.istqb.org/", type: "docs" },
      ],
      visual: "test-pyramid",
    },
    {
      id: "qa-web-api-sql",
      title: { fa: "تست API، شبکه و SQL", en: "API testing, HTTP & SQL verification" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "بیشتر باگ‌های خطرناک پشت رابط کاربری و در API یا دیتابیس رخ می‌دهند. اینجا HTTP، کدهای وضعیت، احراز هویت، تست قرارداد و بررسی مستقیم نتایج در SQL را یاد می‌گیرید.",
        en: "The costliest defects hide behind the UI in APIs and databases. Master HTTP semantics, auth tokens, schema validation, and verifying mutations directly in SQL.",
      },
      topics: ["REST", "HTTP Status", "OpenAPI", "SQL", "Postman / Bruno"],
      skills: [
        { fa: "مجموعه‌تست خودکار API برای کدهای 2xx/4xx و اعتبارسنجی اسکیما بسازید", en: "Build automated API test suites covering 2xx/4xx and JSON schemas" },
        { fa: "نتیجهٔ درخواست‌های API را مستقیماً در دیتابیس با SQL راستی‌آزمایی کنید", en: "Verify API side effects directly in PostgreSQL/SQL tables" },
        { fa: "تفاوت تست قرارداد (Contract Testing) با تست یکپارچگی را اجرا کنید", en: "Verify microservice schemas with consumer-driven contract testing" },
      ],
      resources: [
        { title: { fa: "MDN — راهنمای HTTP", en: "MDN — HTTP guide" }, url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", type: "docs" },
        { title: { fa: "مستندات رسمی Pact", en: "Pact Contract Testing Docs" }, url: "https://docs.pact.io/", type: "docs" },
        { title: { fa: "PostgreSQL Tutorial", en: "PostgreSQL Official Tutorial" }, url: "https://www.postgresql.org/docs/current/tutorial.html", type: "docs" },
      ],
      visual: "http-request",
    },
    {
      id: "qa-unit-integration-mocking",
      title: { fa: "تست واحد، یکپارچگی و Mocking", en: "Unit, integration & test doubles" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "با زبان برنامه‌نویسی (TypeScript یا Python) تست‌های سریع واحد و یکپارچگی می‌نویسید و می‌آموزید چه زمانی از Mock، Stub و Fake یا Testcontainers استفاده کنید.",
        en: "Write fast unit and integration tests in TypeScript or Python, mastering when to use Mocks, Stubs, Fakes, MSW, or real Testcontainers.",
      },
      topics: ["Vitest / Jest", "Testing Library", "MSW", "TDD", "Testcontainers"],
      skills: [
        { fa: "تست رفتارمحور بنویسید که با ریفکتور کد نشکند", en: "Write behavior-driven tests resilient to refactoring" },
        { fa: "وابستگی‌های خارجی شبکه را با MSW ایزوله کنید", en: "Intercept and mock external HTTP calls cleanly with MSW" },
        { fa: "با چرخهٔ Red-Green-Refactor در TDD کد تست‌پذیر بسازید", en: "Practice Red-Green-Refactor TDD for clean modular logic" },
      ],
      resources: [
        { title: { fa: "مستندات Testing Library", en: "Testing Library Principles" }, url: "https://testing-library.com/docs/guiding-principles/", type: "docs" },
        { title: { fa: "مارتین فاولر — Test Doubles", en: "Martin Fowler — Test Doubles" }, url: "https://martinfowler.com/bliki/TestDouble.html", type: "docs" },
        { title: { fa: "مستندات Vitest", en: "Vitest Official Docs" }, url: "https://vitest.dev/guide/", type: "docs" },
      ],
      visual: "test-pyramid",
    },
    {
      id: "qa-e2e-playwright-cypress",
      title: { fa: "اتوماسیون E2E با Playwright", en: "E2E browser automation with Playwright" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "جریان‌های حیاتی کاربر را در مرورگر واقعی خودکار می‌کنید: انتخابگرهای دسترس‌پذیر، Auto-waiting، حذف تست‌های Flaky، اجرای موازی و دیباگ با Trace Viewer.",
        en: "Automate critical user journeys across real browsers: accessible locators, auto-waiting assertions, zero-flake test data isolation, parallel workers, and Trace Viewer debugging.",
      },
      topics: ["Playwright", "Cypress", "Locators", "Trace Viewer", "Accessibility"],
      skills: [
        { fa: "تست‌های E2E بدون sleep ثابت و مقاوم در برابر Flaky بنویسید", en: "Author zero-sleep, non-flaky E2E suites using web-first assertions" },
        { fa: "چندمرورگری (Chromium/WebKit/Firefox) و نمای موبایل را تست کنید", en: "Run cross-browser and mobile viewport verification automatically" },
        { fa: "با Trace Viewer خطاهای CI را در چند ثانیه ریشه‌یابی کنید", en: "Diagnose CI failures rapidly using Playwright Trace Viewer" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی Playwright", en: "Playwright Official Docs" }, url: "https://playwright.dev/docs/intro", type: "docs" },
        { title: { fa: "بهترین شیوه‌های Playwright", en: "Playwright Best Practices" }, url: "https://playwright.dev/docs/best-practices", type: "docs" },
        { title: { fa: "مستندات Cypress", en: "Cypress Official Guides" }, url: "https://docs.cypress.io/", type: "docs" },
      ],
      visual: "dom-render",
    },
    {
      id: "qa-performance-cicd-shiftleft",
      title: { fa: "تست بار، امنیت پایه و Quality Gates در CI", en: "Load testing & CI/CD quality gates" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "تست عملکرد و استرس با k6، خواندن صدک‌های p95/p99، و اجرای خودکار تست‌ها روی هر Pull Request در GitHub Actions با گزارش شفاف برای تیم.",
        en: "Run load, stress, and soak tests with k6, interpret p95/p99 tail latencies, and wire tiered quality gates into GitHub Actions for fast team feedback.",
      },
      topics: ["k6", "Load Testing", "GitHub Actions", "Shift-Left", "p95 / p99"],
      skills: [
        { fa: "اسکریپت تست بار و Spike در k6 با آستانهٔ خطا (Thresholds) بنویسید", en: "Author k6 load/spike scripts with automated p95/error-rate thresholds" },
        { fa: "تست‌ها را به‌صورت موازی (Sharding) در GitHub Actions اجرا کنید", en: "Shard and parallelize test suites in GitHub Actions CI" },
        { fa: "گزارش پوشش و کیفیت قابل‌استناد برای تصمیم انتشار تولید کنید", en: "Build clear release-readiness reports and quality metrics" },
      ],
      resources: [
        { title: { fa: "مستندات Grafana k6", en: "Grafana k6 Testing Guides" }, url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/", type: "docs" },
        { title: { fa: "GitHub Actions Docs", en: "GitHub Actions Documentation" }, url: "https://docs.github.com/en/actions", type: "docs" },
        { title: { fa: "وبلاگ تست گوگل", en: "Google Testing Blog" }, url: "https://testing.googleblog.com/", type: "docs" },
      ],
      visual: "ci-cd-pipeline",
    },
  ],
};
