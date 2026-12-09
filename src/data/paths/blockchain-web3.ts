import type { LearningPath } from "../schema";

/**
 * DATA FILE — Blockchain, Web3 & Smart Contracts learning path.
 * Consumed by: /paths page, /paths/blockchain-web3 page.
 */
export const blockchainWeb3Path: LearningPath = {
  slug: "blockchain-web3",
  icon: "blocks",
  accent: "violet",
  title: { fa: "بلاکچین، Web3 و قرارداد هوشمند", en: "Blockchain, Web3 & Smart Contracts" },
  tagline: {
    fa: "قراردادهای هوشمند امن، پروتکل‌های غیرمتمرکز و dAppهای مقیاس‌پذیر بسازید",
    en: "Build secure smart contracts, decentralized protocols, and scalable dApps",
  },
  description: {
    fa: "از رمزنگاری کلید عمومی، درخت مرکل و معماری EVM شروع می‌کنید، قراردادهای هوشمند مدرن در Solidity را با استانداردهای ERC و ابزار Foundry می‌نویسید و تست می‌کنید، آسیب‌پذیری‌های حیاتی مانند Reentrancy را مهار می‌کنید و در نهایت با Layer-2 Rollups و ایندکسینگ روی زنجیره کار می‌کنید.",
    en: "Start from public-key cryptography, Merkle trees, and EVM internals, build and fuzz-test Solidity smart contracts with Foundry, defend against critical attacks like reentrancy, and scale dApps with indexing and Layer-2 rollups.",
  },
  level: "intermediate",
  totalDuration: { fa: "حدود ۶ تا ۹ ماه", en: "~6–9 months" },
  roles: [
    { fa: "مهندس قرارداد هوشمند (Smart Contract)", en: "Smart Contract Engineer" },
    { fa: "توسعه‌دهندهٔ Web3 فول‌استک", en: "Full-Stack Web3 Developer" },
    { fa: "ممیز امنیت قرارداد هوشمند", en: "Smart Contract Security Auditor" },
  ],
  stages: [
    {
      id: "crypto-consensus-evm",
      title: { fa: "رمزنگاری، اجماع و معماری EVM", en: "Cryptography, Consensus & EVM Architecture" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "درک عمیق توابع هش (Keccak-256)، امضای دیجیتال ECDSA، درخت مرکل، اجماع Proof of Stake، مدل Gas و چگونگی ذخیرهٔ وضعیت در ماشین مجازی اتریوم (EVM).",
        en: "Understand Keccak-256 hashing, ECDSA signatures, Merkle trees, Proof-of-Stake consensus, gas metering, and EVM state storage.",
      },
      topics: ["ECDSA", "Merkle Tree", "Proof of Stake", "EVM", "Gas & Nonce"],
      skills: [
        { fa: "چرخهٔ کامل یک تراکنش از امضا در کیف‌پول تا نهایی‌شدن در بلوک را توضیح دهید", en: "Trace a transaction end-to-end from wallet signature to block finality" },
        { fa: "چیدمان Storage Slotها و تفاوت Memory و Calldata را در EVM تحلیل کنید", en: "Analyze EVM storage slot layout vs memory and calldata costs" },
        { fa: "تضمین‌های امنیتی درخت مرکل و اثبات عضویت (Merkle Proof) را پیاده کنید", en: "Verify membership proofs with Merkle trees" },
      ],
      resources: [
        { title: { fa: "مستندات توسعه‌دهندگان Ethereum", en: "Ethereum Developer Documentation" }, url: "https://ethereum.org/en/developers/docs/", type: "docs" },
        { title: { fa: "roadmap.sh بلاکچین", en: "roadmap.sh Blockchain" }, url: "https://roadmap.sh/blockchain", type: "roadmap" },
      ],
      visual: "blockchain-consensus",
    },
    {
      id: "solidity-erc-standards",
      title: { fa: "Solidity مدرن و استانداردهای ERC", en: "Modern Solidity & ERC Standards" },
      duration: { fa: "۵ تا ۶ هفته", en: "5–6 weeks" },
      summary: {
        fa: "نوشتن قراردادهای هوشمند تمیز در Solidity، پیاده‌سازی استانداردهای ERC-20، ERC-721 و ERC-4626، رویدادها (Events)، مدیریت خطاهای سفارشی و بهینه‌سازی مصرف Gas.",
        en: "Write idiomatic Solidity contracts, implement ERC-20/721/4626 standards, emit structured events, use custom errors, and optimize gas consumption.",
      },
      topics: ["Solidity", "ERC-20 / ERC-721", "OpenZeppelin", "ABI & Events", "Gas Optimization"],
      skills: [
        { fa: "قراردادهای استاندارد و قابل‌ارتقا با کتابخانه‌های OpenZeppelin بسازید", en: "Build standards-compliant contracts with OpenZeppelin libraries" },
        { fa: "مصرف Gas را با Storage Packing، `calldata` و Custom Errors کاهش دهید", en: "Reduce gas costs via storage packing, calldata, and custom errors" },
        { fa: "تعامل امن میان چند قرارداد با Interfaceها و Eventها طراحی کنید", en: "Compose multi-contract protocols cleanly with interfaces and events" },
      ],
      resources: [
        { title: { fa: "مستندات رسمی Solidity", en: "Solidity Official Documentation" }, url: "https://docs.soliditylang.org/", type: "docs" },
        { title: { fa: "مستندات OpenZeppelin Contracts", en: "OpenZeppelin Contracts Docs" }, url: "https://docs.openzeppelin.com/contracts/", type: "docs" },
      ],
      visual: "blockchain-consensus",
    },
    {
      id: "foundry-security-auditing",
      title: { fa: "تست با Foundry و امنیت قرارداد هوشمند", en: "Foundry Fuzzing & Smart Contract Security" },
      duration: { fa: "۶ تا ۷ هفته", en: "6–7 weeks" },
      summary: {
        fa: "تست واحد، Fuzz Testing و Invariant Testing در Foundry؛ شناخت و دفاع در برابر حملات کلاسیک مثل Reentrancy، دست‌کاری اوراکل قیمت، Flash Loan و خطاهای کنترل دسترسی.",
        en: "Write unit, fuzz, and invariant tests in Foundry; defend against reentrancy, oracle manipulation, flash-loan exploits, and access-control flaws.",
      },
      topics: ["Foundry", "Fuzz & Invariant Testing", "Reentrancy (CEI)", "Oracle Security", "Proxy Upgrades"],
      skills: [
        { fa: "الگوی Checks-Effects-Interactions و ReentrancyGuard را بی‌نقص اعمال کنید", en: "Enforce Checks-Effects-Interactions and reentrancy guards consistently" },
        { fa: "تست‌های Fuzz و Invariant برای قوانین حسابداری پروتکل در Foundry بنویسید", en: "Write Foundry fuzz and invariant tests proving protocol accounting invariants" },
        { fa: "محدودیت‌های Proxy Upgradeability (Storage Collision) را شناسایی و پیشگیری کنید", en: "Prevent storage collisions and selector clashes in upgradeable proxies" },
      ],
      resources: [
        { title: { fa: "کتاب رسمی Foundry", en: "The Foundry Book" }, url: "https://book.getfoundry.sh/", type: "docs" },
        { title: { fa: "فهرست آسیب‌پذیری‌های قرارداد هوشمند (SWC)", en: "Smart Contract Weakness Registry & Trail of Bits Guide" }, url: "https://github.com/crytic/building-secure-contracts", type: "docs" },
      ],
      visual: "encryption",
    },
    {
      id: "dapp-frontend-indexing",
      title: { fa: "فرانت‌اند Web3، RPC و ایندکسینگ داده", en: "Web3 Frontend, JSON-RPC & On-Chain Indexing" },
      duration: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" },
      summary: {
        fa: "اتصال اپلیکیشن React/Next.js به کیف‌پول کاربران با wagmi و viem، امضای پیام استاندارد EIP-712 و خواندن سریع تاریخچهٔ زنجیره با Indexerها (مثل The Graph).",
        en: "Connect React/Next.js apps to wallets via wagmi and viem, verify EIP-712 typed signatures, and query historical on-chain state through indexers like The Graph.",
      },
      topics: ["viem & wagmi", "JSON-RPC", "EIP-712 Signatures", "The Graph", "SIWE"],
      skills: [
        { fa: "احراز هویت Sign-In with Ethereum (SIWE) را امن در بک‌اند تایید کنید", en: "Verify Sign-In with Ethereum (SIWE) sessions securely on the backend" },
        { fa: "وضعیت تراکنش، شبیه‌سازی پیش از ارسال و خطاهای RPC را در UI مدیریت کنید", en: "Simulate transactions pre-submit and handle pending/reverted RPC states cleanly" },
        { fa: "رویدادهای قرارداد هوشمند را برای کوئری سریع ایندکس کنید", en: "Index contract events for low-latency application queries" },
      ],
      resources: [
        { title: { fa: "مستندات viem", en: "viem TypeScript Interface Docs" }, url: "https://viem.sh/", type: "docs" },
        { title: { fa: "مستندات wagmi", en: "wagmi React Hooks Docs" }, url: "https://wagmi.sh/", type: "docs" },
      ],
      visual: "http-request",
    },
    {
      id: "layer2-rollups-zk",
      title: { fa: "مقیاس‌پذیری Layer-2، رول‌آپ‌ها و Account Abstraction", en: "Layer-2 Rollups, ZK Proofs & Account Abstraction" },
      duration: { fa: "۴ تا ۶ هفته", en: "4–6 weeks" },
      summary: {
        fa: "معماری Optimistic و ZK Rollups، دسترس‌پذیری داده (Data Availability / Blobs)، پل‌های میان‌زنجیره‌ای و تجربهٔ کاربری بدون عبارت بازیابی با ERC-4337 Account Abstraction.",
        en: "Understand Optimistic vs ZK rollups, EIP-4844 blob data availability, cross-chain bridge threat models, and passkey-powered wallets via ERC-4337 Account Abstraction.",
      },
      topics: ["Optimistic Rollups", "ZK Rollups", "EIP-4844 Blobs", "ERC-4337", "MEV"],
      skills: [
        { fa: "تفاوت اثبات تقلب (Fraud Proof) و اثبات صحت (Validity/ZK Proof) را مقایسه کنید", en: "Compare Optimistic fraud proofs against ZK validity proofs" },
        { fa: "حساب‌های هوشمند (ERC-4337) با Paymaster و تراکنش دسته‌ای طراحی کنید", en: "Design ERC-4337 smart accounts with sponsored gas and batched actions" },
        { fa: "ریسک‌های MEV و Front-running را در طراحی پروتکل کاهش دهید", en: "Mitigate MEV and front-running risks in protocol design" },
      ],
      resources: [
        { title: { fa: "راهنمای مقیاس‌پذیری اتریوم", en: "Ethereum Scaling & Rollups Docs" }, url: "https://ethereum.org/en/developers/docs/scaling/", type: "docs" },
        { title: { fa: "مستندات L2BEAT (معماری رول‌آپ‌ها)", en: "L2BEAT Rollup Risk & Architecture Docs" }, url: "https://l2beat.com/scaling/summary", type: "docs" },
      ],
      visual: "blockchain-consensus",
    },
  ],
};
