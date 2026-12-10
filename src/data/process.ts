export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "۰۱",
    title: "ثبت طرح",
    duration: "روز اول",
    summary: "تکمیل فرم آنلاین و ارسال Pitch Deck.",
    deliverable: "کد پیگیری فوری",
  },
  {
    step: "۰۲",
    title: "غربالگری اولیه",
    duration: "۵ تا ۷ روز",
    summary: "بررسی تطابق حوزه و ظرفیت هم‌افزایی.",
    deliverable: "بازخورد شفاف",
  },
  {
    step: "۰۳",
    title: "جلسه ارزیابی",
    duration: "هفته دوم",
    summary: "گفت‌وگو درباره محصول، تیم و مدل همکاری.",
    deliverable: "جمع‌بندی فنی و تجاری",
  },
  {
    step: "۰۴",
    title: "پایلوت و قرارداد",
    duration: "هفته چهارم",
    summary: "تست در محیط واقعی و تصمیم‌گیری نهایی.",
    deliverable: "سرمایه‌گذاری یا پایلوت",
  },
];
