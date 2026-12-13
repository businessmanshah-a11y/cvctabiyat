export interface GovernanceLevel {
  level: string;
  title: string;
  authority: string;
  scope: string;
}

export interface EvaluationCriterion {
  title: string;
  weight: string;
  desc: string;
}

export const GOVERNANCE_LEVELS: GovernanceLevel[] = [
  {
    level: "سطح ۱",
    title: "غربالگری، مشاوره و پایلوت",
    authority: "اختیار مدیرعامل (مرتضی دانش) با پیشنهاد علی خلیلی و مهدی نظری",
    scope: "ورود به ارزیابی، امضای NDA، قراردادهای مشاوره Nature Advisory و پایلوت اولیه.",
  },
  {
    level: "سطح ۲",
    title: "سرمایه‌گذاری‌های بذری و Nature Lab",
    authority: "کمیته سرمایه‌گذاری (مدیرعامل، سرپرست CVC و نماینده مالی/فنی)",
    scope: "تصویب سرمایه‌گذاری‌های بذری و شتابدهی (سهم ۵ تا ۱۵٪) پس از گزارش مستقل DD.",
  },
  {
    level: "سطح ۳",
    title: "معاملات رشد Nature Ventures و M&A",
    authority: "هیئت‌مدیره Nature Hub (مهندس مختاریانی، مرتضی دانش، دکتر محمود مختاریانی، مسعود فارسی)",
    scope: "تصویب نهایی تیکت‌های بزرگ سرمایه‌گذاری رشد، ادغام و تملیک استراتژیک.",
  },
];

export const EVALUATION_CRITERIA: EvaluationCriterion[] = [
  { title: "هم‌افزایی با زنجیره ارزش طبیعت", weight: "معیار کلیدی", desc: "ارتباط مستقیم با ۷ کارخانه، +۸۰ شعبه پخش یا هایمارت." },
  { title: "توانمندی تیم بنیان‌گذار", weight: "معیار اصلی", desc: "تجربه اجرایی و ترکیب متوازن فنی و تجاری." },
  { title: "قابلیت پایلوت در هلدینگ", weight: "معیار اصلی", desc: "امکان اعتبارسنجی عملیاتی در واحدهای هلدینگ." },
  { title: "مقیاس‌پذیری بازار", weight: "معیار رشد", desc: "پتانسیل فروش به کل صنعت FMCG و صادرات." },
  { title: "مزیت فناورانه و DD مستقل", weight: "الزام حاکمیتی", desc: "تایید فنی، حقوقی و ارزش‌گذاری واحد مالی ستادی." },
];

export const COMMITTEE_SLA = [
  { label: "غربالگری اولیه دبیرخانه", value: "بررسی مستمر توسط تیم Deal Flow" },
  { label: "ارزیابی هم‌افزایی و DD", value: "توسط تیم CVC و ستاد مالی" },
  { label: "اصل استقلال ارزیابی", value: "الزام گزارش مستقل DD پیش از تصویب" },
];
