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
  { title: "Nature Lab (سهم ۵ تا ۱۵٪)", desc: "شتابدهی تیم‌های اولیه، تست MVP و ورود به قیف Nature Ventures." },
  { title: "Nature Studio (سهم ۵۱ تا ۸۰٪)", desc: "خلق کسب‌وکار از صفر در شکاف‌های استراتژیک صنعت غذا و پخش." },
  { title: "Venture Client (مشتری جسور)", desc: "پایلوت سریع و خرید محصول از استارتاپ‌های بالغ بدون الزام به سهامداری." },
  { title: "Nature Advisory (دانش‌بنیان)", desc: "اخذ تاییدیه دانش‌بنیان و تسهیلات صندوق نوآوری برای تیم‌ها." },
];

export const STUDIO_STEPS: StudioStep[] = [
  { step: "۰۱", title: "کشف مسئله در ۷ کارخانه", duration: "فاز کشف", desc: "انتخاب گلوگاه واقعی تولید و پخش و جذب هم‌بنیان‌گذار (EIR).", outcome: "تایید بوم مسئله" },
  { step: "۰۲", title: "اعتبارسنجی و تست MVP", duration: "فاز MVP", desc: "آزمون سریع نمونه اولیه در کارخانه‌ها، +۸۰ شعبه و هایمارت.", outcome: "MVP تاییدشده" },
  { step: "۰۳", title: "پایلوت تجاری و قرارداد", duration: "فاز پایلوت", desc: "سنجش دقیق KPI و عقد اولین قرارداد تجاری با هلدینگ.", outcome: "درآمد اولیه" },
  { step: "۰۴", title: "تزریق سرمایه و مقیاس", duration: "فاز مقیاس", desc: "ورود به Nature Ventures و جذب تسهیلات از طریق Nature Advisory.", outcome: "مقیاس کشوری" },
];

export const STUDIO_TRACKS: StudioTrack[] = [
  {
    id: "foodtech-r-d",
    title: "FoodTech و AgriTech",
    enTitle: "FoodTech & AgriTech",
    desc: "فرآوری غذا، کشاورزی قراردادی، بسته‌بندی پایدار و کاهش ضایعات.",
    highlights: ["۷ کارخانه (آمل، ساوه، شیراز...)", "آزمایشگاه کنترل کیفیت"],
    assetSlot: "studio-foodtech-lab",
  },
  {
    id: "cold-chain-logistics",
    title: "لجستیک و پخش هوشمند",
    enTitle: "Smart Logistics",
    desc: "مسیریابی ناوگان، IoT انبار و کاهش هزینه توزیع مویرگی.",
    highlights: ["+۸۰ شعبه پخش سراسری", "بستر تست واقعی ناوگان"],
    assetSlot: "thesis-logistics",
  },
  {
    id: "ai-retail-b2b",
    title: "RetailTech، هورکا و AI",
    enTitle: "RetailTech & Industrial AI",
    desc: "فروش B2B، نگهداری پیشگویانه خطوط تولید و فین‌تک تامین.",
    highlights: ["برند هایمارت (سلام بازار)", "واحد IT و اعتبارسنجی"],
    assetSlot: "studio-co-creation",
  },
];
