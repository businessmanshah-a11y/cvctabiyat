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
    title: "جذب و غربالگری اولیه",
    duration: "هدف: +۵۰ طرح/سال",
    summary: "دریافت طرح از پرتال رسمی Nature Hub، رویدادها و ارجاع واحدهای هلدینگ.",
    deliverable: "کد پیگیری و غربالگری اولیه",
  },
  {
    step: "۰۲",
    title: "ارزیابی هم‌افزایی و مسیر",
    duration: "توسط سرپرست CVC",
    summary: "تعیین مسیر طرح توسط علی خلیلی: ورود به Nature Ventures (رشد)، Nature Lab (MVP) یا پایلوت.",
    deliverable: "انتخاب مسیر همکاری",
  },
  {
    step: "۰۳",
    title: "ارزیابی موشکافانه (DD)",
    duration: "ستاد مالی و فنی",
    summary: "ارزش‌گذاری و بررسی مستقل مالی، حقوقی و فنی با مشارکت کارشناسان تولید هلدینگ.",
    deliverable: "گزارش مستقل Due Diligence",
  },
  {
    step: "۰۴",
    title: "کمیته سرمایه‌گذاری و Term Sheet",
    duration: "سطح ۲ یا هیئت‌مدیره",
    summary: "دفاع از طرح در کمیته سرمایه‌گذاری / هیئت‌مدیره Nature Hub و امضای قرارداد.",
    deliverable: "امضای Term Sheet و تزریق سرمایه",
  },
  {
    step: "۰۵",
    title: "پایلوت، مقیاس و تسهیلات",
    duration: "بلندمدت",
    summary: "اتصال به ۷ کارخانه و +۸۰ شعبه پخش، و جذب تسهیلات دانش‌بنیان از طریق Nature Advisory.",
    deliverable: "مقیاس‌دهی کشوری و خروج",
  },
];
