import type { GlossaryTerm } from "../../schema";

/**
 * DATA FILE — Glossary terms for Embedded Systems / IoT & Blockchain / Web3 (25 terms).
 */
export const web3EmbeddedTerms: GlossaryTerm[] = [
  {
    term: "UART / SPI / I2C",
    fa: "باس‌های سریال نهفته",
    category: "web3-embedded",
    definition: {
      fa: "سه پروتکل استاندارد ارتباطی روی برد برای گفت‌وگوی میکروکنترلر با سنسورها و ماژول‌ها: UART ناهمگام و دوطرفه است، SPI پرسرعت با چهار سیم است، و I2C با دو سیم چند دستگاه آدرس‌دار را متصل می‌کند.",
      en: "The three staple on-board serial buses linking microcontrollers to sensors and peripherals: UART is asynchronous point-to-point, SPI is high-speed four-wire full-duplex, and I2C connects multiple addressed devices over two wires.",
    },
    analogy: {
      fa: "UART مثل خط تلفن مستقیم دو نفر است، SPI مثل اتوبان اختصاصی چندبانده برای انتقال سریع داده، و I2C مثل اتاق جلسه با دو سیم که هرکس فقط وقتی اسمش صدا زده شد صحبت می‌کند.",
      en: "UART is a direct phone line, SPI is a dedicated multi-lane expressway, and I2C is a two-wire conference room where each device speaks only when its address is called.",
    },
    related: ["GPIO", "DMA (Direct Memory Access)"],
  },
  {
    term: "DMA (Direct Memory Access)",
    fa: "دسترسی مستقیم به حافظه",
    category: "web3-embedded",
    definition: {
      fa: "سخت‌افزاری که داده را مستقیماً بین دستگاه جانبی (مثل ADC، UART یا کارت شبکه) و حافظهٔ RAM منتقل می‌کند بدون آنکه پردازنده برای هر بایت درگیر شود.",
      en: "A hardware controller that transfers data directly between a peripheral (such as ADC, UART, or NIC) and RAM without forcing the CPU to copy every byte.",
    },
    analogy: {
      fa: "مثل نوار نقاله بین انبار و کامیون: مدیر (CPU) فقط دستور شروع می‌دهد و به کارهای مهم‌تر می‌رسد تا نوار نقاله بارگیری را تمام کند.",
      en: "Like a conveyor belt between warehouse and truck: the manager (CPU) kicks off the transfer and handles other work until the belt finishes.",
    },
    related: ["Interrupt Service Routine (ISR)", "UART / SPI / I2C"],
  },
  {
    term: "Interrupt Service Routine (ISR)",
    fa: "روال سرویس‌دهی وقفه",
    category: "web3-embedded",
    definition: {
      fa: "تابع کوتاه و فوری که به‌محض رخ‌دادن یک سیگنال سخت‌افزاری (مثل فشار دکمه یا رسیدن بایت سریال) اجرای کد عادی را متوقف می‌کند، رویداد را ثبت می‌کند و سریع برمی‌گردد.",
      en: "A short, high-priority handler triggered immediately by a hardware event (like a button press or incoming serial byte) that pauses normal code, captures minimal state, and returns quickly.",
    },
    analogy: {
      fa: "مثل زنگ درِ خانه وسط مطالعه: در را باز می‌کنید، بسته را می‌گیرید و می‌گذارید روی میز تا بعداً باز کنید — نه اینکه همان دم در کل بسته را بررسی کنید.",
      en: "Like answering the doorbell mid-study: you take the parcel, drop it on the table to process later, and immediately get back to work.",
    },
    related: ["DMA (Direct Memory Access)", "RTOS"],
  },
  {
    term: "Watchdog Timer",
    fa: "تایمر نگهبان",
    category: "web3-embedded",
    definition: {
      fa: "شمارندهٔ سخت‌افزاری مستقلی که فریم‌ور باید مرتب آن را ریست کند (تغذیه کند)؛ اگر نرم‌افزار قفل شود و تایمر به صفر برسد، میکروکنترلر خودکار ری‌استارت می‌شود.",
      en: "An independent hardware counter that firmware must periodically reset ('pet'); if software hangs and the timer expires, it automatically resets the microcontroller.",
    },
    analogy: {
      fa: "مثل پدال هوشیاری رانندهٔ قطار: اگر راننده چند ثانیه آن را فشار ندهد، سیستم خودکار ترمز ایمنی را می‌کشد.",
      en: "Like a train driver's dead-man's switch: if it isn't pressed periodically, the train automatically triggers a safe reset.",
    },
    related: ["Firmware", "RTOS"],
  },
  {
    term: "Priority Inversion",
    fa: "وارونگی اولویت",
    category: "web3-embedded",
    definition: {
      fa: "وضعیتی در سیستم‌های بی‌درنگ که یک تسک کم‌اولویت قفلی را نگه داشته و تسک پراولویت منتظر آن است، در حالی که یک تسک میان‌اولویت مانع اجرای تسک کم‌اولویت می‌شود؛ راه‌حلش Priority Inheritance است.",
      en: "A real-time scheduling hazard where a high-priority task waits on a lock held by a low-priority task while a medium-priority task preempts the low-priority one; solved via priority inheritance.",
    },
    analogy: {
      fa: "مثل آمبولانسی که پشت خودروی پارک‌شده معطل کلید راننده است، اما راننده در صف عادی نانوایی معطل افراد دیگر مانده است.",
      en: "Like an ambulance waiting for a parked car's keys while the driver is stuck behind ordinary shoppers in a regular line.",
    },
    related: ["RTOS", "Mutex"],
  },
  {
    term: "MQTT",
    fa: "پروتکل پیام‌رسانی IoT",
    category: "web3-embedded",
    definition: {
      fa: "پروتکل سبک انتشار/اشتراک (Pub/Sub) روی TCP که برای دستگاه‌های اینترنت اشیا با پهنای باند و باتری محدود طراحی شده و سه سطح تضمین تحویل (QoS 0/1/2) دارد.",
      en: "A lightweight publish/subscribe messaging protocol over TCP tailored for constrained IoT devices on unreliable networks, offering three quality-of-service delivery levels (QoS 0/1/2).",
    },
    analogy: {
      fa: "مثل تابلوی اعلانات کم‌مصرف با موضوع‌های دسته‌بندی‌شده: هر سنسور یک یادداشت کوتاه می‌چسباند و فقط سرویس‌های علاقه‌مند آن را دریافت می‌کنند.",
      en: "Like an ultra-compact topic bulletin board: each sensor pins a tiny note and only subscribed services receive it.",
    },
    related: ["OTA Update", "Firmware"],
  },
  {
    term: "Secure Boot",
    fa: "راه‌اندازی امن",
    category: "web3-embedded",
    definition: {
      fa: "زنجیره‌ای از بررسی‌های امضای دیجیتال از لحظهٔ روشن‌شدن تراشه (Root of Trust در ROM) که مطمئن می‌شود فقط بوت‌لودر و فریم‌ور امضاشده توسط سازنده اجرا می‌شوند.",
      en: "A cryptographic chain of trust starting from immutable ROM on power-up that verifies digital signatures on the bootloader and firmware before allowing code to execute.",
    },
    analogy: {
      fa: "مثل پلمپ امنیتی در هر مرحلهٔ تحویل کالا: هیچ قطعه‌ای بدون مهر معتبر مرحلهٔ قبل اجازهٔ ورود به خط را ندارد.",
      en: "Like tamper-evident seals checked at every checkpoint: no stage runs unless its signature matches the trusted key from the previous stage.",
    },
    related: ["OTA Update", "Encryption"],
  },
  {
    term: "GPIO",
    fa: "پایه‌های ورودی/خروجی عمومی",
    category: "web3-embedded",
    definition: {
      fa: "پایه‌های فیزیکی قابل‌برنامه‌ریزی روی میکروکنترلر که نرم‌افزار می‌تواند آن‌ها را به‌عنوان ورودی دیجیتال (خواندن کلید) یا خروجی دیجیتال (روشن‌کردن LED یا رله) پیکربندی کند.",
      en: "General-Purpose Input/Output pins on a microcontroller that software can configure as digital inputs (reading switches) or digital outputs (driving LEDs, relays, or control lines).",
    },
    analogy: {
      fa: "مثل کلیدها و چراغ‌های کوچک روی برد که کد شما می‌تواند مستقیماً لمس‌شان کند یا وضعیت‌شان را بخواند.",
      en: "Like programmable physical switches and indicator lamps wired directly to your code.",
    },
    related: ["UART / SPI / I2C", "Interrupt Service Routine (ISR)"],
  },
  {
    term: "Linker Script",
    fa: "اسکریپت لینکر حافظه",
    category: "web3-embedded",
    definition: {
      fa: "فایل پیکربندی در بیلد نهفته که نقشهٔ دقیق حافظهٔ Flash و SRAM را به لینکر می‌گوید تا هر بخش کد (.text)، دادهٔ اولیه (.data) و پشته در آدرس فیزیکی درست قرار گیرد.",
      en: "A build configuration file in embedded development that maps code (.text), initialized data (.data), uninitialized data (.bss), and stacks onto exact physical Flash and SRAM addresses.",
    },
    analogy: {
      fa: "مثل نقشهٔ چیدمان کانتینر در کشتی: دقیق مشخص می‌کند هر جعبهٔ سنگین یا حساس دقیقاً در کدام ردیف و طبقه قرار بگیرد.",
      en: "Like a ship's cargo stowage plan specifying the exact physical bay and deck for every section of your binary.",
    },
    related: ["Firmware", "Memory Management"],
  },
  {
    term: "eBPF",
    fa: "برنامه‌نویسی امن درون کرنل",
    category: "web3-embedded",
    definition: {
      fa: "فناوری درون هستهٔ لینوکس که اجازه می‌دهد برنامه‌های کوچک و راستی‌آزمایی‌شده بدون تغییر سورس کرنل یا بارگذاری ماژول ناامن، برای شبکه‌سازی پرسرعت، امنیت و رصد اجرا شوند.",
      en: "A Linux kernel technology that runs sandboxed, verifier-checked bytecode programs inside the kernel without modifying kernel source or loading risky kernel modules — powering modern observability, networking, and security.",
    },
    analogy: {
      fa: "مثل نصب دوربین‌های سبک و تاییدشده داخل موتورخانه بدون آنکه مجبور شوید موتور را خاموش کنید یا لوله‌ها را ببرید.",
      en: "Like attaching safety-verified sensors inside a running engine room without shutting down or rewiring the engine.",
    },
    related: ["Monitoring", "Container"],
  },
  {
    term: "EVM (Ethereum Virtual Machine)",
    fa: "ماشین مجازی اتریوم",
    category: "web3-embedded",
    definition: {
      fa: "محیط اجرای قطعی و ایزولهٔ قراردادهای هوشمند روی شبکهٔ اتریوم و زنجیره‌های سازگار؛ هر نود با اجرای همان بایت‌کد دقیقاً به یک وضعیت (State) یکسان می‌رسد.",
      en: "The deterministic, sandboxed runtime environment that executes smart-contract bytecode across Ethereum and EVM-compatible chains so every node arrives at the exact same global state.",
    },
    analogy: {
      fa: "مثل ماشین‌حساب جهانی مشترک که هزاران نفر هم‌زمان یک معادله را در آن می‌زنند و همه‌شان دقیقاً یک عدد یکسان می‌بینند.",
      en: "Like a shared world calculator where thousands of independent nodes run the same program and provably arrive at the exact same result.",
    },
    related: ["Solidity", "Gas & EIP-1559"],
  },
  {
    term: "Solidity",
    fa: "زبان قرارداد هوشمند سالیدیتی",
    category: "web3-embedded",
    definition: {
      fa: "زبان برنامه‌نویسی ایستا و قراردادمحور برای نوشتن قراردادهای هوشمند روی EVM که به بایت‌کد کامپایل می‌شود و قوانین انتقال دارایی و وضعیت را روی زنجیره اجرا می‌کند.",
      en: "A statically typed, contract-oriented programming language compiled to EVM bytecode for writing smart contracts that enforce on-chain asset and state rules.",
    },
    analogy: {
      fa: "مثل نوشتن قانون یک دستگاه فروش خودکار به زبانی که پس از نصب دیگر هیچ‌کس نمی‌تواند مخفیانه قوانینش را دستکاری کند.",
      en: "Like writing the rules of a vending machine in code so once deployed, it executes those exact rules automatically without a human clerk.",
    },
    related: ["EVM (Ethereum Virtual Machine)", "Foundry"],
  },
  {
    term: "Gas & EIP-1559",
    fa: "کارمزد گس و الگوریتم EIP-1559",
    category: "web3-embedded",
    definition: {
      fa: "گس واحد اندازه‌گیری هزینهٔ محاسبه و ذخیره‌سازی در EVM است تا از حلقه‌های بی‌نهایت جلوگیری شود؛ مکانیزم EIP-1559 هزینه را به Base Fee (سوزانده‌شونده و پویا) و Priority Tip برای اعتبارسنج تقسیم می‌کند.",
      en: "Gas meters computation and storage cost in the EVM to prevent infinite loops and spam; EIP-1559 splits transaction fees into a dynamically adjusted burned base fee plus an optional validator priority tip.",
    },
    analogy: {
      fa: "مثل سوخت خودرو برای هر کیلومتر محاسبه: هرچه جاده شلوغ‌تر باشد نرخ پایه بالاتر می‌رود و انعام اختیاری سرعت عبور شما را بیشتر می‌کند.",
      en: "Like metered fuel per computational step: the base toll adjusts automatically with traffic congestion, while an optional tip prioritizes faster inclusion.",
    },
    related: ["EVM (Ethereum Virtual Machine)", "MEV"],
  },
  {
    term: "Reentrancy Attack",
    fa: "حملهٔ بازورودی قرارداد",
    category: "web3-embedded",
    definition: {
      fa: "آسیب‌پذیری کلاسیک قرارداد هوشمند که در آن قرارداد خارجی قبل از به‌روزرسانی موجودی کاربر، دوباره تابع برداشت را صدا می‌زند و صندوق را خالی می‌کند؛ راه دفاع الگوی Checks-Effects-Interactions و ReentrancyGuard است.",
      en: "A classic smart-contract exploit where an external recipient calls back into a withdrawal function before the contract updates balances, draining funds; prevented with Checks-Effects-Interactions and reentrancy locks.",
    },
    analogy: {
      fa: "مثل صندوقداری که اول پول نقد را می‌دهد و بعد یادش می‌افتد موجودی دفتر را کم کند — مهاجم همان لحظه دوباره دستش را دراز می‌کند.",
      en: "Like a cashier handing out cash before deducting it from your ledger — letting a caller repeatedly withdraw the same balance before it hits zero.",
    },
    related: ["Solidity", "Foundry"],
  },
  {
    term: "Merkle Tree",
    fa: "درخت مرکل",
    category: "web3-embedded",
    definition: {
      fa: "درختی از هش‌های رمزنگاری که برگ‌ها هش داده‌ها و ریشه (Merkle Root) اثرانگشت کل مجموعه است؛ اجازه می‌دهد عضویت یک تراکنش یا آدرس را تنها با چند هش (O(log n)) اثبات کرد.",
      en: "A cryptographic hash tree where leaves hash individual records and the single Merkle root commits to the entire dataset — enabling compact O(log n) inclusion proofs without downloading all data.",
    },
    analogy: {
      fa: "مثل مهروموم کردن هزار برگه با یک خلاصهٔ زنجیره‌ای: برای اثبات صحت یک برگه کافی است مسیر همان شاخه تا مهر نهایی را چک کنید، نه کل هزار برگه را.",
      en: "Like sealing a thousand receipts into a layered summary: proving one receipt belongs only requires checking the short hash chain up to the single root seal.",
    },
    related: ["Hashing", "ZK Rollup"],
  },
  {
    term: "ERC-20 & ERC-721",
    fa: "استاندارد توکن مثلی و غیرمثلی",
    category: "web3-embedded",
    definition: {
      fa: "دو رابط استاندارد قرارداد هوشمند در اتریوم: ERC-20 برای توکن‌های مثلی و قابل‌تعویض (مثل USDC) با توابع transfer و approve، و ERC-721 برای دارایی‌های یکتا (NFT) با شناسهٔ منحصربه‌فرد tokenId.",
      en: "Two foundational Ethereum token standards: ERC-20 defines fungible tokens (like USDC) with transfer/approve semantics, while ERC-721 defines unique non-fungible tokens (NFTs) identified by distinct token IDs.",
    },
    analogy: {
      fa: "ERC-20 مثل اسکناس‌های یکسان است که هر ده هزار تومانی با دیگری برابر است؛ ERC-721 مثل سند مالکیت یک خانهٔ مشخص با پلاک یکتا است.",
      en: "ERC-20 is like interchangeable banknotes where every unit is identical; ERC-721 is like a unique property deed with its own serial number.",
    },
    related: ["Solidity", "EIP-712"],
  },
  {
    term: "Smart Contract Proxy",
    fa: "پراکسی ارتقاپذیر قرارداد هوشمند",
    category: "web3-embedded",
    definition: {
      fa: "الگوی معماری (مثل UUPS یا Transparent Proxy) که داده را در قرارداد پراکسی نگه می‌دارد و اجرای منطق را با delegatecall به قرارداد پیاده‌سازی می‌سپارد تا با وجود تغییرناپذیری بایت‌کد بتوان کد را ارتقا داد.",
      en: "An upgradeability pattern (such as UUPS or Transparent Proxy) where a stable proxy contract holds storage and delegates logic via delegatecall to a swappable implementation contract.",
    },
    analogy: {
      fa: "مثل آدرس ثابت یک دفتر که پرونده‌هایش همان‌جا می‌ماند، اما تیم متخصصی که طبق دستورالعمل جدید پرونده‌ها را پردازش می‌کند قابل جایگزینی است.",
      en: "Like keeping the company's address and filing cabinets in one permanent building while upgrading the playbook that processes those files.",
    },
    related: ["Solidity", "EVM (Ethereum Virtual Machine)"],
  },
  {
    term: "Flash Loan",
    fa: "وام آنی بدون وثیقه",
    category: "web3-embedded",
    definition: {
      fa: "وام بلاکچینی بدون وثیقه که باید کل اصل و کارمزد آن در همان یک تراکنش اتمیک بازگردانده شود؛ در غیر این صورت کل تراکنش Revert می‌شود انگار هرگز اتفاق نیفتاده.",
      en: "An uncollateralized DeFi loan that must be borrowed and repaid with fee inside a single atomic blockchain transaction — otherwise the entire transaction reverts as if it never happened.",
    },
    analogy: {
      fa: "مثل قرض‌گرفتن ابزار از انبار در یک چشم‌به‌هم‌زدن به شرطی که قبل از بسته‌شدن در، ابزار را برگردانید — وگرنه زمان به عقب برمی‌گردد.",
      en: "Like borrowing capital with an automatic time-rewind guarantee: if the funds aren't back by the final line of the transaction, the whole action is undone.",
    },
    related: ["Transaction", "Blockchain Oracle"],
  },
  {
    term: "Blockchain Oracle",
    fa: "اوراکل بلاکچین",
    category: "web3-embedded",
    definition: {
      fa: "سرویس واسط غیرمتمرکز (مثل Chainlink) که داده‌های دنیای واقعی مانند قیمت ارزها یا رویدادهای خارجی را به‌شکل قابل‌اتکا و مقاوم در برابر دستکاری به قراردادهای هوشمند می‌رساند.",
      en: "A decentralized middleware network (such as Chainlink) that fetches, aggregates, and delivers tamper-resistant real-world data like asset prices to on-chain smart contracts.",
    },
    analogy: {
      fa: "مثل خبرنگار معتمدی که خبرهای بیرون از اتاق بستهٔ بلاکچین را از چند منبع مستقل تطبیق می‌دهد و داخل گزارش می‌کند.",
      en: "Like an audited panel of reporters verifying outside-world facts from multiple sources and feeding the consensus answer into the closed blockchain room.",
    },
    related: ["Flash Loan", "EVM (Ethereum Virtual Machine)"],
  },
  {
    term: "Optimistic Rollup",
    fa: "رول‌آپ خوش‌بینانه لایه ۲",
    category: "web3-embedded",
    definition: {
      fa: "راهکار مقیاس‌پذیری لایه ۲ (مثل Arbitrum و Optimism) که تراکنش‌ها را بیرون از لایه ۱ اجرا و فشرده منتشر می‌کند و فرض می‌کند درست‌اند مگر آنکه در پنجرهٔ چالش با Fraud Proof خطا اثبات شود.",
      en: "A Layer-2 scaling architecture (such as Arbitrum or Optimism) that executes transactions off-chain, posts compressed data to Layer 1, and assumes validity unless challenged with a fraud proof during a dispute window.",
    },
    analogy: {
      fa: "مثل جمع‌بندی صورت‌حساب‌های یک هفته در یک برگه و فرصت چندروزه برای اعتراض: اگر کسی اشتباه را اثبات کرد، جریمه و اصلاح می‌شود.",
      en: "Like batching a week's receipts onto one summary sheet with a challenge period: assumed valid unless someone submits proof of a mistake.",
    },
    related: ["ZK Rollup", "EVM (Ethereum Virtual Machine)"],
  },
  {
    term: "ZK Rollup",
    fa: "رول‌آپ اثبات دانش صفر",
    category: "web3-embedded",
    definition: {
      fa: "راهکار لایه ۲ که دسته‌ای از تراکنش‌ها را بیرون از زنجیره اجرا می‌کند و همراه آن‌ها یک اثبات ریاضی کوتاه (Validity Proof مثل SNARK/STARK) به لایه ۱ می‌فرستد تا صحت فوری تایید شود.",
      en: "A Layer-2 scaling system that executes transaction batches off-chain and submits a succinct cryptographic validity proof (SNARK/STARK) to Layer 1 so correctness is verified mathematically without a long challenge delay.",
    },
    analogy: {
      fa: "مثل تحویل پاسخ یک امتحان پیچیده همراه با مهر ریاضیِ غیرقابل‌جعل که در یک ثانیه ثابت می‌کند تمام مراحل حل بدون خطا بوده است.",
      en: "Like submitting a compressed answer sheet attached to an unforgeable mathematical certificate that proves every calculation was right in milliseconds.",
    },
    related: ["Optimistic Rollup", "Merkle Tree"],
  },
  {
    term: "Account Abstraction (ERC-4337)",
    fa: "انتزاع حساب کاربری",
    category: "web3-embedded",
    definition: {
      fa: "استانداردی که کیف‌پول کاربر را به یک قرارداد هوشمند قابل‌برنامه‌ریزی تبدیل می‌کند و قابلیت‌هایی مثل بازیابی اجتماعی، امضای چندگانه، دسته‌بندی تراکنش و پرداخت گس توسط اسپانسر (Paymaster) را ممکن می‌سازد.",
      en: "A standard turning user wallets into programmable smart accounts, unlocking social recovery, passkey signing, batched transactions, and gas sponsorship via paymasters.",
    },
    analogy: {
      fa: "مثل ارتقای یک کلید فلزی ساده (که اگر گم شود همه‌چیز می‌رود) به کارت بانکی هوشمند با رمز دوم، سقف برداشت و امکان مسدودسازی و بازیابی.",
      en: "Like upgrading from a single physical key (lose it and lose everything) to a smart bank account with spending limits, passkeys, and recovery.",
    },
    related: ["Gas & EIP-1559", "EIP-712"],
  },
  {
    term: "MEV",
    fa: "ارزش قابل‌استخراج از ترتیب بلاک",
    category: "web3-embedded",
    definition: {
      fa: "حداکثر ارزشی (Maximal Extractable Value) که سازندگان بلاک یا جست‌وجوگران می‌توانند با درج، حذف یا تغییر ترتیب تراکنش‌ها در یک بلاک (مثل آربیتراژ یا حملهٔ ساندویچی) به دست آورند.",
      en: "Maximal Extractable Value — profit extracted by reordering, inserting, or censoring transactions within a block, ranging from benign arbitrage to harmful sandwich attacks.",
    },
    analogy: {
      fa: "مثل صف خرید بلیت که کسی با دیدن سفارش بزرگ شما قبل از ثبت، بلیت را زودتر می‌خرد و بلافاصله گران‌تر به خودتان می‌فروشد.",
      en: "Like seeing a huge buy order entering an exchange queue, stepping in front to buy first, and selling back at a slightly higher price.",
    },
    related: ["Gas & EIP-1559", "EVM (Ethereum Virtual Machine)"],
  },
  {
    term: "EIP-712",
    fa: "امضای دادهٔ ساختاریافتهٔ خوانا",
    category: "web3-embedded",
    definition: {
      fa: "استاندارد امضای پیام‌های ساختاریافته و خوانا در کیف‌پول‌های Web3 که همراه Domain Separator (شامل آدرس قرارداد و شناسهٔ زنجیره) جلوی حملات Replay و امضای کورکورانه را می‌گیرد.",
      en: "The standard for signing typed, human-readable structured data off-chain in Web3 wallets, binding a domain separator (contract address and chain ID) to prevent phishing and replay attacks.",
    },
    analogy: {
      fa: "فرق دارد بین امضای یک برگهٔ سفید ناخوانا و امضای قراردادی که دقیقاً نام شرکت، مبلغ و تاریخ روی آن شفاف نوشته شده است.",
      en: "The difference between signing an opaque hex string and signing a clearly formatted form showing the exact recipient, amount, and network.",
    },
    related: ["ERC-20 & ERC-721", "Account Abstraction (ERC-4337)"],
  },
  {
    term: "Foundry",
    fa: "مجموعه‌ابزار تست قرارداد فاندری",
    category: "web3-embedded",
    definition: {
      fa: "چارچوب پرسرعت نوشته‌شده با Rust برای توسعه، تست واحد، Fuzz Testing، تست Invariant و فورک محلی شبکهٔ قراردادهای Solidity با ابزارهای Forge و Cast.",
      en: "A blazing-fast Rust-based toolchain (Forge, Cast, Anvil) for compiling, unit-testing, fuzzing, invariant-testing, and mainnet-forking Solidity smart contracts.",
    },
    analogy: {
      fa: "مثل آزمایشگاه تست تصادف خودکار برای قرارداد هوشمند که هزاران ورودی عجیب و غیرمنتظره را در چند ثانیه به کد شلیک می‌کند تا باگ‌ها را قبل از انتشار شکار کند.",
      en: "Like an automated crash-test lab firing thousands of randomized edge cases at your smart contract in seconds before mainnet deployment.",
    },
    related: ["Solidity", "Reentrancy Attack"],
  },
];
