import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual Python interview questions (10 questions).
 * Consumed by: /interview hub, /interview/python page.
 */
export const pythonInterview: InterviewField = {
  slug: "python",
  icon: "code-2",
  accent: "sky",
  title: { fa: "مصاحبه پایتون (Python)", en: "Python Interview" },
  description: {
    fa: "GIL و هم‌روندی، asyncio، Generatorها و Decoratorها، مدیریت حافظه و GC، کپی سطحی و عمیق، آرگومان پیش‌فرض متغیر، Context Manager و بهینه‌سازی با __slots__.",
    en: "CPython GIL & concurrency, asyncio event loop, generators, decorators, memory & cyclic GC, mutable defaults, context managers, Pydantic/dataclasses, and MRO.",
  },
  questions: [
    {
      id: "py-mutable-default-args-shallow-deep-copy",
      question: {
        fa: "چرا استفاده از لیست یا دیکشنری به‌عنوان آرگومان پیش‌فرض تابع (`def f(items=[])`) در پایتون یک باگ معروف است و تفاوت Shallow Copy با Deep Copy چیست؟",
        en: "Why is using a mutable default argument (`def f(items=[])`) a classic Python bug, and how do shallow copy and deep copy differ?",
      },
      difficulty: "junior",
      tags: ["python", "mutability", "copy", "fundamentals"],
      quickAnswer: {
        fa: "آرگومان‌های پیش‌فرض در پایتون فقط «یک‌بار» هنگام تعریف تابع ارزیابی می‌شوند، نه در هر فراخوانی؛ پس همهٔ فراخوانی‌ها همان یک لیست مشترک را تغییر می‌دهند (راه‌حل: `items=None`). کپی سطحی فقط ظرف بیرونی را کپی می‌کند و به اشیای تودرتو ارجاع مشترک دارد، اما `copy.deepcopy` کل ساختار تودرتو را بازگشتی کپی می‌کند.",
        en: "Default arguments evaluate once at function definition time, so every call mutates the same shared list — always default to `None` and initialize inside the body. Shallow copy duplicates only the outer container (sharing nested objects), while `copy.deepcopy` recursively clones nested objects.",
      },
      steps: [
        {
          title: { fa: "الگوی صحیح در پایتون", en: "Idiomatic safe default" },
          detail: {
            fa: "بنویسید `def add_item(x, items=None): items = [] if items is None else items` تا هر فراخوانی بدون آرگومان لیست تازه و ایزوله داشته باشد.",
            en: "Use `items: list[str] | None = None` and assign `items = []` inside the function so calls never leak state.",
          },
        },
      ],
      followUps: [
        { fa: "چرا یک `tuple` که داخلش یک `list` دارد می‌تواند تغییر کند و آیا آن `tuple` به‌عنوان کلید `dict` قابل استفاده است؟", en: "Can a `tuple` containing a `list` be used as a dictionary key? Why not?" },
      ],
      visual: "scope-closure",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects"],
    },
    {
      id: "py-is-vs-equals-hashability-dict",
      question: {
        fa: "تفاوت عملگر `is` و `==` در پایتون چیست، چرا `a is b` گاهی برای عدد ۵ درست و برای ۱۰۰۰ غلط است و شرط کلیدشدن در `dict` چیست؟",
        en: "How do `is` and `==` differ in Python, why does `is` behave strangely on small integers, and what makes an object hashable?",
      },
      difficulty: "junior",
      tags: ["python", "equality", "hash-table", "internals"],
      quickAnswer: {
        fa: "`==` برابری مقدار (`__eq__`) را بررسی می‌کند اما `is` یکسان‌بودن آدرس حافظهٔ دو شیء (`id(a) == id(b)`) را چک می‌کند؛ CPython اعداد کوچک (-5 تا 256) را از قبل Intern/کش می‌کند، پس هرگز برای عدد یا رشته از `is` استفاده نکنید (فقط برای `None`). هر کلید `dict` باید Hashable باشد (هش ثابت در طول عمر و پیاده‌سازی سازگار `__hash__` و `__eq__`).",
        en: "`==` checks value equality (`__eq__`), while `is` checks object identity (`id()`). CPython interns small integers (-5..256), making `is` misleading for numbers/strings — reserve `is` for singletons like `None`. Dictionary keys must be hashable (immutable hash consistent with `__eq__`).",
      },
      steps: [
        {
          title: { fa: "قانون طلایی `__hash__` و `__eq__`", en: "Hash/equality invariant" },
          detail: {
            fa: "اگر `a == b` باشد، حتماً باید `hash(a) == hash(b)` باشد؛ در کلاس‌های سفارشی به‌محض تعریف `__eq__`، پایتون به‌طور خودکار `__hash__` را `None` می‌گذارد تا باگ پنهان در دیکشنری رخ ندهد.",
            en: "If `a == b`, `hash(a) == hash(b)` must hold; overriding `__eq__` sets `__hash__ = None` by default to prevent corrupted dict lookups.",
          },
        },
      ],
      followUps: [
        { fa: "از پایتون ۳.۷ به بعد چرا دیکشنری‌ها ترتیب درج را حفظ می‌کنند و ساختار Compact Dict چطور حافظه را کاهش داد؟", en: "How does Python 3.7+'s compact dict layout preserve insertion order while using less RAM?" },
      ],
      visual: "hash-table",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/reference/datamodel.html#object.__hash__"],
    },
    {
      id: "py-generators-yield-lazy-memory",
      question: {
        fa: "تفاوت Generatorها (`yield`) با List Comprehension چیست و در پردازش فایل‌های چندگیگابایتی چه مزیتی دارند؟",
        en: "How do Python Generators (`yield`) differ from List Comprehensions, and why are they critical for large file/data pipelines?",
      },
      difficulty: "junior",
      tags: ["python", "generators", "iterators", "memory"],
      quickAnswer: {
        fa: "List Comprehension تمام عناصر را یکجا می‌سازد و در رم نگه می‌دارد (`O(N)` حافظه). Generator به‌صورت تنبل (Lazy) در هر فراخوانی `next()` فقط یک آیتم تولید می‌کند و وضعیت محلی‌اش را معلق نگه می‌دارد (`O(1)` حافظه)، پس می‌توانید یک فایل ۵۰ گیگابایتی را روی سروری با ۱ گیگ رم خط‌به‌خط پردازش کنید.",
        en: "A list comprehension materializes all elements in RAM at once (`O(N)` memory), whereas a generator yields one item lazily on demand (`O(1)` memory), pausing its frame between `next()` calls — ideal for streaming multi-GB logs or ETL pipelines.",
      },
      steps: [
        {
          title: { fa: "یک‌بارمصرف بودن Generator", en: "Single-pass exhaustion" },
          detail: {
            fa: "برخلاف لیست، Generator پس از یک‌بار پیمایش خالی می‌شود و از اندیس‌گذاری مستقیم (`gen[5]`) پشتیبانی نمی‌کند؛ با `itertools.islice` و `yield from` می‌توان پایپلاین‌های تمیز و ماژولار ساخت.",
            en: "Generators exhaust after one pass and can't be indexed directly; compose them cleanly with `yield from` and `itertools`.",
          },
        },
      ],
      followUps: [
        { fa: "در پایتون `yield from` دقیقاً چه کاری انجام می‌دهد که یک حلقهٔ سادهٔ `for x in sub: yield x` انجام نمی‌دهد؟", en: "What does `yield from` delegate beyond a plain `for` loop?" },
      ],
      visual: "etl-pipeline",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/howto/functional.html#generators"],
    },
    {
      id: "py-decorators-closures-functools-wraps",
      question: {
        fa: "Decorator در پایتون چطور کار می‌کند، چرا باید داخلش از `@functools.wraps(func)` استفاده کرد و چطور یک Decorator پارامتردار می‌نویسید؟",
        en: "How do Python Decorators work under the hood, why is `@functools.wraps` important, and how do you write a decorator that accepts arguments?",
      },
      difficulty: "mid",
      tags: ["python", "decorators", "closures", "metaprogramming"],
      quickAnswer: {
        fa: "Decorator تابعی است که تابع دیگری می‌گیرد، آن را در یک Wrapper (Closure) می‌پیچد و برمی‌گرداند (`@dec` معادل `f = dec(f)`). بدون `@functools.wraps(func)` نام، Docstring و امضای تابع (که FastAPI و pytest به آن وابسته‌اند) با نام `wrapper` جایگزین می‌شود. Decorator پارامتردار یک لایهٔ بیرونی سوم دارد که پارامتر را گرفته و خود Decorator را برمی‌گرداند.",
        en: "A decorator is a higher-order function wrapping another function via a closure (`@dec` desugars to `f = dec(f)`). `@functools.wraps(func)` preserves `__name__`, `__doc__`, and signature metadata needed by frameworks like FastAPI and pytest. Parameterized decorators add an outer factory returning the actual decorator.",
      },
      steps: [
        {
          title: { fa: "کاربردهای واقعی در تولید", en: "Real-world decorator use cases" },
          detail: {
            fa: "کش‌کردن (`@functools.lru_cache`)، تلاش مجدد با Backoff، بررسی مجوز دسترسی، ثبت زمان اجرا و مدیریت تراکنش دیتابیس.",
            en: "Caching (`@lru_cache`), retries with backoff, auth guards, latency instrumentation, and transaction scoping.",
          },
        },
      ],
      followUps: [
        { fa: "اگر دو Decorator `@a` و `@b` بالای یک تابع بگذارید، به چه ترتیبی اعمال و اجرا می‌شوند؟", en: "In what order are stacked decorators (`@a` above `@b`) applied vs executed?" },
      ],
      visual: "scope-closure",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/library/functools.html#functools.wraps"],
    },
    {
      id: "py-gil-threading-multiprocessing-asyncio",
      question: {
        fa: "در پایتون چه زمانی از `threading`، چه زمانی از `asyncio` و چه زمانی از `multiprocessing` استفاده می‌کنید (با توجه به GIL)؟",
        en: "Given CPython's GIL, when should you choose `asyncio`, `threading`, or `multiprocessing`?",
      },
      difficulty: "mid",
      tags: ["python", "gil", "asyncio", "concurrency"],
      quickAnswer: {
        fa: "GIL اجازهٔ اجرای موازی بایت‌کد پایتون روی چند هسته را در یک پردازه نمی‌دهد، اما هنگام I/O آزاد می‌شود. برای هزاران اتصال شبکهٔ هم‌زمان از `asyncio` (تک‌نخی، سبک) استفاده کنید؛ برای I/O مسدودکننده با کتابخانه‌های قدیمی از `threading` (ThreadPoolExecutor)؛ و برای محاسبات سنگین CPU (پردازش تصویر/رمزنگاری) از `multiprocessing` یا کتابخانه‌های C/Rust (NumPy/Polars).",
        en: "The GIL serializes Python bytecode execution within one process but releases during I/O and C extensions. Use `asyncio` for high-concurrency network I/O, `threading` for blocking sync I/O libraries, and `multiprocessing` (or C/Rust extensions like NumPy) for CPU-bound parallelism.",
      },
      steps: [
        {
          title: { fa: "پایتون بدون GIL (PEP 703 / Free-Threaded)", en: "Free-threaded Python (PEP 703)" },
          detail: {
            fa: "در نسخه‌های جدید پایتون (۳.۱۳+) حالت آزمایشی Free-Threaded بدون GIL معرفی شده، اما همچنان درک تفاوت کارهای I/O-bound و CPU-bound اصل کلیدی طراحی معماری است.",
            en: "Python 3.13+ introduced experimental free-threaded builds (PEP 703), yet distinguishing I/O-bound vs CPU-bound workloads remains foundational.",
          },
        },
      ],
      followUps: [
        { fa: "اگر داخل یک تابع `async def` در FastAPI به‌اشتباه `time.sleep(5)` یا درخواست `requests.get()` همگام بزنید چه اتفاقی برای بقیهٔ کاربران می‌افتد؟", en: "What happens to other concurrent requests if you call blocking `requests.get()` inside a FastAPI `async def` route?" },
      ],
      visual: "event-loop",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/library/asyncio.html"],
    },
    {
      id: "py-context-managers-with-exception-safety",
      question: {
        fa: "Context Manager (`with`) در پایتون چطور کار می‌کند و چگونه با `__enter__`/`__exit__` یا `@contextlib.contextmanager` یکی می‌سازید؟",
        en: "How does Python's `with` Context Manager protocol work, and how do you build one with `__enter__`/`__exit__` or `@contextmanager`?",
      },
      difficulty: "junior",
      tags: ["python", "context-manager", "resource-management"],
      quickAnswer: {
        fa: "بلوک `with` تضمین می‌کند منبع (فایل، قفل، اتصال دیتابیس) پس از خروج از بلوک — حتی در صورت رخ‌دادن استثنا — در `__exit__` تمیز بسته شود. برای ساخت سبک‌تر، با `@contextlib.contextmanager` کد آزادسازی را داخل `try ... yield ... finally` می‌نویسید.",
        en: "The `with` statement guarantees deterministic cleanup via `__exit__` even if an exception occurs inside the block. For concise managers, decorate a generator with `@contextlib.contextmanager` and put cleanup inside a `try ... yield ... finally` block.",
      },
      steps: [
        {
          title: { fa: "برگرداندن `True` از `__exit__`", en: "Suppressing exceptions in `__exit__`" },
          detail: {
            fa: "اگر `__exit__` مقدار `True` برگرداند، استثنای رخ‌داده داخل بلوک `with` سرکوب می‌شود؛ در حالت عادی `False`/`None` برگردانید تا خطاها مخفی نشوند.",
            en: "Returning `True` from `__exit__` swallows exceptions raised in the `with` block — normally return `False`/`None` unless intentionally suppressing specific errors.",
          },
        },
      ],
      followUps: [
        { fa: "`async with` (`__aenter__`/`__aexit__`) چه زمانی لازم است؟", en: "When do you need `async with` (`__aenter__`/`__aexit__`) in async apps?" },
      ],
      visual: "promise-async",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/library/contextlib.html"],
    },
    {
      id: "py-memory-refcounting-cyclic-gc",
      question: {
        fa: "مدیریت حافظه در CPython چگونه کار می‌کند و چرا علاوه بر Reference Counting به Cyclic Garbage Collector هم نیاز دارد؟",
        en: "How does CPython memory management work, and why does it need a Generational Cyclic GC alongside Reference Counting?",
      },
      difficulty: "mid",
      tags: ["python", "garbage-collection", "memory", "cpython"],
      quickAnswer: {
        fa: "مکانیزم اصلی CPython شمارش ارجاع است: به‌محض صفرشدن شمارندهٔ ارجاع یک شیء، فوری آزاد می‌شود. اما اگر دو شیء به هم اشاره کنند (Reference Cycle، مثل گره‌های لیست دوطرفه)، شمارنده‌شان هرگز صفر نمی‌شود؛ پس یک Cyclic GC نسلی (Generations 0, 1, 2) دوره‌ای حلقه‌های غیرقابل‌دسترس را پیدا و پاک می‌کند.",
        en: "CPython primarily uses reference counting for immediate cleanup when refcount hits zero. Because reference cycles (`a.next = b; b.prev = a`) never reach zero, a generational cyclic GC (Gen 0/1/2) periodically detects and collects unreachable container cycles.",
      },
      steps: [
        {
          title: { fa: "کاربرد `weakref` برای شکستن چرخه‌ها", en: "Breaking cycles with `weakref`" },
          detail: {
            fa: "در کش‌ها و الگوهای Observer استفاده از `weakref.WeakValueDictionary` یا ارجاع ضعیف به والد مانع ایجاد چرخه و فشار روی GC می‌شود.",
            en: "Use `weakref` for parent back-pointers and caches so objects can be reclaimed immediately without waiting for cyclic GC.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در سرویس‌های پایتونی گاهی پس از `del big_list` مصرف رم سیستم‌عامل (RSS) بلافاصله کم نمی‌شود؟", en: "Why doesn't OS RSS memory immediately drop after `del big_list` in CPython (pymalloc arenas)?" },
      ],
      visual: "os-memory",
      source: "docs.python.org",
      sources: ["https://devguide.python.org/internals/garbage-collector/"],
    },
    {
      id: "py-slots-dataclasses-pydantic",
      question: {
        fa: "استفاده از `__slots__` در کلاس‌های پایتون چطور مصرف رم را تا چند برابر کم می‌کند و تفاوت `dataclass` با `Pydantic` چیست؟",
        en: "How does `__slots__` drastically cut Python object RAM usage, and when should you use `dataclasses` vs `Pydantic`?",
      },
      difficulty: "mid",
      tags: ["python", "slots", "dataclasses", "pydantic"],
      quickAnswer: {
        fa: "به‌طور پیش‌فرض هر نمونه از کلاس یک `__dict__` پویا دارد که حافظهٔ زیادی می‌گیرد؛ `__slots__` فیلدها را ثابت کرده و `__dict__` را حذف می‌کند (صرفه‌جویی ۴۰ تا ۶۰٪ رم در میلیون‌ها شیء). `dataclass` برای مدل‌های داخلی سبک و سریع است (اعتبارسنجی زمان اجرا ندارد)، اما `Pydantic` (با هستهٔ Rust در v2) برای اعتبارسنجی و پارس JSON ورودی API و تنظیمات عالی است.",
        en: "Standard Python instances allocate a per-object `__dict__`; `__slots__` replaces it with a fixed C-struct layout, cutting RAM by 40–60% across millions of objects. Use `@dataclass(slots=True)` for fast internal domain models, and `Pydantic` v2 at system boundaries (API payloads, env config) for strict runtime validation and serialization.",
      },
      steps: [
        {
          title: { fa: "محدودیت `__slots__`", en: "Trade-offs of `__slots__`" },
          detail: {
            fa: "با `__slots__` نمی‌توانید در زمان اجرا ویژگی‌های دلخواه جدید به شیء بچسبانید و در ارث‌بری چندگانه نیازمند دقت در تعریف اسلات‌هاست.",
            en: "`__slots__` disallows ad-hoc dynamic attributes and requires care with multiple inheritance.",
          },
        },
      ],
      followUps: [
        { fa: "چرا `frozen=True` روی `dataclass` برای داده‌های اشتراکی و ساخت اشیای Hashable مفید است؟", en: "What benefits does `@dataclass(frozen=True, slots=True)` provide?" },
      ],
      visual: "os-memory",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/library/dataclasses.html"],
    },
    {
      id: "py-asyncio-gather-taskgroup-cancellation",
      question: {
        fa: "در `asyncio` پایتون مدرن، تفاوت `asyncio.gather()` با `asyncio.TaskGroup` (Structured Concurrency) چیست و هنگام خطا چه رفتاری دارند؟",
        en: "In modern Python `asyncio`, how does `asyncio.TaskGroup` (Structured Concurrency) improve on `asyncio.gather()`?",
      },
      difficulty: "senior",
      tags: ["python", "asyncio", "structured-concurrency", "errors"],
      quickAnswer: {
        fa: "در `asyncio.gather()` اگر یک تسک خطا دهد، بقیهٔ تسک‌ها همچنان در پس‌زمینه رها می‌شوند (یا خطای دوم گم می‌شود). `asyncio.TaskGroup` (پایتون ۳.۱۱+) هم‌روندی ساختاریافته را اعمال می‌کند: اگر هر تسکی خطا بدهد، سایر تسک‌های هم‌گروه را خودکار Cancel می‌کند، منتظر تمیزکاری همه می‌ماند و خطاها را در یک `ExceptionGroup` برمی‌گرداند.",
        en: "With `asyncio.gather()`, a failing coroutine leaves sibling tasks running in the background and can mask multiple failures. `asyncio.TaskGroup` (Python 3.11+) enforces structured concurrency: on any failure, it cancels remaining sibling tasks, awaits their cleanup, and surfaces all errors via `ExceptionGroup`.",
      },
      steps: [
        {
          title: { fa: "پرهیز از گرفتن `asyncio.CancelledError` با `except Exception`", en: "Never swallow `CancelledError`" },
          detail: {
            fa: "در پایتون ۳.۸+، `CancelledError` از `BaseException` ارث می‌برد نه `Exception` تا `except Exception` سهواً لغو تسک‌ها را خنثی نکند؛ اگر آن را برای cleanup گرفتید حتماً `raise` کنید.",
            en: "Always re-raise `asyncio.CancelledError` after cleanup so cancellation propagates cleanly up the task tree.",
          },
        },
      ],
      followUps: [
        { fa: "چطور با `asyncio.Semaphore` هم‌زمانی فراخوانی‌های API خارجی را محدود می‌کنید تا Rate Limit نخورید؟", en: "How do you cap concurrent outbound HTTP calls with `asyncio.Semaphore`?" },
      ],
      visual: "event-loop",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/library/asyncio-task.html#task-groups"],
    },
    {
      id: "py-descriptors-properties-mro-c3",
      question: {
        fa: "پروتکل Descriptor (`__get__`/`__set__`) و ترتیب جست‌وجوی متد (MRO با الگوریتم C3 Linearization) در پایتون چه نقشی دارند؟",
        en: "How do Python's Descriptor protocol (`__get__`/`__set__`) and C3 Linearization MRO power `@property`, methods, and `super()`?",
      },
      difficulty: "senior",
      tags: ["python", "descriptors", "mro", "oop"],
      quickAnswer: {
        fa: "Descriptor پروتکلی است که پشت‌پردهٔ `@property`، `@staticmethod`، `@classmethod`، ORMهای Django/SQLAlchemy و حتی خود متدهای کلاس کار می‌کند و دسترسی به ویژگی را سفارشی می‌سازد. در ارث‌بری چندگانه (مسئلهٔ الماس)، پایتون با C3 Linearization ترتیب یکتا و قطعی `__mro__` می‌سازد تا `super()` هر کلاس پایه را دقیقاً یک‌بار به ترتیب درست صدا بزند.",
        en: "Descriptors (`__get__`, `__set__`) underpin `@property`, bound methods, `@classmethod`, and ORM fields by intercepting attribute lookup. For multiple inheritance (diamond problem), C3 Linearization computes a deterministic `__mro__` so cooperative `super()` visits every base class cleanly once.",
      },
      steps: [
        {
          title: { fa: "اولویت Data Descriptor در برابر `__dict__` نمونه", en: "Data vs Non-Data Descriptors" },
          detail: {
            fa: "Data Descriptor (دارای `__set__` یا `__delete__`) بر `__dict__` نمونه اولویت دارد، اما Non-Data Descriptor (مثل توابع عادی یا `functools.cached_property`) می‌تواند توسط ویژگی نمونه بازنویسی شود.",
            en: "Data descriptors take precedence over instance `__dict__`, whereas non-data descriptors (like `cached_property`) allow instance attributes to shadow them.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در پایتون `super()` لزوماً به معنای «کلاس والد مستقیم» نیست بلکه «کلاس بعدی در MRO» است؟", en: "Why does `super()` mean 'next class in MRO' rather than strictly 'my direct parent'?" },
      ],
      visual: "scope-closure",
      source: "docs.python.org",
      sources: ["https://docs.python.org/3/howto/descriptor.html"],
    },
  ],
};
