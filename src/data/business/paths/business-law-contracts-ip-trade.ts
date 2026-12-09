/**
 * Business Learning Path 8: Business Law, Contracts, IP & International Trade
 * Consumed by: src/data/business/paths/index.ts → /domains/business/paths/business-law-contracts-ip-trade
 */

import type { LearningPath } from '../../schema';

export const businessLawContractsIpTradePath: LearningPath = {
  slug: 'business-law-contracts-ip-trade',
  icon: 'gavel',
  accent: 'lime',
  title: {
    fa: 'حقوق پایهٔ کسب‌وکار، قراردادها، مالکیت فکری و تجارت بین‌الملل',
    en: 'Business Law, Contracts, IP & International Trade',
  },
  tagline: {
    fa: 'سواد حقوقی و تجاری ضروری برای خواندن قراردادها، حفظ مالکیت فکری و صادرات و واردات',
    en: 'Essential legal and trade literacy for contracts, intellectual property, compliance, and Incoterms',
  },
  description: {
    fa: 'این مسیر جایگزین وکیل نیست، اما سواد حقوقی عملی می‌دهد تا قبل از امضا خط قرمزها را بشناسید: مسئولیت محدود، NDA و MSA، سقف مسئولیت و جبران خسارت، مالکیت فکری و لایسنس متن‌باز، حریم خصوصی (GDPR/SOC 2) و قواعد تجارت بین‌الملل (Incoterms و L/C).',
    en: 'Not legal advice, but indispensable operational literacy to spot red flags before signing: limited liability, NDA/MSA/SOW structures, indemnity and liability caps, IP and open-source licenses, GDPR/SOC 2 compliance, and Incoterms & Letters of Credit.',
  },
  level: 'all',
  totalDuration: { fa: '۵ تا ۷ هفته', en: '5–7 weeks' },
  roles: [
    { fa: 'بنیان‌گذار و مدیرعامل', en: 'Founder & CEO' },
    { fa: 'مدیر عملیات و قراردادها', en: 'Operations & Commercial Lead' },
    { fa: 'مدیر بازرگانی و تجارت بین‌الملل', en: 'International Trade Manager' },
  ],
  stages: [
    {
      id: 'entities-liability-employment',
      title: {
        fa: 'شخصیت حقوقی، مسئولیت محدود و قراردادهای کار در برابر پیمانکار',
        en: 'Business Entities, Limited Liability & Contractor vs Employee',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'تفاوت شرکت سهامی و با مسئولیت محدود، خطر «برداشتن حجاب شرکتی» (درهم‌آمیختن حساب شخصی و شرکت)، وظیفهٔ امانت‌داری مدیران و مرز حقوقی مهم میان کارمند و پیمانکار مستقل را می‌آموزید.',
        en: 'Understand how LLCs and corporations shield personal assets, how commingling funds pierces the corporate veil, fiduciary duties, and the costly risks of misclassifying employees as independent contractors.',
      },
      topics: ['Limited Liability (LLC / Corp)', 'Piercing the Corporate Veil', 'Fiduciary Duty', 'Independent Contractor vs Employee'],
      skills: [
        {
          fa: 'حفظ جدایی کامل مالی و حقوقی میان دارایی شخصی و شخصیت حقوقی شرکت',
          en: 'Maintain strict financial and governance separation to preserve limited liability',
        },
        {
          fa: 'تشخیص معیارهای قانونی تفکیک پیمانکار مستقل از کارمند تمام‌وقت پیش از عقد قرارداد',
          en: 'Distinguish independent contractor arrangements from employment relationships cleanly',
        },
      ],
      resources: [
        {
          title: { fa: 'راهنمای انتخاب ساختار حقوقی کسب‌وکار (SBA)', en: 'U.S. Small Business Administration — Choose a Business Structure' },
          url: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
          type: 'docs',
        },
        {
          title: { fa: 'دانشنامهٔ حقوقی دانشگاه کرنل — حقوق شرکت‌ها (LII)', en: 'Cornell Law School LII — Corporations & Agency' },
          url: 'https://www.law.cornell.edu/wex/corporations',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'commercial-contracts-msa-sow',
      title: {
        fa: 'کالبدشکافی قراردادهای تجاری: NDA، MSA، SOW و LOI',
        en: 'Anatomy of Commercial Contracts: NDA, MSA, SOW & LOI',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'ساختار استاندارد قراردادهای B2B را یاد می‌گیرید: چطور توافق چارچوبی (MSA) را از شرح کار هر پروژه (SOW) جدا کنید، تفاهم‌نامه (LOI) الزام‌آور و غیرالزام‌آور چه تفاوتی دارند و NDA یک‌طرفه و دوطرفه کجا کاربرد دارند.',
        en: 'Navigate real B2B paperwork: separate reusable Master Service Agreements (MSA) from project-specific SOWs, spot binding vs non-binding Letters of Intent, and review mutual vs one-way NDAs.',
      },
      topics: ['Non-Disclosure Agreement (NDA)', 'Master Service Agreement (MSA)', 'Statement of Work (SOW)', 'Letter of Intent (LOI)'],
      skills: [
        {
          fa: 'تفکیک شروط حقوقی ثابت (در MSA) از زمان‌بندی، تحویل‌دادنی‌ها و قیمت (در SOW)',
          en: 'Separate legal boilerplate in an MSA from scope, milestones, and fees in each SOW',
        },
        {
          fa: 'بازبینی بندهای کلیدی NDA شامل تعریف اطلاعات محرمانه، استثناها و مدت اعتبار',
          en: 'Audit an NDA for scope of confidential information, standard carve-outs, and expiration',
        },
      ],
      resources: [
        {
          title: { fa: 'دانشنامهٔ حقوقی کرنل — مبانی حقوق قراردادها (LII)', en: 'Cornell Law School LII — Contract Law Overview' },
          url: 'https://www.law.cornell.edu/wex/contract',
          type: 'docs',
        },
        {
          title: { fa: 'الگوهای باز و استاندارد قراردادهای تجاری (Common Paper)', en: 'Common Paper — Standard Commercial Agreements' },
          url: 'https://commonpaper.com/standards/',
          type: 'docs',
        },
      ],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'risk-clauses-indemnity-disputes',
      title: {
        fa: 'بندهای پرریسک قرارداد: سقف مسئولیت، جبران خسارت، قوهٔ قاهره و داوری',
        en: 'High-Stakes Clauses: Liability Caps, Indemnification, Force Majeure & Arbitration',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'می‌آموزید چرا امضای قرارداد بدون «سقف مسئولیت» (Limitation of Liability) می‌تواند کل شرکت را به خطر بیندازد، جبران خسارت (Indemnification) چیست، قوهٔ قاهره چه زمانی عمل می‌کند و داوری با دادگاه چه تفاوتی دارد.',
        en: 'See why uncapped liability can bankrupt a vendor over a small contract, how indemnification shifts third-party risk, when Force Majeure applies, and how arbitration compares to litigation.',
      },
      topics: ['Limitation of Liability', 'Indemnification', 'Force Majeure', 'Arbitration vs Litigation'],
      skills: [
        {
          fa: 'بررسی تناسب سقف مسئولیت قرارداد (معمولاً معادل ۱۲ ماه هزینهٔ قرارداد) و استثناهای آن',
          en: 'Check liability caps (typically 12 months of fees) and spot overly broad super-cap carve-outs',
        },
        {
          fa: 'تفسیر بندهای قانون حاکم، صلاحیت دادگاه، وجه التزام و امانت‌سپاری (Escrow)',
          en: 'Read governing law, venue, liquidated damages, and escrow provisions with confidence',
        },
      ],
      resources: [
        {
          title: { fa: 'دانشنامهٔ حقوقی کرنل — جبران خسارت و نقض قرارداد', en: 'Cornell LII — Breach of Contract & Remedies' },
          url: 'https://www.law.cornell.edu/wex/breach_of_contract',
          type: 'docs',
        },
        {
          title: { fa: 'قواعد داوری اتاق بازرگانی بین‌المللی (ICC)', en: 'ICC — International Arbitration & Dispute Resolution' },
          url: 'https://iccwbo.org/dispute-resolution/',
          type: 'docs',
        },
      ],
      visual: 'negotiation-zopa-batna',
    },
    {
      id: 'ip-opensource-privacy-compliance',
      title: {
        fa: 'مالکیت فکری، لایسنس متن‌باز و انطباق حریم خصوصی (GDPR و SOC 2)',
        en: 'Intellectual Property, Open-Source Licenses & Privacy Compliance',
      },
      duration: { fa: '۱ تا ۲ هفته', en: '1–2 weeks' },
      summary: {
        fa: 'مرز دقیق کپی‌رایت، علامت تجاری، ثبت اختراع و اسرار تجاری را می‌شناسید؛ یاد می‌گیرید چرا انتقال مالکیت آثار پیمانکاران (Work Made for Hire) حیاتی است و لایسنس‌های سهل‌گیر (MIT) با Copyleft (GPL) و الزامات GDPR و SOC 2 چه تفاوتی دارند.',
        en: 'Distinguish copyright, trademark, patent, and trade secrets; ensure IP assignment from contractors; compare permissive MIT vs copyleft GPL licenses; and grasp GDPR controller/processor roles and SOC 2 audits.',
      },
      topics: ['Copyright', 'Trademark', 'Open-Source License (MIT / GPL)', 'GDPR & Data Privacy'],
      skills: [
        {
          fa: 'انتخاب ابزار حفاظتی درست (ثبت علامت، ثبت اختراع یا حفظ به‌عنوان راز تجاری) برای هر دارایی',
          en: 'Choose the right IP shield (trademark, patent, copyright, or trade secret) per asset',
        },
        {
          fa: 'تشخیص نقش کنترل‌کننده و پردازشگر داده در GDPR و آمادگی پایه برای انطباق امنیتی SOC 2',
          en: 'Identify Data Controller vs Data Processor obligations and core SOC 2 Trust Services Criteria',
        },
      ],
      resources: [
        {
          title: { fa: 'سازمان جهانی مالکیت فکری (WIPO) — راهنمای کسب‌وکارها', en: 'WIPO — Intellectual Property for Business' },
          url: 'https://www.wipo.int/sme/en/',
          type: 'docs',
        },
        {
          title: { fa: 'متن رسمی مقررات حفاظت از دادهٔ اروپا (GDPR)', en: 'European Commission — Data Protection & GDPR Rules' },
          url: 'https://commission.europa.eu/law/law-topic/data-protection_en',
          type: 'docs',
        },
      ],
      visual: 'none',
    },
    {
      id: 'international-trade-incoterms-lc',
      title: {
        fa: 'تجارت بین‌الملل: اینکوترمز (FOB/CIF/DDP)، اعتبار اسنادی و حقوق رقابت',
        en: 'International Trade: Incoterms (FOB/CIF/DDP), Letters of Credit & Antitrust',
      },
      duration: { fa: '۱ هفته', en: '1 week' },
      summary: {
        fa: 'در خریدوفروش فرامرزی، یک کد سه‌حرفی اینکوترمز تعیین می‌کند اگر محموله در دریا آسیب ببیند ضرر با کیست! با FOB، CIF و DDP، مکانیزم اعتبار اسنادی بانکی (L/C)، فروش امانی، قیمت‌گذاری انتقالی و شاخص تمرکز بازار (HHI) آشنا می‌شوید.',
        en: 'In cross-border trade, three letters decide who bears risk if a container is lost at sea. Master Incoterms (FOB, CIF, DDP), bank Letters of Credit (L/C), consignment, transfer pricing, and antitrust HHI.',
      },
      topics: ['Incoterms (FOB / CIF / DDP)', 'Letter of Credit (L/C)', 'Transfer Pricing', 'Antitrust & HHI'],
      skills: [
        {
          fa: 'تعیین دقیق نقطهٔ انتقال هزینه، بیمه و ریسک کالا در قواعد اینکوترمز ۲۰۲۰',
          en: 'Pinpoint exact cost, insurance, and risk transfer boundaries under Incoterms 2020',
        },
        {
          fa: 'کاهش ریسک عدم پرداخت یا عدم ارسال کالا در صادرات و واردات با اعتبار اسنادی (L/C)',
          en: 'Mitigate cross-border counterparty risk using documentary Letters of Credit',
        },
      ],
      resources: [
        {
          title: { fa: 'قواعد رسمی اینکوترمز ۲۰۲۰ اتاق بازرگانی بین‌المللی (ICC)', en: 'ICC — Official Incoterms 2020 Rules' },
          url: 'https://iccwbo.org/business-solutions/incoterms-rules/',
          type: 'docs',
        },
        {
          title: { fa: 'راهنمای صادرات و تأمین مالی تجارت بین‌الملل (Trade.gov)', en: 'Trade.gov — Methods of Payment & Letters of Credit' },
          url: 'https://www.trade.gov/methods-payment',
          type: 'docs',
        },
      ],
      visual: 'supply-chain-bullwhip',
    },
  ],
};
