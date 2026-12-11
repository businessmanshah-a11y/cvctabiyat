export interface StudioStep {
  step: string;
  title: string;
  duration: string;
  desc: string;
  outcome: string;
}

export interface StudioTrack {
  id: string;
  title: string;
  enTitle: string;
  desc: string;
  highlights: string[];
  assetSlot: string;
}

export const STUDIO_VALUE_PROPS = [
  {
    title: "مسئله واقعی و اولین مشتری تضمینی",
    desc: "استارتاپ از روز اول روی نیاز تاییدشده کارخانه‌ها و شبکه پخش هلدینگ طبیعت ساخته می‌شود.",
  },
  {
    title: "تأمین سرمایه بذری و حقوق پایه تیم",
    desc: "تأمین منابع اولیه در فاز اعتبارسنجی تا هم‌بنیان‌گذاران بدون دغدغه مالی روی محصول تمرکز کنند.",
  },
  {
    title: "دسترسی به داده، آزمایشگاه و زیرساخت",
    desc: "بهره‌گیری از داده‌های عملیاتی، فضای کار مرکز نوآوری، تیم حقوقی و منتورهای صنعتی گروه.",
  },
  {
    title: "ساختار سهام‌داری منصفانه و Spin-off",
    desc: "پس از دستیابی به Product-Market Fit، شرکت به‌صورت مستقل ثبت و آماده جذب سرمایه سری A می‌شود.",
  },
];

export const STUDIO_STEPS: StudioStep[] = [
  {
    step: "۰۱",
    title: "کشف مسئله و جذب هم‌بنیان‌گذار (EIR)",
    duration: "۳ تا ۴ هفته",
    desc: "انتخاب گلوگاه‌های پرتکرار صنعت غذا و توزیع و جذب هم‌بنیان‌گذاران فنی و محصولی مستعد.",
    outcome: "تشکیل تیم هسته و تایید بوم مسئله",
  },
  {
    step: "۰۲",
    title: "اعتبارسنجی میدانی و ساخت MVP",
    duration: "۸ هفته",
    desc: "طراحی نمونه اولیه سریع و تست مستقیم در شعب، سردخانه‌ها یا خطوط تولید هلدینگ طبیعت.",
    outcome: "نسخه MVP تست‌شده با کاربران واقعی",
  },
  {
    step: "۰۳",
    title: "پایلوت تجاری و مدل درآمدی",
    duration: "۱۲ هفته",
    desc: "عقد اولین قرارداد پایلوت داخلی، سنجش دقیق KPIها و آماده‌سازی فروش به سایر شرکت‌های صنعت.",
    outcome: "درآمد اولیه و تایید مقیاس‌پذیری",
  },
  {
    step: "۰۴",
    title: "استقلال شرکت (Spin-off) و جذب سرمایه",
    duration: "بلندمدت",
    desc: "ثبت شخصیت حقوقی مستقل، تزریق بلیت سرمایه‌گذاری Seed و ورود به بازار سراسری و منطقه‌ای.",
    outcome: "استارتاپ مستقل آماده رشد سریع",
  },
];

export const STUDIO_TRACKS: StudioTrack[] = [
  {
    id: "foodtech-r-d",
    title: "نوآوری در فرمولاسیون، بسته‌بندی و FoodTech",
    enTitle: "FoodTech & Smart Packaging",
    desc: "توسعه بسته‌بندی‌های ماندگار، کاهش ضایعات خط تولید و محصولات سلامت‌محور.",
    highlights: ["آزمایشگاه و خط تولید پایلوت", "دسترسی به شبکه تامین مواد اولیه"],
    assetSlot: "thesis-foodtech",
  },
  {
    id: "cold-chain-logistics",
    title: "هوشمندسازی زنجیره سرد و پخش مویرگی",
    enTitle: "Cold-Chain & Fleet Tech",
    desc: "ساخت پلتفرم‌های پایش ناوگان، لجستیک مشترک و انبارداری هوشمند در مقیاس کشوری.",
    highlights: ["بستر تست +۲۵۰ ناوگان فعال", "یکپارچه‌سازی با +۵۰ شعبه پخش"],
    assetSlot: "thesis-logistics",
  },
  {
    id: "ai-retail-b2b",
    title: "هوش مصنوعی در تقاضا و تجارت B2B",
    enTitle: "AI Demand & Retail B2B",
    desc: "ساخت ابزارهای پیش‌بینی فروش، قیمت‌گذاری پویا و اتوماسیون سفارش‌گیری سوپرمارکت‌ها.",
    highlights: ["داده واقعی فروش مویرگی", "شبکه گسترده فروشگاه‌های همکار"],
    assetSlot: "thesis-ai",
  },
];
