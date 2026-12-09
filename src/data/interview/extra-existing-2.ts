import type { InterviewQuestion } from "../schema";

/**
 * DATA FILE — Curated bilingual interview expansions for Backend, AI/ML,
 * System Design, and Mobile. Fills verified gaps (PostgreSQL MVCC/Locking,
 * GraphQL vs gRPC vs REST, Kafka vs RabbitMQ, Python/FastAPI, Classical ML,
 * AI Agents/Tool-use, real-world System Design scenarios, Mobile Offline-first
 * & Security) with zero duplication.
 * Consumed by: src/data/interview/index.ts
 */

export const extraBackendQuestions: InterviewQuestion[] = [
  {
    id: "postgresql-mvcc-transactions-isolation",
    question: {
      fa: "مکانیزم MVCC در PostgreSQL چطور کار می‌کند و سطوح ایزوله‌سازی تراکنش‌ها چه ناهنجاری‌هایی را می‌بندند؟",
      en: "How does PostgreSQL MVCC work, and what anomalies do SQL transaction isolation levels prevent?",
    },
    difficulty: "senior",
    tags: ["postgresql", "databases", "acid", "transactions"],
    quickAnswer: {
      fa: "در MVCC (کنترل هم‌زمانی چندنسخه‌ای) هر تغییر روی سطر به‌جای بازنویسی درجا، نسخهٔ جدیدی از سطر می‌سازد تا خواننده‌ها هیچ‌وقت نویسنده‌ها را بلاک نکنند و برعکس. سطوح ایزوله‌سازی از Read Committed (پیش‌فرض Postgres) تا Repeatable Read و Serializable به‌ترتیب از Dirty Read، Non-Repeatable Read، Phantom Read و Write Skew جلوگیری می‌کنند.",
      en: "MVCC (Multi-Version Concurrency Control) writes new row versions instead of overwriting in place, so readers never block writers and writers never block readers. Isolation levels—Read Committed (Postgres default), Repeatable Read, and Serializable—progressively prevent dirty reads, non-repeatable reads, phantom reads, and write skew.",
    },
    steps: [
      {
        title: { fa: "چرا خواننده و نویسنده یکدیگر را قفل نمی‌کنند؟", en: "Non-blocking reads via row snapshots" },
        detail: {
          fa: "هر تراکنش یک Snapshot ثابت از نسخه‌های معتبر (`xmin`/`xmax`) می‌بیند؛ بنابراین کوئری گزارش‌گیری سنگین مانع ثبت سفارش‌های جدید نمی‌شود.",
          en: "Each transaction sees a consistent snapshot via tuple transaction IDs (`xmin`/`xmax`), letting analytics queries run without blocking live writes.",
        },
      },
      {
        title: { fa: "هزینهٔ MVCC: نیاز به VACUUM", en: "The trade-off: dead tuples and autovacuum" },
        detail: {
          fa: "نسخه‌های قدیمی سطرها (Dead Tuples) فضا اشغال می‌کنند تا فرآیند `autovacuum` آن‌ها را پاکسازی کرده و از خطر Transaction ID Wraparound جلوگیری کند.",
          en: "Old row versions become dead tuples that bloat tables until `autovacuum` reclaims space and prevents transaction ID wraparound.",
        },
      },
      {
        title: { fa: "انتخاب درست در تراکنش‌های مالی", en: "Choosing isolation for money/inventory" },
        detail: {
          fa: "برای کسر موجودی یا انتقال وجه، یا از `SELECT ... FOR UPDATE` (قفل بدبینانه) یا از بررسی نسخه (Optimistic Locking) و یا سطح `Serializable` با مکانیزم Retry استفاده کنید.",
          en: "For balances or inventory, guard against lost updates and write skew with `SELECT ... FOR UPDATE`, optimistic version checks, or `Serializable` with retry logic.",
        },
      },
    ],
    followUps: [
      { fa: "پدیدهٔ Write Skew چیست و با یک مثال عملی توضیح دهید.", en: "What is Write Skew? Give a concrete real-world example." },
      { fa: "تفاوت قفل بدبینانه (Pessimistic) و خوش‌بینانه (Optimistic) چیست؟", en: "When should you use pessimistic locking vs optimistic concurrency control?" },
    ],
    visual: "sql-query",
    source: "PostgreSQL Official Docs / Designing Data-Intensive Applications",
    sources: ["https://www.postgresql.org/docs/current/mvcc.html"],
  },
  {
    id: "rest-vs-graphql-vs-grpc",
    question: {
      fa: "REST، GraphQL و gRPC چه تفاوت‌هایی دارند و هرکدام در چه بخشی از معماری بهترین انتخاب است؟",
      en: "How do REST, GraphQL, and gRPC compare, and where does each fit best in a modern architecture?",
    },
    difficulty: "mid",
    tags: ["api-design", "graphql", "grpc", "rest"],
    quickAnswer: {
      fa: "REST ساده، کش‌پذیر با HTTP و عالی برای APIهای عمومی است. GraphQL به کلاینت‌ها (وب/موبایل) اجازه می‌دهد دقیقاً فیلدهای موردنیاز را در یک درخواست بگیرند و مشکل Over/Under-fetching را حل می‌کند. gRPC با HTTP/2 و باینری Protobuf بسیار سریع و تایپ‌محور است و برای ارتباط داخلی بین میکروسرویس‌ها و استریمینگ ایده‌آل است.",
      en: "REST excels for public APIs thanks to universal HTTP semantics and CDN caching. GraphQL empowers web/mobile clients to query exact data graphs without over- or under-fetching. gRPC uses HTTP/2 and binary Protocol Buffers for low-latency, strongly typed service-to-service communication and bidirectional streaming.",
    },
    steps: [
      {
        title: { fa: "نقطهٔ ضعف هرکدام را بدانید", en: "Know each paradigm's trade-off" },
        detail: {
          fa: "GraphQL کش‌کردن HTTP را سخت‌تر می‌کند و در برابر کوئری‌های عمیق و مشکل N+1 (نیازمند DataLoader) حساس است؛ gRPC به‌طور مستقیم در مرورگر بدون gRPC-Web خوانا نیست.",
          en: "GraphQL complicates HTTP caching and requires DataLoader/query-depth limits against N+1 and DoS; gRPC isn't human-readable on the wire and needs a proxy for browsers.",
        },
      },
      {
        title: { fa: "ترکیب رایج در شرکت‌های بزرگ", en: "How production systems combine them" },
        detail: {
          fa: "بیرون از سیستم (BFF برای اپ‌ها) از REST یا GraphQL استفاده می‌شود و پشت دروازه (بین میکروسرویس‌ها) از gRPC.",
          en: "Expose REST or GraphQL at the edge/BFF for external clients, and run gRPC internally between microservices.",
        },
      },
    ],
    followUps: [
      { fa: "DataLoader در GraphQL چطور مشکل N+1 را حل می‌کند؟", en: "How does DataLoader batch and cache requests to solve GraphQL N+1 queries?" },
      { fa: "Backward Compatibility در قراردادهای Protobuf چگونه حفظ می‌شود؟", en: "How do you evolve Protobuf schemas without breaking existing gRPC clients?" },
    ],
    visual: "http-request",
    source: "gRPC Docs / GraphQL Spec / MDN",
    sources: ["https://grpc.io/docs/what-is-grpc/introduction/"],
  },
  {
    id: "kafka-vs-rabbitmq-broker-choice",
    question: {
      fa: "چه زمانی Apache Kafka را انتخاب می‌کنید و چه زمانی RabbitMQ (یا SQS) انتخاب بهتری است؟",
      en: "When should you choose Apache Kafka over RabbitMQ (or Amazon SQS), and vice versa?",
    },
    difficulty: "senior",
    tags: ["kafka", "rabbitmq", "message-queue", "backend"],
    quickAnswer: {
      fa: "RabbitMQ یک صف پیام سنتی (Smart Broker) است: پیام پس از پردازش و تایید (ACK) حذف می‌شود و برای صف کارهای پس‌زمینه، مسیریابی پیچیده و پردازش هر پیام یک‌بار عالی است. Kafka یک لاگ توزیع‌شدهٔ ماندگار (Append-only Event Log) است: پیام‌ها نگه داشته می‌شوند تا چند گروه مصرف‌کننده مستقل آن‌ها را با سرعت بالا بخوانند یا دوباره Replay کنند.",
      en: "RabbitMQ is a traditional message broker (smart broker, dumb consumer) that deletes messages upon ACK—ideal for background job queues, complex routing, and per-message retries. Kafka is a durable distributed commit log—ideal for high-throughput event streaming, multiple independent consumer groups, and replaying historical events.",
    },
    steps: [
      {
        title: { fa: "مدل تحویل و ماندگاری پیام", en: "Retention and replayability" },
        detail: {
          fa: "در Kafka اگر سرویس تحلیل داده یک هفته بعد اضافه شود، می‌تواند از ابتدای لاگ (Offset 0) تمام رویدادها را بخواند؛ در RabbitMQ پیام مصرف‌شده دیگر وجود ندارد.",
          en: "In Kafka, a brand-new analytics consumer can read historical events from offset 0; in RabbitMQ, acknowledged messages are gone.",
        },
      },
      {
        title: { fa: "ترتیب پیام‌ها و مقیاس‌پذیری", en: "Ordering guarantees and partitioning" },
        detail: {
          fa: "Kafka ترتیب را درون هر Partition تضمین می‌کند (مثلاً با کلید `user_id`) و هم‌زمانی حداکثر برابر تعداد Partitionهاست.",
          en: "Kafka guarantees strict order within a single partition (keyed by entity ID), with max consumer parallelism equal to the partition count.",
        },
      },
      {
        title: { fa: "الگوی Transactional Outbox", en: "Preventing dual-write inconsistency" },
        detail: {
          fa: "برای اینکه ذخیره در دیتابیس و ارسال به صف پیام ناهماهنگ نشوند، رویداد را در همان تراکنش دیتابیس در جدول `outbox` بنویسید و یک Worker آن را منتشر کند.",
          en: "Avoid dual-write bugs by writing domain changes and an `outbox` event row in one DB transaction, then publishing asynchronously.",
        },
      },
    ],
    followUps: [
      { fa: "صف Dead-Letter Queue (DLQ) چیست و چه زمانی پیام وارد آن می‌شود؟", en: "What is a Dead-Letter Queue (DLQ) and how should you monitor it?" },
      { fa: "چطور مصرف‌کننده را در برابر دریافت تکراری پیام (At-least-once) ایمن می‌کنید؟", en: "How do you make consumers idempotent under at-least-once delivery?" },
    ],
    visual: "message-queue",
    source: "Apache Kafka Docs / RabbitMQ Docs",
    sources: ["https://kafka.apache.org/documentation/#introduction"],
  },
  {
    id: "python-fastapi-async-gil-workers",
    question: {
      fa: "در پایتون و FastAPI چه زمانی از `async def` و چه زمانی از `def` معمولی استفاده می‌کنید و نقش GIL چیست؟",
      en: "In Python and FastAPI, when should you use `async def` vs regular `def`, and how does the GIL affect concurrency?",
    },
    difficulty: "mid",
    tags: ["python", "fastapi", "concurrency", "backend"],
    quickAnswer: {
      fa: "توابع `async def` روی Event Loop واحد اجرا می‌شوند و برای کارهای I/O-bound (با درایورهای async مثل `httpx` و `asyncpg`) عالی‌اند؛ اما اگر داخل `async def` کد بلاک‌کننده (مثل `requests` یا پردازش سنگین CPU) بگذارید کل سرور قفل می‌شود. توابع `def` معمولی در FastAPI داخل Threadpool اجرا می‌شوند و برای کارهای CPU-bound باید از چند Worker پردازه (Uvicorn/Gunicorn) یا صف کار (Celery) استفاده کرد تا محدودیت GIL دور زده شود.",
      en: "`async def` endpoints run directly on the single event loop—great for non-blocking I/O (`httpx`, `asyncpg`), but calling blocking code inside them stalls every concurrent request. Plain `def` endpoints run in a worker threadpool. For CPU-bound workloads, run multiple OS processes (Gunicorn/Uvicorn workers) or offload to Celery to bypass the GIL.",
    },
    steps: [
      {
        title: { fa: "تلهٔ معروف بلاک‌کردن Event Loop", en: "The blocking-inside-async trap" },
        detail: {
          fa: "نوشتن `time.sleep(5)` یا کتابخانهٔ دیتابیس sync درون `async def` باعث می‌شود هیچ درخواست دیگری تا ۵ ثانیه پاسخ نگیرد.",
          en: "Calling `time.sleep()` or synchronous DB drivers inside `async def` freezes the entire event loop for all connected clients.",
        },
      },
      {
        title: { fa: "مقیاس‌دهی واقعی در تولید", en: "Production process architecture" },
        detail: {
          fa: "معمولاً به‌تعداد هسته‌های CPU پردازهٔ Uvicorn بالا می‌آورند و کارهای سنگین (مثل تولید گزارش یا مدل ML) را به صف پس‌زمینه می‌سپارند.",
          en: "Run one worker process per CPU core behind a reverse proxy, and push heavy CPU jobs to dedicated background workers.",
        },
      },
    ],
    followUps: [
      { fa: "اعتبارسنجی داده با Pydantic در FastAPI چه مزیت عملکردی و مستندسازی دارد؟", en: "How does Pydantic power both request validation and OpenAPI docs in FastAPI?" },
      { fa: "تغییر وضعیت GIL در نسخه‌های جدید پایتون (Free-threaded Python 3.13+) چیست؟", en: "What changes with free-threaded (no-GIL) builds in modern Python?" },
    ],
    visual: "event-loop",
    source: "FastAPI Official Docs / Python Docs",
    sources: ["https://fastapi.tiangolo.com/async/"],
  },
];

