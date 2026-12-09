import type { InterviewQuestion } from "../schema";

/**
 * DATA FILE — Curated bilingual interview expansions for Cybersecurity, Frontend,
 * and DevOps/Cloud. Fills verified topical gaps (OWASP API, SOC/IR, Cloud/Container
 * Security, Accessibility, Next.js/RSC, Browser Internals, Terraform/IaC, Linux,
 * Observability, GCP) with zero duplication against the existing bank.
 * Consumed by: src/data/interview/index.ts
 */

export const extraCybersecurityQuestions: InterviewQuestion[] = [
  {
    id: "owasp-api-bola-broken-access",
    question: {
      fa: "آسیب‌پذیری BOLA (IDOR) در APIها چیست و چطور به‌طور ریشه‌ای مسدود می‌شود؟",
      en: "What is BOLA (IDOR) in REST/GraphQL APIs, and how do you eliminate it structurally?",
    },
    difficulty: "mid",
    tags: ["owasp-api", "authorization", "bola", "web-security"],
    quickAnswer: {
      fa: "BOLA یا Broken Object Level Authorization وقتی رخ می‌دهد که سرور فقط هویت کاربر را چک می‌کند اما بررسی نمی‌کند آیا این کاربر اجازهٔ دسترسی به شناسهٔ منبعِ درخواستی (مثل `/orders/42`) را دارد یا نه. دفاع ریشه‌ای، بررسی مالکیت و سیاست دسترسی روی هر شیء در لایهٔ سرویس/دیتابیس (مثل Row-Level Security) است، نه فقط تکیه بر UUID.",
      en: "BOLA (Broken Object Level Authorization) happens when an API authenticates a user but fails to verify whether they are allowed to access the requested object ID (e.g. `/orders/42`). The real fix is enforcing ownership/policy checks on every object lookup at the service or database layer (e.g. Row-Level Security), never relying on obscure IDs alone.",
    },
    steps: [
      {
        title: { fa: "تفاوت احراز هویت با مجوزدهی شیء", en: "Authentication vs object-level authorization" },
        detail: {
          fa: "لاگین‌بودن فقط ثابت می‌کند کاربر کیست؛ مجوزدهی شیء مشخص می‌کند آیا این کاربر حق خواندن یا تغییر همین رکورد خاص را دارد.",
          en: "Being logged in proves identity; object-level authorization proves the caller owns or has permission for that exact record.",
        },
      },
      {
        title: { fa: "چرا UUID به تنهایی کافی نیست؟", en: "Why UUIDs alone are not a defense" },
        detail: {
          fa: "UUID حدس‌زدن را سخت می‌کند اما اگر شناسه در لاگ، URL مشترک یا پاسخ API دیگری نشت کند، نبودن چک مالکیت فوراً به نشت داده منجر می‌شود.",
          en: "UUIDs hinder guessing, but if an ID leaks via logs, shared URLs, or another endpoint, missing ownership checks still cause full data exposure.",
        },
      },
      {
        title: { fa: "اجرای سیاست در لایهٔ داده", en: "Enforce policy at the data boundary" },
        detail: {
          fa: "کوئری را همیشه با `WHERE id = $1 AND owner_id = $2` مقید کنید یا از Policy Engine مرکزی (RBAC/ABAC) و تست خودکار برای دسترسی کاربر غیرمجاز استفاده کنید.",
          en: "Scope queries by `WHERE id = $1 AND owner_id = $2`, centralize RBAC/ABAC policy middleware, and write negative authorization tests for every endpoint.",
        },
      },
    ],
    codeExample: {
      language: "typescript",
      code: `// ❌ Vulnerable to BOLA (checks login, not ownership)
const invoice = await db.invoices.findUnique({ where: { id: req.params.id } });

// ✅ Scoped by authenticated principal
const invoice = await db.invoices.findFirst({
  where: { id: req.params.id, organizationId: req.user.orgId },
});
if (!invoice) return res.status(404).json({ error: "Not found" });`,
      caption: {
        fa: "مقیدکردن کوئری به مالک یا سازمانِ کاربرِ احراز هویت‌شده",
        en: "Always scope object queries to the authenticated owner or tenant",
      },
    },
    followUps: [
      { fa: "تفاوت BOLA و BFLA (Broken Function Level Authorization) چیست؟", en: "How does BOLA differ from BFLA (Broken Function Level Authorization)?" },
      { fa: "در سیستم‌های چندمستأجری (Multi-tenant) چطور ایزوله‌سازی داده را تضمین می‌کنید؟", en: "How do you enforce tenant isolation in multi-tenant databases?" },
    ],
    visual: "auth-jwt",
    source: "OWASP API Security Top 10 / abhinavkakku/Cyber_Security_Questions",
    sources: ["https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/"],
  },
  {
    id: "ssrf-cloud-metadata-defense",
    question: {
      fa: "حملهٔ SSRF چیست و چرا در زیرساخت ابری (AWS/GCP) فوق‌العاده خطرناک است؟",
      en: "What is SSRF (Server-Side Request Forgery) and why is it critical in cloud environments?",
    },
    difficulty: "senior",
    tags: ["ssrf", "cloud-security", "owasp", "network-security"],
    quickAnswer: {
      fa: "در SSRF مهاجم سرور شما را وادار می‌کند به آدرس دلخواه او (مثل شبکهٔ داخلی یا سرویس متادیتای ابر `169.254.169.254`) درخواست HTTP بفرستد و کلیدهای IAM یا داده‌های داخلی را بدزدد. دفاع شامل Allowlist دامنه، مسدودکردن IPهای خصوصی پس از DNS resolution و فعال‌کردن IMDSv2 است.",
      en: "SSRF tricks your server into issuing requests to attacker-chosen destinations—including internal services or cloud metadata endpoints (`169.254.169.254`)—to steal IAM credentials. Defend with strict domain allowlists, blocking private/link-local IP ranges after DNS resolution, disabling redirects, and enforcing IMDSv2.",
    },
    steps: [
      {
        title: { fa: "مسیر حمله در Webhook و پیش‌نمایش لینک", en: "Attack vector in webhooks and URL fetchers" },
        detail: {
          fa: "هر قابلیتی که URL کاربر را سمت سرور fetch می‌کند (تولید PDF، Webhook، پیش‌نمایش تصویر) اگر بدون محدودیت باشد، می‌تواند به localhost یا شبکهٔ VPC دسترسی بگیرد.",
          en: "Any server-side URL fetcher (webhooks, link previews, PDF generators) can reach localhost or internal VPC services if destinations aren't restricted.",
        },
      },
      {
        title: { fa: "خطر DNS Rebinding و Redirect", en: "DNS rebinding and HTTP redirect traps" },
        detail: {
          fa: "چک‌کردن صرفِ نام دامنه کافی نیست؛ یک دامنهٔ عمومی می‌تواند به IP داخلی `127.0.0.1` یا `169.254.169.254` ریدایرکت یا resolve شود.",
          en: "Validating the hostname string isn't enough—a public host can resolve to private IPs or 302-redirect into internal networks.",
        },
      },
      {
        title: { fa: "دفاع لایه‌ای در شبکه و ابر", en: "Layered cloud and network defenses" },
        detail: {
          fa: "خروجی شبکهٔ سرور (Egress) را با فایروال محدود کنید، روی AWS حتماً IMDSv2 (نیازمند هدر نشست PUT) را اجباری کنید و فقط پروتکل HTTPS با Allowlist مجاز باشد.",
          en: "Enforce egress firewall rules, require IMDSv2 (session-token PUT header) on AWS, pin resolved public IPs, and restrict protocols to HTTPS.",
        },
      },
    ],
    followUps: [
      { fa: "IMDSv2 دقیقاً چطور جلوی سوءاستفاده از SSRF ساده را می‌گیرد؟", en: "How does AWS IMDSv2 block classic GET-based SSRF attacks?" },
      { fa: "حملهٔ DNS Rebinding چگونه کار می‌کند؟", en: "How does a DNS rebinding attack bypass naive URL validators?" },
    ],
    visual: "http-request",
    source: "OWASP Top 10 / abhinavkakku/Cyber_Security_Questions",
    sources: ["https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"],
  },
  {
    id: "soc-incident-response-lifecycle",
    question: {
      fa: "مراحل استاندارد پاسخ به حادثهٔ امنیتی (Incident Response) چیست و در یک حملهٔ فعال ابتدا چه می‌کنید؟",
      en: "What are the NIST incident response phases, and what do you do first during an active breach?",
    },
    difficulty: "mid",
    tags: ["incident-response", "soc", "blue-team", "siem"],
    quickAnswer: {
      fa: "چارچوب NIST شامل ۴ فاز است: آماده‌سازی (Preparation)، کشف و تحلیل (Detection & Analysis)، مهار و پاک‌سازی و بازیابی (Containment, Eradication & Recovery)، و درس‌آموخته (Post-Incident). در حادثهٔ فعال، اولویت نخست مهار گسترش حمله (ایزوله‌سازی شبکه و ابطال کلیدها) همراه با حفظ شواهد (لاگ و حافظه) پیش از ریستارت سرور است.",
      en: "NIST defines four phases: Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident Activity. During an active breach, prioritize rapid containment (network isolation, credential revocation) while preserving forensic evidence (logs, memory snapshots) before wiping or rebooting.",
    },
    steps: [
      {
        title: { fa: "مهار بدون ازبین‌بردن شواهد", en: "Contain without destroying forensics" },
        detail: {
          fa: "خاموش‌کردن فوری سرور، شواهد رم (RAM) و اتصالات فعال مهاجم را پاک می‌کند؛ ابتدا ماشین آلوده را از شبکه ایزوله کرده و snapshot بگیرید.",
          en: "Powering off wipes volatile memory and active socket traces; isolate the host via security group/EDR and capture snapshots first.",
        },
      },
      {
        title: { fa: "پاک‌سازی ریشه‌ای و چرخش اسرار", en: "Root-cause eradication and secret rotation" },
        detail: {
          fa: "تا نقطهٔ ورود اصلی (مثل کلید API لورفته یا آسیب‌پذیری وصله‌نشده) بسته نشود، بازگردانی بکاپ بی‌فایده است و مهاجم دوباره برمی‌گردد.",
          en: "Restoring backups before closing the initial entry vector and rotating compromised keys lets the attacker walk right back in.",
        },
      },
      {
        title: { fa: "بازنگری بدون سرزنش (Postmortem)", en: "Blameless post-incident review" },
        detail: {
          fa: "قوانین SIEM/هشدار جدید بنویسید تا رفتار مشابه در آینده در چند دقیقه شناسایی شود، نه چند هفته.",
          en: "Translate findings into new SIEM detections, tighter IAM least-privilege policies, and updated runbooks.",
        },
      },
    ],
    followUps: [
      { fa: "فرق تیم قرمز (Red Team)، تیم آبی (Blue Team) و تیم بنفش (Purple Team) چیست؟", en: "What distinguishes Red Team, Blue Team, and Purple Team?" },
      { fa: "چطور بین یک هشدار واقعی و False Positive در SIEM تفکیک قائل می‌شوید؟", en: "How do you triage true positives vs false positives in a SIEM?" },
    ],
    visual: "ci-cd-pipeline",
    source: "LetsDefend/SOC-Interview-Questions",
    sources: ["https://csrc.nist.gov/pubs/sp/800/61/r2/final"],
  },
  {
    id: "container-supply-chain-security",
    question: {
      fa: "امنیت کانتینرها و زنجیرهٔ تأمین نرم‌افزار (Supply Chain) را چطور در CI/CD پیاده می‌کنید؟",
      en: "How do you secure containers and the software supply chain in CI/CD?",
    },
    difficulty: "senior",
    tags: ["container-security", "devsecops", "sbom", "supply-chain"],
    quickAnswer: {
      fa: "امنیت کانتینر با ایمیج مینیمال (Distroless/Alpine)، اجرای غیرروت (`USER nonroot`)، فایل‌سیستم Read-Only و حذف Linux Capabilities آغاز می‌شود. در زنجیرهٔ تأمین نیز قفل‌کردن نسخه‌ها، اسکن CVE، تولید SBOM و امضای ایمیج‌ها (مثل Cosign/Sigstore) جلوی تزریق کد مخرب را می‌گیرد.",
      en: "Container hardening starts with minimal base images (distroless), running as a non-root user, read-only root filesystems, and dropping Linux capabilities. Supply-chain security layers pinned digests, automated CVE scanning, SBOM generation, and cryptographic image signing (Cosign/Sigstore) in CI/CD.",
    },
    steps: [
      {
        title: { fa: "کاهش سطح حمله در Dockerfile", en: "Shrink the container attack surface" },
        detail: {
          fa: "استفاده از multi-stage build باعث می‌شود ابزارهای کامپایل و شل در ایمیج نهایی نباشند؛ اجرای کانتینر با `root` در صورت فرار از کانتینر فاجعه‌بار است.",
          en: "Multi-stage builds strip compilers and shells from runtime images; running as non-root limits blast radius if a process is compromised.",
        },
      },
      {
        title: { fa: "شفافیت وابستگی‌ها با SBOM", en: "Dependency visibility with SBOM" },
        detail: {
          fa: "فایل SBOM (فهرست مواد نرم‌افزاری) دقیقاً مشخص می‌کند چه کتابخانه‌هایی در تولید اجرا می‌شوند تا هنگام انتشار یک آسیب‌پذیری صفرروزه (مثل Log4j) در چند ثانیه سرویس‌های آسیب‌دیده پیدا شوند.",
          en: "An SBOM inventories every transitive dependency so zero-day vulnerabilities can be located across production services in seconds.",
        },
      },
      {
        title: { fa: "تایید امضا قبل از اجرا در کلاستر", en: "Verify image signatures at admission" },
        detail: {
          fa: "Admission Controller در Kubernetes (مثل Kyverno یا OPA Gatekeeper) فقط اجازهٔ اجرای ایمیج‌های امضاشده توسط CI معتبر را می‌دهد.",
          en: "Kubernetes admission controllers (Kyverno/OPA) reject unsigned images or pods requesting privileged escalation.",
        },
      },
    ],
    followUps: [
      { fa: "چرا اسکن کردن کد در CI کافی نیست و Runtime Security (مثل Falco) هم لازم است؟", en: "Why isn't CI scanning enough, and what does runtime security catch?" },
      { fa: "تگ `:latest` در داکر چه ریسک امنیتی و عملیاتی دارد؟", en: "What security and reliability risks come from using `:latest` image tags?" },
    ],
    visual: "docker-containers",
    source: "OWASP DevSecOps / abhinavkakku/Cyber_Security_Questions",
    sources: ["https://owasp.org/www-project-docker-top-10/"],
  },
  {
    id: "zero-trust-iam-least-privilege",
    question: {
      fa: "معماری Zero Trust چیست و اصل حداقل دسترسی (Least Privilege) چطور در ابر اجرا می‌شود؟",
      en: "What is Zero Trust architecture, and how do you enforce least privilege in cloud IAM?",
    },
    difficulty: "mid",
    tags: ["zero-trust", "iam", "network-security", "cloud-security"],
    quickAnswer: {
      fa: "Zero Trust یعنی «هرگز اعتماد نکن، همیشه راستی‌آزمایی کن» — صرفِ حضور در شبکهٔ داخلی یا VPN مجوز اعتماد نیست؛ هر درخواست باید احراز هویت، مجوزدهی و رمزنگاری (mTLS) شود. در IAM نیز به‌جای کلیدهای دائمی، از نقش‌های کوتاه‌مدت (OIDC/STS) با دقیق‌ترین مجوزهای لازم استفاده می‌شود.",
      en: "Zero Trust means 'never trust, always verify'—being inside a corporate VPN grants no implicit trust; every request is authenticated, authorized, and encrypted (mTLS). In cloud IAM, least privilege replaces static long-lived keys with short-lived scoped roles (STS/OIDC) granted only the exact actions needed.",
    },
    steps: [
      {
        title: { fa: "عبور از مدل قلعه و خندق", en: "Moving past perimeter-only security" },
        detail: {
          fa: "در مدل سنتی، اگر مهاجم از فایروال بیرونی رد می‌شد، آزادانه در شبکهٔ داخلی حرکت جانبی (Lateral Movement) می‌کرد؛ Zero Trust سرویس‌ها را به ریزبخش‌های جداگانه تقسیم می‌کند.",
          en: "Perimeter models allow easy lateral movement once breached; Zero Trust micro-segments services and authenticates service-to-service traffic with mTLS.",
        },
      },
      {
        title: { fa: "حذف کلیدهای ایستا در IAM", en: "Eliminate static credentials" },
        detail: {
          fa: "استفاده از Workload Identity / OIDC برای CI/CD و کانتینرها باعث می‌شود هیچ Access Key دائمی برای لورفتن وجود نداشته باشد.",
          en: "Using OIDC federation and short-lived tokens removes static cloud access keys from CI secrets and servers.",
        },
      },
      {
        title: { fa: "ممیزی مداوم دسترسی‌ها", en: "Continuous access auditing" },
        detail: {
          fa: "گزارش‌های IAM Access Analyzer نشان می‌دهند کدام مجوزها ماه‌ها استفاده نشده‌اند تا به‌صورت دوره‌ای هرس شوند.",
          en: "Regularly prune unused IAM permissions using access analyzers and enforce MFA/Passkeys for privileged human actions.",
        },
      },
    ],
    followUps: [
      { fa: "mTLS چه تفاوتی با TLS معمولی دارد؟", en: "How does mutual TLS (mTLS) differ from standard TLS?" },
      { fa: "دسترسی Just-In-Time (JIT) در مدیریت زیرساخت چیست؟", en: "What is Just-In-Time (JIT) privileged access?" },
    ],
    visual: "encryption",
    source: "NIST SP 800-207 / LetsDefend/SOC-Interview-Questions",
    sources: ["https://csrc.nist.gov/pubs/sp/800/207/final"],
  },
  {
    id: "passkeys-webauthn-phishing-resistant",
    question: {
      fa: "Passkeys و WebAuthn چطور جلوی فیشینگ را می‌گیرند و چه فرقی با OTP پیامکی دارند؟",
      en: "How do Passkeys and WebAuthn prevent phishing compared to SMS/TOTP two-factor auth?",
    },
    difficulty: "mid",
    tags: ["passkeys", "webauthn", "authentication", "cryptography"],
    quickAnswer: {
      fa: "در SMS یا TOTP اگر کاربر کد را در یک سایت فیشینگ وارد کند، مهاجم می‌تواند آن را به سایت واقعی ارسال کند. اما در WebAuthn/Passkeys، دستگاه یک زوج کلید رمزنگاری می‌سازد که به دامنهٔ دقیق (Origin) قفل شده است؛ بنابراین مرورگر هرگز امضا را برای دامنهٔ جعلی تولید نمی‌کند.",
      en: "SMS and TOTP codes can be relayed in real time by a phishing proxy. WebAuthn/Passkeys use asymmetric cryptography bound strictly to the website's exact origin: the private key never leaves the authenticator, and the browser refuses to sign challenges for lookalike phishing domains.",
    },
    steps: [
      {
        title: { fa: "ثبت زوج کلید روی دستگاه", en: "Origin-bound key pair registration" },
        detail: {
          fa: "هنگام ثبت‌نام، کلید عمومی به سرور داده می‌شود و کلید خصوصی داخل چیپ امن دستگاه (TPM/Secure Enclave) می‌ماند.",
          en: "At registration, only the public key goes to the server while the private key stays locked inside hardware (Secure Enclave/TPM).",
        },
      },
      {
        title: { fa: "چالش یک‌بارمصرف و بررسی Origin", en: "Challenge-response bound to origin" },
        detail: {
          fa: "در لاگین، سرور یک challenge تصادفی می‌فرستد؛ مرورگر نام دامنهٔ واقعی را در امضا می‌گنجاند، پس سایت جعلی `g00gle.com` امضای معتبر دریافت نمی‌کند.",
          en: "On login, the server sends a random challenge; the browser binds the current origin into the signed payload, making phishing proxies fail cryptographically.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Passkey همگام‌سازی‌شده (Synced) با کلید سخت‌افزاری (Hardware Security Key) چیست؟", en: "How do synced passkeys differ from device-bound hardware security keys?" },
      { fa: "در OAuth موبایل و SPA چرا PKCE ضروری است؟", en: "Why is PKCE mandatory for OAuth 2.0 in mobile apps and SPAs?" },
    ],
    visual: "auth-jwt",
    source: "W3C WebAuthn / OWASP Authentication Cheat Sheet",
    sources: ["https://webauthn.guide/"],
  },
];

export const extraFrontendQuestions: InterviewQuestion[] = [
  {
    id: "accessibility-wcag-aria-rules",
    question: {
      fa: "اصول کلیدی دسترس‌پذیری وب (Accessibility / WCAG) چیست و قانون اول استفاده از ARIA کدام است؟",
      en: "What are the core principles of Web Accessibility (WCAG), and what is the first rule of ARIA?",
    },
    difficulty: "junior",
    tags: ["accessibility", "wcag", "aria", "html5"],
    quickAnswer: {
      fa: "استاندارد WCAG بر ۴ اصل POUR استوار است: قابل‌ادراک (Perceivable)، قابل‌کاربری (Operable)، قابل‌فهم (Understandable) و پایدار (Robust). قانون اول ARIA این است که اگر المان بومی HTML (مثل `<button>` یا `<nav>`) وجود دارد، هرگز از `div` با `role` استفاده نکنید؛ چون المان بومی کیبورد، فوکوس و معنا را رایگان می‌دهد.",
      en: "WCAG rests on four principles—POUR: Perceivable, Operable, Understandable, and Robust. The first rule of ARIA is to prefer native semantic HTML (`<button>`, `<label>`, `<dialog>`) over ARIA-patched `<div>` elements, because native controls include keyboard support, focus management, and semantics out of the box.",
    },
    steps: [
      {
        title: { fa: "معنای بومی HTML پیش از ARIA", en: "Native semantics before ARIA" },
        detail: {
          fa: "یک `<button>` با Enter و Space کار می‌کند و در ترتیب Tab قرار می‌گیرد؛ شبیه‌سازی همین رفتار با `<div onClick>` مستعد خطا و شکست در صفحه‌خوان است.",
          en: "A `<button>` handles Enter/Space activation, focusability, and screen-reader announcements automatically—rebuilding that on a `<div>` is fragile.",
        },
      },
      {
        title: { fa: "ناوبری کیبورد و حلقهٔ فوکوس", en: "Keyboard navigation and visible focus" },
        detail: {
          fa: "حذف `outline: none` بدون جایگزین `focus-visible` کاربران کیبورد را گمراه می‌کند؛ در مودال‌ها نیز باید Focus Trap و بازگشت فوکوس هنگام بستن پیاده شود.",
          en: "Never strip focus outlines without a `focus-visible` replacement; trap focus inside open modals and restore focus on close.",
        },
      },
      {
        title: { fa: "کنتراست و عدم اتکا صرف به رنگ", en: "Contrast and non-color cues" },
        detail: {
          fa: "نسبت کنتراست متن معمولی حداقل ۴٫۵:۱ (WCAG AA) باشد و پیام خطا علاوه بر رنگ قرمز، متن یا آیکون مشخص داشته باشد.",
          en: "Maintain at least 4.5:1 contrast for body text (WCAG AA) and never indicate error/success states by color alone.",
        },
      },
    ],
    followUps: [
      { fa: "`aria-live` چه زمانی به کار می‌رود و تفاوت `polite` با `assertive` چیست؟", en: "When should you use `aria-live`, and how does `polite` differ from `assertive`?" },
      { fa: "تست خودکار دسترس‌پذیری (مثل axe-core) چه چیزهایی را نمی‌تواند تشخیص دهد؟", en: "What accessibility bugs can automated tools like axe-core miss?" },
    ],
    visual: "dom-render",
    source: "h5bp/Front-end-Developer-Interview-Questions / W3C WAI",
    sources: ["https://www.w3.org/WAI/standards-guidelines/wcag/"],
  },
  {
    id: "browser-critical-rendering-path-reflow-repaint",
    question: {
      fa: "تفاوت Reflow (Layout) و Repaint و Composite در مرورگر چیست و چرا انیمیشن‌ها باید روی `transform` و `opacity` باشند؟",
      en: "What is the difference between Reflow (Layout), Repaint, and Composite in the browser rendering pipeline?",
    },
    difficulty: "mid",
    tags: ["browser-internals", "performance", "css", "rendering"],
    quickAnswer: {
      fa: "مرورگر برای نمایش هر فریم مسیر Style → Layout (Reflow) → Paint → Composite را طی می‌کند. تغییر ویژگی‌های هندسی مثل `width` یا `top` باعث محاسبهٔ مجدد چیدمان (Reflow) و رنگ‌آمیزی (Repaint) روی نخ اصلی می‌شود، اما `transform` و `opacity` مستقیماً در لایهٔ Composite روی GPU اجرا می‌شوند و نرخ ۶۰ فریم را حفظ می‌کنند.",
      en: "Each browser frame flows through Style → Layout (Reflow) → Paint → Composite. Animating geometric properties like `width` or `top` forces expensive main-thread Layout and Paint work, whereas `transform` and `opacity` run on the GPU compositor thread for smooth 60fps motion.",
    },
    steps: [
      {
        title: { fa: "Reflow (Layout): گران‌ترین مرحله", en: "Layout / Reflow: recalculating geometry" },
        detail: {
          fa: "تغییر اندازه، فونت یا موقعیت یک المان ممکن است موقعیت فرزندان و کل صفحه را به هم بریزد و مرورگر مجبور به محاسبهٔ مجدد تمام جعبه‌ها شود.",
          en: "Changing dimensions, margins, or font metrics forces the browser to recompute positions for affected subtrees or the entire document.",
        },
      },
      {
        title: { fa: "Layout Thrashing چیست؟", en: "Avoiding layout thrashing" },
        detail: {
          fa: "خواندن و نوشتن متناوب روی DOM در یک حلقه (مثل خواندن `offsetHeight` بلافاصله پس از تغییر `style.height`) مرورگر را وادار به Reflow همزمان مکرر می‌کند.",
          en: "Interleaving DOM writes and layout reads (`offsetHeight`, `getBoundingClientRect`) inside a loop forces synchronous layout flushes on every iteration.",
        },
      },
      {
        title: { fa: "انیمیشن‌های Compositor-only", en: "Compositor-only animations" },
        detail: {
          fa: "استفاده از `transform: translate3d(...)` و `opacity` از مراحل Layout و Paint می‌پرد و بدون لگ روی موبایل اجرا می‌شود.",
          en: "Using `transform` and `opacity` skips both Layout and Paint, keeping animations fluid even while JS works on the main thread.",
        },
      },
    ],
    followUps: [
      { fa: "استفادهٔ بی‌رویه از `will-change` چه ضرری برای حافظهٔ GPU دارد؟", en: "Why can overusing `will-change` hurt memory and performance?" },
      { fa: "`content-visibility: auto` چطور زمان رندر صفحات طولانی را کاهش می‌دهد؟", en: "How does `content-visibility: auto` speed up rendering long pages?" },
    ],
    visual: "dom-render",
    source: "web.dev / h5bp/Front-end-Developer-Interview-Questions",
    sources: ["https://web.dev/articles/rendering-performance"],
  },
  {
    id: "nextjs-rendering-strategies-ssr-ssg-isr-streaming",
    question: {
      fa: "در Next.js App Router تفاوت SSG، SSR، ISR و Streaming چیست و هرکدام برای چه صفحه‌ای مناسب است؟",
      en: "In Next.js App Router, how do SSG, SSR, ISR, and Streaming differ, and when do you pick each?",
    },
    difficulty: "mid",
    tags: ["nextjs", "ssr", "caching", "react"],
    quickAnswer: {
      fa: "SSG صفحه را در زمان بیلد می‌سازد (مناسب مستندات و بلاگ). ISR صفحهٔ استاتیک را پس از بازهٔ زمانی یا رویداد (on-demand revalidation) در پس‌زمینه تازه می‌کند (مناسب فروشگاه). SSR در هر درخواست رندر می‌شود (مناسب داشبورد شخصی‌سازی‌شده) و Streaming با `<Suspense>` بخش‌های آماده را زودتر می‌فرستد تا TTFB و LCP سریع بمانند.",
      en: "SSG renders at build time (docs/blogs), ISR refreshes static output in the background by time or on-demand tag revalidation (e-commerce catalogs), SSR renders per request (personalized dashboards), and Streaming with `<Suspense>` flushes fast shell HTML immediately while slow data streams in.",
    },
    steps: [
      {
        title: { fa: "معیار انتخاب: تازگی داده در برابر سرعت", en: "Trade-off: data freshness vs latency" },
        detail: {
          fa: "صفحه‌ای که برای همهٔ کاربران یکسان است باید کش و از CDN سرو شود؛ رندر هر درخواست در سرور فقط برای داده‌های لحظه‌ای یا اختصاصی کاربر منطقی است.",
          en: "Shared public pages belong on a CDN via static/ISR caching; per-request SSR should be reserved for user-specific or real-time views.",
        },
      },
      {
        title: { fa: "Streaming و Suspense برای حذف گلوگاه", en: "Streaming with Suspense boundaries" },
        detail: {
          fa: "به‌جای منتظرماندن برای کندترین کوئری صفحه، هدر و بخش‌های سریع فوراً ارسال می‌شوند و بخش کند درون `<Suspense>` به‌محض آماده‌شدن جایگزین اسکلتون می‌شود.",
          en: "Instead of blocking the whole response on the slowest database call, wrap slow server components in `<Suspense>` to stream them progressively.",
        },
      },
    ],
    followUps: [
      { fa: "خطای Hydration Mismatch چرا در React/Next.js رخ می‌دهد و چطور رفع می‌شود؟", en: "What causes React Hydration Mismatch errors and how do you fix them?" },
      { fa: "تفاوت On-Demand Revalidation با Time-based ISR چیست؟", en: "When is on-demand revalidation (`revalidateTag`) better than time-based ISR?" },
    ],
    visual: "react-render",
    source: "Next.js Official Docs / GreatFrontEnd",
    sources: ["https://nextjs.org/docs/app/building-your-application/rendering"],
  },
  {
    id: "frontend-testing-strategy-rtl-playwright",
    question: {
      fa: "در فرانت‌اند مدرن چرا Testing Library می‌گوید «رفتار کاربر را تست کن، نه جزئیات پیاده‌سازی را»؟",
      en: "Why does Testing Library advocate testing user behavior instead of component implementation details?",
    },
    difficulty: "mid",
    tags: ["testing", "frontend", "playwright", "react-testing-library"],
    quickAnswer: {
      fa: "اگر تست به نام state داخلی یا ساختار کلاس‌های CSS وابسته باشد، با هر ریفکتور ساده می‌شکند (False Negative) در حالی که اپ سالم است، یا برعکس باگ واقعی کاربر را نمی‌بیند. جست‌وجو با نقش دسترس‌پذیری (`getByRole`) و بررسی خروجی قابل‌مشاهده باعث می‌شود تست هم پایدار باشد و هم دسترس‌پذیری را تضمین کند.",
      en: "Tests coupled to internal state names or private methods break on safe refactors while missing real user bugs. Querying by accessible roles (`getByRole`, `getByLabelText`) and asserting visible outcomes keeps tests resilient and enforces accessibility simultaneously.",
    },
    steps: [
      {
        title: { fa: "تفکیک لایه‌های تست در فرانت‌اند", en: "Splitting frontend test layers" },
        detail: {
          fa: "منطق خالص (فرمت قیمت، اعتبارسنجی) با تست واحد سریع، تعامل کامپوننت‌ها با Integration Test (با MSW برای شبیه‌سازی API) و مسیرهای حیاتی مثل خرید با Playwright E2E تست می‌شوند.",
          en: "Test pure helpers with unit tests, interactive components with integration tests (mocking network via MSW), and critical flows (login/checkout) with Playwright E2E.",
        },
      },
      {
        title: { fa: "چرا MSW بهتر از Mock کردن مستقیم `fetch` است؟", en: "Why MSW beats mocking internal hooks" },
        detail: {
          fa: "MSW درخواست را در سطح شبکه رهگیری می‌کند؛ بنابراین کلاینت HTTP، تبدیل JSON و مدیریت خطا واقعی اجرا می‌شوند.",
          en: "Mock Service Worker intercepts at the network boundary so your real fetch logic, headers, and error parsing stay exercised.",
        },
      },
    ],
    followUps: [
      { fa: "چطور از Flaky شدن تست‌های E2E در Playwright جلوگیری می‌کنید؟", en: "How do you prevent flaky Playwright E2E tests in CI?" },
      { fa: "تست رگرسیون بصری (Visual Regression Testing) چه زمانی ارزش دارد؟", en: "When is visual regression testing worth adding?" },
    ],
    visual: "test-pyramid",
    source: "Testing Library Docs / Playwright Docs",
    sources: ["https://testing-library.com/docs/guiding-principles/"],
  },
  {
    id: "web-security-cors-preflight-csp",
    question: {
      fa: "CORS دقیقاً چه چیزی را کنترل می‌کند و چه زمانی مرورگر درخواست Preflight (`OPTIONS`) می‌فرستد؟",
      en: "What does CORS actually enforce, and when does the browser send a Preflight (`OPTIONS`) request?",
    },
    difficulty: "junior",
    tags: ["cors", "http", "browser-internals", "web-security"],
    quickAnswer: {
      fa: "Same-Origin Policy به‌صورت پیش‌فرض به اسکریپت یک دامنه اجازهٔ خواندن پاسخ دامنهٔ دیگر را نمی‌دهد. CORS مجموعه‌ای از هدرهای سرور است که به مرورگر می‌گوید کدام دامنه‌ها و متدها مجازند. برای درخواست‌های غیرساده (مثل متد `PUT/DELETE`، هدر `Authorization` یا `Content-Type: application/json`) مرورگر ابتدا یک درخواست `OPTIONS` (Preflight) می‌فرستد.",
      en: "The browser's Same-Origin Policy blocks scripts on one origin from reading responses from another. CORS is a set of server response headers declaring which origins, methods, and headers are permitted. Non-simple requests (e.g. `PUT`/`DELETE`, `Authorization` header, or `application/json`) trigger an automatic `OPTIONS` preflight check first.",
    },
    steps: [
      {
        title: { fa: "CORS محافظ مرورگر است، نه فایروال سرور", en: "CORS is enforced by browsers, not curl" },
        detail: {
          fa: "ابزارهایی مثل `curl` یا Postman قوانین CORS را اعمال نمی‌کنند؛ پس CORS هرگز جای احراز هویت و مجوزدهی سمت سرور را نمی‌گیرد.",
          en: "CLI tools like `curl` ignore CORS headers—CORS protects browser users from malicious pages, never replacing server-side authorization.",
        },
      },
      {
        title: { fa: "تلهٔ رایج `Access-Control-Allow-Origin: *` با کوکی", en: "The wildcard `*` + credentials trap" },
        detail: {
          fa: "وقتی `credentials: 'include'` فعال است، مرورگر مقدار `*` را رد می‌کند و سرور باید دامنهٔ دقیق مجاز + `Access-Control-Allow-Credentials: true` را برگرداند.",
          en: "When sending cookies or credentials, `*` is forbidden by spec—the server must echo an explicitly allowlisted origin plus `Access-Control-Allow-Credentials: true`.",
        },
      },
    ],
    followUps: [
      { fa: "هدر `Access-Control-Max-Age` چطور تعداد درخواست‌های Preflight را کم می‌کند؟", en: "How does `Access-Control-Max-Age` reduce preflight latency?" },
      { fa: "تفاوت Same-Site و Same-Origin چیست؟", en: "What is the difference between Same-Site and Same-Origin?" },
    ],
    visual: "http-request",
    source: "MDN Web Docs / h5bp/Front-end-Developer-Interview-Questions",
    sources: ["https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"],
  },
];

export const extraDevopsQuestions: InterviewQuestion[] = [
  {
    id: "linux-troubleshooting-cpu-memory-disk-io",
    question: {
      fa: "یک سرور لینوکسی به‌شدت کند شده است؛ در ۵ دقیقهٔ اول با چه دستوراتی گلوگاه CPU، رم، دیسک یا شبکه را پیدا می‌کنید؟",
      en: "A production Linux server is suddenly slow—which commands do you run in the first 5 minutes to isolate CPU, memory, disk I/O, or network bottlenecks?",
    },
    difficulty: "mid",
    tags: ["linux", "sre", "troubleshooting", "performance"],
    quickAnswer: {
      fa: "با روش USE (Utilization, Saturation, Errors) پیش می‌رویم: `uptime` و `vmstat 1` برای Load و Swap، `top/htop` برای پردازه‌های پرمصرف، `free -h` و `dmesg | grep -i oom` برای فشار حافظه و OOM Killer، `iostat -xz 1` و `df -h` برای دیسک/IOWait، و `ss -tunap` برای اتصالات شبکه.",
      en: "Follow Brendan Gregg's USE method: check `uptime` and `vmstat 1` for load/run-queue/swap, `top`/`pidstat` for hot processes, `free -h` and `dmesg` for memory pressure or OOM kills, `iostat -xz 1` and `df -h` (plus `df -i` for inodes) for disk saturation, and `ss -s` for socket exhaustion.",
    },
    steps: [
      {
        title: { fa: "تفاوت Load Average بالا با CPU 100%", en: "High load average isn't always CPU" },
        detail: {
          fa: "در لینوکس Load Average شامل پردازه‌های منتظر دیسک (`D` state / uninterruptible sleep) هم هست؛ ممکن است CPU بیکار باشد اما دیسک اشباع شده باشد.",
          en: "Linux load average counts both runnable CPU tasks and uninterruptible disk-wait (`D`) tasks—high load with low CPU points straight to I/O saturation.",
        },
      },
      {
        title: { fa: "بررسی Inodeها و فایل‌های حذف‌شدهٔ باز", en: "Inode exhaustion and deleted open files" },
        detail: {
          fa: "گاهی `df -h` فضا نشان می‌دهد اما `df -i` پر است (میلیون‌ها فایل ریز)، یا یک لاگ بزرگ حذف شده ولی پروسس هنوز file descriptor آن را باز نگه داشته (`lsof +L1`).",
          en: "Disk writes can fail even with free bytes if inodes are exhausted (`df -i`), or space stays held by unlinked open files visible via `lsof +L1`.",
        },
      },
    ],
    codeExample: {
      language: "bash",
      code: `uptime                  # 1/5/15m load averages
dmesg -T | tail -n 30   # kernel errors & OOM killer events
vmstat 1 5              # runnable procs, swap, io-wait, cpu
iostat -xz 1 3          # disk utilization & await latency
ss -s                   # TCP socket states summary`,
      caption: {
        fa: "چک‌لیست ۵ دستور طلایی عیب‌یابی فوری لینوکس",
        en: "Five-command Linux triage checklist (Brendan Gregg method)",
      },
    },
    followUps: [
      { fa: "پروسس Zombie در لینوکس چیست و چرا با `kill -9` از بین نمی‌رود؟", en: "What is a zombie process in Linux, and why doesn't `kill -9` remove it?" },
      { fa: "تفاوت `SIGTERM` و `SIGKILL` در خاموش‌کردن امن کانتینر چیست؟", en: "How do `SIGTERM` and `SIGKILL` affect graceful container shutdown?" },
    ],
    visual: "os-memory",
    source: "bregman-arie/devops-exercises / NotHarshhaa/DevOps-Interview-Questions",
    sources: ["https://www.brendangregg.com/Articles/Netflix_Linux_Perf_Analysis_60s.html"],
  },
  {
    id: "terraform-state-locking-drift",
    question: {
      fa: "فایل State در Terraform چه نقشی دارد و در تیم چندنفره چطور از خراب‌شدن State و Drift جلوگیری می‌کنید؟",
      en: "What is the role of Terraform state, and how do teams prevent state corruption and configuration drift?",
    },
    difficulty: "mid",
    tags: ["terraform", "iac", "devops", "cloud"],
    quickAnswer: {
      fa: "Terraform State نقشهٔ اتصال کد HCL به منابع واقعی ابر است تا بداند چه چیزی باید ساخته، تغییر داده یا حذف شود. در تیم، State باید در Backend از راه دور و رمزنگاری‌شده (مثل S3 یا GCS) با قفل‌گذاری هم‌زمانی (State Locking) نگهداری شود و تغییرات فقط از طریق CI (`plan` روی PR و `apply` پس از Merge) اعمال شوند.",
      en: "Terraform state maps HCL resources to real cloud infrastructure so Terraform can compute diffs. Teams store state in an encrypted remote backend (S3/GCS) with state locking enabled, forbid manual console edits, and run `terraform plan` on PRs plus periodic drift detection in CI.",
    },
    steps: [
      {
        title: { fa: "چرا State را هرگز در Git کامیت نمی‌کنیم؟", en: "Why state must never be committed to Git" },
        detail: {
          fa: "فایل State می‌تواند حاوی رمزها و کلیدهای حساس به‌صورت متن ساده باشد و در صورت اجرای هم‌زمان دو نفر باعث Race Condition و نابودی منابع می‌شود.",
          en: "State files often contain plaintext secrets and lack concurrency locking in Git, causing race conditions when two engineers apply simultaneously.",
        },
      },
      {
        title: { fa: "مدیریت Drift (تغییر دستی در کنسول ابر)", en: "Detecting and resolving drift" },
        detail: {
          fa: "اجرای زمان‌بندی‌شدهٔ `terraform plan -detailed-exitcode` تغییرات خارج از کد را گزارش می‌دهد و با محدودکردن دسترسی Write در کنسول ابر، همهٔ تغییرات به GitOps هدایت می‌شوند.",
          en: "Scheduled `terraform plan -detailed-exitcode` jobs catch manual console changes early, while read-only console IAM prevents ad-hoc drift.",
        },
      },
    ],
    followUps: [
      { fa: "چطور یک منبع موجود در ابر را بدون حذف و ساخت مجدد وارد Terraform می‌کنید؟", en: "How do you bring an existing cloud resource under Terraform management without recreating it?" },
      { fa: "تفاوت Workspaceها و پوشه‌های جداگانه برای محیط‌های dev/staging/prod چیست؟", en: "When should you separate dev/prod via directories vs Terraform workspaces?" },
    ],
    visual: "ci-cd-pipeline",
    source: "bregman-arie/devops-exercises / HashiCorp Docs",
    sources: ["https://developer.hashicorp.com/terraform/language/state"],
  },
  {
    id: "sre-sli-slo-error-budget",
    question: {
      fa: "تفاوت SLI، SLO و SLA چیست و «بودجهٔ خطا» (Error Budget) چطور بین تیم محصول و زیرساخت تعادل می‌سازد؟",
      en: "How do SLI, SLO, and SLA differ, and how does an Error Budget align product velocity with reliability?",
    },
    difficulty: "senior",
    tags: ["sre", "observability", "reliability", "devops"],
    quickAnswer: {
      fa: "SLI شاخص اندازه‌گیری واقعی است (مثلاً درصد درخواست‌های موفق زیر ۲۰۰ میلی‌ثانیه)، SLO هدف داخلی تیم برای آن شاخص است (مثلاً ۹۹٫۹٪ در ۳۰ روز)، و SLA قرارداد تجاری با مشتری با جریمهٔ مالی است. بودجهٔ خطا (`100% - SLO` یعنی ۰٫۱٪) میزان مجاز خطا یا قطعی برای انتشار ویژگی‌های جدید است؛ اگر تمام شود، انتشار جدید متوقف و تمرکز روی پایداری می‌رود.",
      en: "An SLI is the measured metric (e.g. % of requests <200ms with 2xx), an SLO is the internal target (e.g. 99.9% over 30 days), and an SLA is the external customer contract with penalties. The Error Budget (`100% - SLO`, i.e. 0.1%) quantifies acceptable risk: when budget remains, ship fast; when exhausted, freeze releases and invest in reliability.",
    },
    steps: [
      {
        title: { fa: "چرا ۱۰۰٪ دسترس‌پذیری هدف اشتباهی است؟", en: "Why 100% reliability is the wrong target" },
        detail: {
          fa: "کاربر تفاوت ۹۹٫۹۹٪ با ۱۰۰٪ را روی شبکهٔ موبایل احساس نمی‌کند، اما هزینهٔ نزدیک‌شدن به ۱۰۰٪ به‌صورت نمایی بالا می‌رود و سرعت نوآوری تیم را فلج می‌کند.",
          en: "Users rarely perceive the gap between 99.99% and 100% over imperfect networks, yet chasing 100% multiplies engineering cost and halts feature velocity.",
        },
      },
      {
        title: { fa: "هشداردهی بر اساس Burn Rate نه صرفاً CPU", en: "Alerting on error-budget burn rate" },
        detail: {
          fa: "به‌جای بیدارکردن آنکال برای CPU 85% که روی کاربر اثری نداشته، وقتی سرعت مصرف بودجهٔ خطا (Burn Rate) تهدیدکنندهٔ SLO باشد هشدار فعال می‌شود.",
          en: "Page on-call engineers on fast SLO burn rates impacting users rather than noisy infrastructure thresholds like raw CPU spikes.",
        },
      },
    ],
    followUps: [
      { fa: "OpenTelemetry چه نقشی در یکپارچه‌سازی Logs، Metrics و Traces دارد؟", en: "How does OpenTelemetry unify logs, metrics, and distributed traces?" },
      { fa: "تفاوت MTTR و MTBF چیست و SRE بیشتر روی کدام تمرکز می‌کند؟", en: "How do MTTR and MTBF differ, and why does modern SRE emphasize MTTR?" },
    ],
    visual: "load-balance",
    source: "Google SRE Book / bregman-arie/devops-sre-interviews",
    sources: ["https://sre.google/sre-book/service-level-objectives/"],
  },
  {
    id: "cicd-github-actions-security-caching",
    question: {
      fa: "چطور یک پایپلاین CI/CD (مثل GitHub Actions) را هم سریع و هم امن طراحی می‌کنید؟",
      en: "How do you design a CI/CD pipeline (e.g. GitHub Actions) to be both fast and secure?",
    },
    difficulty: "mid",
    tags: ["cicd", "github-actions", "devops", "security"],
    quickAnswer: {
      fa: "برای سرعت: کش‌کردن وابستگی‌ها و لایه‌های داکر، اجرای موازی تست‌ها (Matrix/Sharding) و اجرای هدفمند روی فایل‌های تغییریافته. برای امنیت: دسترسی حداقلی `permissions` روی `GITHUB_TOKEN`، قفل‌کردن اکشن‌های شخص ثالث با Commit SHA، استفاده از OIDC به‌جای کلیدهای ثابت ابر، و جداسازی محیط‌های Production با تایید دستی.",
      en: "For speed: cache dependencies and Docker BuildKit layers, shard/parallelize test suites, and cancel superseded PR runs. For security: set least-privilege `GITHUB_TOKEN` permissions, pin third-party actions to full commit SHAs, authenticate to cloud providers via OIDC instead of static secrets, and gate production deploys with environment approvals.",
    },
    steps: [
      {
        title: { fa: "حذف گلوگاه زمان بیلد", en: "Eliminating slow feedback loops" },
        detail: {
          fa: "مراحل سریع (Lint و Typecheck) باید در چند ثانیه خطا را برگردانند (Fail Fast) و تست‌های سنگین به‌صورت موازی روی چند Runner تقسیم شوند.",
          en: "Fail fast on lint/typecheck in seconds, reuse build artifacts across stages instead of rebuilding, and shard E2E tests in parallel.",
        },
      },
      {
        title: { fa: "دفاع در برابر حملات Fork PR", en: "Protecting secrets from untrusted PRs" },
        detail: {
          fa: "هرگز از `pull_request_target` با checkout کردن کد فورک‌شده استفاده نکنید؛ این کار اسرار ریپو را در اختیار کد تاییدنشده قرار می‌دهد.",
          en: "Avoid checking out untrusted fork code inside `pull_request_target`, which exposes repository secrets to unreviewed commits.",
        },
      },
    ],
    followUps: [
      { fa: "استراتژی استقرار Canary با Blue-Green چه تفاوتی دارد؟", en: "When do you choose Canary deployments over Blue-Green deployments?" },
      { fa: "GitOps (مثل Argo CD) چه مزیتی نسبت به اسکریپت‌های Push-based دارد؟", en: "What advantages does pull-based GitOps (Argo CD) have over push-based deploy scripts?" },
    ],
    visual: "ci-cd-pipeline",
    source: "NotHarshhaa/DevOps-Interview-Questions / GitHub Docs",
    sources: ["https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions"],
  },
  {
    id: "cloud-gcp-vs-aws-networking-vpc",
    question: {
      fa: "در طراحی شبکهٔ ابری (VPC در AWS/GCP) تفاوت Subnet عمومی و خصوصی چیست و سرویس‌های بک‌اند چرا نباید IP عمومی داشته باشند؟",
      en: "In cloud VPC design (AWS/GCP), how do public and private subnets differ, and why keep backend/DB nodes off public IPs?",
    },
    difficulty: "junior",
    tags: ["gcp", "aws", "networking", "vpc", "cloud"],
    quickAnswer: {
      fa: "Subnet عمومی مسیر مستقیم به Internet Gateway دارد و فقط Load Balancer یا Bastion در آن قرار می‌گیرد. Subnet خصوصی دسترسی مستقیم از اینترنت ندارد؛ سرورهای اپلیکیشن و دیتابیس در آن می‌مانند و برای دریافت آپدیت از طریق NAT Gateway به بیرون وصل می‌شوند تا سطح حمله به حداقل برسد.",
      en: "A public subnet routes directly to an Internet Gateway and hosts only ingress entry points like Load Balancers. Private subnets have no inbound public route—app servers and databases live there and reach outbound updates through a NAT Gateway (or Private Service Access), drastically reducing attack surface.",
    },
    steps: [
      {
        title: { fa: "معماری سه‌لایه در VPC", en: "Three-tier VPC isolation" },
        detail: {
          fa: "لایهٔ بیرونی (Load Balancer/CDN)، لایهٔ میانی (سرویس‌ها در ساب‌نت خصوصی) و لایهٔ داده (دیتابیس در ساب‌نت ایزوله بدون هیچ مسیر اینترنتی).",
          en: "Public tier (LB/CDN), private app tier (compute behind NAT), and isolated data tier (databases reachable only from app security groups).",
        },
      },
      {
        title: { fa: "تفاوت کلیدی VPC در GCP و AWS", en: "GCP global VPC vs AWS regional VPC" },
        detail: {
          fa: "در AWS هر VPC محدود به یک Region است و اتصال بین Regionها نیاز به VPC Peering/Transit Gateway دارد، اما در GCP یک VPC به‌صورت سراسری (Global) است و Subnetها منطقه‌ای‌اند.",
          en: "AWS VPCs are regional (requiring peering/Transit Gateway across regions), whereas GCP VPCs are global with regional subnets.",
        },
      },
    ],
    followUps: [
      { fa: "تفاوت Security Group و Network ACL چیست؟", en: "How do stateful Security Groups differ from stateless Network ACLs?" },
      { fa: "چطور بدون سرور Bastion به ماشین‌های خصوصی وصل می‌شوید؟", en: "How can engineers securely access private instances without exposing a public SSH bastion?" },
    ],
    visual: "load-balance",
    source: "bregman-arie/devops-exercises / Google Cloud & AWS Architecture Center",
    sources: ["https://cloud.google.com/vpc/docs/overview"],
  },
];
