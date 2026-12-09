import type { InterviewField } from "../schema";

/**
 * DATA FILE — Systems Programming, Operating Systems, Rust & C++ interview field.
 * Grounded in imhq/rust-interview-handbook, mamaicode/Rust-Interview-Guidebook,
 * arpanpathak/cracking-the-systems-programming-interview, and Linux/POSIX internals.
 * Consumed by: src/data/interview/index.ts
 */
export const systemsOsInterview: InterviewField = {
  slug: "systems-os",
  title: { fa: "مصاحبه سیستمی و سیستم‌عامل", en: "Systems programming & OS interviews" },
  description: {
    fa: "پردازه و نخ، حافظهٔ مجازی و Paging، Deadlock، فراخوانی سیستمی لینوکس، TCP/Sockets، مالکیت و Borrow Checker در Rust و مدیریت حافظه در C++.",
    en: "Processes vs threads, virtual memory & paging, deadlocks, Linux syscalls & epoll, TCP/sockets, Rust ownership & borrow checker, and C++ memory management.",
  },
  icon: "cpu",
  accent: "indigo",
  questions: [
    {
      id: "os-process-vs-thread-context-switch",
      question: {
        fa: "تفاوت پردازه (Process) و نخ (Thread) در سیستم‌عامل چیست و چرا Context Switch بین پردازه‌ها گران‌تر است؟",
        en: "How do OS processes and threads differ, and why is switching processes more expensive than switching threads?",
      },
      difficulty: "junior",
      tags: ["os", "processes", "threads", "linux"],
      quickAnswer: {
        fa: "هر پردازه فضای حافظهٔ مجازی ایزوله، جدول صفحات و File Descriptorهای مستقل دارد؛ پس کرش یک پردازه به دیگری آسیب نمی‌زند. نخ‌ها درون یک پردازه زندگی می‌کنند، حافظهٔ Heap را شریک‌اند ولی هرکدام Stack و ثبات‌های (Registers) خود را دارند. تعویض پردازه باعث تعویض جدول صفحات و سردشدن TLB و کش CPU می‌شود که هزینهٔ زمانی بالایی دارد.",
        en: "Each process owns an isolated virtual address space, page table, and file descriptor table, so one crash doesn't corrupt neighbors. Threads inside a process share heap memory while keeping private stacks and CPU registers. Switching processes requires swapping page tables and flushing/invalidating TLB entries, making it far costlier than switching threads in the same address space.",
      },
      steps: [
        {
          title: { fa: "موازنهٔ ایزوله‌سازی در برابر اشتراک سریع", en: "Isolation vs fast shared-memory communication" },
          detail: {
            fa: "نخ‌ها بدون نیاز به IPC مستقیم از طریق حافظهٔ مشترک ارتباط می‌گیرند ولی نیازمند همگام‌سازی (Mutex/Atomic) هستند تا Data Race رخ ندهد.",
            en: "Threads communicate cheaply via shared memory but need mutexes/atomics against data races; processes need IPC (pipes, sockets, shared mem) but provide fault isolation.",
          },
        },
        {
          title: { fa: "Copy-on-Write در `fork()` لینوکس", en: "Linux `fork()` Copy-on-Write optimization" },
          detail: {
            fa: "هنگام `fork()` لینوکس بلافاصله تمام رم والد را کپی نمی‌کند؛ صفحات مشترک Read-Only علامت می‌خورند و فقط صفحه‌ای که واقعاً نوشته شود در لحظه کپی می‌شود.",
            en: "Linux `fork()` shares pages read-only until either process writes to a page, triggering a copy only for modified pages.",
          },
        },
      ],
      followUps: [
        { fa: "نخ‌های سطح کاربر (Green Threads / Goroutines / Tokio Tasks) چه فرقی با نخ‌های کرنل دارند؟", en: "How do user-space green threads (Goroutines, Tokio tasks) differ from OS kernel threads?" },
      ],
      visual: "os-memory",
      source: "OSTEP / arpanpathak/cracking-the-systems-programming-interview",
      sources: ["https://pages.cs.wisc.edu/~remzi/OSTEP/"],
    },
    {
      id: "os-virtual-memory-paging-tlb",
      question: {
        fa: "حافظهٔ مجازی (Virtual Memory)، Page Fault و TLB چطور کار می‌کنند؟",
        en: "How do Virtual Memory, Page Tables, TLB, and Page Faults work together?",
      },
      difficulty: "mid",
      tags: ["os", "virtual-memory", "mmu", "systems"],
      quickAnswer: {
        fa: "حافظهٔ مجازی به هر برنامه توهم یک حافظهٔ پیوسته و خصوصی می‌دهد. سخت‌افزار MMU آدرس‌های مجازی را با کمک جدول صفحات (Page Table) به فریم‌های رم فیزیکی ترجمه می‌کند و TLB کش فوق‌سریع همین نگاشت‌ها داخل CPU است. اگر صفحه‌ای هنوز در رم نباشد، Page Fault رخ می‌دهد و کرنل آن را از دیسک/Swap می‌آورد یا در صورت دسترسی غیرمجاز خطای `SIGSEGV` می‌دهد.",
        en: "Virtual memory gives each process the illusion of a private, contiguous address space. The CPU's MMU translates virtual pages to physical RAM frames via page tables, accelerated by the hardware TLB cache. Accessing an unmapped or swapped-out page triggers a Page Fault: the OS loads it from disk (major fault) or terminates illegal accesses with `SIGSEGV`.",
      },
      steps: [
        {
          title: { fa: "تفاوت Minor و Major Page Fault", en: "Minor vs Major Page Faults" },
          detail: {
            fa: "در Minor Fault صفحه در رم هست ولی هنوز در جدول صفحات پردازه ثبت نشده (سریع)؛ در Major Fault کرنل مجبور به خواندن از دیسک می‌شود که هزاران برابر کندتر است.",
            en: "Minor faults simply map an already-resident RAM page (microseconds); major faults require slow disk I/O (milliseconds).",
          },
        },
      ],
      followUps: [
        { fa: "Thrashing در سیستم‌عامل چیست و چرا افزودن Swap گاهی سیستم را کندتر می‌کند؟", en: "What is OS thrashing, and why can heavy swapping freeze a server?" },
      ],
      visual: "os-memory",
      source: "OSTEP — Virtualization / Linux Kernel Docs",
      sources: ["https://www.kernel.org/doc/html/latest/admin-guide/mm/concepts.html"],
    },
    {
      id: "os-deadlock-coffman-conditions",
      question: {
        fa: "بن‌بست (Deadlock) تحت چه ۴ شرطی رخ می‌دهد و عملی‌ترین راه پیشگیری از آن در کد هم‌روند چیست؟",
        en: "What are the four Coffman conditions for Deadlock, and what is the most practical way to prevent deadlocks in production code?",
      },
      difficulty: "mid",
      tags: ["concurrency", "deadlock", "mutex", "os"],
      quickAnswer: {
        fa: "Deadlock تنها وقتی رخ می‌دهد که هر ۴ شرط هم‌زمان برقرار باشند: ۱) انحصار متقابل (Mutual Exclusion)، ۲) نگه‌داشتن و انتظار (Hold and Wait)، ۳) عدم سلب اجباری (No Preemption)، و ۴) انتظار حلقوی (Circular Wait). ساده‌ترین و رایج‌ترین راه در صنعت، شکستن شرط چهارم از طریق **قفل‌گذاری با ترتیب ثابت جهانی (Lock Ordering)** یا استفاده از `try_lock` با Timeout است.",
        en: "Deadlock requires all four Coffman conditions simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. The most practical production defense breaks Circular Wait by enforcing a **strict global lock acquisition order** (e.g. always lock lower account ID before higher ID), plus timeouts or lock-free structures where appropriate.",
      },
      steps: [
        {
          title: { fa: "مثال انتقال وجه بین دو حساب", en: "Classic bank transfer lock-ordering fix" },
          detail: {
            fa: "اگر نخ ۱ اول حساب A و بعد B را قفل کند و نخ ۲ اول B و بعد A را، بن‌بست رخ می‌دهد؛ اگر هر دو همیشه اول `min(A, B)` و بعد `max(A, B)` را قفل کنند، حلقهٔ انتظار غیرممکن می‌شود.",
            en: "Always lock `min(fromId, toId)` before `max(fromId, toId)` so no two threads can ever wait in a cycle.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت Deadlock، Livelock و Starvation چیست؟", en: "Distinguish between Deadlock, Livelock, and Starvation." },
        { fa: "Mutex چه تفاوتی با Semaphore و Spinlock دارد؟", en: "When should you use a Mutex, Semaphore, or Spinlock?" },
      ],
      visual: "os-memory",
      source: "OSTEP / arpanpathak/cracking-the-systems-programming-interview",
      sources: ["https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf"],
    },
    {
      id: "linux-epoll-io-multiplexing-c10k",
      question: {
        fa: "مکانیزم `epoll` در لینوکس (و `kqueue` در macOS) چطور مشکل C10K را حل می‌کند و چه فرقی با `select`/`poll` دارد؟",
        en: "How does Linux `epoll` solve the C10K concurrency problem compared to `select`/`poll`?",
      },
      difficulty: "senior",
      tags: ["linux", "networking", "epoll", "io"],
      quickAnswer: {
        fa: "مدل «یک نخ به‌ازای هر اتصال» با ۱۰ هزار کاربر حافظه و CPU را با Context Switch می‌بلعد. توابع قدیمی `select`/`poll` در هر فراخوانی کل لیست سوکت‌ها را با پیچیدگی `O(N)` بین فضای کاربر و کرنل کپی و اسکن می‌کردند. اما `epoll` سوکت‌ها را در کرنل ثبت کرده و تنها لیست سوکت‌های واقعاً آماده را در `O(1)` برمی‌گرداند — هستهٔ اصلی Nginx، Node.js و Tokio.",
        en: "Thread-per-connection collapses at tens of thousands of sockets due to stack memory and context-switch overhead. Legacy `select`/`poll` copy and scan all `N` file descriptors on every call (`O(N)`). Linux `epoll` registers descriptors once in the kernel and returns only the ready ones in `O(1)`—powering Nginx, Redis, Node.js, and Rust's Tokio.",
      },
      steps: [
        {
          title: { fa: "تفاوت Edge-Triggered (ET) و Level-Triggered (LT)", en: "Edge-Triggered vs Level-Triggered epoll" },
          detail: {
            fa: "در Level-Triggered تا وقتی بافر داده دارد هشدار تکرار می‌شود (ساده‌تر)؛ در Edge-Triggered فقط لحظهٔ تغییر وضعیت اطلاع داده می‌شود و باید با سوکت Non-blocking تا `EAGAIN` کل بافر را خواند.",
            en: "Level-triggered notifies as long as data remains; edge-triggered notifies once per state change and requires draining non-blocking sockets until `EAGAIN`.",
          },
        },
      ],
      followUps: [
        { fa: "`io_uring` در لینوکس مدرن چه گلوگاهی از `epoll` و syscallها را برطرف می‌کند؟", en: "How does `io_uring` reduce syscall overhead beyond `epoll`?" },
      ],
      visual: "event-loop",
      source: "Linux man-pages / arpanpathak/cracking-the-systems-programming-interview",
      sources: ["https://man7.org/linux/man-pages/man7/epoll.7.html"],
    },
    {
      id: "rust-ownership-borrowing-lifetimes",
      question: {
        fa: "مدل Ownership و Borrow Checker در Rust چطور بدون Garbage Collector از Use-After-Free و Data Race جلوگیری می‌کند؟",
        en: "How do Rust's Ownership and Borrow Checker prevent use-after-free and data races without a garbage collector?",
      },
      difficulty: "mid",
      tags: ["rust", "memory-safety", "systems"],
      quickAnswer: {
        fa: "در Rust هر مقدار دقیقاً یک مالک (Owner) دارد و به‌محض خروج مالک از Scope حافظه‌اش خودکار و قطعی آزاد می‌شود (بدون GC). هم‌زمان Borrow Checker در زمان کامپایل قانون «یا چند ارجاع خواندنی `&T`، یا فقط یک ارجاع قابل‌تغییر `&mut T`» را اعمال می‌کند که هم Dangling Pointer و هم Data Race بین نخ‌ها را پیش از اجرای برنامه غیرممکن می‌سازد.",
        en: "In Rust, every value has exactly one owner and is deterministically dropped when its owner leaves scope—zero GC pauses. At compile time, the Borrow Checker enforces aliasing XOR mutability: either any number of shared immutable references (`&T`) OR exactly one mutable reference (`&mut T`), eliminating use-after-free and data races before the binary ever runs.",
      },
      steps: [
        {
          title: { fa: "تفاوت `String` و `&str` در مدیریت حافظه", en: "Owned `String` vs borrowed `&str`" },
          detail: {
            fa: "`String` مالک بافر پویا روی Heap است، اما `&str` فقط یک برش (Slice: اشاره‌گر + طول) قرض‌گرفته‌شده به متن UTF-8 است و هیچ تخصیص حافظهٔ جدیدی ندارد.",
            en: "`String` owns a heap-allocated growable buffer; `&str` is a lightweight borrowed view (pointer + length) with zero allocation.",
          },
        },
      ],
      codeExample: {
        language: "rust",
        code: `let mut scores = vec![10, 20, 30];
let first = &scores[0];     // immutable borrow
// scores.push(40);         // ❌ compile error: cannot borrow as mutable while borrowed as immutable
println!("First: {first}"); // last use of \`first\` (NLL ends borrow here)
scores.push(40);            // ✅ now safe to mutate`,
        caption: {
          fa: "جلوگیری از باطل‌شدن اشاره‌گر هنگام تغییر اندازهٔ Vec در زمان کامپایل",
          en: "Preventing iterator/pointer invalidation on Vec reallocation at compile time",
        },
      },
      followUps: [
        { fa: "تفاوت `Rc<T>` و `Arc<T>` و نقش Traitهای `Send` و `Sync` چیست؟", en: "When do you use `Rc<T>` vs `Arc<T>`, and what do `Send` and `Sync` mean?" },
      ],
      visual: "os-memory",
      source: "imhq/rust-interview-handbook / mamaicode/Rust-Interview-Guidebook",
      sources: ["https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html"],
    },
    {
      id: "cpp-raii-smart-pointers-move-semantics",
      question: {
        fa: "اصل RAII در C++ مدرن چیست و چه زمانی از `std::unique_ptr`، `std::shared_ptr` و `std::weak_ptr` استفاده می‌کنید؟",
        en: "What is RAII in modern C++, and when should you choose `unique_ptr`, `shared_ptr`, and `weak_ptr`?",
      },
      difficulty: "mid",
      tags: ["cpp", "raii", "memory-management", "systems"],
      quickAnswer: {
        fa: "RAII (کسب منبع برابر مقداردهی اولیه) طول عمر منابع (حافظه، فایل، قفل Mutex) را به طول عمر شیء روی Stack گره می‌زند تا هنگام خروج از Scope یا پرتاب Exception به‌طور خودکار در Destructor آزاد شوند. به‌طور پیش‌فرض همیشه از `unique_ptr` (مالکیت انحصاری با سربار صفر) استفاده کنید، فقط در مالکیت مشترک واقعی از `shared_ptr` و برای شکستن چرخهٔ ارجاع از `weak_ptr`.",
        en: "RAII (Resource Acquisition Is Initialization) ties resource lifetime (heap memory, file handles, mutex locks) to stack object scope so destructors release resources automatically even on exceptions. Default to zero-overhead `std::unique_ptr` for single ownership, use `std::shared_ptr` only for truly shared ownership, and break reference cycles with `std::weak_ptr`.",
      },
      steps: [
        {
          title: { fa: "چرا `unique_ptr` بر `shared_ptr` ارجح است؟", en: "Why `unique_ptr` should be your default" },
          detail: {
            fa: "`shared_ptr` نیاز به شمارندهٔ ارجاع اتمیک (Atomic Reference Count) روی بلوک کنترل دارد که در محیط چندنخی هزینهٔ کش CPU ایجاد می‌کند و می‌تواند چرخهٔ نشت حافظه بسازد.",
            en: "`shared_ptr` pays atomic ref-count contention across cores and risks cyclic leaks unless paired with `weak_ptr`.",
          },
        },
      ],
      followUps: [
        { fa: "Move Semantics (`std::move` و Rvalue References) چطور از کپی‌های سنگین جلوگیری می‌کند؟", en: "How does C++ Move Semantics avoid expensive deep copies?" },
      ],
      visual: "os-memory",
      source: "C++ Core Guidelines / Systems Programming Interviews",
      sources: ["https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
    },
    {
      id: "systems-cpu-cache-locality-false-sharing",
      question: {
        fa: "چرا آرایهٔ پیوسته (Array/Vec) در عمل چندین برابر سریع‌تر از Linked List پیمایش می‌شود و False Sharing در کد چندنخی چیست؟",
        en: "Why does iterating a contiguous array beat a linked list by an order of magnitude, and what is False Sharing?",
      },
      difficulty: "senior",
      tags: ["cpu-cache", "performance", "systems", "concurrency"],
      quickAnswer: {
        fa: "CPU داده را در بلوک‌های ۶۴ بایتی (Cache Line) از RAM به کش L1/L2 می‌آورد. عناصر آرایه پشت‌سرهم در حافظه‌اند (Spatial Locality) پس Prefetcher سخت‌افزاری آن‌ها را از پیش بارگذاری می‌کند، اما گره‌های Linked List در حافظه پخش‌اند و مدام Cache Miss می‌سازند. False Sharing زمانی است که دو هستهٔ CPU دو متغیر مستقل را تغییر می‌دهند که تصادفاً روی یک Cache Line ۶۴ بایتی افتاده‌اند و کش یکدیگر را مدام باطل می‌کنند.",
        en: "CPUs fetch memory in 64-byte Cache Lines. Contiguous arrays exploit spatial locality and hardware prefetching, whereas linked-list nodes scatter across the heap causing repeated RAM stalls (cache misses). False Sharing happens when two threads modify independent variables sitting on the same 64-byte cache line, triggering constant cache-coherence invalidation ping-pong.",
      },
      steps: [
        {
          title: { fa: "رفع False Sharing با Padding / Alignment", en: "Fixing false sharing with cache-line alignment" },
          detail: {
            fa: "ترازکردن شمارنده‌های هر نخ روی مرز ۶۴ بایت (`alignas(64)` در C++ یا `#[repr(align(64))]` در Rust) باعث می‌شود هر هسته خط کش اختصاصی خود را داشته باشد.",
            en: "Pad per-thread counters to 64-byte boundaries (`alignas(64)` / `#[repr(align(64))]`) so cores never fight over the same cache line.",
          },
        },
      ],
      followUps: [
        { fa: "تفاوت دسترسی به L1 Cache (~1ns)، L3 Cache (~15ns) و RAM (~100ns) چطور طراحی ساختار داده را تغییر می‌دهد؟", en: "How do L1/L3/RAM latency orders of magnitude shape data-structure design?" },
      ],
      visual: "array-ops",
      source: "What Every Programmer Should Know About Memory / Systems Interviews",
      sources: ["https://people.freebsd.org/~lstewart/articles/cpumemory.pdf"],
    },
    {
      id: "networking-tcp-handshake-congestion-flow",
      question: {
        fa: "دست‌دادن سه‌مرحله‌ای TCP، تفاوت Flow Control با Congestion Control، و دلیل وجود وضعیت `TIME_WAIT` چیست؟",
        en: "Explain the TCP 3-way handshake, Flow Control vs Congestion Control, and why the `TIME_WAIT` socket state exists.",
      },
      difficulty: "mid",
      tags: ["tcp", "networking", "sockets", "os"],
      quickAnswer: {
        fa: "در TCP اتصال با `SYN → SYN-ACK → ACK` برقرار می‌شود. Flow Control (با Receive Window) سرعت فرستنده را طوری تنظیم می‌کند که بافر گیرنده سرریز نشود؛ Congestion Control (مثل Slow Start/CUBIC/BBR) سرعت را برای جلوگیری از اشباع روترهای میانی اینترنت کنترل می‌کند. وضعیت `TIME_WAIT` (به مدت 2×MSL) تضمین می‌کند بسته‌های تاخیرخوردهٔ اتصال قدیمی وارد اتصال جدید روی همان پورت نشوند.",
        en: "TCP establishes state via `SYN → SYN-ACK → ACK`. Flow Control (advertised receive window) protects the receiver's buffer from overflowing, while Congestion Control (Slow Start, CUBIC, BBR) prevents saturating intermediate network links. `TIME_WAIT` (2×MSL) ensures delayed packets from an old connection aren't misread by a new socket reusing the same 4-tuple.",
      },
      steps: [
        {
          title: { fa: "اثر `TIME_WAIT` روی سرورهای پرترافیک", en: "Socket exhaustion under high short-lived connections" },
          detail: {
            fa: "اگر سرویسی مدام اتصالات کوتاه TCP باز و بسته کند، پورت‌های موقت (Ephemeral Ports) در `TIME_WAIT` پر می‌شوند؛ راهکار اصلی استفاده از HTTP Keep-Alive و Connection Pooling است.",
            en: "Opening/closing thousands of short TCP connections exhausts ephemeral ports; fix it with Connection Pooling and HTTP Keep-Alive.",
          },
        },
      ],
      followUps: [
        { fa: "چرا HTTP/3 به‌جای TCP از پروتکل QUIC روی UDP استفاده می‌کند؟", en: "Why does HTTP/3 replace TCP with QUIC over UDP?" },
      ],
      visual: "http-request",
      source: "RFC 9293 / Cloudflare Learning Center",
      sources: ["https://datatracker.ietf.org/doc/html/rfc9293"],
    },
  ],
};
