import type { GlossaryTerm } from "../../schema";

/** Data Engineering & Analytics glossary category — lakehouses, orchestration, columnar storage, modeling & experimentation. Consumed by: src/data/glossary/terms.ts. */
export const dataEngineeringTerms: GlossaryTerm[] = [
  {
    term: "ELT",
    fa: "استخراج، بارگذاری، تبدیل (ELT)",
    category: "data-engineering",
    definition: {
      fa: "الگوی مدرن پایپ‌لاین داده که در آن داده‌های خام ابتدا بدون تغییر در انبار داده یا Lakehouse بارگذاری می‌شوند و سپس تبدیل‌ها و پاک‌سازی‌ها با قدرت پردازشی SQL درون همان انبار (مثلاً با dbt) انجام می‌گیرند.",
      en: "A modern data pipeline pattern where raw data is loaded into a cloud warehouse or lakehouse first, and transformations run in-place using the warehouse's scalable SQL engine (often via dbt).",
    },
    analogy: {
      fa: "مثل بردن مستقیم بار میوه به سردخانهٔ بزرگ و بعد شست‌وشو و دسته‌بندی کردنش آنجا، تا اگر فردا نوع بسته‌بندی عوض شد اصل میوه همچنان دست‌نخورده موجود باشد.",
      en: "Like delivering raw produce straight to a huge kitchen pantry first, then slicing it however each recipe needs later without losing the originals.",
    },
    related: ["ETL", "Data Warehouse", "dbt"],
  },
  {
    term: "Data Warehouse",
    fa: "انبار داده (Data Warehouse)",
    category: "data-engineering",
    definition: {
      fa: "پایگاه‌دادهٔ تحلیلی ستونی و مقیاس‌پذیر (مثل BigQuery، Snowflake یا ClickHouse) که برای تجمیع داده‌های ساختاریافته از سرویس‌های مختلف و اجرای سریع کوئری‌های گزارشی و BI طراحی شده است.",
      en: "A scalable columnar analytical database (such as BigQuery, Snowflake, or Redshift) optimized for consolidating structured business data and running fast aggregation queries for BI and reporting.",
    },
    analogy: {
      fa: "مثل بایگانی مرکزی مرتب یک شرکت که هر شب فروش همهٔ شعب در آن جمع می‌شود تا مدیران گزارش سالانه بگیرند، بدون اینکه صف صندوق فروشگاه‌ها کند شود.",
      en: "Like a central accounting archive where every store's daily sales are organized for fast executive reports without slowing down cash registers.",
    },
    related: ["Data Lakehouse", "OLTP vs OLAP", "Columnar Storage"],
  },
  {
    term: "Data Lakehouse",
    fa: "دریاچه‌انبار داده (Data Lakehouse)",
    category: "data-engineering",
    definition: {
      fa: "معماری ترکیبی که ذخیره‌سازی ارزان فایل‌های باز روی Object Storage (مثل Parquet روی S3/GCS) را با قابلیت‌های تراکنشی ACID، مدیریت اسکیما و Time Travel جدول‌های باز (Iceberg / Delta Lake) پیوند می‌دهد.",
      en: "A unified architecture combining low-cost open file storage on object stores (Parquet on S3/GCS) with ACID transactions, schema enforcement, and time travel via open table formats like Apache Iceberg or Delta Lake.",
    },
    analogy: {
      fa: "مثل انبار بزرگی که هم اجناس فله‌ای ارزان را نگه می‌دارد و هم قفسه‌بندی و بارکد دقیق دارد تا هم تیم هوش مصنوعی و هم تیم مالی از یک منبع واحد بخوانند.",
      en: "Like a warehouse that offers bulk-storage prices while maintaining barcode-indexed aisles so both SQL analysts and ML teams share one source of truth.",
    },
    related: ["Data Warehouse", "Apache Iceberg", "Delta Lake"],
  },
  {
    term: "Apache Airflow",
    fa: "آپاچی ایرفلو (Apache Airflow)",
    category: "data-engineering",
    definition: {
      fa: "پلتفرم متن‌باز ارکستراسیون پایپ‌لاین‌های داده که گردش‌کارها را به‌صورت گراف جهت‌دار بدون دور (DAG) در پایتون تعریف، زمان‌بندی، پایش و در صورت خطا با تلاش مجدد و Backfill مدیریت می‌کند.",
      en: "An open-source workflow orchestrator that defines, schedules, monitors, and retries data pipelines as Directed Acyclic Graphs (DAGs) written in Python, with rich backfill support.",
    },
    analogy: {
      fa: "مثل برج مراقبت فرودگاه که دقیقاً تعیین می‌کند کدام پرواز (تسک داده) باید بعد از کدام پرواز بلند شود و اگر یکی تأخیر داشت چطور دوباره برنامه‌ریزی شود.",
      en: "Like an air-traffic control tower coordinating which data job runs after which, retrying delays, and keeping the schedule visible.",
    },
    related: ["Backfill", "Idempotent Pipeline", "ETL"],
  },
  {
    term: "dbt",
    fa: "ابزار تبدیل داده dbt",
    category: "data-engineering",
    definition: {
      fa: "ابزار مهندسی تحلیلی که تبدیل‌های SQL داخل انبار داده را به کد ماژولار، نسخه‌بندی‌شده در Git، همراه با تست‌های خودکار کیفیت داده و مستندات و Lineage تبدیل می‌کند.",
      en: "An analytics engineering tool that brings software engineering discipline — modular SQL models, Git version control, automated data tests, and lineage docs — to in-warehouse transformations.",
    },
    analogy: {
      fa: "مثل تبدیل کردن یادداشت‌های پراکندهٔ آشپزی روی یخچال به یک کتاب دستور پخت استاندارد با تست کیفیت در هر مرحله.",
      en: "Like turning scattered ad-hoc SQL scripts into a tested, version-controlled library of reusable data recipes.",
    },
    related: ["ELT", "Data Warehouse", "Data Lineage"],
  },
  {
    term: "Apache Spark",
    fa: "آپاچی اسپارک (Apache Spark)",
    category: "data-engineering",
    definition: {
      fa: "موتور پردازش توزیع‌شدهٔ درون‌حافظه‌ای برای پردازش حجم عظیم داده‌های دسته‌ای (Batch) و جریانی (Streaming) روی خوشه‌ای از ماشین‌ها با APIهای SQL، DataFrame و یادگیری ماشین.",
      en: "A distributed in-memory compute engine for processing massive batch and streaming datasets across clusters using SQL, DataFrame, and ML APIs.",
    },
    analogy: {
      fa: "به‌جای اینکه یک نفر ۱۰ میلیون برگه را بشمارد، برگه‌ها را بین ۱۰۰ کارمند تقسیم می‌کند تا همه هم‌زمان روی میزشان بشمارند و در پایان جمع بزنند.",
      en: "Instead of one clerk counting ten million forms, it splits the stack across a hundred desks to tally in parallel and merge the totals.",
    },
    related: ["Data Skew", "Broadcast Join", "Apache Parquet"],
  },
  {
    term: "Apache Parquet",
    fa: "فرمت پارکت (Apache Parquet)",
    category: "data-engineering",
    definition: {
      fa: "فرمت ذخیره‌سازی باینری و ستونی متن‌باز با فشرده‌سازی بالا و فرادادهٔ آماری (Min/Max هر بلوک) که باعث می‌شود موتورهای تحلیلی فقط ستون‌ها و ردیف‌های مورد نیاز را بخوانند.",
      en: "An open-source binary columnar file format with high compression and embedded min/max block statistics, allowing analytical engines to skip irrelevant columns and row groups.",
    },
    analogy: {
      fa: "مثل چیدن فایل‌های حسابداری به‌تفکیک ستون «مبلغ» در یک پوشهٔ فشرده: برای جمع کل فروش، فقط همان یک پوشه را باز می‌کنی نه کل پروندهٔ مشتریان را.",
      en: "Like filing all 'invoice totals' in one compact binder so summing revenue only opens that binder instead of reading every customer's full dossier.",
    },
    related: ["Columnar Storage", "Apache Iceberg", "Apache Spark"],
  },
  {
    term: "Apache Iceberg",
    fa: "آپاچی آیسبرگ (Apache Iceberg)",
    category: "data-engineering",
    definition: {
      fa: "فرمت جدول باز برای دریاچه‌انبارها که روی فایل‌های Parquet لایهٔ فراداده و اسنپ‌شات اضافه می‌کند و تراکنش ACID، تکامل امن اسکیما، Partition Evolution و سفر در زمان (Time Travel) را ممکن می‌سازد.",
      en: "An open table format for huge analytic datasets that layers metadata snapshots over Parquet files to provide ACID transactions, safe schema evolution, hidden partitioning, and time travel.",
    },
    analogy: {
      fa: "مثل سیستم دفترکل و فهرست‌برگه‌دان هوشمند کتابخانه که بدون کپی کردن کل کتاب‌ها نشان می‌دهد دیروز دقیقاً کدام جلدها روی قفسه بودند.",
      en: "Like a versioned library catalog over raw bookshelves — letting you query yesterday's exact edition or reorganize shelves without rewriting every book.",
    },
    related: ["Data Lakehouse", "Apache Parquet", "Delta Lake"],
  },
  {
    term: "Delta Lake",
    fa: "دلتا لیک (Delta Lake)",
    category: "data-engineering",
    definition: {
      fa: "لایهٔ ذخیره‌سازی باز با لاگ تراکنشی (_delta_log) روی فایل‌های Parquet که خواندن و نوشتن هم‌زمان ACID، ادغام (UPSERT/MERGE) و بازگشت به نسخه‌های قبلی داده را در Lakehouse فراهم می‌کند.",
      en: "An open storage layer adding a transaction log over Parquet files to deliver ACID concurrency, scalable MERGE/UPSERT operations, schema enforcement, and versioned time travel.",
    },
    analogy: {
      fa: "مثل دفتر ثبت تغییرات پشت پوشه‌های انبار: هر ویرایش در یک برگهٔ جدید ثبت می‌شود تا خوانندگان هرگز دادهٔ نیمه‌کاره نبینند.",
      en: "Like an append-only ledger tracking every file addition or replacement so readers always see a consistent snapshot.",
    },
    related: ["Data Lakehouse", "Apache Iceberg", "Apache Parquet"],
  },
  {
    term: "Star Schema",
    fa: "مدل ستاره‌ای (Star Schema)",
    category: "data-engineering",
    definition: {
      fa: "الگوی مدل‌سازی داده‌های تحلیلی که یک جدول مرکزی رخدادها و عددها (Fact Table) را با کلیدهای ساده به چندین جدول توصیفی غیرنرمال‌شده (Dimension Tables) وصل می‌کند تا کوئری‌های BI سریع و خوانا باشند.",
      en: "An analytical data modeling pattern placing a central Fact table of numeric events surrounded by denormalized Dimension tables for fast, simple BI joins.",
    },
    analogy: {
      fa: "مثل دفتر ثبت فروش در مرکز میز که هر سطرش فقط به سه دفترچهٔ کوتاه «مشتری»، «کالا» و «تقویم» اشاره می‌کند.",
      en: "Like a sales ledger at the center of a desk pointing out to simple lookup cards for Customer, Product, and Calendar.",
    },
    related: ["Fact & Dimension Tables", "Snowflake Schema", "Data Warehouse"],
  },
  {
    term: "Snowflake Schema",
    fa: "مدل دانه‌برفی (Snowflake Schema)",
    category: "data-engineering",
    definition: {
      fa: "نسخهٔ نرمال‌شده‌تر مدل ستاره‌ای که در آن جداول Dimension خود به زیرجداول سلسله‌مراتبی (مثلاً کالا ← زیرشاخه ← دسته‌بندی) شکسته می‌شوند تا تکرار داده کمتر شود، هرچند تعداد Joinها افزایش می‌یابد.",
      en: "A more normalized extension of Star Schema where dimension tables split into hierarchical sub-tables (e.g., Product -> Subcategory -> Category) to reduce redundancy at the cost of extra joins.",
    },
    analogy: {
      fa: "مثل اینکه به‌جای نوشتن نام استان و کشور کنار هر شهر، دفترچهٔ شهر به دفترچهٔ استان و آن هم به دفترچهٔ کشور ارجاع دهد.",
      en: "Like splitting an address book into separate City, State, and Country lists to avoid repeating names, requiring a couple more page flips.",
    },
    related: ["Star Schema", "Normalization", "Fact & Dimension Tables"],
  },
  {
    term: "Fact & Dimension Tables",
    fa: "جداول واقعیت و بُعد (Fact & Dimension)",
    category: "data-engineering",
    definition: {
      fa: "دو ستون اصلی مدل‌سازی تحلیلی: جدول Fact رویدادهای قابل اندازه‌گیری (مبلغ، تعداد، زمان) را نگه می‌دارد و جداول Dimension بافت توصیفی آن‌ها (چه کسی، چه چیزی، کجا، چه زمانی) را برای فیلتر و گروه‌بندی فراهم می‌کنند.",
      en: "The two building blocks of dimensional modeling: Fact tables store measurable events (amounts, counts, timestamps), while Dimension tables store descriptive context (who, what, where, when) for filtering and grouping.",
    },
    analogy: {
      fa: "در یک فاکتور، «۵۰۰ هزار تومان بابت ۲ عدد» واقعیت (Fact) است و «توسط سارا، در شعبهٔ تهران، روز سه‌شنبه» ابعاد (Dimensions) هستند.",
      en: "On a receipt, '$42 for 2 items' is the Fact; 'bought by Sara, at the Downtown store, on Tuesday' are the Dimensions.",
    },
    related: ["Star Schema", "SCD Type 2", "Data Warehouse"],
  },
  {
    term: "SCD Type 2",
    fa: "بُعد کم‌تغییر نوع ۲ (SCD Type 2)",
    category: "data-engineering",
    definition: {
      fa: "تکنیک نگهداری تاریخچهٔ کامل تغییرات یک جدول Dimension (مثل تغییر شهر یا طرح اشتراک مشتری) از طریق افزودن ردیف جدید با بازهٔ اعتبار (`valid_from`, `valid_to`) به‌جای بازنویسی ردیف قدیمی.",
      en: "A Slowly Changing Dimension technique preserving full historical attribute changes (like a customer's city or pricing tier) by inserting a new row with effective date ranges rather than overwriting old values.",
    },
    analogy: {
      fa: "مثل سابقهٔ نشانی در پروندهٔ رسمی: وقتی مشتری اسباب‌کشی می‌کند، نشانی قبلی را پاک نمی‌کنی بلکه تاریخ پایانش را می‌زنی و نشانی جدید را با تاریخ شروع ثبت می‌کنی.",
      en: "Like an address history log: when a customer moves, you close out the old address with an end date and add a new current row so past reports stay accurate.",
    },
    related: ["Fact & Dimension Tables", "Star Schema", "Data Warehouse"],
  },
  {
    term: "Data Skew",
    fa: "چولگی داده (Data Skew)",
    category: "data-engineering",
    definition: {
      fa: "توزیع نامتوازن کلیدها در پردازش توزیع‌شده (مثل میلیون‌ها رکورد با کلید `null` یا یک کاربر پرمصرف) که باعث می‌شود یک کارگر (Worker) ساعت‌ها درگیر بماند درحالی‌که بقیه بیکارند.",
      en: "Uneven distribution of records across partitions in distributed processing (e.g., millions of `null` keys or one hot account), causing one worker to straggle while the rest sit idle.",
    },
    analogy: {
      fa: "مثل ۱۰ صندوق فروشگاهی که ۹ تایشان خالی‌اند اما همهٔ مشتریان با سبدهای پر پشت یک صندوق خاص صف کشیده‌اند.",
      en: "Like ten checkout lanes where nine sit empty while everyone with overloaded carts piles into a single lane.",
    },
    related: ["Apache Spark", "Broadcast Join", "Partitioning"],
  },
  {
    term: "Broadcast Join",
    fa: "اتصال پخشی (Broadcast Join)",
    category: "data-engineering",
    definition: {
      fa: "بهینه‌سازی Join در سیستم‌های توزیع‌شده که به‌جای جابه‌جایی سنگین جدول عظیم در شبکه (Shuffle)، یک نسخه از جدول کوچک را به حافظهٔ تمام گره‌ها ارسال می‌کند تا Join به‌صورت محلی و بسیار سریع انجام شود.",
      en: "A distributed join optimization that sends a full copy of a small lookup table to every worker node's memory, eliminating expensive network shuffling of the large table.",
    },
    analogy: {
      fa: "به‌جای ارسال میلیون‌ها پرونده از سراسر کشور به یک دفتر مرکزی، یک کپی از دفترچهٔ کوتاه کدهای پستی را برای همهٔ شعب می‌فرستی تا هر شعبه همان‌جا کارش را تمام کند.",
      en: "Instead of shipping millions of orders to headquarters, mail a thin copy of the 50-row tax table to every branch so each joins locally.",
    },
    related: ["Apache Spark", "Data Skew", "Join"],
  },
  {
    term: "Data Contract",
    fa: "قرارداد داده (Data Contract)",
    category: "data-engineering",
    definition: {
      fa: "توافق رسمی و قابل اجرا بین تولیدکنندهٔ داده (تیم بک‌اند) و مصرف‌کنندهٔ آن (تیم داده یا هوش مصنوعی) روی اسکیما، معناشناسی، کیفیت و SLA تا تغییرات بی‌خبر پایپ‌لاین‌ها و مدل‌ها را نشکند.",
      en: "An explicit, machine-enforced agreement between data producers and consumers specifying schema, semantics, quality rules, and SLAs so upstream changes never silently break downstream pipelines.",
    },
    analogy: {
      fa: "مثل برچسب مشخصات استاندارد روی قطعات کارخانه: تأمین‌کننده حق ندارد بدون اطلاع قبلی قطر پیچ را عوض کند چون خط مونتاژ بعدی متوقف می‌شود.",
      en: "Like an engineering spec sheet between supplier and factory: you can't silently change a bolt's thread size without breaking the assembly line.",
    },
    related: ["Contract Testing", "Data Lineage", "SLA vs SLO vs SLI"],
  },
  {
    term: "Data Lineage",
    fa: "تبارشناسی داده (Data Lineage)",
    category: "data-engineering",
    definition: {
      fa: "نقشهٔ کامل مسیر حرکت و تبدیل داده از منبع اولیه تا جداول تحلیلی و داشبوردها؛ به تیم کمک می‌کند قبل از تغییر یک ستون ببیند کدام گزارش‌ها تحت‌تأثیر قرار می‌گیرند و ریشهٔ خطای عددها را سریع بیابد.",
      en: "End-to-end visibility into where data originates, how it transforms across pipelines, and which dashboards or ML models consume it — vital for impact analysis and debugging bad numbers.",
    },
    analogy: {
      fa: "مثل شجره‌نامه و کد رهگیری زنجیرهٔ غذایی: اگر یک عدد در داشبورد مشکوک بود، دقیقاً می‌بینی از کدام جدول و کدام سرویس آمده است.",
      en: "Like farm-to-table traceability: when a dashboard metric looks wrong, you can trace it straight back to the exact upstream table and transform.",
    },
    related: ["dbt", "Data Contract", "Medallion Architecture"],
  },
  {
    term: "Medallion Architecture",
    fa: "معماری مدال (Bronze / Silver / Gold)",
    category: "data-engineering",
    definition: {
      fa: "الگوی سه‌لایه در سازمان‌دهی داده‌های Lakehouse: لایهٔ برنز (دادهٔ خام دست‌نخورده)، لایهٔ نقره (پاک‌سازی‌شده، یکدست و بدون تکرار) و لایهٔ طلا (تجمیع‌شده و آماده برای داشبورد و مدل‌های کسب‌وکار).",
      en: "A three-tier lakehouse organization pattern: Bronze (raw, immutable ingestion), Silver (cleaned, deduplicated, conformed), and Gold (business-level aggregates ready for BI and ML).",
    },
    analogy: {
      fa: "مثل پالایش سنگ معدن: برنز سنگ خام است، نقره فلز خالص‌شده و طلا سکهٔ ضرب‌شده و آمادهٔ استفاده.",
      en: "Like refining ore: Bronze is raw rock, Silver is purified metal, and Gold is minted coin ready for commerce.",
    },
    related: ["Data Lakehouse", "ELT", "dbt"],
  },
  {
    term: "Change Data Capture (CDC)",
    fa: "ضبط تغییرات داده (CDC)",
    category: "data-engineering",
    definition: {
      fa: "الگوی استخراج لحظه‌ای تغییرات (Insert/Update/Delete) از لاگ تراکنش پایگاه‌داده (مثل WAL در PostgreSQL با ابزارهایی مانند Debezium) بدون وارد کردن فشار کوئری‌های تکراری روی دیتابیس اصلی.",
      en: "Streaming row-level inserts, updates, and deletes in near real time directly from a database's write-ahead transaction log (e.g., via Debezium) without polling heavy queries against production.",
    },
    analogy: {
      fa: "به‌جای اینکه هر پنج دقیقه تمام کتاب‌های کتابخانه را دوباره بشماری، صرفاً دفتر ثبت امانت و برگشت را می‌خوانی تا دقیقاً بدانی چه چیزی تغییر کرده است.",
      en: "Instead of recounting every book on the shelves every five minutes, you just watch the checkout ledger as entries happen.",
    },
    related: ["Write-ahead Log", "Kafka", "Outbox Pattern"],
  },
  {
    term: "Backfill",
    fa: "بازپرکردن داده‌های گذشته (Backfill)",
    category: "data-engineering",
    definition: {
      fa: "اجرای دوبارهٔ یک پایپ‌لاین داده برای بازه‌های زمانی گذشته (مثلاً پس از رفع باگ در منطق محاسبه یا افزودن ستون جدید) به‌گونه‌ای که داده‌های تاریخی بدون ایجاد رکورد تکراری بازسازی شوند.",
      en: "Re-running a data pipeline over historical time partitions (for instance after fixing a metric bug or adding a column) to regenerate accurate past data without creating duplicates.",
    },
    analogy: {
      fa: "مثل اصلاح فرمول یک اکسل مالی و کشیدن آن روی ستون‌های ماه‌های گذشته تا گزارش کل سال یکدست شود.",
      en: "Like fixing a bug in a spreadsheet formula and re-applying it across last year's monthly tabs so history matches the new logic.",
    },
    related: ["Idempotent Pipeline", "Apache Airflow", "Partitioning"],
  },
  {
    term: "Idempotent Pipeline",
    fa: "پایپ‌لاین ایدمپوتنت (Idempotent Pipeline)",
    category: "data-engineering",
    definition: {
      fa: "پایپ‌لاین داده‌ای که اگر یک بازهٔ زمانی (مثلاً پارتیشن روز سه‌شنبه) چند بار پشت سر هم اجرا شود، نتیجهٔ نهایی دقیقاً یکسان باشد و باعث دوبرابر شدن ارقام نشود — معمولاً با الگوی Delete-Write یا MERGE روی پارتیشن.",
      en: "A data pipeline where re-running the same time partition multiple times produces the exact same final table state without duplicating rows — typically via atomic partition overwrite or MERGE.",
    },
    analogy: {
      fa: "مثل دکمهٔ «بازنویسی کامل صفحهٔ سه‌شنبه» در دفترچه به‌جای نوشتن دوبارهٔ همان فاکتورها زیر هم.",
      en: "Like replacing Tuesday's ledger page wholesale rather than appending the same receipts a second time.",
    },
    related: ["Backfill", "Idempotent", "Apache Airflow"],
  },
  {
    term: "A/B Testing",
    fa: "آزمون A/B (آزمایش کنترل‌شده)",
    category: "data-engineering",
    definition: {
      fa: "آزمایش آماری تصادفی‌سازی‌شده که کاربران را به گروه کنترل (A) و گروه تغییر (B) تقسیم می‌کند تا اثر علّی یک تغییر محصولی یا الگوریتمی را با توان آماری کافی و بدون تکیه بر حدس بسنجد.",
      en: "A randomized controlled experiment splitting users into control (A) and treatment (B) variants to measure the true causal impact of a product or ranking change with statistical rigor.",
    },
    analogy: {
      fa: "مثل دادن دو چیدمان متفاوت منو به دو نیمهٔ تصادفی از مشتریان یک رستوران در همان شب تا بفهمی کدام منو واقعاً سفارش را بیشتر می‌کند.",
      en: "Like handing two randomly split halves of tonight's diners slightly different menus to prove which layout truly increases orders.",
    },
    related: ["Sample Ratio Mismatch", "Feature Flag", "Data Contract"],
  },
  {
    term: "Sample Ratio Mismatch",
    fa: "عدم تطابق نسبت نمونه (SRM)",
    category: "data-engineering",
    definition: {
      fa: "خطای هشداردهنده در آزمون A/B زمانی که نسبت واقعی کاربران در گروه‌ها با نسبت برنامه‌ریزی‌شده (مثلاً ۵۰/۵۰) تفاوت آماری معنادار دارد و نشان می‌دهد باگ در تخصیص یا لاگ‌گیری نتایج آزمایش را بی‌اعتبار کرده است.",
      en: "A critical A/B test validity alert when the observed traffic split significantly diverges from the configured ratio (e.g., 50/50), signaling a bucketing, bot, or telemetry bug that invalidates results.",
    },
    analogy: {
      fa: "اگر سکهٔ سالم را ۱۰ هزار بار بیندازی و ۶ هزار بار شیر بیاید، قبل از هر نتیجه‌گیری می‌فهمی سکه یا شمارشگر خراب است.",
      en: "If a supposedly fair coin lands heads 6,000 times out of 10,000, you stop and fix the coin before trusting any conclusions.",
    },
    related: ["A/B Testing", "Observability", "Feature Flag"],
  },
  {
    term: "PII Masking",
    fa: "پوشاندن داده‌های هویتی (PII Masking)",
    category: "data-engineering",
    definition: {
      fa: "حذف، رمزنگاری یا جایگزینی امن اطلاعات قابل شناسایی فرد (مثل شماره ملی، ایمیل و تلفن) در جداول تحلیلی و محیط‌های آزمایشی تا تحلیلگران و مدل‌های هوش مصنوعی بدون نقض حریم خصوصی کار کنند.",
      en: "Redacting, hashing, or tokenizing Personally Identifiable Information (emails, phone numbers, IDs) in analytical tables and non-production environments to protect user privacy and compliance.",
    },
    analogy: {
      fa: "مثل سیاه‌کردن نام و شمارهٔ تماس بیمار روی برگهٔ آزمایش قبل از ارسال آمار به تیم پژوهش دانشگاه.",
      en: "Like redacting patient names and phone numbers from lab forms before sharing clinical data with researchers.",
    },
    related: ["Hashing", "Principle of Least Privilege", "Data Warehouse"],
  },
];
