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
    roleTitle: "رئیس کمیته پذیرش و نوآوری",
    department: "مرکز نوآوری طبیعت‌لب",
    evaluationFocus: "تناسب استراتژیک و پایلوت",
    bio: "هم‌راستاسازی طرح‌ها با اولویت‌های هلدینگ و تخصیص واحد میزبان.",
    assetSlot: "team-innovation-lead",
  },
  {
    id: "head-investment",
    roleTitle: "عضو کمیته سرمایه‌گذاری",
    department: "مدیریت سرمایه‌گذاری CVC",
    evaluationFocus: "مدل مالی و ارزش‌گذاری",
    bio: "ارزیابی اقتصاد واحد، Term Sheet و مسیر جذب سرمایه آتی.",
    assetSlot: "team-investment-lead",
  },
  {
    id: "lead-operations",
    roleTitle: "نماینده عملیات و لجستیک",
    department: "عملیات زنجیره تامین",
    evaluationFocus: "امکان‌سنجی فنی و KPI",
    bio: "بررسی استقرار در انبارها و ناوگان و تعریف معیار موفقیت پایلوت.",
    assetSlot: "team-ecosystem-lead",
  },
];

export const EVALUATION_CRITERIA: EvaluationCriterion[] = [
  { title: "هم‌افزایی با زنجیره ارزش طبیعت", weight: "۳۰٪", desc: "ارتباط مستقیم با تولید غذا، زنجیره سرد یا توزیع." },
  { title: "توانمندی تیم بنیان‌گذار", weight: "۲۵٪", desc: "تجربه اجرایی و ترکیب متوازن فنی و تجاری." },
  { title: "سرعت اجرای پایلوت", weight: "۲۰٪", desc: "امکان تست عملیاتی ظرف ۸ تا ۱۲ هفته." },
  { title: "مقیاس‌پذیری بازار", weight: "۱۵٪", desc: "پتانسیل فروش به کل صنعت FMCG کشور." },
  { title: "مزیت فناورانه", weight: "۱۰٪", desc: "عمق فناوری، داده اختصاصی و دفاع‌پذیری." },
];

export const COMMITTEE_SLA = [
  { label: "غربالگری اولیه", value: "۵ تا ۷ روز کاری" },
  { label: "جلسه فنی عملیات", value: "هفته دوم" },
  { label: "نتیجه کمیته پذیرش", value: "حداکثر ۳۰ روز" },
];
