import type { GlossaryTerm } from "../../schema";

/** Systems Programming, OS & Game Dev glossary category — virtual memory, Linux I/O, Rust/C++ memory safety, and real-time game loops. Consumed by: src/data/glossary/terms.ts. */
export const systemsGamedevTerms: GlossaryTerm[] = [
  {
    term: "Virtual Memory",
    fa: "حافظهٔ مجازی (Virtual Memory)",
    category: "systems-gamedev",
    definition: {
      fa: "انتزاع سیستم‌عامل و سخت‌افزار (MMU) که به هر فرایند فضای آدرس خصوصی و پیوسته می‌دهد و آن را به‌صورت پویا روی قاب‌های واقعی RAM یا دیسک نگاشت می‌کند تا ایزوله‌سازی و امنیت فرایندها تضمین شود.",
      en: "An OS and MMU abstraction giving every process its own private, contiguous address space mapped dynamically onto physical RAM frames or swap, guaranteeing isolation and simplified memory layout.",
    },
    analogy: {
      fa: "مثل شماره‌اتاق‌های اختصاصی که هر مهمان فکر می‌کند طبقهٔ اختصاصی خودش را دارد، درحالی‌که پذیرش هتل (MMU) پشت‌پرده هر شماره را به اتاق فیزیکی آزاد وصل می‌کند.",
      en: "Like a hotel receptionist translating every guest's private suite label onto whichever physical rooms are actually assigned behind the scenes.",
    },
    related: ["Page Table", "TLB (Translation Lookaside Buffer)", "Page Fault"],
  },
  {
    term: "Page Table",
    fa: "جدول صفحه (Page Table)",
    category: "systems-gamedev",
    definition: {
      fa: "ساختار دادهٔ چندسطحی در حافظه که توسط سیستم‌عامل مدیریت و توسط MMU خوانده می‌شود تا هر صفحهٔ حافظهٔ مجازی (معمولاً ۴ کیلوبایت) را به قاب حافظهٔ فیزیکی و مجوزهای خواندن/نوشتن/اجرا ترجمه کند.",
      en: "A multi-level OS-managed mapping table read by the CPU's MMU to translate virtual memory pages (typically 4 KB) into physical RAM frames along with read/write/execute permission bits.",
    },
    analogy: {
      fa: "مثل فهرست الفبایی کتابخانه که شمارهٔ قفسهٔ فیزیکی هر کتاب و اینکه آیا مجاز به امانت‌بردن است یا نه را مشخص می‌کند.",
      en: "Like a library index mapping every catalog code to an exact physical shelf and borrowing permission.",
    },
    related: ["Virtual Memory", "TLB (Translation Lookaside Buffer)", "Page Fault"],
  },
  {
    term: "TLB (Translation Lookaside Buffer)",
    fa: "کش ترجمهٔ آدرس (TLB)",
    category: "systems-gamedev",
    definition: {
      fa: "حافظهٔ نهان بسیار سریع داخل پردازنده که آخرین ترجمه‌های آدرس مجازی به فیزیکی را نگه می‌دارد تا CPU در هر دسترسی به حافظه مجبور نباشد دوباره چند سطح جدول صفحه را از RAM بخواند.",
      en: "A tiny, ultra-fast hardware cache inside the CPU storing recent virtual-to-physical page translations so memory accesses avoid slow multi-level page-table walks in RAM.",
    },
    analogy: {
      fa: "مثل شماره‌های تماس پرکاربرد که روی کاغذ کوچکی کنار تلفن نوشته‌ای تا هر بار دفترچهٔ تلفن قطور را ورق نزنی.",
      en: "Like speed-dial numbers taped to your desk so you don't flip through the entire phone directory for every call.",
    },
    related: ["Page Table", "Virtual Memory", "Context Switch"],
  },
  {
    term: "Page Fault",
    fa: "خطای صفحه (Page Fault)",
    category: "systems-gamedev",
    definition: {
      fa: "وقفه‌ای که وقتی برنامه به صفحهٔ مجازی‌ای دسترسی می‌یابد که هنوز در RAM بارگذاری نشده یا نگاشت نشده رخ می‌دهد؛ خطای جزئی (Minor) سریع در RAM حل می‌شود و خطای عمده (Major) نیازمند خواندن از دیسک است.",
      en: "A hardware exception raised when a program accesses a virtual page not currently mapped in RAM: minor faults wire up an already-resident page cheaply, while major faults require reading from disk.",
    },
    analogy: {
      fa: "مثل درخواست کتابی که هنوز روی میز نیست: اگر در انبار طبقهٔ پایین باشد (Minor) چند ثانیه طول می‌کشد، اما اگر از بایگانی خارج شهر بیاید (Major) خیلی کندتر است.",
      en: "Like requesting a book not yet on the desk: grabbing it from the back room (minor) is quick, ordering it from off-site storage (major) takes far longer.",
    },
    related: ["Virtual Memory", "Page Table", "Memory-Mapped File (mmap)"],
  },
  {
    term: "Context Switch",
    fa: "تعویض زمینه (Context Switch)",
    category: "systems-gamedev",
    definition: {
      fa: "ذخیرهٔ وضعیت ثبات‌ها (Registers) و پشتهٔ یک Thread یا Process توسط کرنل و بارگذاری وضعیت بعدی روی هستهٔ CPU؛ علاوه بر هزینهٔ مستقیم کرنل، سردشدن کش CPU و TLB را در پی دارد.",
      en: "Saving one thread or process's CPU registers and execution state and restoring another's on a core — costing both direct kernel overhead and indirect CPU cache / TLB misses.",
    },
    analogy: {
      fa: "مثل جمع‌کردن ابزار نجاری از روی میز کار و چیدن ابزار نقاشی برای یک پروژهٔ دیگر: هر بار جابه‌جایی زمان مفید را می‌خورد.",
      en: "Like clearing carpentry tools off a workbench to lay out painting supplies — switching tasks burns time before real work resumes.",
    },
    related: ["Process vs Thread", "TLB (Translation Lookaside Buffer)", "Syscall"],
  },
  {
    term: "Syscall",
    fa: "فراخوانی سیستمی (System Call)",
    category: "systems-gamedev",
    definition: {
      fa: "دروازهٔ رسمی و کنترل‌شده بین فضای کاربر (User Space) و هستهٔ سیستم‌عامل (Kernel Space) که برنامه‌ها از طریق آن کارهای ممتاز مثل خواندن فایل، ارسال بستهٔ شبکه یا تخصیص حافظه را درخواست می‌کنند.",
      en: "The controlled entry point from user space into kernel space through which programs request privileged OS services like file I/O, networking, process creation, or memory allocation.",
    },
    analogy: {
      fa: "مثل باجهٔ شیشه‌ای بانک: مشتری خودش نمی‌تواند وارد خزانه شود، بلکه درخواستش را از باجه به کارمند مجاز (کرنل) می‌دهد.",
      en: "Like a bank teller window: customers can't walk into the vault themselves, so they submit requests through a verified counter.",
    },
    related: ["POSIX", "epoll", "io_uring"],
  },
  {
    term: "POSIX",
    fa: "استاندارد پازیکس (POSIX)",
    category: "systems-gamedev",
    definition: {
      fa: "خانواده‌ای از استانداردهای IEEE برای رابط‌های سیستم‌عامل شبه‌یونیکس (فراخوانی‌های فایل، سیگنال‌ها، pthreads و ابزارهای پوسته) که به کدهای C/C++/Rust اجازه می‌دهد میان لینوکس، macOS و BSD قابل حمل باشند.",
      en: "A family of IEEE standards defining Unix-like OS APIs (files, signals, pthreads, shell utilities) so systems code stays portable across Linux, macOS, and BSD environments.",
    },
    analogy: {
      fa: "مثل استاندارد جهانی ابعاد کانتینرهای کشتیرانی: فرقی نمی‌کند بندر کجا باشد، جرثقیل‌ها همه با یک رابط واحد کار می‌کنند.",
      en: "Like standardized shipping container dimensions — every port's cranes work with the same interface regardless of country.",
    },
    related: ["Syscall", "Process vs Thread", "Socket"],
  },
  {
    term: "epoll",
    fa: "مکانیزم epoll لینوکس",
    category: "systems-gamedev",
    definition: {
      fa: "مکانیزم رویدادمحور I/O در کرنل لینوکس که به یک ترد اجازه می‌دهد ده‌ها هزار سوکت شبکه را با پیچیدگی O(تعداد آماده) پایش کند — زیربنای سرورهای پرسرعتی مثل Nginx و Node.js (libuv).",
      en: "Linux's scalable event-notification mechanism letting a single thread monitor tens of thousands of file descriptors in O(ready) time — powering Nginx, Redis, and Node.js (libuv).",
    },
    analogy: {
      fa: "به‌جای اینکه گارسون هر ثانیه سر هزار میز برود و بپرسد «چیزی می‌خواهید؟»، فقط زمانی که چراغ روی یک میز روشن شد همان‌جا می‌رود.",
      en: "Instead of a waiter asking a thousand tables one by one if they're ready, only tables that press their call button get attention.",
    },
    related: ["io_uring", "Event Loop", "Syscall"],
  },
  {
    term: "io_uring",
    fa: "رابط ناهمگام io_uring",
    category: "systems-gamedev",
    definition: {
      fa: "رابط مدرن I/O ناهمگام در کرنل لینوکس مبتنی بر دو بافر حلقوی مشترک (Submission و Completion Queue) میان فضای کاربر و کرنل که تعداد Syscallها و کپی داده‌ها را در بارهای سنگین دیسک و شبکه به حداقل می‌رساند.",
      en: "Linux's modern asynchronous I/O interface using shared user/kernel ring buffers (submission and completion queues) to batch disk and network operations with minimal syscalls.",
    },
    analogy: {
      fa: "مثل گذاشتن دو سبد رفت‌وبرگشت روی پیشخوان مشترک بین آشپزخانه و سالن تا ده‌ها سفارش یکجا بدون رفت‌وآمد مداوم ردوبدل شوند.",
      en: "Like passing trays back and forth through a shared kitchen pass-through window in batches rather than walking through the door for every plate.",
    },
    related: ["epoll", "Syscall", "Latency"],
  },
  {
    term: "Copy-on-Write",
    fa: "کپی هنگام نوشتن (Copy-on-Write)",
    category: "systems-gamedev",
    definition: {
      fa: "بهینه‌سازی حافظه و فایل‌سیستم که به دو فرایند (مثلاً پس از `fork()`) اجازه می‌دهد صفحات حافظهٔ یکسان را به‌صورت فقط‌خواندنی به اشتراک بگذارند و تنها لحظه‌ای که یکی قصد نوشتن داشت کپی واقعی ساخته شود.",
      en: "An OS and storage optimization where multiple processes (such as after `fork()`) share identical memory pages read-only and duplicate a page only at the moment one writes to it.",
    },
    analogy: {
      fa: "مثل دو هم‌اتاقی که از یک جزوهٔ مشترک می‌خوانند و فقط اگر یکی خواست روی صفحه‌ای یادداشت بنویسد، از همان یک صفحه کپی می‌گیرد.",
      en: "Like two students reading one shared textbook and photocopying a single page only when someone wants to highlight it.",
    },
    related: ["Virtual Memory", "Page Fault", "Process vs Thread"],
  },
  {
    term: "Memory-Mapped File (mmap)",
    fa: "نگاشت فایل در حافظه (mmap)",
    category: "systems-gamedev",
    definition: {
      fa: "نگاشت مستقیم یک فایل روی دیسک به فضای آدرس مجازی فرایند تا برنامه آن را مانند یک آرایه در حافظه بخواند و سیستم‌عامل بارگذاری تنبل صفحات و کش‌کردن را در Page Cache مدیریت کند.",
      en: "Mapping a file directly into a process's virtual address space so code reads it like an in-memory array while the OS lazily loads pages through the kernel page cache.",
    },
    analogy: {
      fa: "مثل پنجره‌ای که مستقیم به قفسهٔ انبار باز می‌شود: به‌جای حمل جعبه‌ها به اتاق دیگر، همان‌جا دستت را دراز می‌کنی و هر بخش را برمی‌داری.",
      en: "Like opening a window directly onto the warehouse shelf so you read items in place instead of copying boxes into a separate buffer.",
    },
    related: ["Virtual Memory", "Page Fault", "Syscall"],
  },
  {
    term: "RAII",
    fa: "مدیریت منبع وابسته به عمر شیء (RAII)",
    category: "systems-gamedev",
    definition: {
      fa: "الگوی بنیادی در C++ و Rust که مالکیت منابع (حافظه، فایل، قفل Mutex یا سوکت) را به طول عمر یک شیء روی پشته گره می‌زند تا هنگام خروج از محدوده (حتی با خطا) به‌صورت قطعی و خودکار آزاد شوند.",
      en: "Resource Acquisition Is Initialization — a core C++ and Rust idiom tying resource lifetimes (memory, files, locks, sockets) to stack object scope so cleanup runs deterministically on exit.",
    },
    analogy: {
      fa: "مثل کارت برق اتاق هتل: به‌محض اینکه از در بیرون بروی و کارت را برداری، همهٔ چراغ‌ها و کولر خودکار خاموش می‌شوند و چیزی جا نمی‌ماند.",
      en: "Like a hotel room keycard switch: the instant you pull the card and leave the room, every light and appliance turns off automatically.",
    },
    related: ["Smart Pointer", "Ownership & Borrow Checker", "Memory Management"],
  },
  {
    term: "Ownership & Borrow Checker",
    fa: "مالکیت و بررسی‌کنندهٔ امانت (Rust)",
    category: "systems-gamedev",
    definition: {
      fa: "مدل ایمنی حافظه در زمان کامپایل زبان Rust: هر مقدار دقیقاً یک مالک دارد و در هر لحظه یا چندین ارجاع فقط‌خواندنی یا تنها یک ارجاع قابل تغییر (`&mut`) مجاز است تا بدون Garbage Collector از Data Race و Use-After-Free جلوگیری شود.",
      en: "Rust's compile-time memory safety model: every value has a single owner, and references allow either many immutable borrows or one exclusive mutable borrow — preventing data races and use-after-free with zero GC.",
    },
    analogy: {
      fa: "مثل کتابخانهٔ سخت‌گیر: ده‌ها نفر می‌توانند هم‌زمان یک کتاب را بخوانند، اما اگر کسی بخواهد داخلش ویرایش کند تا پایان کار هیچ‌کس دیگر اجازهٔ باز کردنش را ندارد.",
      en: "Like a strict editing desk: many readers may inspect a manuscript at once, or one editor holds exclusive write access — never both simultaneously.",
    },
    related: ["RAII", "Memory Management", "Race Condition"],
  },
  {
    term: "Smart Pointer",
    fa: "اشاره‌گر هوشمند (Smart Pointer)",
    category: "systems-gamedev",
    definition: {
      fa: "ساختاری دور اشاره‌گر خام (مثل `std::unique_ptr`/`shared_ptr` در C++ یا `Box`/`Arc` در Rust) که مالکیت، شمارش ارجاع و آزادسازی خودکار حافظه را مدیریت می‌کند تا از نشت حافظه و اشاره‌گر معلق جلوگیری شود.",
      en: "A wrapper around a raw pointer (such as C++ `unique_ptr`/`shared_ptr` or Rust `Box`/`Arc`) that encodes ownership and automatically frees heap memory when no longer needed.",
    },
    analogy: {
      fa: "مثل کلید هوشمند اتاقی که می‌داند آخرین نفر کی خارج شده و بلافاصله در را قفل و اتاق را آزاد می‌کند.",
      en: "Like a smart key badge that tracks who still holds access and releases the room the moment the last holder checks out.",
    },
    related: ["RAII", "Pointer & Reference", "Ownership & Borrow Checker"],
  },
  {
    term: "False Sharing",
    fa: "اشتراک کاذب کش (False Sharing)",
    category: "systems-gamedev",
    definition: {
      fa: "افت شدید کارایی در برنامه‌های چندتردی زمانی که دو ترد روی متغیرهای کاملاً مستقل می‌نویسند، اما چون هر دو متغیر کنار هم در یک خط کش ۶۴ بایتی قرار گرفته‌اند، هسته‌های CPU مدام کش یکدیگر را باطل می‌کنند.",
      en: "A subtle multithreading slowdown where two threads update independent variables that happen to sit on the same 64-byte CPU cache line, forcing cores to constantly invalidate each other's caches.",
    },
    analogy: {
      fa: "مثل دو نویسنده که هرکدام روی داستان جداگانه‌ای کار می‌کنند اما مجبورند روی دو نصف یک برگهٔ کاغذ مشترک بنویسند و مدام برگه را از دست هم بکشند.",
      en: "Like two writers working on unrelated paragraphs who share the exact same sheet of paper and keep snatching it back and forth.",
    },
    related: ["CPU Cache Line", "Lock-Free Programming", "Concurrency vs Parallelism"],
  },
  {
    term: "CPU Cache Line",
    fa: "خط کش پردازنده (Cache Line)",
    category: "systems-gamedev",
    definition: {
      fa: "کوچک‌ترین واحد انتقال داده بین RAM و کش‌های L1/L2/L3 پردازنده (معمولاً ۶۴ بایت)؛ چیدمان پیوستهٔ داده‌ها در حافظه (Data-Oriented Design) بهره‌وری کش را چندین برابر می‌کند.",
      en: "The smallest block of memory transferred between RAM and CPU L1/L2/L3 caches (typically 64 bytes); laying out hot data contiguously dramatically accelerates tight loops.",
    },
    analogy: {
      fa: "مثل خرید تخم‌مرغ در شانهٔ ۶تایی: حتی اگر یک عدد بخواهی کل شانه را می‌آوری؛ پس اگر ۶ مورد بعدی هم کنار همان باشند دیگر نیازی به برگشت به انبار نیست.",
      en: "Like fetching a 6-pack carton from the pantry: even if you ask for one item, all six arrive together — so packing related items side by side saves trips.",
    },
    related: ["False Sharing", "Entity-Component-System (ECS)", "Array"],
  },
  {
    term: "Lock-Free Programming",
    fa: "برنامه‌نویسی بدون قفل (Lock-Free)",
    category: "systems-gamedev",
    definition: {
      fa: "طراحی ساختارهای دادهٔ هم‌روند با عملیات اتمی سخت‌افزاری (مثل Compare-And-Swap) بدون استفاده از Mutex، به‌طوری که حتی در صورت توقف یک ترد، کل سیستم همچنان به پیشروی خود ادامه دهد.",
      en: "Building concurrent data structures with hardware atomic operations (like Compare-And-Swap) instead of mutexes so at least one thread always makes progress without blocking.",
    },
    analogy: {
      fa: "به‌جای گذاشتن یک قفل روی در اتاق، هر نفر تغییرش را فقط وقتی ثبت می‌کند که ببیند عدد نسخه از لحظهٔ خواندنش عوض نشده است.",
      en: "Instead of locking the whole whiteboard, you apply your edit atomically only if the version stamp hasn't changed since you read it.",
    },
    related: ["Mutex", "Race Condition", "False Sharing"],
  },
  {
    term: "RTOS",
    fa: "سیستم‌عامل بی‌درنگ (RTOS)",
    category: "systems-gamedev",
    definition: {
      fa: "سیستم‌عامل سبک برای سامانه‌های نهفته (مثل FreeRTOS یا Zephyr) که به‌جای حداکثر توان متوسط، پاسخ‌دهی قطعی و تضمینی در مهلت زمانی مشخص (Deterministic Deadline) را برای کارهای حیاتی تضمین می‌کند.",
      en: "A Real-Time Operating System (such as FreeRTOS or Zephyr) built for embedded devices where meeting strict, deterministic timing deadlines matters more than average throughput.",
    },
    analogy: {
      fa: "در کیسهٔ هوای خودرو مهم نیست سیستم به طور میانگین چقدر سریع است — مهم این است که هر بار بدون استثنا در کمتر از چند میلی‌ثانیه باز شود.",
      en: "An airbag controller doesn't care about average speed — it must fire within exact milliseconds every single time without exception.",
    },
    related: ["Firmware", "Context Switch", "Latency"],
  },
  {
    term: "Firmware",
    fa: "میان‌افزار (Firmware)",
    category: "systems-gamedev",
    definition: {
      fa: "نرم‌افزار سطح‌پایین ذخیره‌شده در حافظهٔ غیرفرار (Flash/ROM) سخت‌افزارها و میکروکنترلرها که راه‌اندازی اولیه، ارتباط با ثبات‌های سخت‌افزاری و کنترل مستقیم حسگرها و عملگرها را بر عهده دارد.",
      en: "Low-level software stored in non-volatile memory (Flash/ROM) on hardware devices and microcontrollers, responsible for boot initialization and direct control of registers, sensors, and peripherals.",
    },
    analogy: {
      fa: "مثل غریزهٔ داخلی یک دستگاه: همان کدی که قبل از بالا آمدن هر سیستم‌عامل دیگری بیدار می‌شود و به مدارها می‌گوید چطور کار کنند.",
      en: "Like a device's built-in reflexes — the code etched onto chip storage that wakes the hardware and talks straight to its circuits.",
    },
    related: ["RTOS", "OTA Update", "Memory Management"],
  },
  {
    term: "Game Loop",
    fa: "حلقهٔ اصلی بازی (Game Loop)",
    category: "systems-gamedev",
    definition: {
      fa: "حلقهٔ پیوستهٔ قلب هر موتور بازی که در هر فریم ورودی کاربر را می‌خواند، وضعیت دنیا و فیزیک را به‌روزرسانی می‌کند و سپس صحنه را رندر و روی صفحه نمایش می‌دهد.",
      en: "The continuous heartbeat of a game engine that repeatedly polls player input, updates simulation and physics state, and renders the resulting frame to the screen.",
    },
    analogy: {
      fa: "مثل ورق‌زدن سریع دفترچهٔ نقاشی متحرک (Flipbook): در هر ثانیه ۶۰ بار وضعیت کاراکترها حساب می‌شود و صفحهٔ جدید کشیده می‌شود.",
      en: "Like flipping an animated flipbook 60 times a second — reading controls, advancing the world, and drawing each fresh page.",
    },
    related: ["Fixed Timestep", "Delta Time", "60fps & Frame Budget"],
  },
  {
    term: "Fixed Timestep",
    fa: "گام زمانی ثابت (Fixed Timestep)",
    category: "systems-gamedev",
    definition: {
      fa: "اجرای شبیه‌سازی فیزیک با بازهٔ زمانی ثابت (مثلاً هر ۱/۶۰ ثانیه) با کمک انباشتگر زمان (Accumulator) مستقل از نرخ فریم رندر، تا فیزیک بازی در سیستم‌های ۳۰ و ۱۴۴ فریم یکسان و پایدار بماند.",
      en: "Stepping physics at a constant interval (e.g., 1/60s) via a time accumulator decoupled from rendering frame rate, keeping collisions and trajectories deterministic across 30Hz and 144Hz monitors.",
    },
    analogy: {
      fa: "مثل مترونوم موسیقی که ضرب‌آهنگ فیزیک را همیشه ثابت نگه می‌دارد حتی اگر سرعت نقاش در کشیدن قاب‌ها بالا و پایین شود.",
      en: "Like a metronome ticking physics at an unchanging tempo even while the renderer draws faster or slower frames.",
    },
    related: ["Game Loop", "Delta Time", "60fps & Frame Budget"],
  },
  {
    term: "Delta Time",
    fa: "دلتا تایم (Delta Time)",
    category: "systems-gamedev",
    definition: {
      fa: "مدت‌زمان سپری‌شده بین فریم قبلی و فریم فعلی (بر حسب ثانیه) که در حرکت‌ها و انیمیشن‌ها ضرب می‌شود تا سرعت حرکت کاراکتر به نرخ فریم مانیتور وابسته نباشد.",
      en: "The elapsed time (in seconds) between the previous frame and the current frame, multiplied into movement and animation updates so motion speed stays frame-rate independent.",
    },
    analogy: {
      fa: "به‌جای گفتن «هر فریم ۲ متر جلو برو»، می‌گویی «هر ثانیه ۱۰ متر جلو برو» و بر اساس زمان واقعی گذشته از فریم قبل مسافت را حساب می‌کنی.",
      en: "Instead of 'move 2 pixels per frame', you say 'move 10 meters per second' and multiply by how much time actually passed.",
    },
    related: ["Game Loop", "Fixed Timestep", "60fps & Frame Budget"],
  },
  {
    term: "Entity-Component-System (ECS)",
    fa: "معماری موجودیت-مؤلفه-سیستم (ECS)",
    category: "systems-gamedev",
    definition: {
      fa: "الگوی معماری داده‌محور در بازی‌سازی که به‌جای سلسله‌مراتب ارث‌بری عمیق، اشیا را به شناسهٔ ساده (Entity)، داده‌های خالص پیوسته در حافظه (Component) و منطق پردازش دسته‌ای (System) تفکیک می‌کند.",
      en: "A data-oriented game architecture favoring composition over deep OOP inheritance: Entities are plain IDs, Components hold contiguous plain data, and Systems batch-process matching components.",
    },
    analogy: {
      fa: "مثل جداول اکسل جداگانه برای «مختصات»، «سلامت» و «سرعت» که هر سیستم سریع یک ستون کامل را بدون پریدن میان هزار شیء پراکنده پردازش می‌کند.",
      en: "Like storing Position, Velocity, and Health in neat packed spreadsheet columns so physics sweeps cleanly through contiguous memory.",
    },
    related: ["CPU Cache Line", "Game Loop", "OOP"],
  },
  {
    term: "Shader",
    fa: "شیدر (Shader)",
    category: "systems-gamedev",
    definition: {
      fa: "برنامهٔ کوچکی که به‌صورت بسیار موازی روی کارت گرافیک (GPU) اجرا می‌شود تا موقعیت رئوس سه‌بعدی (Vertex Shader) و رنگ و نورپردازی نهایی میلیون‌ها پیکسل (Fragment/Pixel Shader) را محاسبه کند.",
      en: "A small program running massively in parallel on the GPU to transform 3D vertices (Vertex Shader) and compute final lighting, materials, and color for millions of pixels (Fragment Shader).",
    },
    analogy: {
      fa: "مثل هزاران نقاش هم‌زمان که هرکدام دستورالعمل یکسانی در دست دارند و همگی ظرف چند میلی‌ثانیه هرکدام یک نقطه از بوم را رنگ می‌کنند.",
      en: "Like thousands of painters following the same lighting formula simultaneously, each coloring one pixel of the canvas in milliseconds.",
    },
    related: ["Draw Call", "Frustum Culling", "Game Loop"],
  },
  {
    term: "Draw Call",
    fa: "فراخوانی ترسیم (Draw Call)",
    category: "systems-gamedev",
    definition: {
      fa: "دستوری که CPU به GPU می‌فرستد تا یک مش (Mesh) را با متریال و شیدر مشخص روی صفحه بکشد؛ تعداد زیاد Draw Call گلوگاه CPU ایجاد می‌کند و با Batching و GPU Instancing کاهش می‌یابد.",
      en: "A command sent from the CPU to the GPU to render a mesh with a given shader and material state — excessive draw calls bottleneck the CPU and are reduced via batching or GPU instancing.",
    },
    analogy: {
      fa: "مثل فرستادن هزار پیک جداگانه برای هزار آجر به‌جای اینکه همه را یکجا داخل یک کامیون (Instancing) بفرستی.",
      en: "Like sending a thousand separate couriers for individual bricks instead of loading them onto one truck via GPU instancing.",
    },
    related: ["Shader", "Frustum Culling", "60fps & Frame Budget"],
  },
  {
    term: "Object Pooling",
    fa: "استخر اشیا (Object Pooling)",
    category: "systems-gamedev",
    definition: {
      fa: "الگوی مدیریت حافظه در بازی‌ها که اشیای پرکاربرد (مثل گلوله‌ها، ذرات یا دشمنان) را از قبل می‌سازد و پس از پایان استفاده به‌جای حذف و ایجاد مجدد، ریست و بازیافت می‌کند تا وقفه‌های Garbage Collector حذف شوند.",
      en: "Pre-allocating and recycling frequently spawned objects (bullets, particles, enemies) instead of repeatedly allocating and destroying them, eliminating garbage-collection frame hitches.",
    },
    analogy: {
      fa: "مثل ظروف رستوران که شسته و دوباره استفاده می‌شوند به‌جای اینکه برای هر مشتری در کارخانه بشقاب جدید بسازید و بعد بشکنید.",
      en: "Like washing and reusing restaurant plates instead of manufacturing a new plate for every order and smashing it afterward.",
    },
    related: ["Garbage Collection", "Game Loop", "Memory Management"],
  },
  {
    term: "NavMesh",
    fa: "شبکهٔ مسیریابی (NavMesh)",
    category: "systems-gamedev",
    definition: {
      fa: "مجموعه‌ای از چندضلعی‌های محدب که سطوح قابل راه‌رفتن نقشهٔ بازی را تعریف می‌کند تا هوش مصنوعی کاراکترها بتواند با الگوریتم‌هایی مثل A* سریع و بدون برخورد به موانع مسیر خود را پیدا کند.",
      en: "A Navigation Mesh of connected convex polygons marking walkable surfaces in a game world so AI agents can plan smooth obstacle-free paths with algorithms like A*.",
    },
    analogy: {
      fa: "مثل رنگ‌زدن مسیرهای پیاده‌روی مجاز روی نقشهٔ پارک تا ربات راهنما سریع‌ترین راه را فقط از داخل پیاده‌روها پیدا کند.",
      en: "Like highlighting only the paved walkways on a park map so AI characters plan routes without walking through walls or lakes.",
    },
    related: ["A* Search", "Graph", "Game Loop"],
  },
  {
    term: "Quaternion",
    fa: "کواترنیون (Quaternion)",
    category: "systems-gamedev",
    definition: {
      fa: "نمایش ریاضی چهارمؤلفه‌ای `(x, y, z, w)` برای چرخش در فضای سه‌بعدی که برخلاف زوایای اویلر (Euler Angles) دچار قفل گیمبال (Gimbal Lock) نمی‌شود و میان‌یابی چرخش نرمی (SLERP) ارائه می‌دهد.",
      en: "A four-component `(x, y, z, w)` mathematical representation for 3D rotations that avoids Euler-angle gimbal lock and enables smooth spherical interpolation (SLERP).",
    },
    analogy: {
      fa: "مثل جهت‌یابی مستقیم روی سطح کره به‌جای چرخاندن سه حلقهٔ لولایی که ممکن است روی هم قفل شوند.",
      en: "Like rotating smoothly along a sphere's shortest arc instead of turning three nested hinges that can lock together.",
    },
    related: ["Shader", "Game Loop", "Delta Time"],
  },
  {
    term: "Frustum Culling",
    fa: "حذف خارج از دید دوربین (Frustum Culling)",
    category: "systems-gamedev",
    definition: {
      fa: "بهینه‌سازی رندرینگ که اشیای بیرون از هرم دید دوربین (Camera Frustum) را پیش از ارسال به کارت گرافیک کنار می‌گذارد تا GPU تنها چیزهایی را که واقعاً در کادر هستند پردازش کند.",
      en: "A rendering optimization that skips objects outside the camera's viewing pyramid (frustum) before submitting draw calls, saving GPU work on unseen geometry.",
    },
    analogy: {
      fa: "مثل دکور پشت سر فیلم‌بردار: تا وقتی دوربین روبه‌رو را می‌گیرد، نیازی به نورپردازی و کشیدن اشیای پشت سر نیست.",
      en: "Like not painting props behind the film camera — only what falls inside the lens gets rendered.",
    },
    related: ["Draw Call", "Shader", "60fps & Frame Budget"],
  },
  {
    term: "Netcode & Rollback",
    fa: "نت‌کد و بازگشت زمانی (Rollback Netcode)",
    category: "systems-gamedev",
    definition: {
      fa: "معماری شبکهٔ بازی‌های چندنفره که در آن کلاینت ورودی خود را فوری اجرا و ورودی حریف را پیش‌بینی می‌کند و اگر بستهٔ واقعی دیرتر رسید و متفاوت بود، وضعیت بازی را چند فریم عقب برگردانده و در یک فریم دوباره شبیه‌سازی می‌کند.",
      en: "Multiplayer networking architecture where clients apply local input immediately and predict remote inputs; if late packets differ, the engine rewinds a few frames and re-simulates seamlessly.",
    },
    analogy: {
      fa: "مثل بازی شطرنج سریع از راه دور که حرکت خودت را بی‌تأخیر می‌چینی و اگر خبر حرکت لحظه‌ای حریف یک صدم ثانیه دیر رسید، مهره را در آن واحد اصلاح می‌کنی.",
      en: "Like acting immediately on your own reflexes and silently rewinding two frames in milliseconds if a distant opponent's move arrives late.",
    },
    related: ["Fixed Timestep", "UDP", "Latency"],
  },
];
