import type { InterviewField } from "../schema";

/**
 * DATA FILE — Curated bilingual Blockchain, Web3 & Smart Contracts interview questions (10 questions).
 * Consumed by: /interview hub, /interview/blockchain-web3 page.
 */
export const blockchainWeb3Interview: InterviewField = {
  slug: "blockchain-web3",
  icon: "blocks",
  accent: "violet",
  title: { fa: "مصاحبه بلاکچین و قرارداد هوشمند", en: "Blockchain & Web3 Interview" },
  description: {
    fa: "معماری EVM، حافظهٔ Storage/Memory/Calldata، آسیب‌پذیری Reentrancy و الگوی CEI، استانداردهای ERC، ارتقای Proxy، اوراکل‌ها و رول‌آپ‌های Layer-2.",
    en: "EVM architecture, Storage/Memory/Calldata, Reentrancy & CEI pattern, Gas & EIP-1559, Merkle proofs, Proxy upgrades, Oracle security, Rollups, and ERC-4337.",
  },
  questions: [
    {
      id: "web3-evm-storage-memory-calldata",
      question: {
        fa: "در Solidity و EVM تفاوت `storage`، `memory` و `calldata` چیست و چرا انتخاب اشتباه بین آن‌ها هزینهٔ Gas را به‌شدت بالا می‌برد؟",
        en: "In Solidity and the EVM, how do `storage`, `memory`, and `calldata` differ, and how do they impact gas cost?",
      },
      difficulty: "junior",
      tags: ["solidity", "evm", "gas", "web3"],
      quickAnswer: {
        fa: "`storage` وضعیت دائمی روی بلاکچین است (بسیار گران برای نوشتن/خواندن؛ هر `SSTORE` جدید تا ۲۰ هزار Gas)؛ `memory` فضای موقت و قابل ویرایش در طول یک فراخوانی است؛ و `calldata` بافر فقط‌خواندنی و ارزان‌ترین مکان برای ورودی‌های توابع `external` است چون هیچ کپی در حافظه انجام نمی‌دهد.",
        en: "`storage` persists permanently on-chain and is the most expensive (`SSTORE` costs thousands of gas); `memory` is temporary mutable scratch space during a call; `calldata` is read-only and cheapest for `external` function inputs because it avoids copying bytes into memory.",
      },
      steps: [
        {
          title: { fa: "تکنیک Storage Packing", en: "Packing 32-byte storage slots" },
          detail: {
            fa: "هر اسلات Storage دقیقاً ۳۲ بایت است؛ چیدن متغیرهای کوچک‌تر (مثل `uint128` + `uint64` + `bool`) کنار هم در یک Struct باعث می‌شود همه در یک اسلات جا شوند و هزینهٔ نوشتن نصف یا یک‌سوم شود.",
            en: "EVM storage slots are 32 bytes wide — ordering smaller fields (`address`, `uint64`, `bool`) adjacently in a struct packs them into a single slot.",
          },
        },
      ],
      followUps: [
        { fa: "حافظهٔ موقت `transient storage` (`TSTORE`/`TLOAD` در EIP-1153) چه کاربردی در قفل‌های Reentrancy دارد؟", en: "How does EIP-1153 transient storage (`TSTORE`/`TLOAD`) slash gas costs for reentrancy locks?" },
      ],
      visual: "blockchain-consensus",
      source: "docs.soliditylang.org",
      sources: ["https://docs.soliditylang.org/en/latest/types.html#data-location"],
    },
    {
      id: "web3-reentrancy-cei-pattern-guard",
      question: {
        fa: "حملهٔ Reentrancy در قراردادهای هوشمند چطور رخ می‌دهد و چگونه با الگوی Checks-Effects-Interactions (CEI) و `ReentrancyGuard` جلوی آن را می‌گیرید؟",
        en: "How does a Smart Contract Reentrancy attack work, and how do Checks-Effects-Interactions (CEI) and `ReentrancyGuard` prevent it?",
      },
      difficulty: "junior",
      tags: ["solidity", "security", "reentrancy", "web3"],
      quickAnswer: {
        fa: "وقتی قرارداد پیش از صفرکردن موجودی کاربر، به آدرس او ETH ارسال می‌کند، قرارداد مهاجم درون تابع `receive()`/`fallback()` دوباره همان تابع برداشت را صدا می‌زند و چون موجودی هنوز کم نشده، کل خزانه را خالی می‌کند. راه‌حل: اول بررسی شرایط (Checks)، سپس به‌روزرسانی وضعیت (Effects)، و در نهایت تعامل خارجی (Interactions) + استفاده از `ReentrancyGuard`.",
        en: "If a contract transfers ETH before updating the caller's balance, the recipient's `receive()` fallback can recursively re-enter `withdraw()` and drain the vault. Always follow Checks -> Effects (update state first) -> Interactions (external calls last) and add a `nonReentrant` mutex.",
      },
      steps: [
        {
          title: { fa: "Reentrancy بین‌تابعی و Read-Only", en: "Cross-function & read-only reentrancy" },
          detail: {
            fa: "مهاجم ممکن است به‌جای همان تابع، تابع دوم (یا یک تابع `view` خوانده‌شده توسط پروتکل دیگر) را در میانهٔ وضعیت نیمه‌کاره صدا بزند؛ بنابراین رعایت CEI روی همهٔ توابع حیاتی است.",
            en: "Attackers can re-enter a *different* function or exploit stale `view` getters (read-only reentrancy) if state updates happen after external calls.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در Solidity مدرن دیگر از `.transfer()` و `.send()` با محدودیت ۲۳۰۰ Gas توصیه نمی‌شود استفاده شود؟", en: "Why is `.call{value: ...}(\"\")` paired with CEI preferred over `.transfer()`?" },
      ],
      visual: "encryption",
      source: "crytic/building-secure-contracts",
      sources: ["https://docs.openzeppelin.com/contracts/5.x/api/utils#ReentrancyGuard"],
    },
    {
      id: "web3-gas-eip1559-basefee-priorityfee",
      question: {
        fa: "مکانیزم Gas در اتریوم چیست و EIP-1559 چگونه `Base Fee` (سوزاندن کارمزد) و `Priority Fee` (انعام) را مدیریت می‌کند؟",
        en: "How does Ethereum gas metering work, and how did EIP-1559 change transaction fees with Base Fee and Priority Fee?",
      },
      difficulty: "junior",
      tags: ["ethereum", "gas", "eip-1559", "web3"],
      quickAnswer: {
        fa: "Gas واحد سنجش کار محاسباتی در EVM است تا از حلقه‌های بی‌نهایت و حملات DoS جلوگیری شود. در EIP-1559 هر بلوک یک `Base Fee` الگوریتمی دارد که بر اساس شلوغی بلوک قبل تنظیم و سوزانده (Burn) می‌شود، به‌علاوهٔ یک `Priority Fee` کوچک برای اعتبارسنج تا تراکنش را در اولویت بگذارد.",
        en: "Gas meters EVM compute and storage to stop infinite loops and spam. EIP-1559 splits fees into a protocol-adjusted `Base Fee` (burned to prevent miner manipulation) plus an optional `Priority Fee` tip incentivizing validators to include the transaction sooner.",
      },
      steps: [
        {
          title: { fa: "دلیل وجود `maxFeePerGas`", en: "Protecting users with `maxFeePerGas`" },
          detail: {
            fa: "کاربر سقف مطلق قابل‌پرداخت (`maxFeePerGas`) را تعیین می‌کند و هر مقدار اضافه بر `baseFee + priorityFee` به‌طور خودکار به کیف‌پول کاربر برگردانده می‌شود.",
            en: "Users cap total cost via `maxFeePerGas`, and any unused margin above `baseFee + priorityFee` is refunded automatically.",
          },
        },
      ],
      followUps: [
        { fa: "اگر تراکنشی در میانهٔ اجرا با `revert` شکست بخورد، چه بر سر Gas مصرف‌شده می‌آید؟", en: "What happens to gas consumed up to a `revert` vs unused gas?" },
      ],
      visual: "blockchain-consensus",
      source: "ethereum.org",
      sources: ["https://ethereum.org/en/developers/docs/gas/"],
    },
    {
      id: "web3-merkle-tree-allowlist-proofs",
      question: {
        fa: "چرا در ایردراپ‌ها و فهرست مجاز (Allowlist) با ۱۰۰ هزار کاربر به‌جای ذخیرهٔ همهٔ آدرس‌ها در قرارداد از درخت مرکل (Merkle Tree) استفاده می‌کنند؟",
        en: "Why do airdrops and allowlists with 100,000 users use Merkle Trees instead of storing every address on-chain?",
      },
      difficulty: "junior",
      tags: ["cryptography", "merkle-tree", "gas", "solidity"],
      quickAnswer: {
        fa: "ذخیرهٔ ۱۰۰ هزار آدرس روی Storage قرارداد میلیون‌ها Gas هزینه دارد. با درخت مرکل، تنها یک هش ۳۲ بایتی (`merkleRoot`) روی زنجیره ذخیره می‌شود و هر کاربر هنگام دریافت، یک مسیر اثبات کوچک O(log N) (حدود ۱۷ هش) ارسال می‌کند تا قرارداد با هزینهٔ ناچیز عضویتش را تأیید کند.",
        en: "Storing 100k addresses on-chain is prohibitively expensive. With a Merkle Tree, the contract stores just one 32-byte `merkleRoot`, and each claimant submits an O(log N) proof (~17 hashes) verified cheaply in a loop.",
      },
      steps: [
        {
          title: { fa: "جلوگیری از دریافت تکراری (Double Claim)", en: "Preventing double claims cheaply" },
          detail: {
            fa: "قرارداد یک Bitmap (یک بیت به ازای هر اندیس، ۲۵۶ کاربر در هر اسلات Storage) نگه می‌دارد تا هر کاربر تنها یک‌بار بتواند سهمش را برداشت کند.",
            en: "Track claimed indices in a compact 256-bit bitmap per storage slot to block double claims at minimal gas cost.",
          },
        },
      ],
      followUps: [
        { fa: "حملهٔ Second Preimage در درخت مرکل چیست و چرا برگ‌ها را دوبار هش (`keccak256(abi.encodePacked(...))` / OpenZeppelin StandardMerkleTree) می‌کنند؟", en: "Why should leaf nodes be domain-separated or double-hashed to prevent second-preimage attacks?" },
      ],
      visual: "blockchain-consensus",
      source: "docs.openzeppelin.com",
      sources: ["https://docs.openzeppelin.com/contracts/5.x/api/utils#MerkleProof"],
    },
    {
      id: "web3-erc20-approve-permit-eip2612",
      question: {
        fa: "چرا در استاندارد ERC-20 تعامل با قراردادها دو مرحله (`approve` + `transferFrom`) دارد و EIP-2612 (`permit`) چطور آن را به یک تراکنش و بدون ریسک‌تر تبدیل می‌کند؟",
        en: "Why does ERC-20 require two transactions (`approve` then `transferFrom`), and how does EIP-2612 `permit` improve UX and security?",
      },
      difficulty: "mid",
      tags: ["erc-20", "solidity", "eip-2612", "defi"],
      quickAnswer: {
        fa: "ارسال مستقیم توکن با `transfer()` به قرارداد مقصد هیچ تابعی را در آن اجرا نمی‌کند و توکن‌ها ممکن است قفل شوند؛ پس کاربر ابتدا مجوز برداشت (`approve`) می‌دهد و سپس قرارداد با `transferFrom` برداشت می‌کند. با EIP-2612 (`permit`)، کاربر یک امضای آفچین EIP-712 می‌دهد تا قرارداد مجوز و برداشت را در یک تراکنش اتمی انجام دهد.",
        en: "Direct `transfer()` does not notify receiver contracts, risking stuck funds, so protocols use `approve()` + `transferFrom()`. EIP-2612 `permit` lets users sign an off-chain EIP-712 approval with a deadline and nonce so the contract verifies and pulls tokens in a single atomic transaction.",
      },
      steps: [
        {
          title: { fa: "خطر Unlimited Approval و استاندارد Permit2", en: "Scoped allowances & Permit2" },
          detail: {
            fa: "دادن مجوز بی‌نهایت (`type(uint256).max`) به یک قرارداد آسیب‌پذیر می‌تواند کل کیف‌پول را در آینده خالی کند؛ مجوزهای محدود به مبلغ و دارای تاریخ انقضا (مثل Permit2) ریسک را کم می‌کنند.",
            en: "Avoid infinite approvals; bounded, time-expiring permits minimize blast radius if a router contract is ever compromised.",
          },
        },
      ],
      followUps: [
        { fa: "در برخی توکن‌های قدیمی (مثل USDT) چرا `transfer()` مقدار `bool` برنمی‌گرداند و `SafeERC20` چه مشکلی را حل می‌کند؟", en: "Why must DeFi contracts wrap ERC-20 calls with OpenZeppelin `SafeERC20`?" },
      ],
      visual: "blockchain-consensus",
      source: "eips.ethereum.org",
      sources: ["https://eips.ethereum.org/EIPS/eip-2612"],
    },
    {
      id: "web3-proxy-upgradeability-delegatecall-collisions",
      question: {
        fa: "قراردادهای هوشمند غیرقابل‌تغییرند، پس قراردادهای قابل‌ارتقا (Upgradeable Proxies) با `delegatecall` چطور کار می‌کنند و خطر Storage Collision چیست؟",
        en: "Smart contracts are immutable — how do Upgradeable Proxies work via `delegatecall`, and what is a Storage Collision bug?",
      },
      difficulty: "mid",
      tags: ["solidity", "proxy", "delegatecall", "security"],
      quickAnswer: {
        fa: "قرارداد Proxy داده و آدرس ثابت را نگه می‌دارد و منطق را از طریق `delegatecall` روی قرارداد Implementation اجرا می‌کند (کد Implementation در بافت Storageِ Proxy اجرا می‌شود). اگر در نسخهٔ جدید ترتیب متغیرهای Storage عوض شود یا اسلات آدرس Implementation با متغیرهای منطق همپوشانی پیدا کند (Storage Collision)، داده‌ها فاسد و کنترل قرارداد تصرف می‌شود.",
        en: "A Proxy holds persistent state and delegates execution via `delegatecall` to a swappable Implementation contract. If an upgrade reorders state variables or overlaps proxy admin slots (Storage Collision), state silently corrupts — prevented by EIP-1967 unstructured slots, ERC-7201 namespaced storage, and append-only layouts.",
      },
      steps: [
        {
          title: { fa: "الگوی UUPS در برابر Transparent Proxy", en: "UUPS vs Transparent Proxy" },
          detail: {
            fa: "در UUPS منطق ارتقا داخل Implementation قرار دارد و هزینهٔ استقرار و هر فراخوانی کمتر است، اما باید حتماً تابع `initialize()` روی Implementation غیرفعال (`_disableInitializers`) شود تا مهاجم مالک آن نشود.",
            en: "UUPS puts upgrade logic in the implementation (cheaper calls), and requires calling `_disableInitializers()` in the implementation constructor to prevent takeover.",
          },
        },
      ],
      followUps: [
        { fa: "چرا در قراردادهای Proxy از `constructor` برای مقداردهی وضعیت استفاده نمی‌شود و به‌جای آن تابع `initialize()` می‌نویسند؟", en: "Why do upgradeable implementations use an `initializer` modifier instead of a Solidity `constructor`?" },
      ],
      visual: "blockchain-consensus",
      source: "docs.openzeppelin.com",
      sources: ["https://docs.openzeppelin.com/upgrades-plugins/proxies"],
    },
    {
      id: "web3-flash-loans-oracle-manipulation",
      question: {
        fa: "وام آنی (Flash Loan) چیست و چرا استفاده از قیمت لحظه‌ای (Spot Price) یک استخر AMM به‌عنوان اوراکل قیمت فاجعه‌بار است؟",
        en: "What is a Flash Loan, and why is reading a DEX AMM's spot price as a price oracle a catastrophic vulnerability?",
      },
      difficulty: "mid",
      tags: ["defi", "oracles", "flash-loan", "security"],
      quickAnswer: {
        fa: "Flash Loan وامی بدون وثیقه است که اگر تا پایان همان تراکنش اتمی بازپرداخت نشود، کل تراکنش `revert` می‌شود. مهاجم می‌تواند میلیون‌ها دلار Flash Loan بگیرد، با یک Swap بزرگ قیمت لحظه‌ای استخر AMM را موقتاً دست‌کاری کند، از پروتکل وام‌دهی وثیقهٔ بیش‌ازحد قرض بگیرد و وام را در همان بلوک برگرداند. راه‌حل: اوراکل غیرمتمرکز مانند Chainlink با بررسی Staleness یا TWAP طولانی‌مدت.",
        en: "A Flash Loan borrows arbitrary liquidity with zero collateral as long as it is repaid within the same atomic transaction. An attacker can borrow millions, skew an AMM pool's spot price for one block, drain any protocol trusting that spot price, and repay immediately. Defend using decentralized oracles (Chainlink with staleness/sequencer checks) or manipulation-resistant TWAPs.",
      },
      steps: [
        {
          title: { fa: "چک‌لیست امن استفاده از Chainlink Price Feed", en: "Chainlink consumer safety checklist" },
          detail: {
            fa: "همیشه بررسی کنید `answer > 0` باشد، زمان `updatedAt` از آستانهٔ Heartbeat نگذشته باشد (Stale Price) و در شبکه‌های Layer-2 وضعیت L2 Sequencer Uptime Feed نیز چک شود.",
            en: "Always assert `answer > 0`, verify `block.timestamp - updatedAt <= maxHeartbeat`, and check the L2 Sequencer Uptime Feed on rollups.",
          },
        },
      ],
      followUps: [
        { fa: "تست‌های Invariant در Foundry چطور این نوع آسیب‌پذیری‌های اقتصادی را قبل از ممیزی پیدا می‌کنند؟", en: "How do Foundry stateful invariant tests catch accounting and economic exploits before audit?" },
      ],
      visual: "encryption",
      source: "crytic/building-secure-contracts",
      sources: ["https://docs.chain.link/data-feeds"],
    },
    {
      id: "web3-optimistic-vs-zk-rollups",
      question: {
        fa: "رول‌آپ‌های Layer-2 چطور اتریوم را مقیاس‌پذیر می‌کنند و تفاوت بنیادی Optimistic Rollup با ZK Rollup چیست؟",
        en: "How do Layer-2 Rollups scale Ethereum, and what fundamentally distinguishes Optimistic Rollups from ZK Rollups?",
      },
      difficulty: "senior",
      tags: ["layer-2", "rollups", "zk", "scaling"],
      quickAnswer: {
        fa: "رول‌آپ‌ها اجرای تراکنش‌ها را بیرون از زنجیرهٔ اصلی (Off-chain) انجام می‌دهند و دسته‌های فشردهٔ داده را برای امنیت و دسترس‌پذیری داده روی Layer-1 (Blobs / EIP-4844) ثبت می‌کنند. Optimistic Rollup فرض را بر صحت می‌گذارد و پنجرهٔ چالش (معمولاً ۷ روز) برای Fraud Proof دارد؛ ZK Rollup همراه هر دسته یک اثبات ریاضی صحت (Validity Proof) می‌فرستد تا نهایی‌شدن بسیار سریع‌تر شود.",
        en: "Rollups execute transactions off-chain and post compressed transaction data/state roots to L1 (using EIP-4844 blobs) for security. Optimistic Rollups assume validity unless challenged with a Fraud Proof during a ~7-day window; ZK Rollups submit cryptographic Validity Proofs with every batch for fast L1 finality.",
      },
      steps: [
        {
          title: { fa: "نقش EIP-4844 (Proto-Danksharding / Blobs)", en: "How EIP-4844 blobs cut L2 fees" },
          detail: {
            fa: "با افزودن فضای موقت Blobها که حدود ۱۸ روز نگهداری و سپس هرس می‌شوند، هزینهٔ ثبت دادهٔ L2 روی L1 بیش از ۱۰ برابر کاهش یافت.",
            en: "EIP-4844 introduced ephemeral blob space priced on its own fee market, cutting L2 data-posting costs by an order of magnitude.",
          },
        },
      ],
      followUps: [
        { fa: "در یک رول‌آپ اگر Sequencer متمرکز از کار بیفتد یا سانسور کند، کاربران چطور از Force Inclusion برای خروج امن دارایی استفاده می‌کنند؟", en: "How does an L1 Force-Inclusion escape hatch protect users if an L2 sequencer censors or goes offline?" },
      ],
      visual: "blockchain-consensus",
      source: "ethereum.org",
      sources: ["https://ethereum.org/en/developers/docs/scaling/"],
    },
    {
      id: "web3-account-abstraction-erc4337",
      question: {
        fa: "Account Abstraction (استاندارد ERC-4337) چه محدودیت‌هایی از کیف‌پول‌های معمولی (EOA) را برطرف می‌کند؟",
        en: "What UX and security limits of traditional EOAs does Account Abstraction (ERC-4337) solve?",
      },
      difficulty: "mid",
      tags: ["erc-4337", "account-abstraction", "ux", "web3"],
      quickAnswer: {
        fa: "در EOA معمولی، کلید خصوصی یک نقطهٔ شکست واحد است، کاربر حتماً باید ETH برای Gas داشته باشد و هر عملیات یک تراکنش مجزاست. با ERC-4337 حساب کاربر یک قرارداد هوشمند است که از Passkey/WebAuthn، بازیابی اجتماعی (Social Recovery)، پرداخت Gas توسط اپلیکیشن (Paymaster) و اجرای دسته‌ای (`approve + swap` در یک کلیک) پشتیبانی می‌کند.",
        en: "Traditional EOAs tie everything to one seed phrase, require native ETH for gas, and execute one call per signature. ERC-4337 turns user wallets into programmable smart accounts supporting Passkeys, social recovery, sponsored gas via Paymasters, session keys, and batched multi-step calls.",
      },
      steps: [
        {
          title: { fa: "معماری UserOperation و Bundler", en: "How UserOperations flow" },
          detail: {
            fa: "کاربر یک `UserOperation` امضا می‌کند، Bundler آن را همراه بقیه به قرارداد `EntryPoint` می‌فرستد و Paymaster در صورت تایید، کارمزد Gas را تقبل می‌کند.",
            en: "Users sign `UserOperation` intents collected by Bundlers and verified on-chain by a singleton `EntryPoint` contract alongside optional Paymasters.",
          },
        },
      ],
      followUps: [
        { fa: "پیشنهاد EIP-7702 چطور قابلیت‌های حساب هوشمند را مستقیماً به EOAهای موجود می‌آورد؟", en: "How does EIP-7702 bring smart-account delegation directly to existing EOAs?" },
      ],
      visual: "auth-jwt",
      source: "eips.ethereum.org",
      sources: ["https://eips.ethereum.org/EIPS/eip-4337"],
    },
    {
      id: "web3-mev-frontrunning-eip712-siwe",
      question: {
        fa: "MEV (به‌ویژه Sandwich Attack) چیست و در احراز هویت Web3 چگونه با EIP-712 و SIWE از حملات Replay و Phishing جلوگیری می‌کنید؟",
        en: "What is MEV (like Sandwich Attacks), and how do EIP-712 typed data and SIWE prevent signature phishing and replay attacks?",
      },
      difficulty: "senior",
      tags: ["mev", "eip-712", "siwe", "security"],
      quickAnswer: {
        fa: "MEV سودی است که از تغییر ترتیب، درج یا حذف تراکنش‌ها در Mempool عمومی به دست می‌آید (مثل خرید پیش از Swap بزرگ کاربر و فروش بلافاصله پس از آن). برای امضاهای آفچین، EIP-712 داده را ساختاریافته و خوانا در کیف‌پول نمایش می‌دهد و شامل Domain Separator (آدرس قرارداد و `chainId`) است؛ در SIWE نیز `nonce` یک‌بارمصرف و دامنهٔ سایت از Replay جلوگیری می‌کند.",
        en: "MEV extracts profit by reordering mempool transactions (e.g., sandwiching a large DEX swap — mitigated via tight slippage limits and private RPCs). For off-chain auth/actions, EIP-712 displays human-readable fields bound to a Domain Separator (`chainId` + contract address), while SIWE adds domain binding and single-use nonces against replay.",
      },
      steps: [
        {
          title: { fa: "دفاع عملی در برابر Sandwich Attack", en: "Defending swaps against MEV" },
          detail: {
            fa: "هرگز `amountOutMin = 0` ارسال نکنید؛ آستانهٔ Slippage واقعی، `deadline` کوتاه و در صورت امکان ارسال از طریق RPC خصوصی (مثل Flashbots Protect) اعمال کنید.",
            en: "Never submit `amountOutMin = 0`; enforce tight slippage bounds, short deadlines, and private orderflow RPCs.",
          },
        },
      ],
      followUps: [
        { fa: "در بک‌اند چرا نباید برای احراز هویت Web3 صرفاً یک پیام ثابت مثل «Login to App» را امضا کرد؟", en: "Why is signing a static string like 'Login to App' insecure for Web3 authentication?" },
      ],
      visual: "encryption",
      source: "ethereum.org",
      sources: ["https://ethereum.org/en/developers/docs/mev/"],
    },
  ],
};