export const extraAiMlQuestions: InterviewQuestion[] = [
  {
    id: "classical-ml-precision-recall-f1-roc",
    question: {
      fa: "در مسائل طبقه‌بندی با دادهٔ نامتوازن (مثل تشخیص تقلب بانکی) چرا Accuracy گمراه‌کننده است و چه متریکی انتخاب می‌کنید؟",
      en: "Why is Accuracy misleading on imbalanced classification datasets (like fraud detection), and which metrics should you use instead?",
    },
    difficulty: "junior",
    tags: ["machine-learning", "metrics", "data-science", "classification"],
    quickAnswer: {
      fa: "اگر فقط ۰٫۱٪ تراکنش‌ها تقلبی باشند، مدلی که همه را «سالم» پیش‌بینی کند ۹۹٫۹٪ Accuracy دارد ولی کاملاً بی‌فایده است! در داده‌های نامتوازن باید به Precision (دقت هشدارها)، Recall (درصد تقلب‌های شکارشده)، F1-Score و منحنی PR-AUC تکیه کرد و آستانهٔ تصمیم (Threshold) را بر اساس هزینهٔ واقعی کسب‌وکار تنظیم نمود.",
      en: "If only 0.1% of transactions are fraudulent, a naive model predicting 'legitimate' every time gets 99.9% accuracy while catching zero fraud. Use Precision, Recall, F1-Score, and PR-AUC (Precision-Recall AUC), then tune the decision threshold to match the business cost of false positives vs false negatives.",
    },
    steps: [
      {
        title: { fa: "Precision در برابر Recall", en: "Precision vs Recall trade-off" },
        detail: {
          fa: "در تشخیص سرطان یا تقلب، ازدست‌دادن مورد واقعی (False Negative) بسیار پرهزینه است پس Recall اولویت دارد؛ در فیلتر اسپم ایمیل، حذف ایمیل مهم (False Positive) بدتر است پس Precision حیاتی‌تر است.",
          en: "Medical screening and fraud prioritize high Recall (don't miss positives); spam filters prioritize high Precision (don't block real emails).",
        },
      },
      {
        title: { fa: "چرا PR-AUC بهتر از ROC-AUC برای دادهٔ خیلی نامتوازن است؟", en: "Why PR-AUC beats ROC-AUC on severe imbalance" },
        detail: {
          fa: "در ROC-AUC تعداد زیاد True Negativeها نرخ خطای مثبت کاذب (FPR) را کوچک نشان می‌دهد، اما PR-AUC مستقیماً روی کیفیت کلاس اقلیت متمرکز است.",
          en: "Huge numbers of True Negatives can make ROC-AUC look optimistically high, whereas PR-AUC focuses directly on minority-class performance.",
        },
      },
    ],
    followUps: [
      { fa: "تکنیک‌های مقابله با عدم توازن داده (Class Weights، SMOTE، Threshold Tuning) چه تفاوتی دارند؟", en: "Compare class weighting, SMOTE oversampling, and threshold tuning for imbalanced data." },
      { fa: "نشت داده (Data Leakage) هنگام نرمال‌سازی قبل از تقسیم Train/Test چگونه رخ می‌دهد؟", en: "How does fitting a scaler before train/test split cause data leakage?" },
    ],
    visual: "ml-training",
    source: "alexeygrigorev/data-science-interviews / Scikit-learn Docs",
    sources: ["https://scikit-learn.org/stable/modules/model_evaluation.html"],
  },
  {
    id: "rag-chunking-hybrid-search-reranking",
    question: {
      fa: "یک سیستم RAG در محیط تولید پاسخ‌های نامرتبط می‌دهد؛ چطور کیفیت بازیابی (Retrieval) را مرحله‌به‌مرحله بهبود می‌دهید؟",
      en: "A production RAG pipeline returns irrelevant context—how do you systematically improve retrieval quality?",
    },
    difficulty: "senior",
    tags: ["rag", "llm", "vector-db", "search"],
    quickAnswer: {
      fa: "بیشتر خطاهای RAG از بازیابی ضعیف است نه خود LLM. بهبود شامل ۴ گام کلیدی است: ۱) تکه‌بندی معنایی اسناد (Chunking با هم‌پوشانی و متادیتا)، ۲) جست‌وجوی ترکیبی (Hybrid Search: ترکیب BM25 کلیدواژه‌ای + جست‌وجوی برداری برای اصطلاحات دقیق/کدها)، ۳) مرتب‌سازی مجدد با Cross-Encoder Reranker، و ۴) ارزیابی خودکار Recall@K و Faithfulness روی دیتاست طلایی.",
      en: "Most RAG failures are retrieval failures, not LLM failures. Improve systematically via: 1) structure-aware chunking with metadata headers, 2) Hybrid Search combining BM25 lexical matching with dense vector similarity, 3) a Cross-Encoder Reranker over top-50 candidates down to top-5, and 4) automated Recall@K and groundedness evals.",
    },
    steps: [
      {
        title: { fa: "چرا جست‌وجوی برداری به‌تنهایی کافی نیست؟", en: "Why dense vector search alone misses exact matches" },
        detail: {
          fa: "بردارها شباهت معنایی را خوب می‌فهمند اما روی کد خطا (مثل `ERR_4092`) یا نام محصول خاص ضعیف عمل می‌کنند؛ ترکیب BM25 + Vector با Reciprocal Rank Fusion (RRF) هر دو را پوشش می‌دهد.",
          en: "Dense embeddings struggle with exact SKUs, error codes, or acronyms; Hybrid Search (BM25 + vector merged via RRF) captures both semantics and exact tokens.",
        },
      },
      {
        title: { fa: "نقش Reranker در دقت نهایی", en: "Two-stage retrieval with a reranker" },
        detail: {
          fa: "در مرحلهٔ اول ۵۰ قطعهٔ کاندید سریع پیدا می‌شوند و سپس یک مدل Reranker پرسش و هر قطعه را هم‌زمان می‌خواند تا دقیق‌ترین ۵ قطعه وارد پرامپت شوند.",
          en: "Retrieve top-50 candidates fast with bi-encoders/BM25, then score query+passage pairs jointly with a cross-encoder reranker to feed only the best 5 chunks.",
        },
      },
    ],
    followUps: [
      { fa: "پدیدهٔ Lost in the Middle در پنجرهٔ متنی بلند LLM چیست؟", en: "What is the 'Lost in the Middle' phenomenon in long-context LLMs?" },
      { fa: "چطور کنترل دسترسی سطح سند (Document-level ACL) را در RAG پیاده می‌کنید؟", en: "How do you enforce per-user document permissions inside a vector database?" },
    ],
    visual: "rag-pipeline",
    source: "Devinterview-io/llms-interview-questions / Anthropic Contextual Retrieval",
    sources: ["https://www.anthropic.com/news/contextual-retrieval"],
  },
  {
    id: "ai-agents-tool-calling-guardrails",
    question: {
      fa: "معماری AI Agent (حلقه‌ی Tool Calling) چطور کار می‌کند و برای جلوگیری از حلقه‌های بی‌نهایت یا اقدامات خطرناک چه گاردریل‌هایی می‌گذارید؟",
      en: "How does an AI Agent tool-calling loop work, and what guardrails prevent infinite loops or unsafe actions?",
    },
    difficulty: "senior",
    tags: ["ai-agents", "mcp", "llmops", "security"],
    quickAnswer: {
      fa: "یک ایجنت در حلقهٔ «فکر → فراخوانی ابزار → مشاهدهٔ نتیجه» پیش می‌رود تا به پاسخ نهایی برسد. برای ایمنی و پایداری در تولید باید سقف تعداد گام و بودجهٔ توکن (`maxSteps`)، اعتبارسنجی اسکیما برای ورودی ابزارها، ایزوله‌سازی در Sandbox، تایید انسانی (Human-in-the-loop) پیش از عملیات مخرب (حذف/پرداخت) و دفاع در برابر Prompt Injection پیاده شود.",
      en: "An AI agent iterates through a Reason → Tool Call → Observation loop until completion. Production guardrails require hard step/token budgets (`maxSteps`), strict schema validation on tool arguments, sandboxed execution, human-in-the-loop approval for destructive/external writes, and prompt-injection defenses separating instructions from untrusted tool output.",
    },
    steps: [
      {
        title: { fa: "چه زمانی Workflow ساده بهتر از Agent خودمختار است؟", en: "Deterministic workflows vs autonomous agents" },
        detail: {
          fa: "اگر مراحل کار ثابت و قابل‌پیش‌بینی است، یک Workflow خطی با LLM ارزان‌تر، سریع‌تر و قابل‌اعتمادتر از یک Agent باز است.",
          en: "When task steps are predictable, deterministic workflows beat open-ended agents on latency, cost, and reliability.",
        },
      },
      {
        title: { fa: "خطر Indirect Prompt Injection از خروجی ابزار", en: "Indirect prompt injection via tool outputs" },
        detail: {
          fa: "صفحهٔ وب یا ایمیلی که ابزار می‌خواند می‌تواند دستور مخرب پنهان داشته باشد؛ پس ابزارها باید اصل حداقل دسترسی داشته باشند و عملیات حساس تایید کاربر بخواهند.",
          en: "Untrusted web pages or emails read by tools can inject hidden instructions—enforce least-privilege tool scopes and explicit user confirmation for writes.",
        },
      },
    ],
    followUps: [
      { fa: "پروتکل MCP (Model Context Protocol) چه مشکلی را در اتصال ایجنت‌ها به ابزارها حل می‌کند؟", en: "What standardization problem does MCP (Model Context Protocol) solve for AI tools?" },
      { fa: "چطور یک ایجنت چندگامه را در تست‌های خودکار ارزیابی (Eval) می‌کنید؟", en: "How do you write automated evaluations for multi-step AI agents?" },
    ],
    visual: "rag-pipeline",
    source: "Anthropic Building Effective Agents / Devinterview-io/llms-interview-questions",
    sources: ["https://www.anthropic.com/research/building-effective-agents"],
  },
  {
    id: "ml-bias-variance-regularization",
    question: {
      fa: "موازنهٔ بایاس و واریانس (Bias-Variance Tradeoff) چیست و منظم‌سازی L1 و L2 چطور آن را کنترل می‌کنند؟",
      en: "What is the Bias-Variance tradeoff, and how do L1 (Lasso) and L2 (Ridge) regularization control it?",
    },
    difficulty: "mid",
    tags: ["machine-learning", "regularization", "statistics"],
    quickAnswer: {
      fa: "بایاس بالا یعنی مدل بیش از حد ساده است و الگو را یاد نمی‌گیرد (Underfitting). واریانس بالا یعنی مدل نویز دادهٔ آموزش را حفظ کرده و روی دادهٔ جدید ضعیف است (Overfitting). منظم‌سازی با جریمه‌کردن وزن‌های بزرگ مدل را ساده‌تر می‌کند: L2 وزن‌ها را کوچک نگه می‌دارد و L1 وزن ویژگی‌های کم‌اهمیت را دقیقاً صفر کرده و انتخاب ویژگی انجام می‌دهد.",
      en: "High bias means an overly simple model misses true patterns (underfitting); high variance means an overly complex model memorizes training noise (overfitting). Regularization penalizes large weights: L2 (Ridge) shrinks weights smoothly toward zero, while L1 (Lasso) drives irrelevant feature weights to exact zero for automatic feature selection.",
    },
    steps: [
      {
        title: { fa: "تشخیص سریع از منحنی خطا", en: "Diagnosing from train vs validation loss" },
        detail: {
          fa: "خطای بالا روی هر دو Train و Val نشانهٔ بایاس بالاست (نیاز به مدل قوی‌تر یا ویژگی بهتر)؛ خطای پایین Train و خطای بالای Val نشانهٔ واریانس بالاست (نیاز به دادهٔ بیشتر، Regularization یا Dropout).",
          en: "High train + high val error = high bias (increase capacity/features); low train + high val error = high variance (add data, regularization, or early stopping).",
        },
      },
      {
        title: { fa: "چرا L1 صفر مطلق می‌سازد؟", en: "Why L1 produces sparse weights" },
        detail: {
          fa: "جریمهٔ قدرمطلق `|w|` شیب ثابت دارد و وزن‌های کوچک را تا صفر هل می‌دهد، در حالی که جریمهٔ مربعی `w²` در L2 نزدیک صفر شیب بسیار کوچکی دارد.",
          en: "The L1 penalty `|w|` has constant gradient pushing small weights to 0, whereas L2's `w²` gradient shrinks near zero without zeroing weights out.",
        },
      },
    ],
    followUps: [
      { fa: "در شبکه‌های عصبی، Dropout و Weight Decay (AdamW) چطور از بیش‌برازش جلوگیری می‌کنند؟", en: "How do Dropout and decoupled Weight Decay (AdamW) reduce overfitting in neural networks?" },
    ],
    visual: "ml-training",
    source: "youssefHosni/Data-Science-Interview-Questions-Answers",
    sources: ["https://scikit-learn.org/stable/modules/linear_model.html"],
  },
];

