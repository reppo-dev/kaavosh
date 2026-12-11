import type { ExplainerMeta, VisualKind } from "./schema";

/**
 * DATA FILE — Animated explainers metadata. Consumed by: landing
 * "Concept animations" showcase and stage/question cards.
 * The actual animations live in src/components/explainers/*.
 */
export const explainerMeta: Record<VisualKind, ExplainerMeta> = {
  "http-request": {
    id: "http-request",
    title: { fa: "سفر یک درخواست HTTP", en: "The journey of an HTTP request" },
    caption: {
      fa: "ببینید وقتی Enter می‌زنید، درخواست شما چطور به سرور می‌رود و پاسخ چطور برمی‌گردد.",
      en: "Watch your request travel to a server and come back with a response.",
    },
    usedIn: {
      fa: "بخش وب و شبکه در مسیرهای فرانت‌اند و بک‌اند",
      en: "Web & networking stages in the frontend and backend paths",
    },
  },
  "react-render": {
    id: "react-render",
    title: { fa: "رندر و تطبیق ری‌اکت", en: "React render & reconciliation" },
    caption: {
      fa: "درخت کامپوننت‌ها وقتی state عوض می‌شود چطور دوباره رندر می‌شود.",
      en: "How the component tree re-renders when state changes.",
    },
    usedIn: {
      fa: "مرحله ری‌اکت در مسیر فرانت‌اند و سوال‌های ری‌اکت",
      en: "The React stage in the frontend path and React questions",
    },
  },
  "event-loop": {
    id: "event-loop",
    title: { fa: "حلقه رویداد جاوااسکریپت", en: "The JavaScript event loop" },
    caption: {
      fa: "چرا جاوااسکریپت با یک نخ، هم‌زمان‌به‌نظر می‌رسد؟ صف، پشته و حلقه را ببینید.",
      en: "Why JavaScript feels simultaneous with a single thread — see the queue, stack and loop.",
    },
    usedIn: {
      fa: "مرحله جاوااسکریپت در مسیر فرانت‌اند و سوال‌های event loop",
      en: "The JavaScript stage in the frontend path and event-loop questions",
    },
  },
  "git-flow": {
    id: "git-flow",
    title: { fa: "شاخه و ادغام در گیت", en: "Branching & merging in Git" },
    caption: {
      fa: "کامیت‌ها روی خط زمان، شاخه‌زدن از یک نقطه و ادغام دوباره.",
      en: "Commits on a timeline, branching from a point and merging back.",
    },
    usedIn: {
      fa: "مرحله ابزارها در بیشتر مسیرها",
      en: "Tooling stages in most paths",
    },
  },
  "docker-containers": {
    id: "docker-containers",
    title: { fa: "ماشین مجازی در برابر کانتینر", en: "VM vs container" },
    caption: {
      fa: "چرا کانتینر سبک است؟ هر کدام از چه چیزی ساخته شده‌اند را مقایسه کنید.",
      en: "Compare what each is built from and why containers stay light.",
    },
    usedIn: {
      fa: "مرحله داکر در مسیرهای دواپس و بک‌اند",
      en: "The Docker stages in the DevOps and backend paths",
    },
  },
  "auth-jwt": {
    id: "auth-jwt",
    title: { fa: "احراز هویت با توکن", en: "Token-based authentication" },
    caption: {
      fa: "توکن چطور صادر می‌شود، همراه هر درخواست می‌رود و امضایش چطور بررسی می‌شود.",
      en: "How a token is issued, carried on every request, and verified by signature.",
    },
    usedIn: {
      fa: "مرحله احراز هویت و سوال‌های امنیتی",
      en: "Auth stages and security questions",
    },
  },
  "sql-join": {
    id: "sql-join",
    title: { fa: "JOIN در پایگاه داده", en: "JOINing two tables" },
    caption: {
      fa: "دو جدول بر اساس کلید مشترک به هم می‌چسبند و یک نتیجه می‌سازند.",
      en: "Two tables snap together on a shared key into one result.",
    },
    usedIn: {
      fa: "مرحله پایگاه داده و سوال‌های SQL",
      en: "The database stage and SQL questions",
    },
  },
  "dom-render": {
    id: "dom-render",
    title: { fa: "از HTML تا پیکسل", en: "From HTML to pixels" },
    caption: {
      fa: "مرورگر چطور HTML و CSS و JS را به درخت DOM و بعد به تصویر صفحه تبدیل می‌کند.",
      en: "How the browser turns HTML, CSS and JS into a DOM tree, then pixels.",
    },
    usedIn: {
      fa: "مرحله HTML/CSS در مسیر فرانت‌اند",
      en: "The HTML/CSS stage in the frontend path",
    },
  },
  "ml-training": {
    id: "ml-training",
    title: { fa: "آموزش یک مدل یادگیری ماشین", en: "Training a machine-learning model" },
    caption: {
      fa: "داده وارد مدل می‌شود، خطا کم می‌شود و پیش‌بینی بهتر می‌شود.",
      en: "Data flows in, error shrinks, predictions improve.",
    },
    usedIn: {
      fa: "مرحله‌های یادگیری ماشین در مسیر هوش مصنوعی",
      en: "The machine-learning stages in the AI/ML path",
    },
  },
  "ci-cd-pipeline": {
    id: "ci-cd-pipeline",
    title: { fa: "خط لوله CI/CD", en: "A CI/CD pipeline" },
    caption: {
      fa: "کامیت شما در خط لوله: ساخت، تست، انتشار — با تیک‌های سبز.",
      en: "Your commit flows through build, test and deploy — with green checks.",
    },
    usedIn: {
      fa: "مرحله خط لوله در مسیر دواپس و انتشار در موبایل",
      en: "The pipeline stage in DevOps and the release stage in mobile",
    },
  },
  encryption: {
    id: "encryption",
    title: { fa: "رمزنگاری متن", en: "Encrypting a message" },
    caption: {
      fa: "پیامِ خوانا با کلید به متن نامفهوم تبدیل و بعد برگردانده می‌شود.",
      en: "A readable message turns into gibberish with a key, then back.",
    },
    usedIn: {
      fa: "مرحله رمزنگاری در مسیر امنیت سایبری",
      en: "The cryptography stage in the cybersecurity path",
    },
  },
  "mobile-lifecycle": {
    id: "mobile-lifecycle",
    title: { fa: "چرخه حیات اپلیکیشن موبایل", en: "The mobile app lifecycle" },
    caption: {
      fa: "اپ چطور بین حالت‌های ساخته‌شدن، دیده‌شدن، متوقف‌شدن و نابودی می‌چرخد.",
      en: "How an app cycles through created, visible, paused and destroyed.",
    },
    usedIn: {
      fa: "مرحله چرخه حیات در مسیر موبایل",
      en: "The lifecycle stage in the mobile path",
    },
  },
  "binary-search": {
    id: "binary-search",
    title: { fa: "جست‌وجوی دودویی", en: "Binary search" },
    caption: {
      fa: "با هر حدس نصف آرایه کنار می‌رود — دو گام برای هشت عنصر.",
      en: "Every probe discards half the array — two probes for eight items.",
    },
    usedIn: {
      fa: "سوال‌های جست‌وجو در بخش الگوریتم",
      en: "Searching questions in the algorithms field",
    },
  },
  sorting: {
    id: "sorting",
    title: { fa: "مرتب‌سازی حبابی", en: "Bubble sort" },
    caption: {
      fa: "عناصر مجاور مقایسه و جابه‌جا می‌شوند تا بزرگ‌ترین به انتها برسد.",
      en: "Adjacent items compare and swap until the largest reaches the end.",
    },
    usedIn: {
      fa: "سوال‌های مرتب‌سازی در بخش الگوریتم",
      en: "Sorting questions in the algorithms field",
    },
  },
  "stack-queue": {
    id: "stack-queue",
    title: { fa: "پشته در برابر صف", en: "Stack vs queue" },
    caption: {
      fa: "همان جعبه‌ها، قانون خروج متفاوت: آخرین ورود در برابر اولین ورود.",
      en: "Same boxes, opposite exit rule: last-in versus first-in.",
    },
    usedIn: {
      fa: "سوال‌های پشته و صف در بخش الگوریتم",
      en: "Stack and queue questions in the algorithms field",
    },
  },
  "hash-table": {
    id: "hash-table",
    title: { fa: "جدول هش و برخورد", en: "Hash table & collisions" },
    caption: {
      fa: "کلید از تابع هش می‌گذرد و به سطل می‌رسد؛ برخورد زنجیره می‌شود.",
      en: "A key runs through the hash into a bucket; collisions chain up.",
    },
    usedIn: {
      fa: "سوال‌های هش در بخش الگوریتم",
      en: "Hashing questions in the algorithms field",
    },
  },
  "linked-list": {
    id: "linked-list",
    title: { fa: "درج در لیست پیوندی", en: "Linked-list insertion" },
    caption: {
      fa: "درج یعنی دو اشاره‌گر عوض شود — بدون جابه‌جایی عناصر.",
      en: "Insertion means rewiring two pointers — no element shifting.",
    },
    usedIn: {
      fa: "سوال‌های لیست پیوندی در بخش الگوریتم",
      en: "Linked-list questions in the algorithms field",
    },
  },
  "graph-traversal": {
    id: "graph-traversal",
    title: { fa: "پیمایش BFS در گراف", en: "BFS graph traversal" },
    caption: {
      fa: "موج بازدید حلقه‌به‌حلقه از مبدأ پخش می‌شود — پس کوتاه‌ترین مسیر پیدا است.",
      en: "The visit wave expands ring by ring from the source — hence shortest paths.",
    },
    usedIn: {
      fa: "سوال‌های گراف و BFS/DFS",
      en: "Graph and BFS/DFS questions",
    },
  },
  "memoization-dp": {
    id: "memoization-dp",
    title: { fa: "حافظه‌سازی و برنامه‌نویسی پویا", en: "Memoization & DP" },
    caption: {
      fa: "زیرمسئله‌های تکراری یک‌بار حل و در جدول ثبت می‌شوند — نمایی به خطی.",
      en: "Repeated subproblems solve once into a table — exponential to linear.",
    },
    usedIn: {
      fa: "سوال‌های DP و بازگشت در بخش الگوریتم",
      en: "DP and recursion questions in the algorithms field",
    },
  },
  trie: {
    id: "trie",
    title: { fa: "درخت پیشوندی (Trie)", en: "The trie (prefix tree)" },
    caption: {
      fa: "حروف مسیر می‌سازند؛ پیشوند مشترک یعنی مسیر مشترک.",
      en: "Letters build paths; a shared prefix means a shared path.",
    },
    usedIn: {
      fa: "سوال‌های Trie و رشته در بخش الگوریتم",
      en: "Trie and string questions in the algorithms field",
    },
  },
  "star-method": {
    id: "star-method",
    title: { fa: "روش STAR در مصاحبه", en: "The STAR interview method" },
    caption: {
      fa: "زمینه، وظیفه، اقدام، نتیجه — ترتیب طلایی جواب‌های رفتاری.",
      en: "Situation, Task, Action, Result — the golden order of behavioral answers.",
    },
    usedIn: {
      fa: "همه‌ی سوال‌های رفتاری",
      en: "Every behavioral question",
    },
  },
  "jsx-flow": {
    id: "jsx-flow",
    title: { fa: "از JSX تا صفحه", en: "From JSX to the screen" },
    caption: {
      fa: "JSX کامپایل می‌شود به درخت المان و ری‌اکت آن را به UI بدل می‌کند.",
      en: "JSX compiles to an element tree; React turns that tree into UI.",
    },
    usedIn: {
      fa: "سوال‌های پایه‌ی ری‌اکت",
      en: "React fundamentals questions",
    },
  },
  "hooks-flow": {
    id: "hooks-flow",
    title: { fa: "چرخه‌ی هوک‌ها", en: "The hooks cycle" },
    caption: {
      fa: "setState رندر می‌دهد، effect اجرا می‌شود، cleanup برمی‌گردد.",
      en: "setState renders, the effect runs, cleanup comes back around.",
    },
    usedIn: {
      fa: "سوال‌های useState/useEffect و هوک‌ها",
      en: "useState/useEffect and hooks questions",
    },
  },
  "redux-flow": {
    id: "redux-flow",
    title: { fa: "مدیریت state یک‌جهته", en: "Unidirectional state flow" },
    caption: {
      fa: "dispatch به reducer، reducer به store، store به view — همیشه یک جهت.",
      en: "dispatch to the reducer, reducer to store, store to view — one direction, always.",
    },
    usedIn: {
      fa: "سوال‌های Redux و مدیریت state",
      en: "Redux and state-management questions",
    },
  },
  "promise-async": {
    id: "promise-async",
    title: { fa: "Promise و async/await", en: "Promises & async/await" },
    caption: {
      fa: "pending، بعد فقط یک‌بار resolve یا reject — await منتظرش می‌ماند.",
      en: "Pending, then settled exactly once — resolve or reject; await waits for it.",
    },
    usedIn: {
      fa: "سوال‌های ناهمگامی جاوااسکریپت",
      en: "JavaScript async questions",
    },
  },
  "scope-closure": {
    id: "scope-closure",
    title: { fa: "بستار و دامنه", en: "Closures & scope" },
    caption: {
      fa: "تابع داخلی حافظه‌ی متغیرهای محل تولدش را زنده نگه می‌دارد.",
      en: "The inner function keeps its birthplace's variables alive.",
    },
    usedIn: {
      fa: "سوال‌های closure، hoisting و this",
      en: "Closure, hoisting and this questions",
    },
  },
  "css-cascade": {
    id: "css-cascade",
    title: { fa: "اولویت در CSS", en: "CSS specificity" },
    caption: {
      fa: "id صد امتیاز، class ده، تگ یک — بالاترین امتیاز برنده است.",
      en: "id scores 100, class 10, tag 1 — the highest score wins.",
    },
    usedIn: {
      fa: "سوال‌های CSS و انتخابگرها",
      en: "CSS and selector questions",
    },
  },
  "cache-flow": {
    id: "cache-flow",
    title: { fa: "کش: HIT و MISS", en: "Cache: hit vs miss" },
    caption: {
      fa: "اول کش را بپرس؛ hit فوری است، miss به مبدأ می‌رود و کش را گرم می‌کند.",
      en: "Ask the cache first: a hit is instant, a miss reaches the origin and warms the cache.",
    },
    usedIn: {
      fa: "سوال‌های کش، CDN و کارایی",
      en: "Caching, CDN and performance questions",
    },
  },
  "load-balance": {
    id: "load-balance",
    title: { fa: "توزیع بار و سلامت سرور", en: "Load balancing & health checks" },
    caption: {
      fa: "ترافیک بین سرورها پخش می‌شود؛ سرور مرد از چرخه خارج می‌شود.",
      en: "Traffic spreads across servers; a dead one drops out of rotation.",
    },
    usedIn: {
      fa: "سوال‌های مقیاس‌پذیری و دسترس‌پذیری",
      en: "Scalability and availability questions",
    },
  },
  "k8s-cluster": {
    id: "k8s-cluster",
    title: { fa: "خوشه‌ی Kubernetes", en: "A Kubernetes cluster" },
    caption: {
      fa: "کنترل‌پلین وضعیت مطلوب را اعمال می‌کند؛ pod مرد جای دیگر بالا می‌آید.",
      en: "The control plane enforces desired state; a dead pod is rescheduled elsewhere.",
    },
    usedIn: {
      fa: "سوال‌های Kubernetes و کانتینر",
      en: "Kubernetes and container questions",
    },
  },
  "llm-flow": {
    id: "llm-flow",
    title: { fa: "تولید متن با LLM", en: "How an LLM generates text" },
    caption: {
      fa: "پرامپت توکن می‌شود، از لایه‌های attention می‌گذرد و توکن بعدی انتخاب می‌شود.",
      en: "The prompt becomes tokens, flows through attention layers, and the next token is picked.",
    },
    usedIn: {
      fa: "سوال‌های LLM و هوش مصنوعی",
      en: "LLM and AI questions",
    },
  },
  "widget-tree": {
    id: "widget-tree",
    title: { fa: "بازسازی درخت ویجت", en: "The widget tree rebuild" },
    caption: {
      fa: "setState فقط زیردرخت صاحب state را دوباره می‌سازد.",
      en: "setState rebuilds only the subtree that owns the state.",
    },
    usedIn: {
      fa: "سوال‌های Flutter و React Native",
      en: "Flutter and React Native questions",
    },
  },
  "heap-sift": {
    id: "heap-sift",
    title: { fa: "درج در هیپ", en: "Heap insert (sift-up)" },
    caption: {
      fa: "عنصر جدید تا برقراری قانون هیپ با والدین جابه‌جا می‌شود.",
      en: "A new element bubbles up past its parents until the heap property holds.",
    },
    usedIn: {
      fa: "سوال‌های heap و صف اولویت‌دار",
      en: "Heap and priority-queue questions",
    },
  },
  "sql-query": {
    id: "sql-query",
    title: { fa: "اجرای کوئری SQL", en: "A SELECT query executing" },
    caption: {
      fa: "سطرها از فیلتر WHERE می‌گذرند و فقط منطبق‌ها به نتیجه می‌رسند.",
      en: "Rows stream through the WHERE filter; only matches reach the result.",
    },
    usedIn: {
      fa: "سوال‌های SQL و دیتابیس",
      en: "SQL and database questions",
    },
  },
  "array-ops": {
    id: "array-ops",
    title: { fa: "دو اشاره‌گر روی آرایه", en: "Two pointers over an array" },
    caption: {
      fa: "دو اندکس از دو سر به هم می‌رسند — معکوس، چرخش و تفکیک با O(1) حافظه.",
      en: "Two indices walk toward each other — reverse, rotate and partition in O(1) memory.",
    },
    usedIn: {
      fa: "سوال‌های آرایه و رشته در بخش الگوریتم",
      en: "Array and string questions in the algorithms field",
    },
  },
  "test-pyramid": {
    id: "test-pyramid",
    title: { fa: "هرم تست نرم‌افزار", en: "The software testing pyramid" },
    caption: {
      fa: "پایهٔ پهن از تست‌های واحدِ سریع، لایهٔ میانی یکپارچگی و نوک باریک از تست‌های سراسری (E2E).",
      en: "A wide base of fast unit tests, integration in the middle, and a lean top of end-to-end tests.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های QA و تست نرم‌افزار",
      en: "QA & software testing path and interview questions",
    },
  },
  "etl-pipeline": {
    id: "etl-pipeline",
    title: { fa: "خط لولهٔ داده (ETL / Lakehouse)", en: "ETL & lakehouse data pipeline" },
    caption: {
      fa: "داده از منابع خام استخراج، پالایش و اعتبارسنجی شده و در انبار داده آمادهٔ تحلیل می‌شود.",
      en: "Raw data is extracted, cleaned and validated, then loaded into an analytics-ready lakehouse.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مهندسی و علم داده",
      en: "Data engineering & analytics path and questions",
    },
  },
  "os-memory": {
    id: "os-memory",
    title: { fa: "حافظهٔ مجازی و جدول صفحات", en: "Virtual memory & page tables" },
    caption: {
      fa: "هر پردازه فضای حافظهٔ ایزوله می‌بیند و MMU صفحات مجازی را به فریم‌های رم فیزیکی نگاشت می‌کند.",
      en: "Each process sees isolated virtual memory while the MMU translates pages to physical RAM frames.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های برنامه‌نویسی سیستمی و سیستم‌عامل",
      en: "Systems programming & OS path and questions",
    },
  },
  "game-loop": {
    id: "game-loop",
    title: { fa: "چرخهٔ فریم بازی (Game Loop)", en: "The real-time game loop" },
    caption: {
      fa: "شصت بار در ثانیه: دریافت ورودی، به‌روزرسانی فیزیک با Δt و رندر فریم بعدی روی GPU.",
      en: "Sixty times a second: poll input, step physics with Δt, and render the next frame on the GPU.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های بازی‌سازی (Game Dev)",
      en: "Game development path and questions",
    },
  },
  "message-queue": {
    id: "message-queue",
    title: { fa: "صف پیام و Pub/Sub", en: "Message queues & pub/sub" },
    caption: {
      fa: "تولیدکننده پیام را در صف می‌گذارد و فوراً برمی‌گردد؛ مصرف‌کننده‌ها مستقل پردازش و تایید می‌کنند.",
      en: "Producers enqueue and return immediately; consumers process and acknowledge at their own pace.",
    },
    usedIn: {
      fa: "سوال‌های بک‌اند، Kafka/RabbitMQ و طراحی سیستم",
      en: "Backend, Kafka/RabbitMQ and system-design questions",
    },
  },
  "rag-pipeline": {
    id: "rag-pipeline",
    title: { fa: "خط لولهٔ RAG و جست‌وجوی برداری", en: "The RAG & vector retrieval pipeline" },
    caption: {
      fa: "پرسش برداری می‌شود، اسناد مرتبط از دیتابیس برداری بازیابی می‌شوند و LLM پاسخ مستند می‌سازد.",
      en: "The query is embedded, top-K chunks are retrieved from a vector DB, and the LLM generates a grounded answer.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های هوش مصنوعی و LLM",
      en: "AI/ML & LLM engineering path and questions",
    },
  },
  "embedded-io": {
    id: "embedded-io",
    title: { fa: "وقفهٔ سخت‌افزاری، DMA و RTOS", en: "Hardware ISR, DMA & RTOS pipeline" },
    caption: {
      fa: "حسگر وقفه می‌فرستد، DMA داده را بدون درگیری CPU در بافر می‌گذارد و تسک RTOS در مهلت قطعی پردازش می‌کند.",
      en: "Sensors raise an ISR, DMA buffers data zero-copy, and the RTOS task processes within its deadline.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سیستم‌های نهفته، فریم‌ور و IoT",
      en: "Embedded systems, firmware & IoT path and questions",
    },
  },
  "blockchain-consensus": {
    id: "blockchain-consensus",
    title: { fa: "زنجیرهٔ هش بلوک‌ها و اجماع", en: "Hash-linked blocks & consensus" },
    caption: {
      fa: "هر بلوک هش بلوک قبلی و ریشهٔ مرکل تراکنش‌ها را نگه می‌دارد تا تغییر تاریخچه ناممکن شود.",
      en: "Each block embeds the previous hash and transaction Merkle root, making history tamper-evident.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های بلاکچین، Web3 و قرارداد هوشمند",
      en: "Blockchain, Web3 & smart contracts path and questions",
    },
  },
  "football-half-space": {
    id: "football-half-space",
    title: { fa: "پنج کریدور زمین، نیم‌فضا و xG", en: "5-channel pitch geometry, half-space & xG" },
    caption: {
      fa: "مقایسهٔ زندهٔ حمله از کنار خط، نیم‌فضا و مرکز — ببینید چرا نیم‌فضا بیشترین xG را خلق می‌کند.",
      en: "Toggle wide wing, half-space, and central channels to see why half-spaces generate the highest xG.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تاکتیک فوتبال و تحلیل مسابقه",
      en: "Football tactics & match reading path and questions",
    },
  },
  "training-zones": {
    id: "training-zones",
    title: { fa: "نواحی ۵گانه ضربان قلب و ترکیب سوخت", en: "5 heart-rate zones, fuel mix & LT2" },
    caption: {
      fa: "بین Zone 1 تا Zone 5 جابه‌جا شوید تا تغییر سهم چربی در برابر کربوهیدرات و مرز آستانه لاکتات را ببینید.",
      en: "Inspect Zones 1–5 to see fat vs carbohydrate fueling shifts and where Lactate Threshold sits.",
    },
    usedIn: {
      fa: "مسیرهای استقامت، دویدن، دوچرخه‌سواری و شنا",
      en: "Endurance, running, cycling & swimming paths and questions",
    },
  },
  "progressive-overload": {
    id: "progressive-overload",
    title: { fa: "اضافه‌بار تدریجی، دیلود و سوپرکامپنسیشن", en: "Progressive overload, deload & supercompensation" },
    caption: {
      fa: "مقایسهٔ موج تمرینی هوشمند با هفتهٔ دیلود در برابر فشار بی‌وقفهٔ بدون ریکاوری.",
      en: "Compare a smart periodized wave with a Week-5 deload against nonstop grinding and burnout.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تمرین قدرتی و عضله‌سازی",
      en: "Strength training & hypertrophy path and questions",
    },
  },
  "basketball-pick-roll": {
    id: "basketball-pick-roll",
    title: { fa: "پیک‌اند‌رول بسکتبال و واکنش‌های دفاعی", en: "Basketball pick & roll coverages" },
    caption: {
      fa: "تفاوت دفاع Drop، Switch و Hedge را زنده ببینید و انتخاب هوشمندانهٔ حمله مقابل هرکدام را بخوانید.",
      en: "Toggle Drop, Switch, and Hedge coverages to see how offenses exploit each defensive reaction.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های بسکتبال، والیبال و ورزش‌های سالنی",
      en: "Basketball, volleyball & court-sports path and questions",
    },
  },
  "curling-house-hammer": {
    id: "curling-house-hammer",
    title: { fa: "کرلینگ: خانه، همر و فیزیک جاروکشیدن", en: "Curling house, hammer & sweeping physics" },
    caption: {
      fa: "جاروکشیدن را روشن و خاموش کنید تا اثر ذوب میکروسکوپی یخ بر مسافت و پیچش سنگ را ببینید.",
      en: "Toggle sweeping ON vs OFF to see how micro-melting pebbled ice extends glide and straightens curl.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های المپیک زمستانی و کرلینگ",
      en: "Winter Olympics & curling path and questions",
    },
  },
  "fencing-priority": {
    id: "fencing-priority",
    title: { fa: "شمشیربازی: فلوره، اپه و سابر + حق تقدم", en: "Fencing weapons (Foil, Épée, Sabre) & priority" },
    caption: {
      fa: "اسلحه را عوض کنید تا ناحیهٔ هدف مجاز بدن و قانون حق تقدم (Right of Way) را مقایسه کنید.",
      en: "Switch between Foil, Épée, and Sabre to compare valid metallic target zones and Right of Way rules.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های شمشیربازی، رزمی و رشته‌های دقتی",
      en: "Fencing, combat & precision sports paths and questions",
    },
  },
  "f1-undercut-drs": {
    id: "f1-undercut-drs",
    title: { fa: "فرمول ۱: آندرکات، اوورکات و DRS", en: "Formula 1 undercut, overcut & DRS" },
    caption: {
      fa: "بین استراتژی پیت‌استاپ زودتر، دیرتر و بازشدن بالچه DRS در فاصلهٔ زیر ۱ ثانیه جابه‌جا شوید.",
      en: "Switch between early Undercut, clean-air Overcut, and sub-1.0s DRS flap activation.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های فرمول ۱، موتور اسپرت و دوچرخه‌سواری",
      en: "Formula 1, motorsport & pro cycling path and questions",
    },
  },
  "climbing-grades-energy": {
    id: "climbing-grades-energy",
    title: { fa: "سنگ‌نوردی ورزشی: بولدر، سرطناب و سیستم انرژی", en: "Sport climbing formats & energy systems" },
    caption: {
      fa: "بولدرینگ (V-Scale)، سرطناب ۱۵ متری و سرعت را از نظر درجهٔ سختی و سوخت ATP-PC تا هوازی مقایسه کنید.",
      en: "Compare Bouldering, 15m Lead, and Speed walls across grading scales and ATP-PC to aerobic fueling.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سنگ‌نوردی و ورزش‌های خاص (ARISF)",
      en: "Lesser-known, Olympic & ARISF sports path and questions",
    },
  },
  "compound-interest": {
    id: "compound-interest",
    title: { fa: "سود مرکب، قانون ۷۲ و رشد نمایی", en: "Compound interest & Rule of 72" },
    caption: {
      fa: "نرخ بازده سالانه را بین ۴٪، ۸٪ و ۱۲٪ عوض کنید تا تفاوت رشد مرکب با سود ساده در ۳۰ سال را ببینید.",
      en: "Toggle 4%, 8%, and 12% annual returns to compare exponential compounding against simple interest over 30 years.",
    },
    usedIn: {
      fa: "مسیر مالی شخصی، سرمایه‌گذاری بلندمدت و بودجه‌بندی",
      en: "Personal finance, budgeting & long-term wealth path and questions",
    },
  },
  "three-statements": {
    id: "three-statements",
    title: { fa: "پیوند سه صورت مالی (IS، CFS و BS)", en: "Three financial statements linkage" },
    caption: {
      fa: "بین فروش نقدی، فروش نسیه و استهلاک ۱۰ دلاری جابه‌جا شوید تا اثر زنده روی سود، نقدینگی و ترازنامه را ببینید.",
      en: "Switch between cash sale, credit sale, and $10 depreciation to trace live flows across Income, Cash Flow, and Balance Sheet.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های حسابداری و تحلیل صورت‌های مالی",
      en: "Accounting & financial statement reading path and questions",
    },
  },
  "yield-curve": {
    id: "yield-curve",
    title: { fa: "منحنی بازده اوراق: عادی، مسطح و معکوس", en: "Sovereign yield curve regimes" },
    caption: {
      fa: "حالت‌های رونق، گذار و معکوس‌شدن بازده ۲ساله و ۱۰ساله را مقایسه کنید و علت هشدار رکود را بفهمید.",
      en: "Toggle Normal, Flat, and Inverted regimes to see how the 2Y–10Y spread signals macro shifts and recessions.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های اقتصاد کلان، اوراق قرضه و بانک‌های مرکزی",
      en: "Macroeconomics, central banks & fixed-income paths and questions",
    },
  },
  "bond-price-yield": {
    id: "bond-price-yield",
    title: { fa: "الاکلنگ قیمت و بازده اوراق + دیرش (Duration)", en: "Bond price vs yield seesaw & duration" },
    caption: {
      fa: "شوک نرخ بهره (−۲٪ تا +۲٪) را امتحان کنید و ببینید چرا اوراق ۱۰ساله بسیار بیشتر از ۲ساله نوسان می‌کند.",
      en: "Apply rate shocks from −2% to +2% to see the inverse price-yield seesaw and why 10Y bonds swing far more than 2Y bonds.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های درآمد ثابت، اوراق قرضه و ریسک نرخ بهره",
      en: "Fixed income, bond math & interest-rate risk path and questions",
    },
  },
  "risk-return-frontier": {
    id: "risk-return-frontier",
    title: { fa: "مرز کارا، تنوع‌بخشی و نسبت شارپ", en: "Efficient frontier & Sharpe ratio" },
    caption: {
      fa: "تک‌سهم پرریسک را با سبد ۶۰/۴۰ و سبد بهینهٔ مرز کارا مقایسه کنید و اثر کاهش همبستگی را ببینید.",
      en: "Compare a single stock against a 60/40 mix and the max-Sharpe efficient frontier to see diversification in action.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تئوری پورتفو، مدیریت ریسک و دارایی‌ها",
      en: "Portfolio theory, diversification & risk management paths and questions",
    },
  },
  "option-payoff": {
    id: "option-payoff",
    title: { fa: "نمودار سود و زیان اختیار معامله (Options)", en: "Option payoff hockey-stick diagrams" },
    caption: {
      fa: "بین اختیار خرید (Long Call)، اختیار فروش (Long Put) و Covered Call جابه‌جا شوید تا نقطه سر‌به‌سر و سقف سود/زیان را ببینید.",
      en: "Switch between Long Call, Long Put, and Covered Call to inspect breakeven prices, capped losses, and payoff shapes.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مشتقات، اختیار معامله و پوشش ریسک (Hedging)",
      en: "Derivatives, options pricing & hedging path and questions",
    },
  },
  "central-bank-transmission": {
    id: "central-bank-transmission",
    title: { fa: "زنجیرهٔ انتقال سیاست پولی بانک مرکزی", en: "Central bank monetary transmission" },
    caption: {
      fa: "سیاست انقباضی (افزایش نرخ) و انبساطی (کاهش نرخ) را مقایسه کنید و مسیر اثرگذاری از بانک تا تورم را ببینید.",
      en: "Toggle Hawkish hikes vs Dovish cuts to trace how policy rates cascade through bank credit, demand, and inflation.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های اقتصاد کلان، تورم و سیاست پولی",
      en: "Macroeconomics, inflation & central bank policy path and questions",
    },
  },
  "valuation-multiples": {
    id: "valuation-multiples",
    title: { fa: "پل ارزش شرکت (EV Bridge) و حساسیت DCF", en: "Enterprise value bridge & DCF sensitivity" },
    caption: {
      fa: "تفاوت ارزش بازار با ارزش کل شرکت (EV) و تاثیر تغییر نرخ تنزیل WACC روی ارزش ذاتی سهام را زنده ببینید.",
      en: "Explore how Market Cap + Debt − Cash builds Enterprise Value and how shifting WACC moves DCF intrinsic value.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های ارزش‌گذاری سهام، مالی شرکتی و M&A",
      en: "Equity valuation, corporate finance & M&A paths and questions",
    },
  },
  "drug-half-life": {
    id: "drug-half-life",
    title: { fa: "نیمه‌عمر دارو، دفع نمایی و پنجرهٔ درمانی", en: "Drug half-life, clearance & therapeutic window" },
    caption: {
      fa: "داروهای کوتاه‌اثر (۲ ساعت)، کافئین (۵ ساعت) و طولانی‌اثر (۲۴ ساعت) را از نظر سرعت افت غلظت و قانون ۵ نیمه‌عمر مقایسه کنید.",
      en: "Compare 2h short-acting drugs, 5h caffeine, and 24h long-acting dosing across the therapeutic window.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های داروشناسی، کافئین و تداخلات دارویی",
      en: "Pharmacology, dosing & caffeine half-life paths and questions",
    },
  },
  "immune-response": {
    id: "immune-response",
    title: { fa: "پاسخ ایمنی ذاتی، اولیه و حافظهٔ ثانویه (واکسن)", en: "Innate, primary & secondary immune memory" },
    caption: {
      fa: "سرعت و شدت دفاع ذاتی (۰–۱۲ ساعت) را با پاسخ اولیهٔ یک‌هفته‌ای و جهش ۱۰۰ برابری سلول‌های خاطره‌ای مقایسه کنید.",
      en: "Compare 0–12h innate defense, 7-day primary antibody ramp, and the rapid 1–3 day secondary memory surge.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سیستم ایمنی، عفونت‌ها و واکسن‌ها",
      en: "Immune system, vaccines & infectious disease path and questions",
    },
  },
  "diagnostic-matrix": {
    id: "diagnostic-matrix",
    title: { fa: "ماتریس ۲×۲ تست تشخیصی: حساسیت، ویژگی و تلهٔ PPV", en: "2×2 diagnostic matrix: sensitivity, specificity & PPV" },
    caption: {
      fa: "ببینید چرا تست دقیق ۹۵٪ در غربالگری بیماری نادر (شیوع ۰٫۱٪) می‌تواند ۹۸٪ مثبت کاذب تولید کند!",
      en: "Toggle screening, confirmation, and a 0.1% rare-disease trap to see how base rates transform PPV.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های برگهٔ آزمایش و پزشکی مبتنی بر شواهد (EBM)",
      en: "Lab report literacy & evidence-based medicine paths and questions",
    },
  },
  "cardiac-cycle": {
    id: "cardiac-cycle",
    title: { fa: "چرخهٔ قلبی: سیستول، دیاستول و موج فشار خون", en: "Cardiac cycle: systole, diastole & blood pressure" },
    caption: {
      fa: "انقباض بطن چپ (۱۲۰)، استراحت و خون‌رسانی کرونری (۸۰) و فشار خون بالا (۱۵۰/۹۵) را روی موج سرخرگی ببینید.",
      en: "Toggle systole (120), diastole (80), and hypertension (150/95) to inspect chamber pumping and arterial waves.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های قلب، ریه، فشار خون و دستگاه‌های بدن",
      en: "Heart, lungs, circulation & body systems paths and questions",
    },
  },
  "glucose-insulin-curve": {
    id: "glucose-insulin-curve",
    title: { fa: "منحنی ۳ ساعتهٔ قند خون و انسولین پس از غذا", en: "3-hour post-meal glucose & insulin curves" },
    caption: {
      fa: "واکنش قند و انسولین را پس از قند ساده، وعدهٔ متعادل پرفیبر/پروتئین و حالت مقاومت به انسولین مقایسه کنید.",
      en: "Compare refined sugar spikes, balanced fiber/protein meals, and sustained insulin-resistant curves.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های متابولیسم، تغذیهٔ علمی و هورمون‌ها",
      en: "Metabolism, nutrition & endocrine paths and questions",
    },
  },
  "sleep-architecture": {
    id: "sleep-architecture",
    title: { fa: "معماری خواب: هیپنوگرام ۸ ساعته در برابر ۵ ساعته", en: "Sleep architecture: 8h vs 5h hypnogram" },
    caption: {
      fa: "ببینید چرا نیمهٔ اول شب پر از خواب عمیق N3 است و بیدارشدن پس از ۵ ساعت حدود ۶۵٪ خواب REM را حذف می‌کند.",
      en: "Toggle 8h vs 5h sleep to see how early cycles prioritize Deep N3 while cutting the final hours wipes out REM.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های علوم اعصاب، خواب و محور استرس",
      en: "Neuroscience, sleep & stress physiology path and questions",
    },
  },
  "clinical-trial-funnel": {
    id: "clinical-trial-funnel",
    title: { fa: "قیف ۴ مرحله‌ای کارآزمایی بالینی (فاز I تا IV)", en: "Clinical trial phases I–IV attrition funnel" },
    caption: {
      fa: "از ایمنی ۲۰ نفرهٔ فاز ۱ تا کارآزمایی تصادفی بزرگ فاز ۳ و پایش بازار فاز ۴ را با نرخ ریزش واقعی ببینید.",
      en: "Inspect Phase I safety, Phase II signal, Phase III RCT approval, and Phase IV post-market surveillance.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های خواندن پژوهش‌های پزشکی و داروشناسی",
      en: "Reading medical studies & clinical pharmacology paths and questions",
    },
  },
  "oxygen-hemoglobin": {
    id: "oxygen-hemoglobin",
    title: { fa: "منحنی S-شکل اکسیژن-هموگلوبین و اثر بور (Bohr)", en: "Oxygen-hemoglobin dissociation curve & Bohr shift" },
    caption: {
      fa: "ببینید چگونه هموگلوبین در ریه اکسیژن را محکم می‌گیرد، در عضلهٔ فعال رها می‌کند و در ارتفاع ۳۵۰۰ متر افت SpO2 می‌یابد.",
      en: "Toggle sea-level rest, active-muscle Bohr shift, and 3,500m altitude to see how SpO2 and oxygen unloading respond.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تنفس، خون‌شناسی و طب کوهستان",
      en: "Cardiorespiratory physiology, hematology & altitude medicine questions",
    },
  },
  "visual-hierarchy": {
    id: "visual-hierarchy",
    title: { fa: "سلسله‌مراتب بصری، مقیاس و الگوی نگاه F-Pattern", en: "Visual hierarchy, scale & F-pattern scan" },
    caption: {
      fa: "چیدمان تخت بی‌نظم را با سلسله‌مراتب شفاف ۱ ← ۲ ← ۳ و نقشهٔ اسکن F-Pattern مقایسه کنید.",
      en: "Compare a flat layout with clear 1 → 2 → 3 scale/contrast hierarchy and F-pattern eye scanning.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مبانی طراحی بصری و ترکیب‌بندی",
      en: "Visual design fundamentals & composition path and questions",
    },
  },
  "grid-spacing-system": {
    id: "grid-spacing-system",
    title: { fa: "شبکهٔ ریسپانسیو ۱۲/۸/۴ ستونه و ریتم ۸ پیکسلی", en: "Responsive 12/8/4 column grids & 8pt spacing" },
    caption: {
      fa: "بین دسکتاپ، تبلت و موبایل جابه‌جا شوید تا انطباق ستون‌ها، گاتر و مقیاس ۸پیکسلی را زنده ببینید.",
      en: "Switch between desktop, tablet, and mobile viewports to inspect column grids and 8pt spacing rhythm.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سیستم دیزاین، شبکه و طراحی ریسپانسیو",
      en: "Design systems, layout grids & responsive design paths and questions",
    },
  },
  "typography-anatomy": {
    id: "typography-anatomy",
    title: { fa: "آناتومی تایپوگرافی: خط پایه، کرنینگ و Overshoot", en: "Typography anatomy, kerning & optical overshoot" },
    caption: {
      fa: "ارتفاع x-Height، اصلاح شکاف نوری حروف AV و علت بلندتر بودن حرف O نسبت به H را ببینید.",
      en: "Toggle baseline/x-height guides, AV optical kerning, and why curved O extends past flat H.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تایپوگرافی، صفحه‌آرایی و هنر حروف‌چینی",
      en: "Typography, editorial systems & type foundry craft path and questions",
    },
  },
  "color-contrast-wcag": {
    id: "color-contrast-wcag",
    title: { fa: "تعادل رنگ ۶۰-۳۰-۱۰ و سنجش کنتراست WCAG", en: "60-30-10 color balance & WCAG contrast" },
    caption: {
      fa: "نسبت رنگ ۶۰-۳۰-۱۰ را ببینید و خوانایی ۷٫۲:۱ استاندارد AA/AAA را با خطای ۲٫۱:۱ مقایسه کنید.",
      en: "Explore 60-30-10 color proportions and compare passing 7.2:1 contrast against a failing 2.1:1 pair.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تئوری رنگ OKLCH، دسترس‌پذیری و سیستم دیزاین",
      en: "Color theory, WCAG accessibility & design token paths and questions",
    },
  },
  "gestalt-principles": {
    id: "gestalt-principles",
    title: { fa: "اصول گشتالت: مجاورت، شباهت، بستار و شکل-زمینه", en: "Gestalt laws: proximity, similarity & closure" },
    caption: {
      fa: "ببینید مغز چطور بدون هیچ کادر اضافه‌ای با فاصله، شباهت و سایهٔ پس‌زمینه اطلاعات را گروه‌بندی می‌کند.",
      en: "Switch between Proximity, Similarity, and Closure/Figure-Ground to see automatic perceptual grouping.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های ادراک بصری، ترکیب‌بندی و طراحی UX",
      en: "Visual perception, composition & UX research paths and questions",
    },
  },
  "ux-laws-fitts-hick": {
    id: "ux-laws-fitts-hick",
    title: { fa: "قوانین تعامل UX: قانون فیتس و قانون هیک", en: "UX interaction laws: Fitts's & Hick's laws" },
    caption: {
      fa: "سرعت لمس دکمهٔ ۴۸px در ناحیهٔ شست و تفاوت ۴ گزینهٔ منظم با ۱۶ گزینهٔ شلوغ را مقایسه کنید.",
      en: "Compare 48px thumb-zone targets vs tiny corners (Fitts's Law) and 4 vs 16 options (Hick's Law).",
    },
    usedIn: {
      fa: "مسیر و سوال‌های طراحی تعامل (UI)، پژوهش UX و دسترس‌پذیری",
      en: "UI interaction design, UX research & accessibility paths and questions",
    },
  },
  "motion-easing-curves": {
    id: "motion-easing-curves",
    title: { fa: "منحنی‌های حرکت: خطی، Ease-Out و فیزیک فنر", en: "Motion easing curves: linear, ease-out & spring" },
    caption: {
      fa: "تفاوت حرکت خشک خطی را با ورود تیز Ease-Out و حرکت زنده و قابل‌توقف فیزیک فنر زنده مقایسه کنید.",
      en: "Compare robotic linear motion against responsive ease-out curves and interruptible spring physics.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های موشن رابط کاربری و پروتوتایپینگ تعاملی",
      en: "UI motion design, prototyping & branding paths and questions",
    },
  },
  "architectural-section-light": {
    id: "architectural-section-light",
    title: { fa: "مقطع معماری اقلیمی: سایه‌بان، جرم حرارتی و بادگیر", en: "Passive architectural section, sun & Badgir" },
    caption: {
      fa: "زاویهٔ آفتاب تابستان و زمستان، گرمایش کف سنگی و تهویهٔ بدون برق بادگیر و کلرستوری را ببینید.",
      en: "Toggle summer shading overhangs, winter passive thermal-mass heat, and Badgir + clerestory ventilation.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های معماری، طراحی صنعتی و خرد بومی",
      en: "Architecture, vernacular passive design & spatial craft path and questions",
    },
  },
  "unit-economics-ltv-cac": {
    id: "unit-economics-ltv-cac",
    title: { fa: "اقتصاد واحد: نسبت LTV به CAC و دورهٔ بازگشت", en: "Unit economics: LTV:CAC ratio & payback period" },
    caption: {
      fa: "کسب‌وکار سالم ۴:۱ با بازگشت ۹ماهه را با بازگشت کند ۲۶ماهه و مدل زیان‌ده ۰٫۸:۱ مقایسه کنید.",
      en: "Compare scalable 4:1 unit economics (9m payback) against a 26m cash trap and underwater 0.8:1 acquisition.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های معیارهای SaaS، اقتصاد واحد و استراتژی کسب‌وکار",
      en: "SaaS metrics, unit economics & business models paths and questions",
    },
  },
  "funnel-vs-growth-loop": {
    id: "funnel-vs-growth-loop",
    title: { fa: "قیف خطی تبلیغاتی در برابر حلقهٔ رشد مرکب", en: "Linear paid funnel vs compounding growth loops" },
    caption: {
      fa: "تفاوت قیف خطیِ وابسته به بودجهٔ دائمی تبلیغات را با حلقه‌های رشد ویروسی و محتوایی/سئو ببینید.",
      en: "Compare linear ad funnels that stop when spend stops against self-feeding viral and SEO content loops.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های بازاریابی، رشد محصول‌محور (PLG) و استراتژی پلتفرم",
      en: "Growth marketing, PLG & marketplace strategy paths and questions",
    },
  },
  "retention-cohort-curve": {
    id: "retention-cohort-curve",
    title: { fa: "منحنی ماندگاری کوهورت: سطل سوراخ، PMF و NRR خندان", en: "Cohort retention: leaky bucket, PMF & smiling NRR" },
    caption: {
      fa: "منحنیِ سقوط به صفر را با تثبیت ۳۸٪ تناسب محصول-بازار و منحنی خندان ۱۲۴٪ NRR مقایسه کنید.",
      en: "Toggle between zero-PMF decay, a flattening 38% loyal core, and a 124% smiling expansion curve.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های کشف محصول، ماندگاری، ریزش و موفقیت مشتری",
      en: "Product-market fit, cohort retention & customer success paths and questions",
    },
  },
  "rice-prioritization": {
    id: "rice-prioritization",
    title: { fa: "اولویت‌بندی محصول با فرمول RICE", en: "RICE product prioritization scoring" },
    caption: {
      fa: "ببینید چگونه دسترسی، اثر، اطمینان و تلاش، بردهای سریع را از شرط‌بندی‌های سنگین و تلهٔ HiPPO تفکیک می‌کنند.",
      en: "Inspect how Reach, Impact, Confidence, and Effort rank Quick Wins above heavy bets and HiPPO requests.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مدیریت محصول، کشف و نقشهٔ راه",
      en: "Product management, discovery & roadmapping path and questions",
    },
  },
  "okr-cascade-alignment": {
    id: "okr-cascade-alignment",
    title: { fa: "هم‌راستایی OKR نتیجه‌محور در برابر کارخانهٔ ویژگی", en: "Outcome-driven OKR cascade vs feature factory" },
    caption: {
      fa: "تفاوت OKRهای مبتنی بر تغییر رفتار مشتری را با تیک‌زدن خروجی‌های بی‌اثر و هم‌راستایی دوطرفه ببینید.",
      en: "Compare outcome-focused Key Results and bi-directional alignment against an output-only feature factory.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های عملیات، اجرای استراتژی و رهبری سازمانی",
      en: "Operations, execution governance & organizational leadership paths and questions",
    },
  },
  "cap-table-vesting-cliff": {
    id: "cap-table-vesting-cliff",
    title: { fa: "جدول سهام، وستینگ ۴ساله با کلیف ۱ساله و رقیق‌شدن", en: "Cap table dilution & 4-year vesting cliff" },
    caption: {
      fa: "مکانیزم کلیف یک‌ساله و تغییر درصد و ارزش دلاری سهام از تأسیس تا Seed و Series A را زنده ببینید.",
      en: "Trace the 1-year cliff vesting step and how founder ownership % vs dollar value shifts through Seed and Series A.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های جذب سرمایه، SAFE، استخر سهام و ترم‌شیت",
      en: "Startup fundraising, SAFEs, cap tables & term sheets path and questions",
    },
  },
  "supply-chain-bullwhip": {
    id: "supply-chain-bullwhip",
    title: { fa: "اثر شلاقی زنجیرهٔ تأمین، همگام‌سازی POS و گلوگاه TOC", en: "Supply chain bullwhip effect, POS sync & TOC" },
    caption: {
      fa: "ببینید نوسان ۵٪ فروشگاه چطور به ۵۵٪ در کارخانه می‌رسد و اشتراک دادهٔ POS و تمرکز بر گلوگاه چطور مهارش می‌کند.",
      en: "Toggle Bullwhip distortion, live POS demand sharing, and Theory of Constraints bottleneck focus.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مدیریت ناب، زنجیرهٔ تأمین و تجارت بین‌الملل",
      en: "Lean operations, supply chain & international trade paths and questions",
    },
  },
  "negotiation-zopa-batna": {
    id: "negotiation-zopa-batna",
    title: { fa: "مذاکرهٔ اصولی: منطقهٔ توافق (ZOPA) و قدرت BATNA", en: "Principled negotiation: ZOPA overlap & BATNA shift" },
    caption: {
      fa: "بازهٔ هم‌پوشانی توافق، بن‌بست ZOPA منفی و اثر تقویت جایگزین فروشنده (BATNA) روی اهرم مذاکره را ببینید.",
      en: "Compare positive ZOPA overlap, negative-ZOPA walk-away deadlocks, and how a stronger BATNA shifts leverage.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های فروش B2B، قیمت‌گذاری، مذاکره و قراردادهای تجاری",
      en: "B2B sales, pricing, principled negotiation & commercial contracts paths and questions",
    },
  },
  "maillard-heat-zones": {
    id: "maillard-heat-zones",
    title: { fa: "نردبان دما: از بخار ۱۰۰°C تا مایارد، کارامل و سوختن", en: "Thermal cooking ladder: Steaming vs Maillard vs Caramel" },
    caption: {
      fa: "ببینید چرا رطوبت دما را روی ۱۰۰ درجه قفل می‌کند و سطح خشک چطور واکنش مایارد (۱۵۵°C) و کارامل را روشن می‌سازد.",
      en: "See how surface moisture caps pans at 100°C and why dry surfaces unlock 155°C Maillard browning and caramelization.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های کنترل حرارت، سیر معکوس و آشپزی ایرانی",
      en: "Heat control, reverse searing & Persian tahdig paths and questions",
    },
  },
  "emulsion-stability": {
    id: "emulsion-stability",
    title: { fa: "فیزیک امولسیون و نجات ۶۰ ثانیه‌ای سس بُریده", en: "Emulsion stability & 60-second broken sauce rescue" },
    caption: {
      fa: "سس بُریده، لایهٔ محافظ امولسیفایر (زرده/خردل/نشاسته) و روش بازسازی امولسیون با یک قاشق آب گرم را ببینید.",
      en: "Compare coalesced split oil, emulsifier-coated micro-droplets, and rescuing broken sauces drop by drop.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سس‌ها، وینیگرت، هولندیز، گاناش و هیدروکلوئیدها",
      en: "Sauces, vinaigrettes, hollandaise, ganache & hydrocolloid tracks",
    },
  },
  "salt-fat-acid-heat": {
    id: "salt-fat-acid-heat",
    title: { fa: "ماتریس تعادل طعم: نمک، چربی، اسید و اومامی", en: "Palate balance equalizer: Salt, Fat, Acid & Umami" },
    caption: {
      fa: "تشخیص فوری غذای تخت، سنگین یا بیش‌ازحد ترش و انتخاب دقیق‌ترین اصلاح طعمی پیش از سرو.",
      en: "Diagnose flat, heavy, or overly sharp dishes live and see which seasoning lever restores restaurant balance.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های معماری طعم، هم‌افزایی اومامی و خورشت‌ها",
      en: "Flavor architecture, umami synergy & global stews paths and questions",
    },
  },
  "gluten-hydration-fermentation": {
    id: "gluten-hydration-fermentation",
    title: { fa: "تشخیص مغز نان خمیرترش: هیدراتاسیون و تخمیر", en: "Sourdough crumb diagnostics: Hydration & fermentation" },
    caption: {
      fa: "مقایسهٔ بافت ۶۰٪ و ۷۵٪ هیدراتاسیون و تشخیص فوری آندرپروف (Fool's Crumb) از اورپروف روی برش نان.",
      en: "Compare 60% tight vs 75% open crumb and read under-proofed tunneling versus over-proofed flat loaves.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های نانوایی آرتیزان، خمیرترش و درصد نانوایی",
      en: "Artisan baking, sourdough & baker's percentage paths and questions",
    },
  },
  "coffee-extraction-chart": {
    id: "coffee-extraction-chart",
    title: { fa: "نمودار کنترل دم‌آوری قهوه (EY% در برابر TDS%)", en: "SCA Coffee Brewing Control Chart (EY% vs TDS%)" },
    caption: {
      fa: "تفکیک غلظت (TDS) از کیفیت عصاره‌گیری (۱۸–۲۲٪) و دلیل اینکه یک قهوه می‌تواند هم‌زمان رقیق ولی تلخ باشد.",
      en: "Separate cup strength (TDS) from extraction balance (18–22% EY) and inspect how grind size and ratio move your cup.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های علم عصاره‌گیری، دمی V60 و بای‌پس",
      en: "Pour-over extraction science, SCA chart & bypass brewing tracks",
    },
  },
  "espresso-dial-in": {
    id: "espresso-dial-in",
    title: { fa: "شبیه‌ساز پاک اسپرسو، کانال‌زنی و دایل‌این", en: "Espresso puck flow, channeling & dial-in simulator" },
    caption: {
      fa: "مقایسهٔ شات سریع ۱۵ ثانیه‌ای، شکاف کانال‌زنی (ترش+گس هم‌زمان)، جریان عسلی ۲۸ ثانیه‌ای و شات خفه‌شده.",
      en: "Inspect coarse gushing, puck channeling cracks, balanced 28-second honey flow, and choked over-fine drips.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های عیب‌یابی اسپرسو، WDT و پروفایل فشار",
      en: "Espresso troubleshooting, puck prep & pressure profiling tracks",
    },
  },
  "coffee-roast-curve": {
    id: "coffee-roast-curve",
    title: { fa: "منحنی رُست قهوه: فاز مایارد، ترک اول، RoR و DTR", en: "Coffee roast curve: Drying, Maillard, First Crack & RoR" },
    caption: {
      fa: "مقایسهٔ رُست فیلتر لایت (۱۵٪ DTR)، اسپرسو مدیوم (۱۹٪) و عیب سقوط نرخ صعود دما (RoR Crash / Baked).",
      en: "Compare light filter (15% DTR), medium espresso (19% DTR), and flat 'baked' roasts caused by an RoR crash.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های زراعت، فرآوری و علم رُست قهوهٔ تخصصی",
      en: "Specialty coffee origins, processing & roast science paths and questions",
    },
  },
  "food-safety-danger-zone": {
    id: "food-safety-danger-zone",
    title: { fa: "دماسنج ایمنی غذا: منطقهٔ خطر و پاستوریزاسیون", en: "Food safety thermometer: Danger zone & pasteurization" },
    caption: {
      fa: "بازهٔ خطر ۴–۶۰°C (قانون ۲ ساعت)، نگهداری سرد زیر ۴°C و منحنی دما-زمان پاستوریزاسیون سو-وید در برابر ایمنی فوری ۷۴°C.",
      en: "Compare cold holding (<4°C), the 4–60°C danger zone, 65°C time-temp pasteurization, and instant 74°C poultry safety.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های ایمنی غذا، سو-وید، تخمیر و HACCP",
      en: "Food safety, sous vide, preservation & HACCP paths and questions",
    },
  },
  "circle-of-fifths-harmony": {
    id: "circle-of-fifths-harmony",
    title: { fa: "دایرهٔ پنجم‌ها، هارمونی کاربردی و توالی آکوردها", en: "Circle of Fifths, functional harmony & chord progressions" },
    caption: {
      fa: "توالی پاپ I–V–vi–IV، کادانس جَز ii–V–I، آکورد قرضی iv→I و رابطهٔ مینور نسبی و سرکلیدها را روی چرخ پنجم‌ها ببینید.",
      en: "Explore I–V–vi–IV pop loops, ii–V–I jazz cadences, borrowed iv→I nostalgia, and relative minor key signatures.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های تئوری موسیقی، هارمونی، آهنگسازی و حقوق نشر",
      en: "Music theory, harmony, songwriting & music business paths and questions",
    },
  },
  "intervals-scales-modes": {
    id: "intervals-scales-modes",
    title: { fa: "کیبورد گام‌ها، مدهای هفت‌گانه و ربع‌پردهٔ کرن ایرانی", en: "Interactive scales, church modes & Persian Koron microtone" },
    caption: {
      fa: "تفاوت الگوی ماژور، مینور طبیعی، مد دورین و فاصلهٔ سه‌چهارم‌پرده (کُرُن −۵۰ سنت) در دستگاه شور ایرانی را زنده مقایسه کنید.",
      en: "Compare Major, Natural Minor, Dorian mode, and the −50-cent quarter-tone Koron defining Persian Shur.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های فواصل، مدها، ردیف ایرانی و تربیت شنوایی",
      en: "Intervals, modes, Persian Radif & ear-training paths and questions",
    },
  },
  "rhythm-meter-polyrhythm": {
    id: "rhythm-meter-polyrhythm",
    title: { fa: "شبکهٔ ریتم: بک‌بیت ۴/۴، ۶/۸ ترکیبی، پلی‌ریتم ۳:۲ و لنگ ۷/۸", en: "Rhythm grid: 4/4 backbeat, 6/8 compound, 3:2 polyrhythm & 7/8" },
    caption: {
      fa: "تفاوت گروو سنکوپ‌دار ۴/۴، ضرب‌های گهواره‌ای ۶/۸، تقاطع ۳ بر ۲ و گروه‌بندی ۲+۲+۳ در ریتم لنگ ۷/۸ را روی شبکه ببینید.",
      en: "Visualize 4/4 syncopation, rolling 6/8 triplets, 3:2 polyrhythmic subdivisions, and asymmetric 2+2+3 in 7/8.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های ریتم، میزان‌نما، درامز و بیت‌سازی DAW",
      en: "Rhythm, time signatures, grooves & DAW beatmaking tracks",
    },
  },
  "harmonic-overtones-timbre": {
    id: "harmonic-overtones-timbre",
    title: { fa: "شکل موج، سری هارمونیک‌ها و رنگ صدای ساز (Timbre)", en: "Waveforms, harmonic overtone series & acoustic timbre" },
    caption: {
      fa: "ببینید چرا یک نت ۴۴۰ هرتز در موج سینوسی، دندانه‌اره‌ای، مربعی و ساز آکوستیک (تار/گیتار) طیف هارمونیک کاملاً متفاوتی دارد.",
      en: "See why the same 440 Hz pitch sounds completely different across Sine, Sawtooth, Square, and acoustic Tar timbres.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های آکوستیک، سینتی‌سایزر، اشباع و سازشناسی",
      en: "Acoustics, synthesis, harmonic saturation & orchestration tracks",
    },
  },
  "adsr-envelope-synthesis": {
    id: "adsr-envelope-synthesis",
    title: { fa: "شکل‌دهی صدا با انولوپ ADSR در سینتی‌سایزر", en: "Sculpting synth sounds with the ADSR envelope" },
    caption: {
      fa: "تبدیل یک موج خام به پلاک تیز، پد ابری کشیده، ساب ۸۰۸ کوبنده و سینث بادی گرم تنها با چهار پیچ Attack، Decay، Sustain و Release.",
      en: "Switch between Pluck, Lush Pad, Punchy 808, and Synth Brass to see how Attack, Decay, Sustain, and Release shape tone.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های سنتز صدا، طراحی صدا، DAW و سمپلینگ",
      en: "Synthesis, sound design, DAW production & sampling tracks",
    },
  },
  "eq-frequency-spectrum": {
    id: "eq-frequency-spectrum",
    title: { fa: "نقشهٔ ۷ باندهٔ طیف فرکانس اکولایزر (۲۰Hz تا ۲۰kHz)", en: "7-band parametric EQ frequency map (20 Hz – 20 kHz)" },
    caption: {
      fa: "فیلتر بالاگذر وکال (HPF)، برش گل‌آلودگی ۲۸۰ هرتز، تفکیک کیک و بیس و افزودن حضور و هوای ابریشمی بالای ۱۲kHz را ببینید.",
      en: "Inspect vocal high-pass cleanup, 280 Hz mud cuts, complementary kick/bass pockets, and silky 12 kHz air shelves.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های میکس، اکولایزر، میکروفن‌گذاری و مهار فیدبک زنده",
      en: "Mixing, EQ, recording acoustics & live feedback control tracks",
    },
  },
  "audio-compression-dynamics": {
    id: "audio-compression-dynamics",
    title: { fa: "منحنی انتقال کمپرسور و کنترل ترنزینت (Attack & Ratio)", en: "Audio compressor transfer curve & transient control" },
    caption: {
      fa: "مقایسهٔ بای‌پس ۱:۱، باس چسبندهٔ ۲:۱، پانچ اسنیر با Attack کُند ۲۵ms و لیمیتر دیوارآجری ∞:۱ روی منحنی ورودی-خروجی.",
      en: "Compare 1:1 bypass, 2:1 mix-bus glue, 25 ms slow-attack snare punch, and ∞:1 brickwall limiting live.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های کمپرسور، فشرده‌سازی موازی، سایدچین و داینامیکس",
      en: "Compression, parallel drums, sidechain & dynamic control tracks",
    },
  },
  "stereo-field-lufs-mastering": {
    id: "stereo-field-lufs-mastering",
    title: { fa: "میدان استریو (Mid/Side)، همبستگی فاز و سنجشگر LUFS", en: "Stereo vectorscope (Mid/Side), phase correlation & LUFS" },
    caption: {
      fa: "مقایسهٔ مستر متعادل ‎-14 LUFS، کورس عریض M/S، هشدار لغو فاز مونو (‎-0.4) و افت بلندی مستر بیش‌ازحد فشرده در استریمینگ.",
      en: "Compare streaming-ready -14 LUFS, wide M/S choruses, mono phase-cancellation danger, and over-limited masters.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مسترینگ، استریو، سازگاری مونو و سیستم PA",
      en: "Mastering, stereo width, mono compatibility & live PA tracks",
    },
  },
  "ohms-law-power-circuit": {
    id: "ohms-law-power-circuit",
    title: { fa: "قانون اهم (V = I × R) و توان گرمایی در مدار DC", en: "Ohm's Law (V = I × R) & electrical power in DC circuits" },
    caption: {
      fa: "مقایسهٔ LED امن با مقاومت ۱۵۰ اهم، تقسیم‌کنندهٔ ولتاژ ADC، بار قدرت ۳۶ واتی و خطای اتصال کوتاه.",
      en: "Compare safe LED current limiting, ADC voltage dividers, 36 W power loads, and dead-short faults.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های الکتریسیته، مدارها و طراحی الکترونیک",
      en: "Electricity, DC/AC circuits & electronics design tracks",
    },
  },
  "pwm-duty-cycle-signals": {
    id: "pwm-duty-cycle-signals",
    title: { fa: "شکل موج PWM، درصد Duty Cycle و ولتاژ میانگین", en: "PWM duty cycle waveform, average voltage & motor speed" },
    caption: {
      fa: "تغییر Duty Cycle از ۱۵٪ تا ۱۰۰٪ و مشاهدهٔ ولتاژ مؤثر، سرعت موتور و تلفات پایین ماسفت.",
      en: "Switch duty cycle from 15% to 100% to see effective average voltage, motor RPM, and low MOSFET heat.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های الکترونیک قدرت، ماسفت، موتور و میکروکنترلر",
      en: "Power electronics, MOSFET switching, motors & embedded tracks",
    },
  },
  "stress-strain-materials": {
    id: "stress-strain-materials",
    title: { fa: "منحنی تنش-کرنش: فولاد نرم، آلومینیوم، سرامیک ترد و ABS", en: "Stress-Strain curve: ductile steel, aluminum, brittle ceramic & ABS" },
    caption: {
      fa: "تفاوت مدول یانگ (صلبیت)، حد تسلیم (Yield) و شکست ناگهانی مواد ترد در برابر خم‌شدگی فلزات نرم.",
      en: "Compare Young's modulus stiffness, yield strength, ductile warning zones, and sudden brittle fracture.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های علم مواد، تحلیل تنش، خستگی و FEA",
      en: "Materials science, stress analysis, fatigue & FEA tracks",
    },
  },
  "torque-gear-ratio-mechanics": {
    id: "torque-gear-ratio-mechanics",
    title: { fa: "نسبت دنده، تبدیل سرعت به گشتاور و بقای توان (P = τ × ω)", en: "Gear ratio, torque multiplication & mechanical power conservation" },
    caption: {
      fa: "مقایسهٔ انتقال مستقیم ۱:۱، کاهندهٔ ۳:۱ و ۵:۱ پرقدرت و افزایندهٔ ۱:۲ سرعتی با حفظ توان مکانیکی.",
      en: "Compare 1:1 direct drive, 3:1 and 5:1 high-torque reductions, and 1:2 speed overdrive.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های مکانیک، چرخ‌دنده، موتورها و رباتیک",
      en: "Mechanics, gear trains, motors & robotics tracks",
    },
  },
  "pid-control-loop-response": {
    id: "pid-control-loop-response",
    title: { fa: "پاسخ پلهٔ کنترلر PID: خطای ماندگار، Overshoot و زمان نشست", en: "Closed-loop PID step response: offset, overshoot & settling" },
    caption: {
      fa: "مقایسهٔ کنترل فقط-P با خطای ماندگار، Kp بیش‌ازحد نوسانی، PID تنظیم‌شده و سیستم بیش‌میرای تنبل.",
      en: "Compare P-only steady-state error, underdamped ringing, crisp tuned PID, and sluggish overdamping.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های رباتیک، کنترل حلقه-بسته، PID و موتورهای سروو",
      en: "Robotics, closed-loop control, PID tuning & servo tracks",
    },
  },
  "heat-transfer-thermal-stack": {
    id: "heat-transfer-thermal-stack",
    title: { fa: "پشتهٔ مقاومت حرارتی: تراشه ← TIM ← هیت‌سینک ← محیط", en: "Thermal resistance stack: die → TIM → heatsink → ambient" },
    caption: {
      fa: "تأثیر خمیر حرارتی، پره‌های بی‌فن، فن اجباری و لولهٔ حرارتی (Heat Pipe) روی دمای هستهٔ سیلیکون (Tj).",
      en: "See how TIM paste, passive fins, forced airflow, and heat pipes drop silicon junction temperature Tj.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های ترمودینامیک، انتقال حرارت، هیت‌سینک و محفظه‌های IP67",
      en: "Thermodynamics, cooling design, heatsinks & thermal stacks",
    },
  },
  "gdt-tolerance-fit-stackup": {
    id: "gdt-tolerance-fit-stackup",
    title: { fa: "انطباق سوراخ و محور (H7/g6 تا H7/p6) و انباشت تلرانس GD&T", en: "ISO shaft-hole fits (Clearance to Press) & GD&T tolerance stack-up" },
    caption: {
      fa: "مقایسهٔ انطباق لقی، انتقالی، پرسی و صرفه‌جویی تحلیل آماری RSS در برابر جمع خطی بدترین حالت.",
      en: "Compare clearance, transition, and press fits plus how statistical RSS saves CNC cost over Worst-Case.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های طراحی CAD، تلرانس‌گذاری GD&T، CNC و DFM",
      en: "CAD, GD&T tolerances, CNC machining & DFM tracks",
    },
  },
  "hardware-evt-dvt-pvt-pipeline": {
    id: "hardware-evt-dvt-pvt-pipeline",
    title: { fa: "چرخهٔ عرضهٔ محصول سخت‌افزاری: EVT ← DVT ← PVT ← تولید انبوه", en: "Hardware product launch pipeline: EVT → DVT → PVT → MP" },
    caption: {
      fa: "تعداد ساخت، آزمون‌های دروازه‌ای (EMC، HALT، جیگ تست) و نرخ بازده هدف در هر مرحله تا خط کارخانه.",
      en: "Inspect build quantities, exit-gate tests (EMC, HALT, ICT jigs), and target FPY across every stage.",
    },
    usedIn: {
      fa: "مسیر و سوال‌های توسعهٔ محصول سخت‌افزاری، DFT، BOM و کنترل کیفیت",
      en: "Hardware product development, DFT, supply chain & quality tracks",
    },
  },
  none: {
    id: "none",
    title: { fa: "بدون انیمیشن", en: "No animation" },
    caption: { fa: "—", en: "—" },
    usedIn: { fa: "—", en: "—" },
  },
};
