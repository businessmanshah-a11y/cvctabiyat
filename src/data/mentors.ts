export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  domain: string;
  experience: string;
  topics: string[];
  assetSlot: string;
}

export const MENTORS: MentorProfile[] = [
  {
    id: "m-food-ops",
    name: "راهبر عملیات تولید و صنایع غذایی",
    role: "منتور ارشد FoodTech و خطوط تولید",
    domain: "تولید و صنایع غذایی",
    experience: "+۱۵ سال تجربه مدیریت کارخانه و کنترل کیفیت",
    topics: ["مقیاس‌دهی فرمولاسیون", "استانداردهای بهداشتی", "کاهش ضایعات خط تولید"],
    assetSlot: "mentor-food-ops",
  },
  {
    id: "m-cold-chain",
    name: "راهبر لجستیک و زنجیره سرد",
    role: "منتور ناوگان و انبارداری هوشمند",
    domain: "لجستیک و زنجیره سرد",
    experience: "+۱۲ سال تجربه مدیریت ناوگان سراسری",
    topics: ["مسیریابی VRP", "پایش دمای محموله", "مدیریت موجودی FEFO"],
    assetSlot: "team-ecosystem-lead",
  },
  {
    id: "m-b2b-sales",
    name: "راهبر پخش مویرگی و فروش B2B",
    role: "منتور شبکه خرده‌فروشی و Go-to-Market",
    domain: "پخش و فروش B2B",
    experience: "+۱۴ سال تجربه توسعه شبکه فروش FMCG",
    topics: ["ورود به فروشگاه‌های زنجیره‌ای", "مدل قیمت‌گذاری B2B", "وفادارسازی عاملان"],
    assetSlot: "team-investment-lead",
  },
  {
    id: "m-ai-data",
    name: "راهبر هوش مصنوعی و معماری داده",
    role: "منتور فنی AI و یکپارچه‌سازی ERP",
    domain: "فناوری و هوش مصنوعی",
    experience: "+۱۰ سال تجربه سیستم‌های داده مقیاس‌بالا",
    topics: ["پیش‌بینی تقاضا", "بینایی ماشین صنعتی", "معماری API سازمانی"],
    assetSlot: "mentor-ai-data",
  },
  {
    id: "m-finance-vc",
    name: "راهبر مالی، ارزش‌گذاری و جذب سرمایه",
    role: "منتور ساختاردهی مالی و Term Sheet",
    domain: "مالی و سرمایه‌گذاری",
    experience: "+۱۱ سال تجربه در صندوق‌های CVC و VC",
    topics: ["مدل مالی و Unit Economics", "آماده‌سازی Pitch Deck", "ارزش‌گذاری Pre-Seed/Seed"],
    assetSlot: "team-investment-lead",
  },
  {
    id: "m-brand-growth",
    name: "راهبر برندینگ و توسعه بازار",
    role: "منتور بازاریابی تجاری و رشد محصول",
    domain: "توسعه بازار و برند",
    experience: "+۱۳ سال تجربه مدیریت برندهای FMCG",
    topics: ["جایگاه‌یابی محصول", "بازاریابی B2B2C", "طراحی کمپین پایلوت"],
    assetSlot: "team-ecosystem-lead",
  },
];
