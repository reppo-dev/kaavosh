import type { InterviewField } from "../schema";

/**
 * DATA FILE — Data Engineering & Data Science interview field.
 * Grounded in datadriven-io/data-engineering-interview-questions,
 * alexeygrigorev/data-science-interviews, dbt & Airflow docs.
 * Consumed by: src/data/interview/index.ts
 */
export const dataEngineeringInterview: InterviewField = {
  slug: "data-engineering",
  title: { fa: "مصاحبه مهندسی و علم داده", en: "Data engineering & analytics interviews" },
  description: {
    fa: "ETL در برابر ELT، انبار داده و Lakehouse، مدل‌سازی Star Schema، توابع پنجره‌ای SQL، Spark، Airflow، dbt، کیفیت داده و آزمایش A/B.",
    en: "ETL vs ELT, Data Warehouses & Lakehouses, dimensional modeling, SQL window functions, Spark, Airflow, dbt, data quality, and A/B testing.",
  },
  icon: "bar-chart-3",
  accent: "cyan",
  questions: [
    {
      id: "de-oltp-vs-olap-row-vs-columnar",
      question: {
        fa: "تفاوت سیستم‌های OLTP و OLAP چیست و چرا انبارهای داده از ذخیره‌سازی ستونی (Columnar مثل Parquet) استفاده می‌کنند؟",
        en: "How do OLTP and OLAP workloads differ, and why do analytics warehouses rely on columnar storage like Parquet?",
      },
      difficulty: "junior",
      tags: ["data-engineering", "olap", "data-warehouse", "parquet"],
      quickAnswer: {
        fa: "OLTP (مثل PostgreSQL در اپلیکیشن) برای تراکنش‌های سریع و پرتعداد روی چند سطر (ثبت سفارش، پرداخت) بهینه شده و سطرمحور است. OLAP (مثل BigQuery، Snowflake، ClickHouse) برای اسکن میلیون‌ها ردیف روی چند ستون (گزارش فروش سالانه) طراحی شده؛ ذخیره‌سازی ستونی فقط ستون‌های موردنیاز را از دیسک می‌خواند و به‌خاطر هم‌جنس‌بودن داده‌های هر ستون فشرده‌سازی فوق‌العاده‌ای می‌دهد.",
        en: "OLTP databases (e.g. Postgres for live apps) optimize high-concurrency single-row reads/writes using row-oriented storage. OLAP warehouses (BigQuery, Snowflake, ClickHouse) scan millions of rows across a few columns; columnar storage (like Apache Parquet) skips unneeded columns completely and achieves massive compression thanks to homogeneous column types.",
      },
      steps: [
        {
          title: { fa: "خواندن انتخابی ستون‌ها (Column Pruning)", en: "Column pruning saves huge I/O" },
          detail: {
            fa: "اگر جدولی ۲۰۰ ستون داشته باشد و کوئری فقط `SUM(revenue)` بخواهد، موتور ستونی تنها ۱ ستون را می‌خواند و ۱۹۹ ستون دیگر را لمس هم نمی‌کند.",
            en: "If a table has 200 columns and your query computes `SUM(revenue)`, a columnar engine reads only 1 column instead of scanning entire rows.",
          },
        },
        {
          title: { fa: "چرا نباید کوئری‌های سنگین BI را روی دیتابیس تولید اجرا کرد؟", en: "Never run heavy BI on the live OLTP primary" },
          detail: {
            fa: "اسکن کامل جداول روی OLTP حافظهٔ کش (Buffer Pool) و I/O را اشباع کرده و اپلیکیشن کاربران را کند می‌کند؛ داده باید از طریق CDC یا پایپلاین به انبار داده منتقل شود.",
            en: "Full table scans evict hot pages from the OLTP buffer pool and degrade live users; replicate data via CDC or batch pipelines into an OLAP store.",
          },
        },
      ],
      followUps: [
        { fa: "فرمت‌های جدول باز مثل Apache Iceberg و Delta Lake چه قابلیت‌هایی روی فایل‌های Parquet اضافه می‌کنند؟", en: "What capabilities do open table formats like Apache Iceberg and Delta Lake add on top of Parquet?" },
      ],
      visual: "etl-pipeline",
      source: "datadriven-io/data-engineering-interview-questions",
      sources: ["https://parquet.apache.org/docs/overview/"],
    },
    {
      id: "de-etl-vs-elt-warehouse-lakehouse",
      question: {
        fa: "تفاوت ETL و ELT چیست و معماری Data Lakehouse چه مشکلی از Data Lake و Data Warehouse را هم‌زمان حل می‌کند؟",
        en: "How do ETL and ELT differ, and how does a Data Lakehouse combine the strengths of Data Lakes and Warehouses?",
      },
      difficulty: "junior",
      tags: ["etl", "elt", "lakehouse", "data-warehouse"],
      quickAnswer: {
        fa: "در ETL داده قبل از ورود به انبار داده در سرور میانی تبدیل می‌شود؛ در ELT مدرن، دادهٔ خام ابتدا مستقیم در انبار ابری یا Lake ریخته شده و سپس با قدرت پردازشی SQL (مثلاً با dbt) در لایه‌های Bronze → Silver → Gold تبدیل می‌شود. Lakehouse روی ذخیره‌سازی ارزان ابری (S3/GCS) تراکنش ACID، کنترل اسکیما و Time Travel اضافه می‌کند تا هم برای BI و هم برای ML یکپارچه باشد.",
        en: "ETL transforms data in transit before loading; modern ELT lands raw data directly into cheap cloud storage/warehouses and transforms it in place (e.g. with dbt across Bronze → Silver → Gold layers). A Lakehouse (Iceberg/Delta Lake over object storage) brings ACID transactions, schema enforcement, and fast SQL to open files so BI and ML share one source of truth.",
      },
      steps: [
        {
          title: { fa: "معماری مدالیون (Bronze → Silver → Gold)", en: "The Medallion architecture" },
          detail: {
            fa: "لایهٔ Bronze دادهٔ خام و دست‌نخورده برای بازیابی است، Silver دادهٔ تمیز و بدون تکرار، و Gold جداول تجمیع‌شدهٔ آماده برای داشبورد و مدل‌های ML.",
            en: "Bronze stores immutable raw feeds for replayability, Silver holds cleaned/deduplicated entities, and Gold serves business-level marts.",
          },
        },
      ],
      followUps: [
        { fa: "در چه سناریویی هنوز ETL قبل از ذخیره‌سازی ضروری است (مثلاً داده‌های حساس PII)؟", en: "When is pre-load transformation (ETL) still mandatory—such as masking PII?" },
      ],
      visual: "etl-pipeline",
      source: "datadriven-io/data-engineering-interview-questions / dbt Docs",
      sources: ["https://docs.getdbt.com/docs/introduction"],
    },
    {
      id: "de-sql-window-functions-dedup-topn",
      question: {
        fa: "توابع پنجره‌ای SQL (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG/LEAD`) چه فرقی با `GROUP BY` دارند و چطور برای حذف رکوردهای تکراری به کار می‌روند؟",
        en: "How do SQL Window Functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`) differ from `GROUP BY`, and how do you deduplicate rows with them?",
      },
      difficulty: "mid",
      tags: ["sql", "window-functions", "analytics", "data-engineering"],
      quickAnswer: {
        fa: "`GROUP BY` سطرها را در هم فشرده و به یک سطر به‌ازای هر گروه تبدیل می‌کند، اما توابع پنجره‌ای محاسبه را روی یک پنجره از سطرهای مرتبط انجام می‌دهند در حالی که جزئیات هر سطر حفظ می‌شود. برای حذف تکرار در پایپلاین داده، با `ROW_NUMBER() OVER (PARTITION BY entity_id ORDER BY updated_at DESC)` آخرین نسخه را شمارهٔ ۱ زده و `WHERE rn = 1` فیلتر می‌کنیم.",
        en: "`GROUP BY` collapses rows into one summary row per group, whereas Window Functions compute aggregates/rankings across a partition while preserving every individual row. To deduplicate CDC events, assign `ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC)` in a CTE and keep `WHERE rn = 1`.",
      },
      steps: [
        {
          title: { fa: "فرق `ROW_NUMBER`، `RANK` و `DENSE_RANK` در امتیاز مساوی", en: "`ROW_NUMBER` vs `RANK` vs `DENSE_RANK` on ties" },
          detail: {
            fa: "برای امتیازهای `100, 100, 90`: تابع `ROW_NUMBER` می‌دهد `1, 2, 3`؛ `RANK` می‌دهد `1, 1, 3` (پرش رتبه)؛ و `DENSE_RANK` می‌دهد `1, 1, 2` (بدون پرش).",
            en: "For scores `100, 100, 90`: `ROW_NUMBER` gives `1, 2, 3`; `RANK` gives `1, 1, 3` (skips 2); `DENSE_RANK` gives `1, 1, 2`.",
          },
        },
      ],
      codeExample: {
        language: "sql",
        code: `WITH ranked_events AS (
  SELECT
    order_id,
    status,
    updated_at,
    ROW_NUMBER() OVER (
      PARTITION BY order_id
      ORDER BY updated_at DESC
    ) AS rn
  FROM raw_order_events
)
SELECT order_id, status, updated_at
FROM ranked_events
WHERE rn = 1;`,
        caption: {
          fa: "الگوی استاندارد حذف تکرار و نگهداشتن جدیدترین نسخه با CTE و ROW_NUMBER",
          en: "Standard deduplication pattern keeping the latest event per entity",
        },
      },
      followUps: [
        { fa: "چطور با `SUM(...) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)` میانگین متحرک ۷ روزه می‌سازید؟", en: "How do window frames compute a 7-day rolling average?" },
      ],
      visual: "sql-query",
      source: "datadriven-io/data-engineering-interview-questions / PostgreSQL Docs",
      sources: ["https://www.postgresql.org/docs/current/tutorial-window.html"],
    },
    {
      id: "de-dimensional-modeling-star-schema-scd",
      question: {
        fa: "در مدل‌سازی ابعادی (Kimball Star Schema) تفاوت جدول Fact و Dimension چیست و تغییرات تاریخی (SCD Type 2) چطور نگهداری می‌شود؟",
        en: "In dimensional modeling (Star Schema), what separates Fact and Dimension tables, and how does SCD Type 2 preserve history?",
      },
      difficulty: "mid",
      tags: ["data-modeling", "star-schema", "scd", "data-warehouse"],
      quickAnswer: {
        fa: "جدول Fact رویدادهای قابل‌اندازه‌گیری کسب‌وکار (مثل فروش: مبلغ، تعداد و کلیدهای خارجی) را نگه می‌دارد و جدول Dimension بافت توصیفی آن‌ها را (مشتری، محصول، تاریخ). وقتی ویژگی یک بُعد عوض می‌شود (مثلاً شهر مشتری تغییر می‌کند)، در SCD Type 2 به‌جای بازنویسی، سطر قبلی با `valid_to` بسته شده و سطر جدید با `valid_from` و `is_current = true` درج می‌شود تا گزارش‌های گذشته دقیق بمانند.",
        en: "Fact tables store numeric business measurements/events (order totals, quantities, foreign keys), while Dimension tables store descriptive context (customer, product, date). When a dimension attribute changes (e.g. a customer moves cities), SCD Type 2 closes the old row (`valid_to`) and inserts a new versioned row (`valid_from`, `is_current`) so historical reports stay accurate.",
      },
      steps: [
        {
          title: { fa: "تفاوت Type 1، Type 2 و Type 3 در SCD", en: "SCD Type 1 vs Type 2 vs Type 3" },
          detail: {
            fa: "Type 1 مقدار قبلی را بازنویسی می‌کند (مناسب اصلاح غلط املایی)، Type 2 تاریخچهٔ کامل را در ردیف‌های جدید نگه می‌دارد (استاندارد تحلیل)، و Type 3 فقط مقدار قبلی را در یک ستون اضافه نگه می‌دارد.",
            en: "Type 1 overwrites (good for typo fixes), Type 2 versions rows for full history (standard analytics), Type 3 keeps only one `previous_value` column.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Star Schema و Snowflake Schema از نظر سرعت کوئری و پیچیدگی JOIN چیست؟", en: "Compare Star Schema vs Snowflake Schema in query speed and join complexity." },
      ],
      visual: "sql-join",
      source: "Kimball Data Warehouse Toolkit / datadriven-io/data-engineering-interview-questions",
      sources: ["https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/"],
    },
    {
      id: "de-airflow-idempotent-backfill-dag",
      question: {
        fa: "در ارکستریشن پایپلاین داده (مثل Apache Airflow) مفهوم Idempotency در DAG چیست و چرا برای Backfill حیاتی است؟",
        en: "Why must Apache Airflow DAG tasks be idempotent, and how does this make backfills safe?",
      },
      difficulty: "mid",
      tags: ["airflow", "orchestration", "idempotency", "data-engineering"],
      quickAnswer: {
        fa: "Idempotency یعنی اجرای مجدد یک Task برای همان تاریخ منطقی (`logical_date`) دقیقاً همان خروجی را بسازد بدون اینکه دادهٔ تکراری تولید کند. به‌جای `INSERT` ساده و تکیه بر `NOW()`، باید بازهٔ داده را با پارامتر تاریخ اجرا (`ds`) فیلتر کرده و پارتیشن همان روز را بازنویسی (Delete-Write / Merge) کرد تا در صورت خطا یا Backfill یک ماه گذشته، هیچ رکورد دوگانه‌ای ایجاد نشود.",
        en: "Idempotency guarantees re-running a task for the same `logical_date` yields the exact same table state without duplicates. Never query `NOW()` or blindly append; parameterize queries by the execution date (`ds`) and overwrite/merge that specific date partition so retries and historical backfills remain 100% safe.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از شکست Backfill با تاریخ منطقی", en: "Use logical dates, never wall-clock `NOW()`" },
          detail: {
            fa: "اگر پایپلاین روز سه‌شنبه در روز پنج‌شنبه دوباره اجرا شود، استفاده از `CURRENT_DATE` دادهٔ اشتباه می‌خواند؛ استفاده از متغیر `{{ ds }}` همیشه دقیقاً همان روز سه‌شنبه را پردازش می‌کند.",
            en: "Re-running Tuesday's job on Thursday breaks if the query uses `CURRENT_DATE`; binding `{{ ds }}` makes every run deterministic.",
          },
        },
      ],
      followUps: [
        { fa: "پدیدهٔ Late-Arriving Data چیست و چطور در پایپلاین روزانه مدیریت می‌شود؟", en: "How do you handle late-arriving data in daily batch pipelines?" },
      ],
      visual: "etl-pipeline",
      source: "Apache Airflow Best Practices / datadriven-io/data-engineering-interview-questions",
      sources: ["https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"],
    },
    {
      id: "de-spark-shuffle-data-skew-optimization",
      question: {
        fa: "در Apache Spark چرا عملیات Shuffle گران است و مشکل Data Skew (کجی داده در JOIN) را چطور حل می‌کنید؟",
        en: "Why is a Spark Shuffle expensive, and how do you diagnose and fix Data Skew during large joins?",
      },
      difficulty: "senior",
      tags: ["spark", "distributed-computing", "performance", "data-engineering"],
      quickAnswer: {
        fa: "Shuffle یعنی جابه‌جایی گستردهٔ داده روی شبکه و دیسک بین Executorها (مثلاً هنگام `GROUP BY` یا `JOIN`). وقتی یک کلید خاص (مثل `null` یا کاربر پرفروش) میلیون‌ها رکورد دارد، یک Task ساعت‌ها گیر می‌کند (Straggler) و بقیه بیکار می‌مانند (Data Skew). راهکارها: استفاده از **Broadcast Join** اگر یک جدول کوچک است، فعال‌کردن **AQE (Adaptive Query Execution)**، یا **Salting** کلیدهای داغ.",
        en: "Shuffles serialize and transfer huge datasets across the network between executors (during joins/aggregations). Data Skew occurs when a few hot keys (like `null` or a mega-merchant) overload a single partition, leaving 99% of tasks idle. Fix it with Broadcast Joins (for small lookup tables), Spark AQE skew-join optimization, or key Salting.",
      },
      steps: [
        {
          title: { fa: "تشخیص سریع در Spark UI", en: "Spotting skew in the Spark UI" },
          detail: {
            fa: "وقتی ۱۹۹ Task در ۱۰ ثانیه تمام می‌شوند و ۱ Task بیش از ۱۵ دقیقه طول می‌کشد یا خطای `OutOfMemoryError` می‌دهد، پای Data Skew وسط است.",
            en: "When 199 tasks finish in 10 seconds while 1 straggler spills gigabytes to disk or OOMs, you have severe key skew.",
          },
        },
        {
          title: { fa: "حذف Shuffle با Broadcast Join", en: "Eliminate shuffles with Broadcast Hash Join" },
          detail: {
            fa: "وقتی جدول Dimension کوچک است (چند ده مگابایت)، کپی‌کردن کامل آن در حافظهٔ همهٔ Executorها جلوی Shuffle جدول میلیاردی Fact را می‌گیرد.",
            en: "Broadcasting a small lookup table to every executor completely avoids shuffling the billion-row fact table.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Narrow Transformation (مثل `map/filter`) با Wide Transformation (مثل `groupByKey`) چیست؟", en: "Explain Narrow vs Wide transformations in Spark." },
      ],
      visual: "etl-pipeline",
      source: "Apache Spark Tuning Guide / datadriven-io/data-engineering-interview-questions",
      sources: ["https://spark.apache.org/docs/latest/sql-performance-tuning.html"],
    },
    {
      id: "de-data-quality-contracts-dbt-tests",
      question: {
        fa: "چطور کیفیت داده (Data Quality) را در پایپلاین‌ها تضمین می‌کنید تا داشبورد مدیران یا مدل ML با دادهٔ خراب پر نشود؟",
        en: "How do you enforce Data Quality and prevent bad upstream schema changes from breaking dashboards and ML models?",
      },
      difficulty: "mid",
      tags: ["dbt", "data-quality", "data-contracts", "observability"],
      quickAnswer: {
        fa: "کیفیت داده در ۵ بُعد سنجیده می‌شود: تازگی (Freshness)، کامل‌بودن (Completeness / Not Null)، یکتایی (Uniqueness)، اعتبار (Validity) و یکپارچگی ارجاعی. در عمل با الگوی **Write-Audit-Publish (WAP)** و تست‌های `dbt` (مثل `unique`, `not_null`, `accepted_values`) پیش از انتشار به جدول اصلی، به‌همراه Data Contracts میان تیم بک‌اند و داده جلوی خرابی خاموش گرفته می‌شود.",
        en: "Track five dimensions: Freshness, Completeness, Uniqueness, Validity, and Referential Integrity. Combine upstream Data Contracts (schema validation at ingestion) with the **Write-Audit-Publish (WAP)** pattern and automated `dbt`/Great Expectations checks so broken tables are quarantined before dashboards or ML pipelines consume them.",
      },
      steps: [
        {
          title: { fa: "الگوی Write-Audit-Publish (WAP)", en: "Write-Audit-Publish staging pattern" },
          detail: {
            fa: "داده ابتدا در یک شاخه/جدول موقت نوشته می‌شود، تست‌های خودکار حجم ردیف و null نبودن اجرا می‌شوند، و تنها در صورت عبور موفق با جدول تولید جایگزین (Swap) می‌شود.",
            en: "Write into a staging branch/table, run row-count and anomaly assertions, and atomically swap into production only if every check passes.",
          },
        },
      ],
      followUps: [
        { fa: "چطور افت ناگهانی ۵۰٪ تعداد رکوردهای روزانه را به‌صورت خودکار تشخیص می‌دهید؟", en: "How do you detect silent 50% volume drops automatically?" },
      ],
      visual: "test-pyramid",
      source: "dbt Testing Guide / Data Engineering Best Practices",
      sources: ["https://docs.getdbt.com/docs/build/data-tests"],
    },
    {
      id: "ds-ab-testing-peeking-sample-size",
      question: {
        fa: "در آزمایش A/B (A/B Testing) مشکل «سرک‌کشیدن زودهنگام» (Peeking Problem) چیست و چه پیش‌نیازهایی پیش از شروع تست لازم است؟",
        en: "In A/B Testing, what is the Peeking Problem, and what must be defined before launching an experiment?",
      },
      difficulty: "mid",
      tags: ["ab-testing", "statistics", "data-science", "experimentation"],
      quickAnswer: {
        fa: "اگر هر روز مقدار `p-value` را چک کنید و به‌محض رسیدن به زیر ۰٫۰۵ تست را متوقف کنید، نرخ خطای مثبت کاذب (False Positive) از ۵٪ به بیش از ۲۰-۳۰٪ جهش می‌کند! پیش از شروع باید متریک اصلی و Guardrail، حداقل اثر معنادار (MDE)، حجم نمونه (Power Analysis) و مدت زمان ثابت (حداقل ۱-۲ هفته برای پوشش چرخهٔ هفتگی) مشخص شود.",
        en: "Repeatedly checking p-values daily and stopping the moment `p < 0.05` inflates the false-positive rate from 5% to 20–30%+. Before launch, pre-register the primary metric, guardrail metrics, Minimum Detectable Effect (MDE), required sample size via power analysis, and a fixed runtime covering full weekly cycles (or use sequential testing).",
      },
      steps: [
        {
          title: { fa: "بررسی Sample Ratio Mismatch (SRM)", en: "Check Sample Ratio Mismatch (SRM) first" },
          detail: {
            fa: "اگر تقسیم ترافیک ۵۰/۵۰ تنظیم شده ولی گروه B ۴۷٪ کاربر دارد، باگ در تصادفی‌سازی یا ریدایرکت وجود دارد و کل نتیجهٔ آزمایش نامعتبر است.",
            en: "If a 50/50 split yields 53/47 users, an instrumentation or randomization bug invalidates the entire experiment.",
          },
        },
      ],
      followUps: [
        { fa: "اثر تازگی (Novelty Effect) و تداخل شبکه‌ای (Network Effects) در آزمایش‌های محصول چیستند؟", en: "How do Novelty Effects and Network Effects bias product A/B tests?" },
      ],
      visual: "ml-training",
      source: "alexeygrigorev/data-science-interviews / Trustworthy Online Controlled Experiments",
      sources: ["https://exp-platform.com/"],
    },
  ],
};
