import type { GlossaryTerm } from "../../schema";

/** Cross-domain gap-filling glossary terms — modern security (Passkeys, PKCE, SBOM, BOLA), frontend (WCAG, ISR, Layout Thrashing), backend/DB (RabbitMQ, FastAPI, DLQ, Double-Entry, Write Skew), DevOps (Ansible, Error Budget, VPC) & AI (Hybrid Search, PR-AUC). Consumed by: src/data/glossary/terms.ts. */
export const missingCoreTerms2: GlossaryTerm[] = [
  /* ── security ─────────────────────────────────────────────────── */
  {
    term: "Passkeys & WebAuthn",
    fa: "پس‌کی و وب‌آت (Passkeys / WebAuthn)",
    category: "security",
    definition: {
      fa: "استاندارد ورود بدون رمز عبور مبتنی بر رمزنگاری کلید عمومی (FIDO2): کلید خصوصی در سخت‌افزار امن دستگاه یا مدیر رمز کاربر می‌ماند و به دامنهٔ سایت (Origin) قفل می‌شود، بنابراین در برابر فیشینگ مقاوم است.",
      en: "Passwordless authentication built on FIDO2 public-key cryptography: the private key stays inside the user's device authenticator and is cryptographically bound to the site's origin, making it phishing-resistant.",
    },
    analogy: {
      fa: "مثل کلید دیجیتالی که فقط روی درِ خانهٔ واقعی خودت می‌چرخد و حتی اگر کلاهبردار کپی ظاهری درِ خانه را بسازد، کلید بازش نمی‌کند.",
      en: "Like a smart key that checks the building's true address before turning — even a pixel-perfect fake storefront cannot trick it.",
    },
    related: ["Authentication", "Biometric Auth", "Phishing"],
  },
  {
    term: "PKCE",
    fa: "کلید اثبات تبادل کد (OAuth PKCE)",
    category: "security",
    definition: {
      fa: "افزونهٔ امنیتی OAuth 2.0 (Proof Key for Code Exchange) که با ساخت یک رمز یک‌بارمصرف (`code_verifier`) و هش آن (`code_challenge`) در کلاینت، از دزدیده شدن Authorization Code در اپلیکیشن‌های موبایل و SPA جلوگیری می‌کند.",
      en: "Proof Key for Code Exchange — an OAuth 2.0 security extension using a per-login secret (`code_verifier`) and its hash (`code_challenge`) so intercepted authorization codes cannot be exchanged by attackers.",
    },
    analogy: {
      fa: "مثل تحویل بسته با کد تأیید اختصاصی: حتی اگر کسی رسید کاغذی را از دستت بقاپد، بدون رمز مخفی داخل گوشی تو نمی‌تواند بسته را تحویل بگیرد.",
      en: "Like pairing a claim ticket with a secret pickup code — stealing the ticket alone is useless without the matching secret.",
    },
    related: ["OAuth", "OpenID Connect", "Hashing"],
  },
  {
    term: "SBOM",
    fa: "فهرست مواد نرم‌افزاری (SBOM)",
    category: "security",
    definition: {
      fa: "فایل ساختاریافته (در فرمت SPDX یا CycloneDX) که فهرست دقیق تمام کتابخانه‌ها، وابستگی‌های غیرمستقیم و نسخه‌های موجود در یک بیلد یا ایمیج کانتینر را برای واکنش سریع به آسیب‌پذیری‌های زنجیرهٔ تأمین ثبت می‌کند.",
      en: "Software Bill of Materials — a machine-readable inventory (SPDX or CycloneDX) listing every direct and transitive package and version inside a build or container image for rapid vulnerability response.",
    },
    analogy: {
      fa: "مثل برچسب کامل مواد تشکیل‌دهنده روی بستهٔ غذایی: اگر اعلام شود یک ادویهٔ خاص آلوده است، ظرف چند ثانیه می‌فهمی در کدام محصولاتت وجود دارد.",
      en: "Like an ingredient label on packaged food — when one supplier recalls an ingredient, you immediately know which products are affected.",
    },
    related: ["Supply Chain Attack", "Container", "CI/CD"],
  },
  {
    term: "SIEM",
    fa: "مدیریت رویداد و اطلاعات امنیتی (SIEM)",
    category: "security",
    definition: {
      fa: "پلتفرم تجمیع و همبستگی لاگ‌های امنیتی از سرورها، فایروال‌ها، کلود و سامانه‌های احراز هویت که رفتارهای غیرعادی، نفوذهای احتمالی و حملات را به‌صورت لحظه‌ای هشدار می‌دهد و ردیابی ممیزی نگه می‌دارد.",
      en: "Security Information and Event Management — a platform aggregating and correlating logs from servers, cloud IAM, and firewalls to detect intrusions in real time and preserve audit trails.",
    },
    analogy: {
      fa: "مثل اتاق کنترل دوربین‌های امنیتی یک فرودگاه که تصاویر همهٔ گیت‌ها را کنار هم می‌گذارد تا الگوی مشکوک فوراً دیده شود.",
      en: "Like an airport security operations center correlating feeds from every gate so suspicious patterns stand out immediately.",
    },
    related: ["Structured Logging", "Observability", "Zero Trust"],
  },
  {
    term: "BOLA (Broken Object Level Auth)",
    fa: "ضعف مجوز سطح شیء (BOLA)",
    category: "security",
    definition: {
      fa: "پرتکرارترین آسیب‌پذیری API در فهرست OWASP API Top 10: وقتی سرور فقط وارد شدن کاربر را چک می‌کند اما بررسی نمی‌کند آیا کاربر واقعاً مالک رکورد درخواست‌شده (مثلاً `/orders/9821`) هست یا خیر.",
      en: "Broken Object Level Authorization — the #1 OWASP API vulnerability where an endpoint verifies the user is logged in but fails to check whether they own the specific resource ID requested.",
    },
    analogy: {
      fa: "مثل هتلی که فقط چک می‌کند مسافر مقیم هستی، اما به تو اجازه می‌دهد کلید اتاق هر شمارهٔ دیگری را هم از پذیرش بگیری.",
      en: "Like a hotel that checks you are a guest, then hands you the key to any room number you ask for.",
    },
    related: ["IDOR", "Authorization", "OWASP"],
  },
  {
    term: "Cloud IMDSv2",
    fa: "سرویس متادیتای امن کلود (IMDSv2)",
    category: "security",
    definition: {
      fa: "نسخهٔ امن سرویس فرادادهٔ ماشین‌های ابری (`169.254.169.254`) که به‌جای درخواست GET ساده، دریافت یک توکن نشست با درخواست PUT و هدر اختصاصی را الزامی می‌کند تا حملات SSRF نتوانند اعتبارنامه‌های IAM را سرقت کنند.",
      en: "Instance Metadata Service v2 — session-oriented cloud metadata access requiring a PUT token request with custom headers, blocking naive SSRF payloads from stealing temporary IAM credentials.",
    },
    analogy: {
      fa: "مثل اینکه نگهبان ساختمان به‌جای جواب دادن به هر صدای پشت در، فقط به کسی اطلاعات بدهد که کارت نشست همان روز را با دست خودش ثبت کرده باشد.",
      en: "Like requiring a signed session badge via a two-step handshake so an outside caller tricked into knocking cannot read internal credentials.",
    },
    related: ["SSRF", "IAM", "Zero Trust"],
  },

  /* ── frontend ─────────────────────────────────────────────────── */
  {
    term: "WCAG",
    fa: "راهنمای دسترس‌پذیری وب (WCAG)",
    category: "frontend",
    definition: {
      fa: "استاندارد بین‌المللی W3C برای دسترس‌پذیر کردن وب بر پایهٔ چهار اصل POUR (قابل ادراک، قابل کاربری، قابل فهم و پایدار) که معیارهایی مانند کنتراست رنگ، ناوبری با صفحه‌کلید و سازگاری با صفحه‌خوان را مشخص می‌کند.",
      en: "Web Content Accessibility Guidelines — W3C's standard built on four principles (Perceivable, Operable, Understandable, Robust) defining concrete criteria like color contrast, keyboard navigation, and screen-reader support.",
    },
    analogy: {
      fa: "مثل مقررات ساخت رمپ، آسانسور و خط بریل در ساختمان‌های عمومی تا همهٔ افراد فارغ از توانایی جسمی بتوانند مستقل استفاده کنند.",
      en: "Like building codes for ramps, tactile signs, and clear lighting so public spaces work smoothly for everyone.",
    },
    related: ["Accessibility", "ARIA", "Semantic HTML"],
  },
  {
    term: "Layout Thrashing",
    fa: "تلاطم چیدمان مرورگر (Layout Thrashing)",
    category: "frontend",
    definition: {
      fa: "افت شدید فریم در فرانت‌اند وقتی کد جاوااسکریپت درون یک حلقه به‌صورت متناوب مقادیر هندسی DOM (مثل `offsetHeight`) را می‌خواند و سپس استایل می‌نویسد و مرورگر را مجبور به محاسبهٔ مکرر چیدمان (Forced Reflow) می‌کند.",
      en: "Severe UI jank caused when JavaScript interleaves DOM layout reads (e.g., `offsetHeight`) and style writes inside a loop, forcing the browser to synchronously recalculate layout over and over.",
    },
    analogy: {
      fa: "مثل اینکه بعد از جابه‌جا کردن هر یک صندلی در سالن، از مهندس بخواهی کل نقشهٔ سالن را دوباره متر بزند به‌جای اینکه همهٔ صندلی‌ها را یکجا بچینی و یک‌بار اندازه بگیری.",
      en: "Like asking a surveyor to re-measure the entire room after moving each individual chair instead of batching all reads before all writes.",
    },
    related: ["Core Web Vitals", "60fps & Frame Budget", "Virtual DOM"],
  },
  {
    term: "Focus Trap",
    fa: "تلهٔ فوکوس صفحه‌کلید (Focus Trap)",
    category: "frontend",
    definition: {
      fa: "الگوی کلیدی دسترس‌پذیری برای پنجره‌های مودال و کشویی که حرکت با کلید Tab را داخل عناصر فعال مودال نگه می‌دارد و هنگام بسته‌شدن، فوکوس را به دکمه‌ای که مودال را باز کرده بود برمی‌گرداند.",
      en: "An accessibility pattern for modals and dialogs that keeps Tab/Shift+Tab keyboard focus cycling inside the active dialog and restores focus to the trigger element when closed.",
    },
    analogy: {
      fa: "مثل اینکه وقتی وارد اتاق مصاحبه می‌شوی، کلیدها فقط درهای همین اتاق را می‌گردند و بیرون از اتاق نمی‌روند تا وقتی جلسه تمام شود و به راهرو برگردی.",
      en: "Like keeping keyboard navigation neatly inside an open dialog room until the user closes it and returns to the button they came from.",
    },
    related: ["WCAG", "Accessibility", "ARIA"],
  },
  {
    term: "ISR (Incremental Static Regeneration)",
    fa: "بازسازی تدریجی ایستا (ISR)",
    category: "frontend",
    definition: {
      fa: "الگوی رندرینگ ترکیبی در Next.js که صفحات را مانند SSG از کش و CDN فوق‌العاده سریع تحویل می‌دهد اما در پس‌زمینه پس از انقضای زمان یا رویداد On-Demand، فقط همان صفحهٔ تغییریافته را بدون بیلد کل سایت تازه می‌کند.",
      en: "A hybrid rendering pattern in Next.js that serves static cached pages at CDN speed while regenerating individual stale pages in the background on a timer or via on-demand revalidation without rebuilding the whole site.",
    },
    analogy: {
      fa: "مثل چاپ فوری فقط یک صفحهٔ تغییریافته از روزنامه در پس‌زمینه، درحالی‌که خوانندگان بدون معطلی نسخهٔ آماده را تحویل می‌گیرند.",
      en: "Like reprinting only the one updated page of a catalog in the background while shoppers keep reading cached copies instantly.",
    },
    related: ["SSG", "SSR", "CDN Edge Caching"],
  },
  {
    term: "Next.js App Router",
    fa: "روتر اپلیکیشن Next.js",
    category: "frontend",
    definition: {
      fa: "معماری مدرن مسیریابی پوشه‌محور در Next.js بر پایهٔ React Server Components، لایه‌های تودرتو (Nested Layouts)، استریم تدریجی با Suspense و Server Actions که حجم جاوااسکریپت ارسالی به مرورگر را کم می‌کند.",
      en: "Next.js's modern filesystem router built on React Server Components, nested persistent layouts, Suspense streaming, and Server Actions to ship less client JavaScript.",
    },
    analogy: {
      fa: "مثل ساختمانی که قاب و راهروهای مشترک (Layouts) را ثابت نگه می‌دارد و فقط محتوای اتاق جدید را سریع و سبک از سرور بارگذاری می‌کند.",
      en: "Like keeping shared building hallways (layouts) intact while streaming only the newly visited room straight from the server.",
    },
    related: ["Server Components", "SSR", "ISR (Incremental Static Regeneration)"],
  },

  /* ── backend ──────────────────────────────────────────────────── */
  {
    term: "RabbitMQ",
    fa: "صف پیام RabbitMQ",
    category: "backend",
    definition: {
      fa: "کارگزار پیام (Message Broker) مبتنی بر پروتکل AMQP که پیام‌ها را از طریق Exchangeها و قوانین مسیریابی منعطف به صف‌ها تحویل می‌دهد، از تأییدیهٔ هر پیام (ACK) و صف خطا (DLQ) پشتیبانی می‌کند و پس از مصرف حذفشان می‌کند.",
      en: "An AMQP-based message broker with flexible Exchange routing rules, per-message acknowledgments (ACK/NACK), priority queues, and dead-letter queues — ideal for work queues and complex routing.",
    },
    analogy: {
      fa: "مثل ادارهٔ پست هوشمند که هر نامه را بر اساس برچسبش به صندوق کارمند مناسب می‌اندازد و به‌محض تحویل و امضا، آن را از قفسه برمی‌دارد.",
      en: "Like a smart post office sorting envelopes by routing rules into worker mailboxes and removing each letter once signed for.",
    },
    related: ["Message Queue", "Kafka", "Dead-Letter Queue (DLQ)"],
  },
  {
    term: "FastAPI",
    fa: "فریم‌ورک پایتونی FastAPI",
    category: "backend",
    definition: {
      fa: "فریم‌ورک مدرن و پرسرعت وب در پایتون (بر پایهٔ Starlette و Pydantic) که با Type Hintهای استاندارد پایتون، اعتبارسنجی خودکار ورودی، مستندات تعاملی OpenAPI و پشتیبانی بومی از `async/await` ارائه می‌دهد.",
      en: "A high-performance Python web framework built on Starlette and Pydantic that turns standard Python type hints into automatic request validation, OpenAPI docs, and native async/await endpoints.",
    },
    analogy: {
      fa: "مثل گیت فرودگاهی که از روی فرم مشخصات شما هم‌زمان هم پاسپورت را بررسی می‌کند، هم بلیت چاپ می‌کند و هم راهنمای مسیر را خودکار تولید می‌کند.",
      en: "Like a smart customs desk that uses one type schema to validate luggage, parse forms, and publish the API manual automatically.",
    },
    related: ["REST", "Validation", "GIL (Global Interpreter Lock)"],
  },
  {
    term: "Dead-Letter Queue (DLQ)",
    fa: "صف پیام‌های ناموفق (DLQ)",
    category: "backend",
    definition: {
      fa: "صف جانبی ویژه در سیستم‌های پیام‌رسان (RabbitMQ، SQS، Kafka) که پیام‌های سمی یا ناموفق پس از چند بار تلاش مجدد به آن منتقل می‌شوند تا مصرف‌کننده قفل نشود و مهندسان بتوانند پس از رفع باگ آن‌ها را بازپخش کنند.",
      en: "A dedicated side queue where unprocessable or repeatedly failing messages are routed after max retries so they never block healthy consumers and can be inspected and replayed after fixing the bug.",
    },
    analogy: {
      fa: "مثل میز «بسته‌های آدرس‌نامعلوم» در ادارهٔ پست تا یک بستهٔ مخدوش، صف هزاران بستهٔ سالم دیگر را متوقف نکند.",
      en: "Like a 'returned mail' bin at the post office so one damaged parcel doesn't jam the sorting belt for thousands of healthy letters.",
    },
    related: ["Message Queue", "RabbitMQ", "Retry with Exponential Backoff"],
  },
  {
    term: "Double-Entry Ledger",
    fa: "دفترکل دوطرفه (Double-Entry Ledger)",
    category: "backend",
    definition: {
      fa: "اصل طلایی معماری سیستم‌های مالی و پرداخت: به‌جای ویرایش مستقیم یک عدد `balance`، هر جابه‌جایی پول به‌صورت دو ردیف غیرقابل‌تغییر (بدهکار و بستانکار با جمع صفر) ثبت می‌شود تا حسابرسی و تطبیق کامل ممکن باشد.",
      en: "The gold standard for financial systems: instead of mutating a single `balance` column, every money movement appends balanced immutable debit and credit entries summing to zero for full auditability.",
    },
    analogy: {
      fa: "مثل دفتر حسابداری رسمی با خودکار پاک‌نشدنی: اگر اشتباهی رخ داد رقم قبلی را لاک نمی‌گیری، یک سند برگشت ثبت می‌کنی تا تاریخچهٔ هر ریال شفاف بماند.",
      en: "Like an ink-only accounting ledger where money never appears or vanishes — every transfer leaves balanced footprints and corrections are new entries.",
    },
    related: ["ACID", "Idempotency Key", "Event Sourcing"],
  },
  {
    term: "GIL (Global Interpreter Lock)",
    fa: "قفل سراسری مفسر پایتون (GIL)",
    category: "backend",
    definition: {
      fa: "موتکس داخلی در CPython که در هر لحظه اجازهٔ اجرای بایت‌کد پایتون را فقط به یک ترد می‌دهد؛ کارهای I/Oمحور (با `asyncio` یا تردها) سریع پیش می‌روند اما کارهای CPUمحور برای چند‌هسته‌ای‌شدن به Multiprocessing یا کتابخانه‌های C/Rust نیاز دارند.",
      en: "CPython's mutex allowing only one thread to execute Python bytecode at a time — I/O-bound workloads scale well with async/threads, whereas CPU-bound tasks need multiprocessing or native C/Rust extensions.",
    },
    analogy: {
      fa: "مثل آشپزخانه‌ای با یک تختهٔ برش مشترک: وقتی یکی منتظر جوشیدن آب (I/O) است دیگری می‌تواند خرد کند، اما دو نفر هم‌زمان نمی‌توانند روی یک تخته چاقو بزنند.",
      en: "Like a kitchen with one shared cutting board: someone waiting for a pot to boil (I/O) can step aside, but two chefs can't chop CPU work simultaneously.",
    },
    related: ["Concurrency vs Parallelism", "Process vs Thread", "FastAPI"],
  },

  /* ── database ─────────────────────────────────────────────────── */
  {
    term: "Write Skew",
    fa: "انحراف نوشتن (Write Skew)",
    category: "database",
    definition: {
      fa: "ناهنجاری هم‌روندی در سطح ایزوله‌سازی Snapshot Isolation / Repeatable Read زمانی که دو تراکنش هم‌زمان یک شرط مشترک را می‌خوانند و هرکدام ردیف متفاوتی را تغییر می‌دهند به‌طوری که نتیجهٔ نهایی قاعدهٔ کسب‌وکار را نقض می‌کند.",
      en: "A concurrency anomaly under Snapshot Isolation where two transactions read overlapping data, make decisions that are individually valid, and update disjoint rows — together violating a business invariant.",
    },
    analogy: {
      fa: "دو پزشک کشیک هم‌زمان می‌بینند ۲ نفر آنلاین هستند و هر دو با خیال اینکه نفر دیگر می‌ماند شیفت را ترک می‌کنند و بیمارستان بی‌کشیک می‌ماند.",
      en: "Two on-call doctors both see two doctors on duty and simultaneously sign off — leaving zero doctors on call despite neither breaking the rule alone.",
    },
    related: ["MVCC", "Isolation Levels", "Transaction"],
  },
  {
    term: "Autovacuum",
    fa: "جاروبرقی خودکار پستگرس (Autovacuum)",
    category: "database",
    definition: {
      fa: "فرایند پس‌زمینهٔ حیاتی در PostgreSQL که نسخه‌های مردهٔ ردیف‌ها (Dead Tuples) ناشی از MVCC را پاک‌سازی و فضا را بازیافت می‌کند، آمار کوئری‌ساز را به‌روز نگه می‌دارد و از سرریز شناسهٔ تراکنش (XID Wraparound) جلوگیری می‌کند.",
      en: "PostgreSQL's background maintenance daemon that reclaims MVCC dead tuples, refreshes planner statistics, and freezes old transaction IDs to prevent table bloat and XID wraparound.",
    },
    analogy: {
      fa: "مثل تیم نظافت شبانهٔ دفتر که کاغذهای خط‌خوردهٔ قدیمی را جمع می‌کند تا کشوها پر نشوند و پیدا کردن پرونده‌ها کند نشود.",
      en: "Like an overnight custodial crew clearing out superseded paper drafts so filing cabinets don't bloat and slow down lookups.",
    },
    related: ["MVCC", "Index", "Query Execution Plan"],
  },

  /* ── devops ───────────────────────────────────────────────────── */
  {
    term: "Ansible",
    fa: "انسیبل (Ansible)",
    category: "devops",
    definition: {
      fa: "ابزار متن‌باز مدیریت پیکربندی و اتوماسیون سرورها بدون نیاز به نصب Agent (از طریق SSH) که وضعیت مطلوب سرورها، نصب بسته‌ها و استقرارها را با فایل‌های خوانای YAML (Playbooks) ایدمپوتنت اجرا می‌کند.",
      en: "An agentless open-source configuration management and automation tool communicating over SSH, using idempotent YAML playbooks to configure servers, packages, and deployments consistently.",
    },
    analogy: {
      fa: "مثل یک چک‌لیست اجرایی واحد که به ۱۰۰ سرور هم‌زمان می‌فرستی تا همه دقیقاً همان تنظیمات را بدون خطای دستی بگیرند.",
      en: "Like running one repeatable recipe over SSH across a hundred servers so every machine reaches the exact same configured state.",
    },
    related: ["Infrastructure as Code", "Terraform", "YAML"],
  },
  {
    term: "Error Budget & Burn Rate",
    fa: "بودجهٔ خطا و نرخ سوخت (Error Budget)",
    category: "devops",
    definition: {
      fa: "مفهوم کلیدی SRE: تفاضل ۱۰۰٪ از هدف پایداری (SLO) میزان خطای مجاز است (مثلاً ۰.۱٪ برای ۹۹.۹٪) و Burn Rate سرعت مصرف این بودجه را می‌سنجد تا پیش از تمام شدن آن هشدار هوشمند صادر شود و بین سرعت انتشار و پایداری تعادل برقرار شود.",
      en: "An SRE governance model where `100% - SLO` defines allowable unreliability (e.g., 0.1% for 99.9%) and Burn Rate measures how fast that budget is being consumed to trigger actionable multi-window alerts.",
    },
    analogy: {
      fa: "مثل بودجهٔ ماهانهٔ سوخت سفر: اگر در دو ساعت اول نصف باک تمام شود (نرخ سوخت بالا)، همان‌موقع زنگ خطر می‌زند نه وقتی وسط جاده بنزین تمام شد.",
      en: "Like a trip's fuel budget: if half the tank burns in the first hour (high burn rate), the dashboard warns you immediately instead of waiting for an empty tank.",
    },
    related: ["SLA vs SLO vs SLI", "Observability", "On-Call & Incident Response"],
  },
  {
    term: "VPC & Private Subnet",
    fa: "شبکهٔ خصوصی ابری (VPC و زیرشبکهٔ خصوصی)",
    category: "devops",
    definition: {
      fa: "بخش ایزوله‌شدهٔ شبکه در ابر (AWS/GCP/Azure) که منابع عمومی (مثل Load Balancer) را در زیرشبکهٔ عمومی و سرورهای اپلیکیشن و پایگاه‌داده را در زیرشبکهٔ خصوصی بدون IP مستقیم اینترنتی قرار می‌دهد تا سطح حمله به حداقل برسد.",
      en: "An isolated virtual cloud network separating internet-facing load balancers in public subnets from application servers and databases tucked inside private subnets with no direct public IP exposure.",
    },
    analogy: {
      fa: "مثل لابی و گاوصندوق بانک: مراجعان فقط به پیشخوان لابی (Public Subnet) دسترسی دارند و خزانه (Private Subnet) پشت درهای کنترل‌شده است.",
      en: "Like a bank's lobby vs. vault: public traffic meets the load balancer in the lobby while databases sit safely behind private network walls.",
    },
    related: ["Subnet & CIDR", "NAT", "Firewall"],
  },
  {
    term: "Terraform State",
    fa: "وضعیت ترافورم (Terraform State)",
    category: "devops",
    definition: {
      fa: "فایل نگاشت (`terraform.tfstate`) که منابع تعریف‌شده در کد IaC را به منابع واقعی در کلود متصل می‌کند؛ در کار تیمی باید روی فضای ابری رمزنگاری‌شده با قفل هم‌زمانی (State Locking) ذخیره شود تا تغییرات تداخلی و Drift رخ ندهد.",
      en: "The mapping file linking Terraform configuration to real cloud resources; teams store it in encrypted remote backends with state locking to prevent concurrent corruption and detect infrastructure drift.",
    },
    analogy: {
      fa: "مثل نقشهٔ وضعیت موجود ساختمان که همهٔ مهندسان روی یک نسخهٔ قفل‌دار آنلاین از آن کار می‌کنند تا دو نفر هم‌زمان یک دیوار را تغییر ندهند.",
      en: "Like one shared, locked master blueprint so two engineers never apply conflicting cloud changes at the same instant.",
    },
    related: ["Terraform", "Infrastructure as Code", "GitOps"],
  },

  /* ── ai ───────────────────────────────────────────────────────── */
  {
    term: "Hybrid Search & Reranking",
    fa: "جست‌وجوی ترکیبی و رتبه‌بندی مجدد (Hybrid Search)",
    category: "ai",
    definition: {
      fa: "الگوی پیشرفتهٔ بازیابی در سیستم‌های RAG که جست‌وجوی کلیدواژه‌ای (BM25 برای کدها و نام‌های دقیق) را با جست‌وجوی معنایی برداری ترکیب (RRF) می‌کند و سپس نتایج برتر را با مدل Cross-Encoder دوباره رتبه‌بندی (Rerank) می‌کند.",
      en: "An advanced RAG retrieval pipeline blending keyword search (BM25 for exact codes and names) with dense vector search via Reciprocal Rank Fusion, followed by a Cross-Encoder reranker for top precision.",
    },
    analogy: {
      fa: "مثل ترکیب جست‌وجوی شمارهٔ دقیق پرونده با جست‌وجوی موضوعی، و سپس خواندن دقیق ۱۰ برگهٔ اول توسط متخصص برای انتخاب بهترین ۳ سند.",
      en: "Like combining exact part-number lookup with conceptual search, then having a specialist carefully re-sort the top 10 hits into the best 3.",
    },
    related: ["RAG", "Embedding", "Vector Database"],
  },
  {
    term: "PR-AUC & Precision-Recall",
    fa: "دقت، فراخوانی و سطح زیر منحنی PR-AUC",
    category: "ai",
    definition: {
      fa: "معیارهای استاندارد ارزیابی مدل‌های طبقه‌بندی روی داده‌های نامتوازن (مثل کشف تقلب ۰.۱٪): Precision سهم پیش‌بینی‌های مثبت واقعی و Recall سهم موارد واقعی کشف‌شده را می‌سنجد و PR-AUC کارایی را در همهٔ آستانه‌ها خلاصه می‌کند.",
      en: "Essential evaluation metrics for imbalanced classification (like 0.1% fraud detection): Precision measures true positives among predicted alerts, Recall measures caught actual positives, and PR-AUC summarizes trade-offs across thresholds.",
    },
    analogy: {
      fa: "در کشف مین: Recall یعنی چند درصد مین‌های واقعی را پیدا کردی و Precision یعنی چند درصد آلارم‌های دستگاه واقعاً مین بودند نه قوطی خالی.",
      en: "In fraud alerts: Recall asks what share of real fraud you caught, while Precision asks what share of alerts weren't false alarms.",
    },
    related: ["Machine Learning", "Eval (LLM Evaluation)", "Feature Engineering"],
  },
];
