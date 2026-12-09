import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: Full-Stack Engineering.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const fullstackPath: LearningPath = {
  slug: "fullstack",
  icon: "layers",
  accent: "violet",
  title: { fa: "فول‌استک (Full-Stack)", en: "Full-Stack Engineering" },
  tagline: {
    fa: "از ایده و رابط کاربری تا API، پایگاه‌داده و استقرار در تولید را یکپارچه بسازید",
    en: "Build end-to-end web products from UI pixels to APIs, databases, and production deploys",
  },
  description: {
    fa: "مهندس فول‌استک کل تصویر محصول را می‌بیند: از TypeScript و رابط کاربری واکنش‌گرا در React/Next.js تا طراحی APIهای امن، مدل‌سازی دیتابیس PostgreSQL، تست خودکار و استقرار با Docker و CI/CD. بهترین مسیر برای ساخت استارتاپ یا کار در تیم‌های محصولی.",
    en: "Full-stack engineers own the whole vertical slice: TypeScript and React/Next.js on the client, secure APIs and PostgreSQL on the server, automated tests across boundaries, and containerized CI/CD deployments in production.",
  },
  level: "beginner",
  totalDuration: { fa: "حدود ۸ تا ۱۲ ماه", en: "About 8–12 months" },
  roles: [
    { fa: "توسعه‌دهنده فول‌استک", en: "Full-Stack Developer" },
    { fa: "مهندس محصول (Product Engineer)", en: "Product Engineer" },
    { fa: "بنیان‌گذار فنی استارتاپ", en: "Founding Engineer" },
  ],
  stages: [
    {
      id: "fs-web-ts-core",
      title: { fa: "وب مدرن، HTML/CSS و TypeScript", en: "Modern web, HTML/CSS & TypeScript" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "پایهٔ مشترک کلاینت و سرور: چیدمان واکنش‌گرا و دسترس‌پذیر، جاوااسکریپت ناهمگام (Event Loop/Promises) و تایپ‌سیفتی سرتاسری با TypeScript.",
        en: "Shared client/server foundations: semantic accessible HTML/CSS, async JavaScript, and end-to-end type safety with TypeScript.",
      },
      topics: ["HTML5", "Tailwind CSS", "TypeScript", "Async/Await", "Git"],
      skills: [
        { fa: "رابط کاربری واکنش‌گرا و دسترس‌پذیر بدون سرریز روی موبایل بسازید", en: "Build responsive, accessible layouts across desktop and mobile" },
        { fa: "با TypeScript قرارداد داده بین فرانت‌اند و بک‌اند تعریف کنید", en: "Share strict TypeScript data contracts between client and server" },
        { fa: "گردش کار حرفه‌ای Git (Branch، PR، Rebase) را اجرا کنید", en: "Collaborate cleanly using Git branches, PRs, and code reviews" },
      ],
      resources: [
        { title: { fa: "roadmap.sh فول‌استک", en: "roadmap.sh Full Stack" }, url: "https://roadmap.sh/full-stack", type: "roadmap" },
        { title: { fa: "مستندات رسمی TypeScript", en: "TypeScript Handbook" }, url: "https://www.typescriptlang.org/docs/", type: "docs" },
        { title: { fa: "MDN Web Docs", en: "MDN Web Docs" }, url: "https://developer.mozilla.org/en-US/", type: "docs" },
      ],
      visual: "dom-render",
    },
    {
      id: "fs-react-nextjs",
      title: { fa: "رابط کاربری و متافریم‌ورک (React & Next.js)", en: "Interactive UI with React & Next.js" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "کامپوننت‌ها، هوک‌ها، مدیریت وضعیت سرور و کلاینت، Server Components، SSR/ISR و بهینه‌سازی Core Web Vitals.",
        en: "Components, hooks, client & server state, React Server Components, SSR/ISR caching, and Core Web Vitals optimization.",
      },
      topics: ["React", "Next.js", "RSC", "SSR / ISR", "Web Vitals"],
      skills: [
        { fa: "اپلیکیشن چندصفحه‌ای با مسیریابی، فرم‌ها و مدیریت خطا بسازید", en: "Ship multi-route apps with forms, validation, and error boundaries" },
        { fa: "مرز Server و Client Component را درست تفکیک کنید", en: "Separate Server and Client Components for small JS bundles" },
        { fa: "عملکرد صفحه (LCP/INP/CLS) را بسنجید و بهینه کنید", en: "Measure and optimize Core Web Vitals (LCP, INP, CLS)" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی React", en: "React Official Docs" }, url: "https://react.dev/learn", type: "docs" },
        { title: { fa: "آموزش تعاملی Next.js", en: "Next.js Learn Course" }, url: "https://nextjs.org/learn", type: "interactive" },
        { title: { fa: "web.dev — Core Web Vitals", en: "web.dev — Core Web Vitals" }, url: "https://web.dev/articles/vitals", type: "docs" },
      ],
      visual: "react-render",
    },
    {
      id: "fs-backend-api-auth",
      title: { fa: "طراحی API، احراز هویت و امنیت وب", en: "Backend APIs, auth & web security" },
      duration: { fa: "۶ تا ۷ هفته", en: "6–7 weeks" },
      summary: {
        fa: "ساخت APIهای REST با Node.js/Express یا Route Handlers، اعتبارسنجی ورودی (Zod)، نشست و JWT/OAuth2، و بستن حفره‌های OWASP (XSS، CSRF، BOLA).",
        en: "Design clean REST APIs with Zod input validation, sessions/JWT/OAuth2, rate limiting, and defenses against OWASP vulnerabilities (XSS, CSRF, BOLA).",
      },
      topics: ["REST API", "Validation", "OAuth2 / JWT", "CORS", "OWASP"],
      skills: [
        { fa: "APIهای امن با کنترل دسترسی سطح شیء (Authorization) بنویسید", en: "Build secure APIs enforcing object-level authorization" },
        { fa: "ورود امن با هش bcrypt/argon2، کوکی httpOnly و OAuth پیاده کنید", en: "Implement secure auth with salted hashing, httpOnly cookies, and OAuth" },
        { fa: "محدودیت نرخ (Rate Limit) و مدیریت خطای استاندارد اضافه کنید", en: "Add rate limiting and consistent structured error responses" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی Node.js", en: "Node.js Learn Guides" }, url: "https://nodejs.org/en/learn", type: "docs" },
        { title: { fa: "چک‌لیست امنیت OWASP", en: "OWASP Cheat Sheet Series" }, url: "https://cheatsheetseries.owasp.org/", type: "docs" },
        { title: { fa: "MDN — راهنمای CORS", en: "MDN — CORS Guide" }, url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS", type: "docs" },
      ],
      visual: "auth-jwt",
    },
    {
      id: "fs-databases-caching-queues",
      title: { fa: "PostgreSQL، کش Redis و کارهای پس‌زمینه", en: "PostgreSQL, Redis caching & queues" },
      duration: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" },
      summary: {
        fa: "مدل‌سازی رابطه‌ای، Migrationهای امن، ایندکس‌گذاری، حل مشکل N+1، کش‌کردن با Redis و انتقال کارهای کند (ایمیل، پردازش فایل) به صف پیام.",
        en: "Relational schema design, safe migrations, indexing, fixing N+1 queries, Redis caching, and offloading slow tasks (email, uploads) to background queues.",
      },
      topics: ["PostgreSQL", "ORM / SQL", "Indexing", "Redis", "Background Jobs"],
      skills: [
        { fa: "اسکیمای نرمال و Migration بدون قطعی در PostgreSQL طراحی کنید", en: "Design normalized PostgreSQL schemas and zero-downtime migrations" },
        { fa: "کش Cache-Aside با استراتژی ابطال تمیز در Redis پیاده کنید", en: "Implement Redis cache-aside with clean invalidation" },
        { fa: "ارسال ایمیل و Webhook را با صف پس‌زمینه و Retry امن کنید", en: "Decouple emails and webhooks via background queues with retries" },
      ],
      resources: [
        { title: { fa: "Use The Index, Luke! (ایندکس SQL)", en: "Use The Index, Luke!" }, url: "https://use-the-index-luke.com/", type: "book" },
        { title: { fa: "مستندات PostgreSQL", en: "PostgreSQL Documentation" }, url: "https://www.postgresql.org/docs/current/", type: "docs" },
        { title: { fa: "مستندات Redis", en: "Redis Official Docs" }, url: "https://redis.io/docs/latest/", type: "docs" },
      ],
      visual: "sql-join",
    },
    {
      id: "fs-testing-docker-production",
      title: { fa: "تست سرتاسری، Docker و استقرار در تولید", en: "Testing, Docker & production deploys" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "بسته‌بندی پروژه با Docker، نوشتن تست‌های واحد و E2E با Playwright، راه‌اندازی CI/CD در GitHub Actions، مانیتورینگ خطاها و بکاپ خودکار.",
        en: "Containerize your app with Docker, cover key flows with unit & Playwright E2E tests, automate CI/CD via GitHub Actions, and monitor production errors.",
      },
      topics: ["Playwright", "Docker", "CI/CD", "Observability", "Backups"],
      skills: [
        { fa: "تست‌های خودکار واحد و E2E روی هر PR در GitHub Actions اجرا کنید", en: "Run automated unit and Playwright E2E gates on every PR" },
        { fa: "ایمیج داکر چندمرحله‌ای و سبک برای تولید بسازید", en: "Build lean multi-stage Docker images ready for cloud hosting" },
        { fa: "لاگ ساخت‌یافته، هشدار خطا و بکاپ منظم دیتابیس تنظیم کنید", en: "Configure structured logging, error alerts, and automated DB backups" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی Docker", en: "Docker Getting Started" }, url: "https://docs.docker.com/get-started/", type: "docs" },
        { title: { fa: "مستندات Playwright", en: "Playwright Official Docs" }, url: "https://playwright.dev/docs/intro", type: "docs" },
        { title: { fa: "The Twelve-Factor App", en: "The Twelve-Factor App" }, url: "https://12factor.net/", type: "docs" },
      ],
      visual: "ci-cd-pipeline",
    },
  ],
};
