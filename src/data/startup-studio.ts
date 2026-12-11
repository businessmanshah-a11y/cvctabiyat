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
  { title: "اولین مشتری تضمینی", desc: "ساخت محصول روی نیاز واقعی کارخانه‌ها و پخش طبیعت." },
  { title: "تأمین سرمایه بذری", desc: "پوشش هزینه‌های فاز اعتبارسنجی برای تمرکز کامل تیم." },
  { title: "داده و زیرساخت واقعی", desc: "دسترسی به آزمایشگاه، فضای کار و منتورهای عملیاتی." },
  { title: "سهام‌داری منصفانه", desc: "استقلال حقوقی (Spin-off) پس از تایید بازار." },
];

export const STUDIO_STEPS: StudioStep[] = [
  { step: "۰۱", title: "کشف مسئله و جذب EIR", duration: "۳ تا ۴ هفته", desc: "انتخاب گلوگاه صنعتی و تشکیل تیم هسته.", outcome: "تایید بوم مسئله" },
  { step: "۰۲", title: "ساخت و تست MVP", duration: "۸ هفته", desc: "اعتبارسنجی سریع در شعب و خطوط تولید.", outcome: "MVP تاییدشده" },
  { step: "۰۳", title: "پایلوت تجاری", duration: "۱۲ هفته", desc: "اجرای قرارداد پایلوت و سنجش KPI.", outcome: "درآمد اولیه" },
  { step: "۰۴", title: "Spin-off و رشد", duration: "بلندمدت", desc: "ثبت شرکت مستقل و جذب سرمایه Seed.", outcome: "مقیاس سراسری" },
];

export const STUDIO_TRACKS: StudioTrack[] = [
  {
    id: "foodtech-r-d",
    title: "FoodTech و بسته‌بندی هوشمند",
    enTitle: "FoodTech & Packaging",
    desc: "فرمولاسیون نوین، بسته‌بندی پایدار و کاهش ضایعات تولید.",
    highlights: ["آزمایشگاه و خط پایلوت", "شبکه تامین مواد اولیه"],
    assetSlot: "studio-foodtech-lab",
  },
  {
    id: "cold-chain-logistics",
    title: "زنجیره سرد و پخش مویرگی",
    enTitle: "Cold-Chain & Fleet",
    desc: "پایش ناوگان، لجستیک هوشمند و انبارداری مدرن.",
    highlights: ["+۲۵۰ ناوگان فعال", "+۵۰ شعبه پخش"],
    assetSlot: "studio-co-creation",
  },
  {
    id: "ai-retail-b2b",
    title: "هوش مصنوعی و تجارت B2B",
    enTitle: "AI & Retail B2B",
    desc: "پیش‌بینی تقاضا و اتوماسیون سفارش‌گیری فروشگاه‌ها.",
    highlights: ["داده واقعی فروش", "شبکه فروشگاه‌های همکار"],
    assetSlot: "thesis-ai",
  },
];
