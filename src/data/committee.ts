export interface CommitteeMember {
  id: string;
  roleTitle: string;
  department: string;
  evaluationFocus: string;
  bio: string;
  assetSlot: string;
}

export interface EvaluationCriterion {
  title: string;
  weight: string;
  desc: string;
}

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: "chair-innovation",
    roleTitle: "رئیس کمیته پذیرش و راهبر نوآوری",
    department: "مرکز نوآوری طبیعت‌لب",
    evaluationFocus: "تناسب استراتژیک و قابلیت اجرای پایلوت",
    bio: "مسئول هم‌راستاسازی طرح‌های استارتاپی با اولویت‌های استراتژیک هلدینگ و تخصیص واحد میزبان پایلوت.",
    assetSlot: "team-innovation-lead",
  },
  {
    id: "head-investment",
    roleTitle: "عضو کمیته سرمایه‌گذاری و ارزش‌گذاری",
    department: "مدیریت سرمایه‌گذاری CVC",
    evaluationFocus: "مدل کسب‌وکار، ساختار مالی و بازگشت سرمایه",
    bio: "ارزیابی اقتصاد واحد (Unit Economics)، شرایط قرارداد سرمایه‌گذاری (Term Sheet) و مسیر جذب سرمایه آتی.",
    assetSlot: "team-investment-lead",
  },
  {
    id: "lead-operations",
    roleTitle: "نماینده عملیات زنجیره تامین و اکوسیستم",
    department: "عملیات توزیع و لجستیک هلدینگ",
    evaluationFocus: "امکان‌سنجی فنی، یکپارچه‌سازی و مقیاس‌پذیری",
    bio: "بررسی عملیاتی راهکار در بستر واقعی انبارها، ناوگان و شعب و تعریف KPIهای دقیق فاز پایلوت.",
    assetSlot: "team-ecosystem-lead",
  },
];

export const EVALUATION_CRITERIA: EvaluationCriterion[] = [
  {
    title: "تناسب و هم‌افزایی با زنجیره ارزش طبیعت",
    weight: "۳۰٪",
    desc: "میزان ارتباط مستقیم راهکار با تولید غذا، زنجیره سرد، لجستیک، انبارداری یا شبکه خرده‌فروشی.",
  },
  {
    title: "توانمندی و تعهد تیم بنیان‌گذار",
    weight: "۲۵٪",
    desc: "تجربه اجرایی، ترکیب متوازن فنی و تجاری، و سرعت یادگیری تیم در مواجهه با مسائل واقعی.",
  },
  {
    title: "قابلیت اجرای سریع پایلوت (Time-to-Pilot)",
    weight: "۲۰٪",
    desc: "امکان تست محصول در محیط عملیاتی هلدینگ ظرف ۸ تا ۱۲ هفته با شاخص‌های سنجش شفاف.",
  },
  {
    title: "اندازه بازار و پتانسیل مقیاس‌پذیری",
    weight: "۱۵٪",
    desc: "توانایی فروش محصول به کل صنعت FMCG و توزیع کشور (و بازارهای صادراتی) فراتر از هلدینگ طبیعت.",
  },
  {
    title: "مزیت فناورانه و دفاع‌پذیری",
    weight: "۱۰٪",
    desc: "عمق فناوری، مالکیت فکری، داده اختصاصی یا مانع ورود رقبا.",
  },
];

export const COMMITTEE_SLA = [
  { label: "غربالگری اولیه دبیرخانه", value: "۵ تا ۷ روز کاری" },
  { label: "جلسه فنی با واحد عملیات", value: "هفته دوم" },
  { label: "ارائه در کمیته پذیرش و اعلام نتیجه", value: "حداکثر ۳۰ روز از ثبت طرح" },
];