export const extraSystemDesignQuestions: InterviewQuestion[] = [
  {
    id: "design-distributed-rate-limiter",
    question: {
      fa: "یک سرویس Rate Limiter توزیع‌شده برای محافظت از API با میلیون‌ها درخواست در ثانیه طراحی کنید",
      en: "Design a distributed API Rate Limiter handling millions of requests per second",
    },
    difficulty: "senior",
    tags: ["system-design", "rate-limiting", "redis", "scalability"],
    quickAnswer: {
      fa: "Rate Limiter در لایهٔ API Gateway قرار می‌گیرد و از Redis (با اسکریپت Lua اتمیک برای جلوگیری از Race Condition) به‌عنوان شمارندهٔ مشترک استفاده می‌کند. الگوریتم Token Bucket یا Sliding Window Counter هم جهش‌های کوتاه (Burst) را مدیریت می‌کند و هم جلوی مشکل مرز پنجرهٔ ثابت را می‌گیرد.",
      en: "Place the Rate Limiter at the API Gateway backed by a shared Redis cluster executing atomic Lua scripts (avoiding read-modify-write races). Use Token Bucket (for controlled bursts) or Sliding Window Counter (for memory-efficient smooth limits), returning `429 Too Many Requests` with `Retry-After` headers.",
    },
    steps: [
      {
        title: { fa: "انتخاب الگوریتم مناسب", en: "Choosing the algorithm" },
        detail: {
          fa: "Fixed Window در مرز دقیقه اجازهٔ ۲ برابر ترافیک می‌دهد؛ Token Bucket برای APIهای عمومی عالی است و Sliding Window Counter دقت بالا با مصرف حافظهٔ کم دارد.",
          en: "Fixed Window suffers from boundary bursts; Token Bucket allows healthy short bursts while Sliding Window Counter smooths edge spikes cheaply.",
        },
      },
      {
        title: { fa: "رفع Race Condition در محیط توزیع‌شده", en: "Solving distributed race conditions" },
        detail: {
          fa: "خواندن مقدار از Redis و سپس افزایش آن در دو درخواست جدا باعث عبور ترافیک اضافه می‌شود؛ اجرای منطق در یک اسکریپت Lua داخل Redis عملیات را اتمیک می‌کند.",
          en: "Separate GET + INCR calls race under concurrency; running the check-and-increment in a single Redis Lua script makes it atomic.",
        },
      },
      {
        title: { fa: "استراتژی هنگام از کار افتادن Redis", en: "Fail-open vs fail-closed" },
        detail: {
          fa: "برای اکثر APIهای محصول، Fail-open (عبور ترافیک با محدودیت محلی در حافظهٔ Gateway) انتخاب می‌شود تا قطعی Redis کل سایت را نخواباند؛ اما در پرداخت/لاگین Fail-closed ایمن‌تر است.",
          en: "Prefer fail-open with local in-memory fallback for general APIs so a Redis outage doesn't take down the site; use fail-closed for sensitive auth/payment endpoints.",
        },
      },
    ],
    followUps: [
      { fa: "در استقرار چندمنطقه‌ای (Multi-region) چطور شمارندهٔ Rate Limiter را همگام می‌کنید؟", en: "How do you synchronize rate-limit counters across multiple geographic regions?" },
      { fa: "تفاوت کلیدبندی بر اساس IP با User ID / API Key چیست؟", en: "Why can IP-only rate limiting hurt users behind shared corporate NATs?" },
    ],
    visual: "cache-flow",
    source: "ashishps1/awesome-system-design-resources / System Design Interview",
    sources: ["https://redis.io/glossary/rate-limiting/"],
  },
  {
    id: "design-realtime-chat-whatsapp",
    question: {
      fa: "یک پیام‌رسان بی‌درنگ (مثل WhatsApp یا Slack) با پشتیبانی از چت گروهی، تیک خوانده‌شدن و وضعیت آنلاین طراحی کنید",
      en: "Design a real-time chat system (WhatsApp/Slack) supporting group chats, read receipts, and online presence",
    },
    difficulty: "senior",
    tags: ["system-design", "websocket", "messaging", "distributed-systems"],
    quickAnswer: {
      fa: "کلاینت‌ها اتصال دائمی WebSocket با سرورهای Chat Gateway برقرار می‌کنند و نگاشت `userId → gatewayServer` در Redis نگهداری می‌شود. پیام‌ها با شناسهٔ مرتب‌شوندهٔ زمانی (Snowflake/ULID) در دیتابیس ستونی/پارتیشن‌شده ذخیره شده و اگر گیرنده آفلاین باشد در صف پیام و Push Notification قرار می‌گیرند.",
      en: "Clients hold persistent WebSocket connections to stateful Chat Gateways; a Redis presence/routing store maps `userId → gatewayNode`. Messages receive time-sortable IDs (Snowflake/ULID), persist in a partitioned store (e.g. Cassandra/ScyllaDB or sharded Postgres), and route live via a broker or fall back to Push Notifications when offline.",
    },
    steps: [
      {
        title: { fa: "مسیریابی پیام بین دو کاربر آنلاین", en: "Routing live messages across gateways" },
        detail: {
          fa: "سرور A پیام را ذخیره می‌کند، از Redis می‌پرسد کاربر B به کدام Gateway وصل است، و از طریق Pub/Sub داخلی یا gRPC پیام را به Gateway کاربر B تحویل می‌دهد.",
          en: "Gateway A persists the message, looks up User B's active gateway in Redis, and forwards over internal pub/sub or direct RPC.",
        },
      },
      {
        title: { fa: "مقیاس چت گروهی و وضعیت آنلاین (Presence)", en: "Group fan-out and presence heartbeats" },
        detail: {
          fa: "در گروه‌های کوچک (تا چندصد نفر) fan-out به اعضای آنلاین سریع است؛ برای وضعیت آنلاین از Heartbeat با TTL (مثلاً ۳۰ ثانیه) استفاده می‌شود تا قطع ناگهانی اینترنت به‌درستی آفلاین شود.",
          en: "Small groups fan out to online members via a message broker; presence uses periodic client heartbeats refreshing a short Redis TTL.",
        },
      },
      {
        title: { fa: "ترتیب پیام‌ها و همگام‌سازی چند دستگاه", en: "Ordering and multi-device sync" },
        detail: {
          fa: "تکیه بر ساعت کلاینت خطاست؛ سرور شناسهٔ یکنواخت افزایشی به‌ازای هر مکالمه می‌دهد و هر دستگاه با `last_synced_message_id` پیام‌های جاافتاده را دریافت می‌کند.",
          en: "Never trust client clocks—assign monotonic server sequence IDs per conversation and sync each device from its `last_seen_id` cursor.",
        },
      },
    ],
    followUps: [
      { fa: "رمزنگاری سرتاسری (End-to-End Encryption) چه تغییری در جست‌وجوی سمت سرور و رسانه‌ها ایجاد می‌کند؟", en: "How does end-to-end encryption impact server-side search and media attachments?" },
    ],
    visual: "message-queue",
    source: "donnemartin/system-design-primer / ashishps1/awesome-system-design-resources",
    sources: ["https://github.com/donnemartin/system-design-primer"],
  },
  {
    id: "design-payment-system-idempotency-ledger",
    question: {
      fa: "یک سیستم پرداخت آنلاین طراحی کنید که حتی در صورت قطع شبکه و ارسال تکراری، هرگز دو بار از حساب کاربر پول کم نکند",
      en: "Design a payment system that guarantees exactly-once charging even across network timeouts and retries",
    },
    difficulty: "senior",
    tags: ["system-design", "payments", "idempotency", "databases"],
    quickAnswer: {
      fa: "ستون فقرات سیستم پرداخت سه اصل است: ۱) `Idempotency-Key` یکتا برای هر قصد پرداخت که با قید UNIQUE در دیتابیس ذخیره می‌شود تا درخواست تکراری همان نتیجهٔ قبلی را برگرداند، ۲) دفترکل ثبت دوطرفهٔ تغییرناپذیر (Append-only Double-Entry Ledger) که مجموع بدهکار و بستانکار همیشه صفر باشد، و ۳) آشتی‌دهی (Reconciliation) دوره‌ای با درگاه پرداخت.",
      en: "Reliable payment systems rely on three pillars: 1) client-generated `Idempotency-Key` backed by a DB unique constraint so retries return the original result, 2) an immutable append-only double-entry ledger where debits always equal credits, and 3) asynchronous reconciliation against external PSP settlement reports.",
    },
    steps: [
      {
        title: { fa: "کلید Idempotency برای امن‌کردن Retry", en: "Idempotency keys make retries safe" },
        detail: {
          fa: "اگر شبکه بعد از کسر پول قطع شود و کاربر دوباره دکمهٔ پرداخت را بزند، سرور همان `Idempotency-Key` را می‌بیند و بدون تماس مجدد با بانک، رسید اول را برمی‌گرداند.",
          en: "If a timeout happens after the PSP charges the card, retrying with the same `Idempotency-Key` prevents double-charging.",
        },
      },
      {
        title: { fa: "دفترکل دوطرفه (Double-Entry Ledger)", en: "Immutable double-entry accounting" },
        detail: {
          fa: "هیچ‌وقت موجودی را صرفاً با `UPDATE balance = balance - 100` عوض نمی‌کنیم؛ هر تراکنش ردیف‌های جدید بدهکار/بستانکار می‌نویسد تا حسابرسی و عیب‌یابی ۱۰۰٪ شفاف باشد.",
          en: "Never mutate balances without an audit trail—record immutable debit/credit ledger entries so every cent is traceable and auditable.",
        },
      },
      {
        title: { fa: "آشتی‌دهی شبانه (Reconciliation)", en: "External PSP reconciliation" },
        detail: {
          fa: "در سیستم‌های توزیع‌شده، Webhook ممکن است گم شود؛ سرویس آشتی‌دهی فایل تسویهٔ روزانهٔ درگاه پرداخت را با دفترکل داخلی تطبیق می‌دهد و مغایرت‌ها را هشدار می‌دهد.",
          en: "Nightly reconciliation jobs compare the payment gateway's settlement file against your internal ledger to catch missed webhooks or stuck states.",
        },
      },
    ],
    followUps: [
      { fa: "چرا در پرداخت از دیتابیس رابطه‌ای ACID (مثل PostgreSQL) به‌جای NoSQL با Eventual Consistency استفاده می‌شود؟", en: "Why do payment ledgers strongly favor ACID relational databases over eventually consistent stores?" },
    ],
    visual: "sql-query",
    source: "Stripe Engineering / ashishps1/awesome-system-design-resources",
    sources: ["https://stripe.com/blog/idempotency"],
  },
  {
    id: "design-notification-platform",
    question: {
      fa: "یک سرویس ارسال اعلان (Push، ایمیل و پیامک) مقیاس‌پذیر با اولویت‌بندی و جلوگیری از اسپم طراحی کنید",
      en: "Design a scalable multi-channel notification system (Push, Email, SMS) with priority queues and user preferences",
    },
    difficulty: "mid",
    tags: ["system-design", "message-queue", "reliability", "architecture"],
    quickAnswer: {
      fa: "درخواست‌ها وارد سرویس Notification می‌شوند، تنظیمات کاربر و Rate Limit بررسی می‌شود، و سپس پیام در صف‌های جداگانه بر اساس کانال و اولویت (مثلاً صف OTP فوری جدا از صف بازاریابی) قرار می‌گیرد. Workerها با Retry نمایی و ارائه‌دهندهٔ پشتیبان (Fallback Provider) ارسال را انجام داده و وضعیت تحویل را ثبت می‌کنند.",
      en: "Notification requests pass through validation, user preference/quiet-hours checks, and deduplication before entering separate priority queues per channel (isolating critical OTPs from bulk marketing). Dedicated channel workers deliver via third-party providers with exponential backoff, fallback providers, and delivery analytics.",
    },
    steps: [
      {
        title: { fa: "جداسازی صف فوری از صف انبوه (Bulkhead)", en: "Isolating high-priority traffic" },
        detail: {
          fa: "اگر کمپین ۵ میلیونی ایمیل تبلیغاتی در همان صف کد ورود (OTP) باشد، کاربران نمی‌توانند لاگین کنند؛ تفکیک صف‌ها و Workerها این مشکل را حل می‌کند.",
          en: "A 5M-email marketing blast must never delay 2FA login codes—separate queues and worker pools by priority tier.",
        },
      },
      {
        title: { fa: "جلوگیری از ارسال تکراری و خطای سرویس ثالث", en: "Deduplication and provider failover" },
        detail: {
          fa: "با `event_id` یکتا در کش از ارسال دوگانه جلوگیری کرده و در صورت خطای ارائه‌دهندهٔ پیامک اول، به‌صورت خودکار به ارائه‌دهندهٔ دوم سوئیچ کنید.",
          en: "Deduplicate by `event_id`, track per-user frequency caps, and fail over automatically if an SMS/email vendor degrades.",
        },
      },
    ],
    followUps: [
      { fa: "چطور آمار بازشدن (Open) و کلیک ایمیل‌ها را بدون افت عملکرد سرویس ارسال جمع‌آوری می‌کنید؟", en: "How do you track delivery and click analytics without slowing down the send pipeline?" },
    ],
    visual: "message-queue",
    source: "ashishps1/awesome-system-design-resources",
    sources: ["https://github.com/ashishps1/awesome-system-design-resources"],
  },
];

