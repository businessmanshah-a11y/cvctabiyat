export type EcosystemLayer =
  | "تولید و صنایع غذایی"
  | "لجستیک و زنجیره سرد"
  | "توزیع مویرگی و خرده‌فروشی"
  | "فناوری، داده و مرکز نوآوری";

export interface EcosystemAsset {
  id: string;
  layer: EcosystemLayer;
  title: string;
  metric: string;
  summary: string;
  pilotCapacity: string;
  targetStartups: string[];
  relatedChallengeSlug?: string;
  assetSlot: string;
}

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  "تولید و صنایع غذایی",
  "لجستیک و زنجیره سرد",
  "توزیع مویرگی و خرده‌فروشی",
  "فناوری، داده و مرکز نوآوری",
];

export const ECOSYSTEM_METRICS = [
  { label: "شعبه و مرکز توزیع", value: "+۵۰ شعبه", sub: "پوشش سراسری استان‌ها" },
  { label: "ناوگان حمل‌ونقل", value: "+۲۵۰ خودرو", sub: "شهری، بین‌شهری و یخچال‌دار" },
  { label: "نیروی انسانی متخصص", value: "+۴,۵۰۰ نفر", sub: "در شرکت‌های زیرمجموعه هلدینگ" },
  { label: "سابقه صنعتی هلدینگ", value: "از ۱۳۹۱", sub: "پایداری و اعتبار تجاری" },
];

export const ECOSYSTEM_ASSETS: EcosystemAsset[] = [
  {
    id: "food-factories",
    layer: "تولید و صنایع غذایی",
    title: "کارخانه‌ها و خطوط تولید صنایع غذایی",
    metric: "مقیاس صنعتی FMCG",
    summary: "خطوط پیشرفته تولید و بسته‌بندی در حوزه‌های برنج، روغن، لبنیات، کنسرو، نوشیدنی و محصولات پروتئینی.",
    pilotCapacity: "اجرای پایلوت خط تولید، بینایی ماشین کنترل کیفیت و کاهش ضایعات",
    targetStartups: ["FoodTech", "اتوماسیون و بینایی ماشین", "بسته‌بندی هوشمند و پایدار"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "thesis-foodtech",
  },
  {
    id: "rd-quality-labs",
    layer: "تولید و صنایع غذایی",
    title: "آزمایشگاه‌های R&D و تضمین کیفیت",
    metric: "استاندارد ملی و بین‌المللی",
    summary: "بستر آزمایشگاهی برای ارزیابی فرمولاسیون‌های جدید، افزایش ماندگاری طبیعی و پایش سلامت محصول.",
    pilotCapacity: "تست نمونه اولیه محصولات جدید و اعتبارسنجی فنی در کنار متخصصان کیفیت",
    targetStartups: ["فرمولاسیون سلامت‌محور", "حسگرهای ایمنی غذا", "مواد اولیه نوآورانه"],
    assetSlot: "value-pilot",
  },
  {
    id: "cold-chain-fleet",
    layer: "لجستیک و زنجیره سرد",
    title: "ناوگان توزیع سراسری و یخچال‌دار",
    metric: "+۲۵۰ ناوگان فعال",
    summary: "شبکه گسترده حمل‌ونقل شهری و بین‌شهری با نیاز مستمر به بهینه‌سازی مسیر، مصرف سوخت و پایش دما.",
    pilotCapacity: "پایلوت میدانی روی ۵۰ تا ۲۵۰ خودرو در مسیرهای واقعی تهران و استان‌ها",
    targetStartups: ["مسیریابی هوشمند (VRP)", "IoT و پایش زنجیره سرد", "مدیریت ناوگان"],
    relatedChallengeSlug: "fleet-routing",
    assetSlot: "challenge-fleet",
  },
  {
    id: "regional-warehouses",
    layer: "لجستیک و زنجیره سرد",
    title: "سردخانه‌ها و انبارهای منطقه‌ای",
    metric: "+۵۰ مرکز ذخیره‌سازی",
    summary: "زیرساخت نگهداری کالاهای پرتقاضا و حساس به دما با گردش موجودی بالا در سراسر کشور.",
    pilotCapacity: "استقرار راهکارهای پیش‌بینی تقاضا، FEFO و انبارداری هوشمند در ۲ انبار پایلوت",
    targetStartups: ["مدیریت هوشمند انبار (WMS)", "پیش‌بینی تقاضا با AI", "ردیابی RFID/Barcode"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "challenge-inventory",
  },
  {
    id: "b2b-retail-network",
    layer: "توزیع مویرگی و خرده‌فروشی",
    title: "شبکه پخش مویرگی و فروشگاه‌های همکار",
    metric: "هزاران نقطه فروش",
    summary: "دسترسی مستقیم به سوپرمارکت‌ها، فروشگاه‌های زنجیره‌ای و عاملان فروش در سراسر کشور.",
    pilotCapacity: "آزمون کمپین‌های وفادارسازی، سفارش‌گیری آنلاین و تحلیل سبد خرید در ۵۰۰+ فروشگاه",
    targetStartups: ["تجارت B2B و RetailTech", "وفادارسازی و CRM", "پرداخت و اعتبار خرد"],
    relatedChallengeSlug: "retail-loyalty",
    assetSlot: "thesis-retail",
  },
  {
    id: "innovation-hub-data",
    layer: "فناوری، داده و مرکز نوآوری",
    title: "مرکز نوآوری، داده عملیات و سرمایه هوشمند",
    metric: "۳ تا ۲۰ میلیارد تومان",
    summary: "فضای کار اختصاصی، منتورینگ مدیران ارشد، داده‌های ناشناس‌سازی‌شده فروش و سرمایه Pre-Seed/Seed.",
    pilotCapacity: "استقرار تیم، دسترسی به منتورهای صنعتی و اتصال مستقیم به تصمیم‌گیران هلدینگ",
    targetStartups: ["هوش مصنوعی و تحلیل داده", "استارتاپ‌های فاز Pre-Seed و Seed", "هم‌بنیان‌گذاران استودیو"],
    assetSlot: "value-add-hub-space",
  },
];

export const SCALE_PATH_STEPS = [
  {
    step: "۱",
    title: "پایلوت متمرکز در یک واحد",
    desc: "استقرار سریع محصول در ۱ کارخانه، ۲ انبار یا ۵۰ خودرو با KPI شفاف ظرف ۸ تا ۱۲ هفته.",
  },
  {
    step: "۲",
    title: "اعتبارسنجی ROI و قرارداد تجاری",
    desc: "سنجش اثر مالی و عملیاتی توسط تیم عملیات و تبدیل پایلوت موفق به قرارداد رسمی خرید خدمت.",
  },
  {
    step: "۳",
    title: "مقیاس‌دهی به کل هلدینگ و بازار",
    desc: "گسترش استقرار به +۵۰ شعبه و همراهی طبیعت‌لب برای فروش محصول به کل صنعت FMCG کشور.",
  },
];
