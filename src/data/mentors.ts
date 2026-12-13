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
    name: "کارگروه عملیات تولید و صنایع غذایی",
    role: "منتورینگ تخصصی FoodTech و خطوط تولید",
    domain: "تولید و صنایع غذایی",
    experience: "متکی بر تجربه ۷ مجتمع کارخانه‌ای هلدینگ",
    topics: ["مقیاس‌دهی فرمولاسیون", "استانداردهای کنترل کیفیت (QC)", "کاهش ضایعات خط تولید"],
    assetSlot: "mentor-food-ops",
  },
  {
    id: "m-cold-chain",
    name: "کارگروه لجستیک و زنجیره سرد",
    role: "منتورینگ ناوگان و انبارداری هوشمند",
    domain: "لجستیک و زنجیره سرد",
    experience: "متکی بر شبکه پخش سراسری (+۸۰ شعبه)",
    topics: ["مسیریابی پویا (VRP)", "پایش دمای محموله", "مدیریت موجودی انبار"],
    assetSlot: "team-ecosystem-lead",
  },
  {
    id: "m-b2b-sales",
    name: "کارگروه پخش مویرگی، هایمارت و B2B",
    role: "منتورینگ شبکه خرده‌فروشی و Go-to-Market",
    domain: "پخش و فروش B2B",
    experience: "هم‌افزایی با هایمارت (سلام بازار) و واحد فروش",
    topics: ["ورود به شبکه خرده‌فروشی", "مدل فروش B2B و هورکا", "وفادارسازی مشتریان"],
    assetSlot: "team-investment-lead",
  },
  {
    id: "m-ai-data",
    name: "کارگروه هوش مصنوعی صنعتی و IT",
    role: "منتورینگ فنی AI، داده و یکپارچه‌سازی",
    domain: "فناوری و هوش مصنوعی",
    experience: "هم‌افزایی با واحد فناوری اطلاعات هلدینگ",
    topics: ["پیش‌بینی تقاضا", "بینایی ماشین و QC هوشمند", "نگهداری پیشگویانه"],
    assetSlot: "mentor-ai-data",
  },
  {
    id: "m-finance-vc",
    name: "کارگروه مالی، ارزش‌گذاری و DD",
    role: "منتورینگ ساختاردهی مالی و جذب سرمایه",
    domain: "مالی و سرمایه‌گذاری",
    experience: "همراهی تیم Nature Ventures و ستاد مالی",
    topics: ["مدل مالی و Unit Economics", "آماده‌سازی Pitch Deck", "ارزیابی مستقل DD"],
    assetSlot: "team-investment-lead",
  },
  {
    id: "m-advisory",
    name: "کارگروه دانش‌بنیان و تسهیلات",
    role: "منتورینگ Nature Advisory و گرنت‌ها",
    domain: "دانش‌بنیان و تسهیلات",
    experience: "با هدایت تیم Nature Advisory",
    topics: ["اخذ تاییدیه دانش‌بنیان", "جذب تسهیلات صندوق نوآوری", "همکاری با پارک‌های علم و فناوری"],
    assetSlot: "team-ecosystem-lead",
  },
];
