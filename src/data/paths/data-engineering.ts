import type { LearningPath } from "../schema";

/**
 * DATA FILE — Learning Path: Data Engineering & Analytics.
 * Consumed by: /paths grid page, /paths/[slug] roadmap page, landing preview.
 */
export const dataEngineeringPath: LearningPath = {
  slug: "data-engineering",
  icon: "bar-chart-3",
  accent: "cyan",
  title: { fa: "مهندسی و علم داده", en: "Data Engineering & Analytics" },
  tagline: {
    fa: "دادهٔ خام و پراکنده را به جریان‌های قابل‌اتکا برای تحلیل و هوش مصنوعی تبدیل کنید",
    en: "Turn messy raw events into reliable pipelines powering analytics and AI",
  },
  description: {
    fa: "هر تصمیم هوشمند و هر مدل یادگیری ماشین روی شانهٔ مهندسی داده ایستاده است. از SQL تحلیلی و پایتون شروع می‌کنید، مدل‌سازی انبار داده و Lakehouse را می‌آموزید، با Airflow و dbt پایپلاین خودکار می‌سازید و در نهایت پردازش توزیع‌شده با Spark و Streaming را مسلط می‌شوید.",
    en: "Every analytics dashboard and ML model rests on solid data engineering. Start with analytical SQL and Python, learn dimensional modeling and lakehouses, orchestrate pipelines with Airflow and dbt, and scale up to Spark and real-time event streaming.",
  },
  level: "beginner",
  totalDuration: { fa: "حدود ۷ تا ۱۱ ماه", en: "About 7–11 months" },
  roles: [
    { fa: "مهندس داده (Data Engineer)", en: "Data Engineer" },
    { fa: "مهندس تحلیل (Analytics Engineer)", en: "Analytics Engineer" },
    { fa: "تحلیل‌گر / دانشمند داده", en: "Data Analyst / Scientist" },
  ],
  stages: [
    {
      id: "de-sql-python-foundations",
      title: { fa: "SQL تحلیلی پیشرفته و پایتون", en: "Analytical SQL & Python foundations" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "تسلط بر CTEها، توابع پنجره‌ای (`ROW_NUMBER`, `LAG`, میانگین متحرک)، بهینه‌سازی کوئری و کار با داده در پایتون (Pandas/Polars) و فایل‌های Parquet.",
        en: "Master CTEs, SQL window functions, query execution plans, and clean data manipulation in Python (Pandas/Polars) with Parquet files.",
      },
      topics: ["Window Functions", "CTE", "Python", "Polars / Pandas", "Parquet"],
      skills: [
        { fa: "کوئری‌های تحلیلی چندمرحله‌ای، حذف تکرار و محاسبات بازه‌ای بنویسید", en: "Write multi-step analytical SQL for deduping, cohorts, and rolling windows" },
        { fa: "فایل‌های CSV/JSON خام را با پایتون تمیز و به Parquet تبدیل کنید", en: "Clean raw CSV/JSON feeds into typed Parquet datasets in Python" },
        { fa: "پلن اجرای SQL (`EXPLAIN ANALYZE`) را بخوانید و گلوگاه‌ها را رفع کنید", en: "Read `EXPLAIN ANALYZE` plans to eliminate slow table scans" },
      ],
      resources: [
        { title: { fa: "roadmap.sh مهندسی داده", en: "roadmap.sh Data Engineer" }, url: "https://roadmap.sh/data-engineer", type: "roadmap" },
        { title: { fa: "مستندات توابع پنجره‌ای Postgres", en: "PostgreSQL Window Functions" }, url: "https://www.postgresql.org/docs/current/tutorial-window.html", type: "docs" },
        { title: { fa: "مستندات Apache Parquet", en: "Apache Parquet Overview" }, url: "https://parquet.apache.org/docs/overview/", type: "docs" },
      ],
      visual: "sql-query",
    },
    {
      id: "de-modeling-warehouse-lakehouse",
      title: { fa: "مدل‌سازی داده، انبار داده و Lakehouse", en: "Data modeling, Warehouses & Lakehouses" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "تفاوت OLTP و OLAP، طراحی Star Schema (جداول Fact و Dimension)، مدیریت تغییرات تاریخی (SCD Type 2) و معماری مدرن Lakehouse با Apache Iceberg.",
        en: "Understand OLTP vs OLAP, design Kimball Star Schemas (Facts & Dimensions), preserve history with SCD Type 2, and adopt open Lakehouse tables like Apache Iceberg.",
      },
      topics: ["OLAP", "Star Schema", "SCD Type 2", "Iceberg / Delta", "BigQuery / DuckDB"],
      skills: [
        { fa: "اسکیمای تحلیلی تمیز برای گزارش‌گیری سریع طراحی کنید", en: "Design clean Fact/Dimension schemas for fast BI queries" },
        { fa: "تغییرات تاریخی ابعاد را با SCD Type 2 مدل کنید", en: "Track historical dimension changes accurately with SCD Type 2" },
        { fa: "پارتیشن‌بندی و خوشه‌بندی (Partitioning & Clustering) را برای کاهش هزینه تنظیم کنید", en: "Cut warehouse query costs using partitioning and clustering" },
      ],
      resources: [
        { title: { fa: "تکنیک‌های مدل‌سازی کیمبال", en: "Kimball Dimensional Modeling" }, url: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/", type: "docs" },
        { title: { fa: "مستندات DuckDB", en: "DuckDB Official Docs" }, url: "https://duckdb.org/docs/", type: "docs" },
        { title: { fa: "مستندات Apache Iceberg", en: "Apache Iceberg Docs" }, url: "https://iceberg.apache.org/docs/latest/", type: "docs" },
      ],
      visual: "sql-join",
    },
    {
      id: "de-orchestration-airflow-dbt",
      title: { fa: "ارکستریشن با Airflow و تبدیل با dbt", en: "Orchestration with Airflow & dbt" },
      duration: { fa: "۶ تا ۷ هفته", en: "6–7 weeks" },
      summary: {
        fa: "پایپلاین‌های زمان‌بندی‌شده و Idempotent در Airflow بسازید و لایه‌های Bronze → Silver → Gold را همراه با تست‌های خودکار کیفیت داده در dbt پیاده کنید.",
        en: "Build idempotent scheduled DAGs in Apache Airflow and model Bronze → Silver → Gold layers with automated data tests and lineage in dbt.",
      },
      topics: ["Airflow", "dbt", "ELT", "Idempotency", "Data Quality"],
      skills: [
        { fa: "DAGهای قابل‌تکرار و امن برای Backfill تاریخی در Airflow بنویسید", en: "Author backfill-safe, idempotent Airflow DAGs" },
        { fa: "مدل‌های ماژولار SQL با تست‌های `not_null` و `unique` در dbt بسازید", en: "Build modular dbt transformations with automated data quality gates" },
        { fa: "الگوی Write-Audit-Publish را برای جلوگیری از انتشار دادهٔ خراب اجرا کنید", en: "Prevent broken dashboards using Write-Audit-Publish staging" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی dbt", en: "dbt Official Documentation" }, url: "https://docs.getdbt.com/docs/introduction", type: "docs" },
        { title: { fa: "بهترین شیوه‌های Apache Airflow", en: "Apache Airflow Best Practices" }, url: "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html", type: "docs" },
        { title: { fa: "Data Engineering Zoomcamp (رایگان)", en: "DataTalksClub DE Zoomcamp" }, url: "https://github.com/DataTalksClub/data-engineering-zoomcamp", type: "course" },
      ],
      visual: "etl-pipeline",
    },
    {
      id: "de-distributed-spark-streaming",
      title: { fa: "پردازش توزیع‌شده با Spark و Streaming", en: "Distributed Spark & real-time streaming" },
      duration: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" },
      summary: {
        fa: "وقتی داده در رم یک ماشین جا نمی‌شود: معماری Spark، کنترل Shuffle و Data Skew، و پردازش جریان زندهٔ رویدادها با Kafka و CDC.",
        en: "Scale beyond single-machine memory: master Apache Spark execution, shuffle and skew tuning, plus real-time streaming with Apache Kafka and CDC.",
      },
      topics: ["Apache Spark", "Kafka", "CDC", "Data Skew", "Streaming"],
      skills: [
        { fa: "جاب‌های PySpark را با Broadcast Join و AQE بهینه کنید", en: "Optimize PySpark jobs using Broadcast Joins and AQE" },
        { fa: "تغییرات دیتابیس OLTP را با CDC به Kafka و Lakehouse هدایت کنید", en: "Stream live database changes via CDC into Kafka and your lakehouse" },
        { fa: "گلوگاه‌های حافظه و Data Skew را در Spark UI تشخیص دهید", en: "Diagnose stragglers and data skew directly inside Spark UI" },
      ],
      resources: [
        { title: { fa: "راهنمای تیونینگ Apache Spark", en: "Apache Spark Performance Tuning" }, url: "https://spark.apache.org/docs/latest/sql-performance-tuning.html", type: "docs" },
        { title: { fa: "مستندات Apache Kafka", en: "Apache Kafka Documentation" }, url: "https://kafka.apache.org/documentation/", type: "docs" },
        { title: { fa: "roadmap.sh مهندسی داده", en: "roadmap.sh Data Engineer" }, url: "https://roadmap.sh/data-engineer", type: "roadmap" },
      ],
      visual: "message-queue",
    },
    {
      id: "de-analytics-experimentation-governance",
      title: { fa: "آمار کاربردی، A/B Testing و حاکمیت داده", en: "Experimentation, BI & data governance" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "طراحی آزمایش‌های A/B بدون خطای آماری، تعریف متریک‌های محصول، Data Contracts و ردیابی منشأ داده (Lineage) و حریم خصوصی (PII Masking).",
        en: "Design statistically sound A/B tests, define consistent product metrics, enforce Data Contracts, and govern lineage and PII privacy.",
      },
      topics: ["A/B Testing", "Statistics", "Data Contracts", "Lineage", "PII Privacy"],
      skills: [
        { fa: "حجم نمونه و مدت آزمایش A/B را پیش از اجرا محاسبه کنید", en: "Run power analyses and guard against peeking & SRM in A/B tests" },
        { fa: "داده‌های حساس PII را پیش از ورود به لایهٔ تحلیل ناشناس‌سازی کنید", en: "Mask and govern sensitive PII fields across analytics layers" },
        { fa: "قرارداد داده (Data Contract) میان تیم بک‌اند و داده تنظیم کنید", en: "Establish schema-enforced Data Contracts with upstream services" },
      ],
      resources: [
        { title: { fa: "راهنمای آزمایش آنلاین کنترل‌شده", en: "Online Controlled Experiments Guide" }, url: "https://exp-platform.com/", type: "docs" },
        { title: { fa: "مستندات تست‌های dbt", en: "dbt Data Tests Guide" }, url: "https://docs.getdbt.com/docs/build/data-tests", type: "docs" },
        { title: { fa: "Scikit-learn ارزیابی مدل", en: "Scikit-learn Model Evaluation" }, url: "https://scikit-learn.org/stable/modules/model_evaluation.html", type: "docs" },
      ],
      visual: "ml-training",
    },
  ],
};
