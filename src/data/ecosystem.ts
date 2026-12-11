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
  { label: "شبکه توزیع", value: "+۵۰ شعبه", sub: "پوشش سراسری" },
  { label: "ناوگان حمل", value: "+۲۵۰ خودرو", sub: "شهری و یخچال‌دار" },
  { label: "نیروی متخصص", value: "+۴,۵۰۰ نفر", sub: "اکوسیستم طبیعت" },
  { label: "سابقه صنعتی", value: "از ۱۳۹۱", sub: "پایداری تجاری" },
];

export const ECOSYSTEM_ASSETS: EcosystemAsset[] = [
  {
    id: "food-factories",
    layer: "تولید و صنایع غذایی",
    title: "کارخانه‌های صنایع غذایی",
    metric: "مقیاس FMCG",
    summary: "خطوط تولید برنج، روغن، لبنیات، کنسرو و نوشیدنی.",
    pilotCapacity: "پایلوت خط تولید، بینایی ماشین و بسته‌بندی",
    targetStartups: ["FoodTech", "بینایی ماشین", "بسته‌بندی هوشمند"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "thesis-foodtech",
  },
  {
    id: "rd-quality-labs",
    layer: "تولید و صنایع غذایی",
    title: "آزمایشگاه‌های R&D و کیفیت",
    metric: "استاندارد ملی",
    summary: "ارزیابی فرمولاسیون، ماندگاری طبیعی و ایمنی غذا.",
    pilotCapacity: "تست نمونه اولیه کنار متخصصان کیفیت",
    targetStartups: ["فرمولاسیون نوین", "حسگر ایمنی غذا"],
    assetSlot: "ecosystem-factory",
  },
  {
    id: "cold-chain-fleet",
    layer: "لجستیک و زنجیره سرد",
    title: "ناوگان توزیع و یخچال‌دار",
    metric: "+۲۵۰ ناوگان",
    summary: "حمل‌ونقل سراسری آماده مسیریابی و پایش دما.",
    pilotCapacity: "پایلوت میدانی روی ۵۰ تا ۲۵۰ خودرو",
    targetStartups: ["مسیریابی VRP", "IoT زنجیره سرد"],
    relatedChallengeSlug: "fleet-routing",
    assetSlot: "challenge-fleet",
  },
  {
    id: "regional-warehouses",
    layer: "لجستیک و زنجیره سرد",
    title: "سردخانه‌ها و انبارهای منطقه‌ای",
    metric: "+۵۰ مرکز",
    summary: "زیرساخت نگهداری کالاهای پرتقاضا و حساس به دما.",
    pilotCapacity: "پایلوت WMS، FEFO و پیش‌بینی تقاضا در ۲ انبار",
    targetStartups: ["انبارداری هوشمند", "AI تقاضا"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "challenge-inventory",
  },
  {
    id: "b2b-retail-network",
    layer: "توزیع مویرگی و خرده‌فروشی",
    title: "شبکه پخش و فروشگاه‌های همکار",
    metric: "هزاران فروشگاه",
    summary: "اتصال مستقیم به سوپرمارکت‌ها و عاملان فروش.",
    pilotCapacity: "آزمون کمپین B2B در ۵۰۰+ فروشگاه",
    targetStartups: ["RetailTech", "وفادارسازی B2B"],
    relatedChallengeSlug: "retail-loyalty",
    assetSlot: "thesis-retail",
  },
  {
    id: "innovation-hub-data",
    layer: "فناوری، داده و مرکز نوآوری",
    title: "مرکز نوآوری و سرمایه هوشمند",
    metric: "۳ تا ۲۰ میلیارد",
    summary: "فضای کار، منتورینگ مدیران و سرمایه بذری.",
    pilotCapacity: "استقرار تیم و اتصال مستقیم به مدیران عملیات",
    targetStartups: ["AI و داده", "Pre-Seed & Seed"],
    assetSlot: "value-add-hub-space",
  },
];

export const SCALE_PATH_STEPS = [
  { step: "۱", title: "پایلوت در یک واحد", desc: "اجرای سریع در ۱ کارخانه یا ۲ انبار ظرف ۸ تا ۱۲ هفته." },
  { step: "۲", title: "تایید ROI و قرارداد", desc: "سنجش اثر مالی و عقد قرارداد تجاری رسمی." },
  { step: "۳", title: "مقیاس سراسری", desc: "گسترش به +۵۰ شعبه و کل صنعت FMCG کشور." },
];