export const extraMobileQuestions: InterviewQuestion[] = [
  {
    id: "mobile-offline-first-sync-architecture",
    question: {
      fa: "معماری Offline-First در اپلیکیشن موبایل چطور طراحی می‌شود و تعارض داده‌ها (Conflict Resolution) هنگام آنلاین‌شدن چگونه حل می‌شود؟",
      en: "How do you architect an Offline-First mobile app, and how do you handle sync conflicts when connectivity returns?",
    },
    difficulty: "senior",
    tags: ["mobile", "offline-first", "architecture", "sync"],
    quickAnswer: {
      fa: "در Offline-First دیتابیس محلی دستگاه (مثل SQLite/Room/Drift/WatermelonDB) منبع حقیقت UI است. تغییرات کاربر فوراً محلی ذخیره و در یک صف همگام‌سازی (Outbox) ثبت می‌شوند تا هنگام اتصال اینترنت با کلید Idempotency به سرور ارسال شوند. تعارض‌ها بسته به محصول با Last-Write-Wins (بر اساس زمان سرور)، Merge فیلدبه‌فیلد یا CRDT حل می‌شوند.",
      en: "In Offline-First apps, the local database (SQLite/Room/Drift) is the single source of truth for the UI. Mutations commit locally first and enqueue into a persistent sync outbox with idempotency keys. When online, a background worker syncs deltas and resolves conflicts via server-timestamp Last-Write-Wins, field-level merging, or CRDTs.",
    },
    steps: [
      {
        title: { fa: "رابط کاربری همیشه از دیتابیس محلی می‌خواند", en: "Single source of truth locally" },
        detail: {
          fa: "UI مستقیم به پاسخ شبکه گره نمی‌خورد؛ لایهٔ Repository پاسخ سرور را در دیتابیس محلی می‌نویسد و UI به‌صورت واکنشی (Stream/Flow) به‌روز می‌شود.",
          en: "The UI observes local DB streams reactively while the Repository reconciles background API fetches into the local store.",
        },
      },
      {
        title: { fa: "همگام‌سازی امن در پس‌زمینه", en: "Reliable background sync" },
        detail: {
          fa: "استفاده از WorkManager در اندروید و BGTaskScheduler در iOS با Retry نمایی و کلید یکتا مانع از ثبت تکراری هنگام قطع و وصل اینترنت می‌شود.",
          en: "Schedule retries with Android WorkManager / iOS BGTaskScheduler and attach client-generated UUIDs so duplicate retries stay idempotent.",
        },
      },
    ],
    followUps: [
      { fa: "چرا نباید برای Last-Write-Wins به ساعت گوشی کاربر اعتماد کرد؟", en: "Why is relying on the device clock dangerous for Last-Write-Wins conflict resolution?" },
    ],
    visual: "mobile-lifecycle",
    source: "Android Architecture Guide / Apple Developer Docs",
    sources: ["https://developer.android.com/topic/architecture/data-layer/offline-first"],
  },
  {
    id: "mobile-security-keychain-keystore-pinning",
    question: {
      fa: "توکن‌های احراز هویت را در iOS و Android کجا ذخیره می‌کنید و Certificate Pinning چه مزایا و ریسک‌هایی دارد؟",
      en: "Where should auth tokens be stored on iOS and Android, and what are the pros and risks of Certificate Pinning?",
    },
    difficulty: "mid",
    tags: ["mobile", "security", "ios", "android"],
    quickAnswer: {
      fa: "هرگز توکن را در `SharedPreferences` یا `UserDefaults` یا `AsyncStorage` معمولی ذخیره نکنید؛ باید از **iOS Keychain** و **Android Keystore** (با رمزنگاری سخت‌افزاری) استفاده شود. Certificate Pinning از حملات MITM حتی با گواهی جعلی نصب‌شده روی گوشی جلوگیری می‌کند، اما اگر کلید/گواهی سرور منقضی شود و Pin پشتیبان نداشته باشید، نسخه‌های قدیمی اپ از کار می‌افتند.",
      en: "Never store sensitive tokens in plain `UserDefaults`, `SharedPreferences`, or unencrypted `AsyncStorage`—use **iOS Keychain** and **Android Keystore**. Certificate Pinning blocks MITM proxies even when rogue root CAs are installed, but pinning leaf certs without backup public-key pins risks bricking older app versions on cert rotation.",
    },
    steps: [
      {
        title: { fa: "ذخیره‌سازی ایمن اسرار", en: "Hardware-backed secret storage" },
        detail: {
          fa: "در Flutter از `flutter_secure_storage` و در React Native از کتابخانه‌های مبتنی بر Keychain/Keystore استفاده کنید و کلیدهای API محرمانه را هرگز داخل باینری اپ نگذارید (چون قابل مهندسی معکوس است).",
          en: "Use Keychain/Keystore wrappers and never embed private backend secrets inside app binaries, which are trivially decompiled.",
        },
      },
      {
        title: { fa: "Pinning امن با کلید پشتیبان", en: "Safe pinning via SPKI + backup pins" },
        detail: {
          fa: "به‌جای پین‌کردن گواهی برگ (Leaf Cert)، کلید عمومی (SPKI) گواهی میانی + حداقل یک کلید پشتیبان را پین کنید تا هنگام تمدید گواهی اپ قطع نشود.",
          en: "Pin the intermediate CA or public key hash (SPKI) alongside a backup pin so certificate renewals don't lock out users.",
        },
      },
    ],
    followUps: [
      { fa: "چرا در اپ‌های موبایل استفاده از OAuth + PKCE با مرورگر سیستمی (Custom Tabs / ASWebAuthenticationSession) توصیه می‌شود نه WebView؟", en: "Why does OAuth RFC 8252 mandate system browsers + PKCE instead of embedded WebViews?" },
    ],
    visual: "encryption",
    source: "OWASP MASVS (Mobile Application Security Verification Standard)",
    sources: ["https://mas.owasp.org/MASVS/"],
  },
  {
    id: "mobile-performance-jank-memory-leaks",
    question: {
      fa: "علت افت فریم (Jank) و نشت حافظه (Memory Leak) در اپلیکیشن‌های موبایل چیست و چطور پروفایل و رفعشان می‌کنید؟",
      en: "What causes UI jank and memory leaks in mobile apps, and how do you profile and fix them?",
    },
    difficulty: "mid",
    tags: ["mobile", "performance", "flutter", "android", "ios"],
    quickAnswer: {
      fa: "Jank وقتی رخ می‌دهد که رندر یک فریم بیشتر از ۱۶٫۶ میلی‌ثانیه (یا ۸٫۳ms در ۱۲۰Hz) طول بکشد — معمولاً به‌خاطر کار سنگین روی UI Thread (پارس JSON بزرگ، رمزگشایی تصویر یا بازسازی کل لیست بدون مجازی‌سازی). نشت حافظه نیز اغلب از ارجاع‌های قویِ آزادنشده به `Context`/`Activity`، چرخهٔ ارجاع در Closureها (iOS) یا Listenerهای لغونشده می‌آید.",
      en: "UI jank happens when a frame exceeds the 16.6ms (60Hz) or 8.3ms (120Hz) budget—usually due to main-thread JSON parsing, uncached image decoding, or non-virtualized lists. Memory leaks typically stem from retained `Context`/Activity references, Swift retain cycles (`strong self`), or undisposed streams/listeners.",
    },
    steps: [
      {
        title: { fa: "سبک نگه‌داشتن نخ اصلی (UI Thread)", en: "Keep the UI thread strictly for layout & drawing" },
        detail: {
          fa: "کارهای سنگین را به Background Thread / Coroutine Dispatchers.Default / Flutter Isolate منتقل کنید و برای لیست‌ها همیشه از RecyclerView / LazyColumn / ListView.builder استفاده کنید.",
          en: "Offload parsing and crypto to background threads/Isolates, and virtualize long lists with `ListView.builder`, `FlatList`, or `RecyclerView`.",
        },
      },
      {
        title: { fa: "ابزارهای پروفایلینگ واقعی", en: "Profile on real mid-tier hardware" },
        detail: {
          fa: "با Xcode Instruments (Leaks/Time Profiler)، Android Studio Profiler / LeakCanary و Flutter DevTools در حالت Profile Mode فریم‌های کند و Heap را بررسی کنید.",
          en: "Use Instruments, Android Profiler/LeakCanary, or Flutter DevTools in profile mode—never judge performance in debug mode.",
        },
      },
    ],
    followUps: [
      { fa: "در Swift تفاوت `weak` و `unowned` برای شکستن چرخهٔ ارجاع (Retain Cycle) چیست؟", en: "How do `weak` and `unowned` differ when breaking retain cycles in Swift?" },
    ],
    visual: "widget-tree",
    source: "Flutter Performance Docs / Android & Apple Developer Docs",
    sources: ["https://docs.flutter.dev/perf/best-practices"],
  },
  {
    id: "mobile-deep-linking-push-lifecycle",
    question: {
      fa: "Universal Links / App Links چه تفاوتی با Custom URL Scheme دارند و چرا برای Deep Linking امن‌ترند؟",
      en: "How do Universal Links (iOS) and App Links (Android) differ from custom URL schemes, and why are they safer?",
    },
    difficulty: "junior",
    tags: ["mobile", "deep-linking", "ios", "android"],
    quickAnswer: {
      fa: "Custom URL Scheme (مثل `myapp://pay`) انحصاری نیست و هر اپ مخربی می‌تواند همان نام را ثبت و لینک را برباید؛ همچنین اگر اپ نصب نباشد خطا می‌دهد. اما Universal Links و App Links از HTTPS معمولی استفاده می‌کنند و مالکیت دامنه از طریق فایل تاییدشده روی سرور (`apple-app-site-association` و `assetlinks.json`) احراز می‌شود و در نبود اپ به وب برمی‌گردد.",
      en: "Custom URL schemes (`myapp://`) aren't unique—any malicious app can hijack them, and they fail if the app isn't installed. Universal Links (iOS) and App Links (Android) use verified HTTPS URLs backed by domain-hosted JSON files (`apple-app-site-association` / `assetlinks.json`), preventing hijacking and gracefully falling back to the web.",
    },
    steps: [
      {
        title: { fa: "تایید دوطرفه بین دامنه و اپلیکیشن", en: "Two-way domain verification" },
        detail: {
          fa: "سیستم‌عامل هنگام نصب اپ، فایل JSON روی دامنهٔ HTTPS شما را با امضای اپلیکیشن تطبیق می‌دهد تا مطمئن شود فقط اپ رسمی شما لینک را باز می‌کند.",
          en: "At install time, the OS verifies your app's signing certificate against the domain's hosted well-known JSON file.",
        },
      },
      {
        title: { fa: "مدیریت Cold Start و Warm Start", en: "Handling cold vs warm starts" },
        detail: {
          fa: "اپ باید لینک ورودی را هم وقتی بسته است (Cold Start پس از احراز هویت) و هم وقتی در پس‌زمینه است (Warm Start) بدون گم‌کردن مسیر مقصد مدیریت کند.",
          en: "Persist pending deep-link routes across auth gates during cold starts as well as live intent/delegate callbacks on warm starts.",
        },
      },
    ],
    followUps: [
      { fa: "Deferred Deep Linking چطور کاربر را پس از نصب از استور به صفحهٔ موردنظر هدایت می‌کند؟", en: "How does Deferred Deep Linking preserve context across an App Store/Play Store install?" },
    ],
    visual: "mobile-lifecycle",
    source: "Apple Universal Links / Android App Links Docs",
    sources: ["https://developer.android.com/training/app-links"],
  },
];
