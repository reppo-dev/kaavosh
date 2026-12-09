import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: System Design & Distributed Architecture.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const systemDesignPath: LearningPath = {
  slug: "system-design",
  icon: "route",
  accent: "sky",
  title: { fa: "طراحی سیستم و معماری توزیع‌شده", en: "System Design & Architecture" },
  tagline: {
    fa: "سیستم‌هایی طراحی کنید که از هزار تا صد میلیون کاربر بدون فروپاشی مقیاس بگیرند",
    en: "Architect distributed systems that scale cleanly from thousands to millions of users",
  },
  description: {
    fa: "مهم‌ترین مهارت برای تبدیل‌شدن به مهندس ارشد (Senior/Staff) و قبولی در راند طراحی سیستم شرکت‌های بزرگ. از تخمین ظرفیت و شبکه شروع می‌کنید، کش و شاردینگ دیتابیس، صف پیام و الگوهای تاب‌آوری را یاد می‌گیرید و ده‌ها مسئلهٔ واقعی طراحی را تمرین می‌کنید.",
    en: "The defining skill for Senior and Staff engineering interviews. Master capacity estimation and load balancing, caching and database sharding, async queues and resilience patterns, and walk through real-world architecture case studies.",
  },
  level: "intermediate",
  totalDuration: { fa: "حدود ۴ تا ۶ ماه", en: "About 4–6 months" },
  roles: [
    { fa: "مهندس نرم‌افزار ارشد (Senior)", en: "Senior Software Engineer" },
    { fa: "مهندس استاف / معمار نرم‌افزار", en: "Staff Engineer / Solutions Architect" },
    { fa: "مهندس سیستم‌های توزیع‌شده", en: "Distributed Systems Engineer" },
  ],
  stages: [
    {
      id: "sd-networking-lb-cdn",
      title: { fa: "تخمین ظرفیت، DNS، CDN و توزیع بار", en: "Capacity estimation, CDN & Load Balancing" },
      duration: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" },
      summary: {
        fa: "یاد می‌گیرید چطور ابهام‌های یک مسئلهٔ طراحی را بپرسید، ترافیک QPS و پهنای باند را سرانگشتی برآورد کنید و با CDN، L4/L7 Load Balancer و سرویس‌های Stateless نقطهٔ شکست واحد را حذف کنید.",
        en: "Clarify requirements, estimate QPS and storage back-of-the-envelope, and eliminate single points of failure with CDNs, L4/L7 load balancers, and stateless app tiers.",
      },
      topics: ["QPS Estimation", "DNS", "CDN", "L4 / L7 LB", "Stateless Tier"],
      skills: [
        { fa: "نیازمندی‌های کارکردی و غیرکارکردی (Latency، Availability، Consistency) را شفاف کنید", en: "Scope functional and non-functional SLAs before drawing boxes" },
        { fa: "تفاوت Load Balancer لایه ۴ و ۷ و Health Check را به‌کار ببرید", en: "Choose between L4 and L7 load balancing and configure health checks" },
        { fa: "ترافیک استاتیک و لبه را با CDN از سرورهای اصلی بردارید", en: "Offload read-heavy static and edge traffic using a CDN" },
      ],
      resources: [
        { title: { fa: "System Design Primer (گیت‌هاب)", en: "donnemartin/system-design-primer" }, url: "https://github.com/donnemartin/system-design-primer", type: "docs" },
        { title: { fa: "roadmap.sh طراحی سیستم", en: "roadmap.sh System Design" }, url: "https://roadmap.sh/system-design", type: "roadmap" },
        { title: { fa: "Cloudflare — توزیع بار چیست", en: "Cloudflare — Load Balancing" }, url: "https://www.cloudflare.com/learning/performance/what-is-load-balancing/", type: "docs" },
      ],
      visual: "load-balance",
    },
    {
      id: "sd-caching-consistency",
      title: { fa: "کش چندلایه، ابطال کش و نرخ‌گذاری", en: "Multi-layer caching & Rate Limiting" },
      duration: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" },
      summary: {
        fa: "الگوهای Cache-Aside، Write-Through و Write-Behind، پیشگیری از Cache Stampede و Hot Keys، و طراحی Rate Limiter توزیع‌شده با Redis.",
        en: "Master Cache-Aside, Write-Through/Back, preventing Cache Stampedes and Hot Keys, and designing distributed Redis Rate Limiters.",
      },
      topics: ["Redis", "Cache-Aside", "Cache Stampede", "Rate Limiting", "Consistent Hashing"],
      skills: [
        { fa: "استراتژی کش مناسب و TTL/Invalidation بدون دادهٔ کهنه انتخاب کنید", en: "Select the right caching pattern and invalidation strategy" },
        { fa: "از سقوط دیتابیس هنگام انقضای هم‌زمان کش (Thundering Herd) جلوگیری کنید", en: "Prevent thundering-herd DB collapses with request coalescing and jitter" },
        { fa: "الگوریتم‌های Token Bucket و Sliding Window را در سطح توزیع‌شده طراحی کنید", en: "Architect Token Bucket and Sliding Window rate limiters" },
      ],
      resources: [
        { title: { fa: "مستندات Rate Limiting در Redis", en: "Redis — Rate Limiting Guide" }, url: "https://redis.io/glossary/rate-limiting/", type: "docs" },
        { title: { fa: "AWS Builders' Library — کشینگ", en: "AWS Builders' Library — Caching" }, url: "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/", type: "docs" },
        { title: { fa: "منابع طراحی سیستم ashishps1", en: "Awesome System Design Resources" }, url: "https://github.com/ashishps1/awesome-system-design-resources", type: "docs" },
      ],
      visual: "cache-flow",
    },
    {
      id: "sd-data-scaling-sharding-cap",
      title: { fa: "مقیاس‌دهی دیتابیس: Replication، Sharding و CAP", en: "Scaling data: Replication, Sharding & CAP" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "چه زمانی Read Replica کافی است و چه زمانی Sharding لازم می‌شود؟ انتخاب کلید شارد، Consistent Hashing، قضیهٔ CAP/PACELC و مقایسهٔ SQL و NoSQL.",
        en: "Know when Read Replicas suffice vs when Sharding is needed; master shard keys, Consistent Hashing, CAP/PACELC tradeoffs, and SQL vs NoSQL choices.",
      },
      topics: ["Read Replicas", "Sharding", "CAP / PACELC", "Consistent Hashing", "SQL vs NoSQL"],
      skills: [
        { fa: "کلید شارد بدون ایجاد Hot Partition انتخاب کنید", en: "Pick shard keys that distribute load evenly without hot spots" },
        { fa: "تفاوت Replication همزمان و ناهمزمان و Replication Lag را تحلیل کنید", en: "Handle async replication lag and read-your-own-writes consistency" },
        { fa: "بین دیتابیس رابطه‌ای، ستونی، سندی و کلید-مقدار انتخاب آگاهانه کنید", en: "Match workload access patterns to relational, document, KV, or columnar DBs" },
      ],
      resources: [
        { title: { fa: "کتاب Designing Data-Intensive Applications", en: "Designing Data-Intensive Applications (DDIA)" }, url: "https://dataintensive.net/", type: "book" },
        { title: { fa: "معماری سیستم‌های توزیع‌شده مارتین فاولر", en: "Martin Fowler — Architecture Guides" }, url: "https://martinfowler.com/architecture/", type: "docs" },
        { title: { fa: "System Design Primer — پایگاه‌داده", en: "System Design Primer — Databases" }, url: "https://github.com/donnemartin/system-design-primer", type: "docs" },
      ],
      visual: "sql-query",
    },
    {
      id: "sd-async-messaging-resilience",
      title: { fa: "معماری رویدادمحور، صف پیام و تاب‌آوری", en: "Event-driven queues & fault resilience" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "جداکردن سرویس‌ها با Kafka و RabbitMQ، الگوی Outbox و Idempotency، Circuit Breaker، Bulkhead، Backpressure و جلوگیری از خطای آبشاری.",
        en: "Decouple services with Kafka/RabbitMQ, enforce Transactional Outbox and Idempotency, and stop cascading failures with Circuit Breakers, Bulkheads, and Backpressure.",
      },
      topics: ["Kafka", "Outbox Pattern", "Idempotency", "Circuit Breaker", "Saga"],
      skills: [
        { fa: "عملیات پرداخت و رویدادها را با Idempotency ایمن کنید", en: "Guarantee safe retries with idempotency keys and outbox tables" },
        { fa: "با Circuit Breaker و Exponential Backoff + Jitter از Retry Storm جلوگیری کنید", en: "Stop retry storms using circuit breakers and jittered backoff" },
        { fa: "تراکنش چندسرویسی را با الگوی Saga مدیریت کنید", en: "Coordinate multi-service workflows cleanly via Sagas" },
      ],
      resources: [
        { title: { fa: "الگوهای Microservices.io", en: "Microservices.io Pattern Catalog" }, url: "https://microservices.io/patterns/", type: "docs" },
        { title: { fa: "بلاگ Stripe دربارهٔ Idempotency", en: "Stripe Engineering — Idempotency" }, url: "https://stripe.com/blog/idempotency", type: "docs" },
        { title: { fa: "AWS Builders' Library — Timeouts & Retries", en: "AWS Builders' Library — Retries & Backoff" }, url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/", type: "docs" },
      ],
      visual: "message-queue",
    },
    {
      id: "sd-real-world-case-studies",
      title: { fa: "تمرین سناریوهای واقعی مصاحبهٔ طراحی", en: "Real-world system design case studies" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "طراحی گام‌به‌گام سیستم‌های مشهور با بررسی Trade-offها: کوتاه‌کننده لینک، فید شبکه اجتماعی (Fan-out)، پیام‌رسان بی‌درنگ، سیستم پرداخت و موتور جست‌وجو.",
        en: "Practice end-to-end designs with explicit trade-offs: URL shortener, social feed fan-out, real-time WhatsApp chat, payment ledger, and web crawler.",
      },
      topics: ["URL Shortener", "Social Feed", "Chat System", "Payment Ledger", "Trade-offs"],
      skills: [
        { fa: "در ۴۵ دقیقه یک معماری کامل با دیاگرام، API، دیتابیس و گلوگاه‌ها ارائه دهید", en: "Deliver a crisp 45-minute architecture covering APIs, schemas, and bottlenecks" },
        { fa: "برای هر تصمیم طراحی حداقل یک جایگزین و Trade-off آن را بیان کنید", en: "Articulate clear trade-offs and alternatives for every architectural choice" },
        { fa: "تأثیر قطعی هر جزء سیستم را پیش‌بینی و راه‌حل بازیابی آن را طراحی کنید", en: "Reason through failure modes, multi-region failover, and observability" },
      ],
      resources: [
        { title: { fa: "System Design Primer — مسائل حل‌شده", en: "System Design Primer — Solved Problems" }, url: "https://github.com/donnemartin/system-design-primer", type: "docs" },
        { title: { fa: "منابع جامع طراحی سیستم", en: "Awesome System Design Resources" }, url: "https://github.com/ashishps1/awesome-system-design-resources", type: "docs" },
        { title: { fa: "کتاب راهنمای مصاحبه فنی", en: "Tech Interview Handbook" }, url: "https://www.techinterviewhandbook.org/system-design/", type: "docs" },
      ],
      visual: "load-balance",
    },
  ],
};
