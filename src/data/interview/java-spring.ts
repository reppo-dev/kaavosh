import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual Java & Spring Boot interview questions (10 questions).
 * Consumed by: /interview hub, /interview/java-spring page.
 */
export const javaSpringInterview: InterviewField = {
  slug: "java-spring",
  icon: "server",
  accent: "rose",
  title: { fa: "مصاحبه جاوا و اسپرینگ (Java / Spring)", en: "Java & Spring Boot Interview" },
  description: {
    fa: "مدل حافظه JVM و GCهای مدرن (G1/ZGC)، قرارداد equals/hashCode، هم‌روندی و Virtual Threads، IoC و Bean Scope در Spring، دام‌های @Transactional و Hibernate N+1.",
    en: "JVM memory & G1/ZGC, equals/hashCode contract, concurrency & Virtual Threads (Loom), Streams, Spring IoC/DI, @Transactional proxy traps, and JPA/Hibernate N+1.",
  },
  questions: [
    {
      id: "java-equals-hashcode-contract-hashmap",
      question: {
        fa: "قرارداد بین `equals()` و `hashCode()` در جاوا چیست و اگر فقط `equals()` را بازنویسی کنید اما `hashCode()` را نه، در `HashMap` چه اتفاقی می‌افتد؟",
        en: "What is the Java `equals()` and `hashCode()` contract, and what breaks in a `HashMap` if you override `equals()` without overriding `hashCode()`?",
      },
      difficulty: "junior",
      tags: ["java", "hashmap", "collections", "fundamentals"],
      quickAnswer: {
        fa: "اگر `a.equals(b)` درست باشد، حتماً باید `a.hashCode() == b.hashCode()` باشد (برعکسش الزاماً درست نیست — برخورد هش مجاز است). اگر `hashCode()` بازنویسی نشود، دو شیء منطقاً برابر به سطل‌های متفاوتی در `HashMap` می‌روند و `map.get(key2)` با وجود برابر بودن با `key1` مقدار `null` برمی‌گرداند.",
        en: "Equal objects MUST return identical `hashCode()` values (unequal objects may share a hash). Overriding `equals()` without `hashCode()` sends logically equal keys to different `HashMap` buckets, so `map.get()` returns `null` and `HashSet` stores duplicates.",
      },
      steps: [
        {
          title: { fa: "خطر کلیدهای تغییرپذیر (Mutable Keys)", en: "Why HashMap keys should be immutable" },
          detail: {
            fa: "اگر فیلدهای مؤثر در `hashCode()` پس از درج در `HashMap` تغییر کنند، شیء در سطل قدیمی گم می‌شود؛ استفاده از Java `record` (جاوا ۱۶+) به‌صورت خودکار کلیدهای Immutable با `equals`/`hashCode` دقیق می‌سازد.",
            en: "Mutating a key after insertion strands it in the wrong bucket; Java `record` classes generate immutable fields with correct `equals`/`hashCode` automatically.",
          },
        },
      ],
      followUps: [
        { fa: "در جاوا ۸ به بعد، وقتی تعداد برخوردها در یک سطل `HashMap` زیاد شود (بیش از ۸)، ساختار سطل چطور تغییر می‌کند تا بدترین زمان `O(log n)` بماند؟", en: "How does Java 8+ `HashMap` convert long collision chains into Red-Black Trees?" },
      ],
      visual: "hash-table",
      source: "docs.oracle.com",
      sources: ["https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode()"],
    },
    {
      id: "java-jvm-memory-gc-g1-zgc",
      question: {
        fa: "ساختار حافظهٔ JVM (Heap نسلی، Metaspace، Stack) چگونه است و تفاوت جمع‌آوری‌کننده‌های G1GC و ZGC چیست؟",
        en: "How is JVM memory structured (Young/Old Heap, Metaspace, Thread Stacks), and how do G1GC and ZGC differ?",
      },
      difficulty: "mid",
      tags: ["java", "jvm", "garbage-collection", "performance"],
      quickAnswer: {
        fa: "Heap به نسل جوان (Eden و Survivorها برای اشیای کوتاه‌عمر که سریع پاک می‌شوند) و نسل قدیم (Old Gen) تقسیم می‌شود، فرادادهٔ کلاس‌ها در Metaspace (حافظهٔ بومی) و فریم متدها در Stack هر نخ است. G1GC پیش‌فرض متعادل با مکث ده‌ها میلی‌ثانیه‌ای است، درحالی‌که Generational ZGC با Load Barrierهای هم‌روند مکث GC را حتی در Heapهای چندصدگیگابایتی زیر ۱ میلی‌ثانیه نگه می‌دارد.",
        en: "The Heap separates short-lived objects (Young Gen: Eden/Survivor) from long-lived ones (Old Gen), class metadata lives in native Metaspace, and each thread owns a Stack. G1GC balances throughput with tens-of-ms pauses, while Generational ZGC uses concurrent colored pointers to keep pauses sub-millisecond even on multi-hundred-GB heaps.",
      },
      steps: [
        {
          title: { fa: "چرا هنوز در جاوا Memory Leak رخ می‌دهد؟", en: "How memory leaks happen despite GC" },
          detail: {
            fa: "نگه‌داشتن ارجاع به اشیای بی‌استفاده در کالکشن‌های `static`، کش‌های بدون سقف اندازه یا `ThreadLocal`هایی که روی Thread Pool پاک (`remove()`) نشده‌اند مانع آزادشدن حافظه توسط GC می‌شود.",
            en: "Unbounded static maps, listener registrations, or uncleaned `ThreadLocal` values in pooled threads keep dead objects reachable forever.",
          },
        },
      ],
      followUps: [
        { fa: "در محیط کانتینر Docker، چطور مطمئن می‌شوید JVM سقف حافظهٔ cgroup را به‌جای کل رم میزبان بشناسد (`MaxRAMPercentage`)؟", en: "How does `-XX:MaxRAMPercentage` keep JVM containers from getting OOMKilled?" },
      ],
      visual: "os-memory",
      source: "docs.oracle.com",
      sources: ["https://docs.oracle.com/en/java/javase/21/gctuning/"],
    },
    {
      id: "java-virtual-threads-loom-vs-platform",
      question: {
        fa: "Virtual Threads (Project Loom در Java 21) چطور هم‌روندی در جاوا را دگرگون کرد و چه تفاوتی با Platform Threads و WebFlux (Reactive) دارد؟",
        en: "How do Java 21 Virtual Threads (Project Loom) transform concurrency compared to Platform Threads and Reactive (WebFlux) code?",
      },
      difficulty: "mid",
      tags: ["java", "virtual-threads", "loom", "concurrency"],
      quickAnswer: {
        fa: "Platform Thread نگاشت ۱-به-۱ با نخ سیستم‌عامل دارد و هنگام I/O مسدود می‌شود (محدود به چند صد تا چند هزار نخ). Virtual Thread توسط JVM مدیریت می‌شود: به‌محض I/O مسدودکننده (JDBC، HTTP)، از نخ حامل (Carrier Thread) جدا (Unmount) می‌شود تا میلیون‌ها درخواست هم‌زمان با کد سادهٔ خطی بدون پیچیدگی Reactive اجرا شوند.",
        en: "Platform threads map 1:1 to expensive OS threads. Virtual Threads are lightweight JVM-scheduled threads that automatically unmount from carrier OS threads during blocking I/O (HTTP, JDBC), allowing simple synchronous code to scale to hundreds of thousands of concurrent requests without Reactive callback complexity.",
      },
      steps: [
        {
          title: { fa: "دام Pinning و زمان استفادهٔ نادرست", en: "Thread pinning & CPU-bound limits" },
          detail: {
            fa: "Virtual Thread برای کارهای CPU-bound سرعت اضافه ایجاد نمی‌کند؛ و در جاوا ۲۱ اجرای I/O داخل بلوک `synchronized` باعث Pinning نخ حامل می‌شد (که با `ReentrantLock` یا ارتقا به جاوا ۲۴ / JEP 491 رفع شده است).",
            en: "Virtual threads accelerate I/O-bound workloads, not CPU loops; avoid blocking I/O inside `synchronized` on Java 21 (use `ReentrantLock` or Java 24 JEP 491) to prevent carrier thread pinning.",
          },
        },
      ],
      followUps: [
        { fa: "چرا نباید Virtual Threadها را در یک Thread Pool ثابت کش (Pool) کنید؟", en: "Why should you never pool Virtual Threads and instead limit concurrency with a `Semaphore`?" },
      ],
      visual: "os-memory",
      source: "openjdk.org",
      sources: ["https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html"],
    },
    {
      id: "java-synchronized-volatile-reentrantlock-jmm",
      question: {
        fa: "در مدل حافظهٔ جاوا (JMM)، تفاوت `volatile`، `synchronized` و `ReentrantLock` چیست؟",
        en: "In the Java Memory Model (JMM), how do `volatile`, `synchronized`, and `ReentrantLock` differ?",
      },
      difficulty: "mid",
      tags: ["java", "concurrency", "jmm", "locking"],
      quickAnswer: {
        fa: "`volatile` تنها دیده شدن آخرین مقدار میان نخ‌ها (Visibility) و جلوگیری از بازچینی را تضمین می‌کند اما عملیات مرکب مثل `count++` را اتمی نمی‌کند (برای آن از `AtomicInteger` استفاده کنید). `synchronized` هم Visibility و هم Mutual Exclusion می‌دهد. `ReentrantLock` علاوه بر این‌ها قابلیت `tryLock` با Timeout، قفل منصفانه (Fairness) و Interruptible Lock ارائه می‌دهد.",
        en: "`volatile` guarantees cross-thread visibility and ordering (not compound atomicity like `count++` — use `AtomicInteger`). `synchronized` adds mutual exclusion automatically released on exit. `ReentrantLock` adds `tryLock(timeout)`, interruptible locking, multiple `Condition` queues, and optional fairness.",
      },
      steps: [
        {
          title: { fa: "آزادسازی تضمینی در `finally`", en: "Always unlock in `finally`" },
          detail: {
            fa: "برخلاف `synchronized` که JVM خودکار قفل را آزاد می‌کند، در `ReentrantLock` حتماً باید `lock.unlock()` را در بلوک `finally` بگذارید تا در صورت Exception بن‌بست دائمی رخ ندهد.",
            en: "Always pair `lock.lock()` with `try { ... } finally { lock.unlock(); }` so exceptions never permanently deadlock waiting threads.",
          },
        },
      ],
      followUps: [
        { fa: "`ConcurrentHashMap` چطور بدون قفل‌کردن کل نقشه، خواندن و نوشتن هم‌زمان پرسرعت ارائه می‌دهد؟", en: "How does `ConcurrentHashMap` achieve high concurrency without a global table lock?" },
      ],
      visual: "os-memory",
      source: "docs.oracle.com",
      sources: ["https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html"],
    },
    {
      id: "java-streams-lazy-evaluation-parallel-pitfalls",
      question: {
        fa: "ارزیابی تنبل (Lazy Evaluation) در Java Streams چطور کار می‌کند و چرا استفادهٔ کورکورانه از `.parallelStream()` در سرور وب خطرناک است؟",
        en: "How does Lazy Evaluation work in Java Streams, and why is blindly calling `.parallelStream()` dangerous inside web servers?",
      },
      difficulty: "junior",
      tags: ["java", "streams", "functional", "concurrency"],
      quickAnswer: {
        fa: "عملیات میانی Stream (`filter`, `map`) هیچ پردازشی اجرا نمی‌کنند تا یک عملیات پایانی (`collect`, `findFirst`) صدا زده شود؛ آنگاه عناصر تک‌تک در خط لوله می‌گذرند (Short-circuiting). `.parallelStream()` به‌طور پیش‌فرض از `ForkJoinPool.commonPool()` سراسری کل JVM استفاده می‌کند؛ اگر داخلش I/O مسدودکننده باشد کل سرویس‌های دیگر را گرسنه (Starve) می‌کند.",
        en: "Intermediate ops (`filter`, `map`) are lazy and fuse into one pass only when a terminal op (`toList`, `findFirst`) runs. `.parallelStream()` shares the JVM-wide `ForkJoinPool.commonPool()`, so running blocking I/O or unmeasured tasks inside it can starve unrelated request threads across the whole server.",
      },
      steps: [
        {
          title: { fa: "چه زمانی Parallel Stream واقعاً سریع‌تر است؟", en: "When parallel streams win" },
          detail: {
            fa: "تنها روی کالکشن‌های بزرگ و قابل تقسیم سریع (`ArrayList`/آرایه، نه `LinkedList`) برای محاسبات خالص CPU بدون عوارض جانبی.",
            en: "Only on large splittable data structures (arrays/`ArrayList`, never `LinkedList`) performing pure CPU work with no shared mutable state.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در جاوا توصیه نمی‌شود از `Optional` به‌عنوان فیلد کلاس یا پارامتر متد استفاده کنید و فقط برای نوع بازگشتی مناسب است؟", en: "Why is `Optional<T>` designed for return types rather than fields or method parameters?" },
      ],
      visual: "array-ops",
      source: "docs.oracle.com",
      sources: ["https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html"],
    },
    {
      id: "spring-ioc-di-constructor-vs-field-scopes",
      question: {
        fa: "چرا در Spring Boot تزریق وابستگی از طریق Constructor به‌جای `@Autowired` روی فیلد توصیه می‌شود و Bean Scope پیش‌فرض در Spring چیست؟",
        en: "Why does Spring Boot strongly recommend Constructor Injection over `@Autowired` field injection, and what is the default Bean scope?",
      },
      difficulty: "junior",
      tags: ["spring-boot", "di", "ioc", "testing"],
      quickAnswer: {
        fa: "تزریق از طریق Constructor اجازه می‌دهد فیلدها `final` (Immutable) باشند، وابستگی‌های ضروری صریح دیده شوند، وابستگی چرخه‌ای فوراً در بالا آمدن کشف شود و تست واحد بدون بالا آوردن کل کانتینر Spring ممکن باشد. Scope پیش‌فرض هر Bean در Spring برابر `singleton` است؛ بنابراین Beanها باید Stateless باشند تا بین درخواست‌های هم‌زمان Race Condition نسازند.",
        en: "Constructor injection enables `final` immutable fields, makes required dependencies explicit, fails fast on circular dependencies, and lets you unit-test classes with plain `new` without booting Spring. Beans default to `singleton` scope — keep them stateless so concurrent HTTP threads never corrupt shared fields.",
      },
      steps: [
        {
          title: { fa: "دام تزریق Bean کوتاه‌عمر (`prototype`/`request`) در `singleton`", en: "Injecting narrower scopes into a singleton" },
          detail: {
            fa: "اگر یک Bean با Scope `prototype` را مستقیم در یک `singleton` تزریق کنید، فقط یک‌بار ساخته می‌شود! برای نمونهٔ تازه در هر استفاده از `ObjectProvider<T>` یا Scoped Proxy استفاده کنید.",
            en: "Injecting a `prototype` bean directly into a `singleton` instantiates it only once; use `ObjectProvider<T>` or scoped proxies when fresh instances are needed.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `@Component`، `@Service`، `@Repository` و `@Bean` در Spring چیست؟", en: "What extra behavior does `@Repository` provide beyond `@Component` (exception translation)?" },
      ],
      visual: "http-request",
      source: "docs.spring.io",
      sources: ["https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html"],
    },
    {
      id: "spring-transactional-proxy-pitfalls-rollback",
      question: {
        fa: "انوتیشن `@Transactional` در Spring زیرپرده چطور کار می‌کند و ۳ دام معروف که باعث می‌شود تراکنش اصلاً اجرا یا Rollback نشود کدامند؟",
        en: "How does Spring's `@Transactional` work under the hood, and what are the top 3 traps where transactions silently fail to start or roll back?",
      },
      difficulty: "mid",
      tags: ["spring-boot", "transactions", "aop", "database"],
      quickAnswer: {
        fa: "Spring دور Bean یک AOP Proxy می‌سازد که پیش از ورود به متد تراکنش را باز و پس از خروج Commit/Rollback می‌کند. سه دام معروف: ۱) فراخوانی داخلی (`this.otherMethod()`) که Proxy را دور می‌زند؛ ۲) گذاشتن `@Transactional` روی متد `private`؛ ۳) پرتاب Checked Exception که به‌طور پیش‌فرض Rollback نمی‌شود مگر `rollbackFor = Exception.class` تنظیم شود.",
        en: "Spring wraps beans in an AOP proxy that opens/commits transactions around incoming calls. Top 3 traps: 1) self-invocation (`this.save()`) bypasses the proxy; 2) annotating `private` methods; 3) checked exceptions do NOT trigger rollback by default unless `rollbackFor = Exception.class` is specified.",
      },
      steps: [
        {
          title: { fa: "پرهیز از تماس شبکه داخل `@Transactional`", en: "Never call external HTTP APIs inside `@Transactional`" },
          detail: {
            fa: "باز نگه‌داشتن تراکنش دیتابیس حین فراخوانی یک API بیرونی کند، اتصال‌های HikariCP Pool را قفل کرده و کل سرویس را از پا می‌اندازد.",
            en: "Holding a database transaction open across slow external HTTP calls exhausts the HikariCP connection pool and stalls the whole service.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت `Propagation.REQUIRED` و `Propagation.REQUIRES_NEW` در `@Transactional` چیست و چه خطری برای Connection Pool دارد؟", en: "How can `Propagation.REQUIRES_NEW` cause connection pool deadlock under high load?" },
      ],
      visual: "sql-query",
      source: "docs.spring.io",
      sources: ["https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html"],
    },
    {
      id: "spring-jpa-hibernate-n-plus-one-fetch",
      question: {
        fa: "مشکل N+1 Query در JPA/Hibernate چطور رخ می‌دهد و چگونه با `JOIN FETCH`، `@EntityGraph` یا DTO Projection آن را برطرف می‌کنید؟",
        en: "How does the JPA/Hibernate N+1 query problem happen, and how do you fix it with `JOIN FETCH`, `@EntityGraph`, or DTO projections?",
      },
      difficulty: "mid",
      tags: ["java", "jpa", "hibernate", "sql"],
      quickAnswer: {
        fa: "وقتی فهرست N سفارش را با یک کوئری می‌خوانید و سپس درون حلقه به رابطهٔ Lazy `order.getItems()` دسترسی می‌زنید، Hibernate به ازای هر سفارش یک کوئری جدا می‌زند (در کل N+1 کوئری). راه‌حل: استفاده از `JOIN FETCH` یا `@EntityGraph` در کوئری برای بارگذاری یکجا، `@BatchSize` برای بارگذاری دسته‌ای، و برای گزارش‌های فقط‌خواندنی استفاده از DTO Projection (بدون Dirty Checking).",
        en: "Fetching N parent rows in 1 query and touching a `LAZY` association inside a loop triggers N extra SQL queries. Fix it using JPQL `JOIN FETCH` or `@EntityGraph` for eager query-specific loading, `@BatchSize` for paginated collections, or lightweight DTO projections for read-only views.",
      },
      steps: [
        {
          title: { fa: "خطر ترکیب `JOIN FETCH` روی کالکشن با Pagination", en: "Pagination trap with collection `JOIN FETCH`" },
          detail: {
            fa: "ترکیب `JOIN FETCH` روی رابطهٔ `OneToMany` با `Pageable` باعث می‌شود Hibernate کل جدول را در حافظه بخواند و در RAM صفحه‌بندی کند؛ راه‌حل دوکوئری کردن (اول IDهای صفحه، سپس Fetch با `IN`) است.",
            en: "Combining `Pageable` with a `OneToMany` `JOIN FETCH` forces in-memory pagination; fetch the paginated IDs first, then `JOIN FETCH` `WHERE id IN (:ids)`.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در Spring Boot توصیه می‌شود `spring.jpa.open-in-view=false` تنظیم شود؟", en: "Why do production teams disable Open Session in View (`spring.jpa.open-in-view=false`)?" },
      ],
      visual: "sql-join",
      source: "docs.spring.io",
      sources: ["https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html"],
    },
    {
      id: "spring-boot-autoconfiguration-starters",
      question: {
        fa: "جادوی Auto-Configuration در Spring Boot چطور زیرپرده کار می‌کند و انوتیشن‌های `@ConditionalOnClass` و `@ConditionalOnMissingBean` چه نقشی دارند؟",
        en: "How does Spring Boot Auto-Configuration work under the hood with `@ConditionalOnClass` and `@ConditionalOnMissingBean`?",
      },
      difficulty: "junior",
      tags: ["spring-boot", "auto-configuration", "architecture"],
      quickAnswer: {
        fa: "Spring Boot فایل‌های ثبت‌شدهٔ `AutoConfiguration.imports` را در Classpath می‌خواند و کلاس‌های پیکربندی را تنها در صورت برقراری شرط‌ها فعال می‌کند: مثلاً اگر کتابخانهٔ Jackson در Classpath باشد (`@ConditionalOnClass`) و خود توسعه‌دهنده `ObjectMapper` سفارشی تعریف نکرده باشد (`@ConditionalOnMissingBean`)، یک نمونهٔ پیش‌فرض می‌سازد.",
        en: "Spring Boot scans `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` and evaluates `@Conditional*` rules — e.g., registering a default `DataSource` or `ObjectMapper` only if the library exists on the classpath (`@ConditionalOnClass`) and you haven't defined your own (`@ConditionalOnMissingBean`).",
      },
      steps: [
        {
          title: { fa: "عیب‌یابی Auto-Configuration", en: "Debugging auto-config decisions" },
          detail: {
            fa: "با اجرای اپلیکیشن با `--debug` یا `ConditionEvaluationReport` دقیقاً می‌بینید کدام Beanهای خودکار فعال و کدام‌ها و به چه دلیلی رد شده‌اند.",
            en: "Start with `--debug` to print the `ConditionEvaluationReport` showing exact positive and negative matches.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Spring Filter (سطح Servlet) با Spring MVC `HandlerInterceptor` چیست؟", en: "How do a Servlet `Filter` and a Spring MVC `HandlerInterceptor` differ in execution order and context?" },
      ],
      visual: "http-request",
      source: "docs.spring.io",
      sources: ["https://docs.spring.io/spring-boot/reference/using/auto-configuration.html"],
    },
    {
      id: "java-completablefuture-threadpool-backpressure",
      question: {
        fa: "چطور با `CompletableFuture` چند سرویس پایین‌دستی را موازی و با Timeout صدا می‌زنید و چرا در `ThreadPoolExecutor` صف بی‌حد (`LinkedBlockingQueue`) خطرناک است؟",
        en: "How do you compose parallel downstream calls with `CompletableFuture` and timeouts, and why is an unbounded `ExecutorService` queue dangerous?",
      },
      difficulty: "senior",
      tags: ["java", "completablefuture", "threadpool", "resilience"],
      quickAnswer: {
        fa: "با `CompletableFuture.supplyAsync(..., customExecutor)` همراه با `.orTimeout()` و `allOf()` می‌توان تماس‌های موازی را بدون مسدودکردن `commonPool` اجرا کرد. استفاده از `Executors.newFixedThreadPool()` یک صف بی‌نهایت می‌سازد که در زمان کندی سرویس مقصد، میلیون‌ها درخواست را در رم انباشته و باعث `OutOfMemoryError` می‌شود؛ همیشه `ThreadPoolExecutor` با صف محدود و `RejectedExecutionHandler` بسازید.",
        en: "Pass a dedicated executor to `CompletableFuture.supplyAsync()`, attach `.orTimeout()` / `.completeOnTimeout()`, and combine with `allOf()`. Avoid `Executors.newFixedThreadPool()` in production because its unbounded queue causes `OutOfMemoryError` under backpressure — configure a bounded `ThreadPoolExecutor` queue with explicit rejection handling.",
      },
      steps: [
        {
          title: { fa: "تفاوت `thenApply` با `thenApplyAsync`", en: "`thenApply` vs `thenApplyAsync`" },
          detail: {
            fa: "`thenApply` روی همان نخی که Future قبلی را تکمیل کرده اجرا می‌شود؛ برای جلوگیری از اجرای کار سنگین روی نخ I/O شبکه، از `thenApplyAsync(..., executor)` استفاده کنید.",
            en: "`thenApply` runs on the completing thread; use `thenApplyAsync(fn, pool)` to keep heavy post-processing off network I/O threads.",
          },
        },
      ],
      followUps: [
        { fa: "چطور در Spring Boot 3 با Micrometer Context Propagation شناسهٔ `traceId` را در MDC میان نخ‌های ناهمگام حفظ می‌کنید؟", en: "How do you propagate logging MDC / tracing context across async `CompletableFuture` threads?" },
      ],
      visual: "promise-async",
      source: "docs.oracle.com",
      sources: ["https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html"],
    },
  ],
};
