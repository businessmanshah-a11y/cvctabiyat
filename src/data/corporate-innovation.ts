export interface MaturityLevel {
  level: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface IntrapreneurStep {
  step: string;
  title: string;
  desc: string;
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  { level: "سطح ۰۱", title: "کشف مسئله", summary: "شناسایی گلوگاه‌های تولید، انبار و فروش توسط همکاران.", deliverable: "بانک مسائل واحدها" },
  { level: "سطح ۰۲", title: "پایلوت چابک", summary: "آزمون سریع ایده در یک خط تولید یا شعبه منتخب.", deliverable: "گزارش اعتبارسنجی" },
  { level: "سطح ۰۳", title: "استقرار سازمانی", summary: "تبدیل پایلوت موفق به فرآیند استاندارد شرکت زیرمجموعه.", deliverable: "افزایش بهره‌وری" },
  { level: "سطح ۰۴", title: "تجاری‌سازی / Spin-off", summary: "تبدیل راهکار داخلی به محصول مستقل برای کل صنعت.", deliverable: "سهم تیم ایده‌پرداز" },
];

export const INTRAPRENEUR_STEPS: IntrapreneurStep[] = [
  { step: "۰۱", title: "ثبت ایده همکاران", desc: "ارسال ایده بهبود فرآیند یا محصول جدید توسط کارکنان هلدینگ." },
  { step: "۰۲", title: "داوری و منتورینگ", desc: "بررسی ظرف ۱۰ روز و همراهی منتورهای فنی و مالی." },
  { step: "۰۳", title: "بودجه پایلوت داخلی", desc: "تخصیص زمان کاری و بودجه آزمایشی برای ساخت نمونه اولیه." },
  { step: "۰۴", title: "پاداش یا Spin-off", desc: "پاداش نقدی، مشارکت در منافع یا هم‌بنیان‌گذاری." },
];

export const INTRAPRENEUR_BENEFITS = [
  { title: "پاداش نقدی و مشارکت در منافع", desc: "متناسب با صرفه‌جویی یا درآمدزایی واقعی پروژه." },
  { title: "زمان کاری اختصاصی", desc: "اختصاص ساعات کاری برای پیشبرد ایده با هماهنگی واحد." },
  { title: "حمایت مالکیت فکری", desc: "ثبت ایده و اختراع به نام همکار و هلدینگ." },
  { title: "مسیر هم‌بنیان‌گذاری", desc: "فرصت رهبری پروژه در استارتاپ استودیو Nature Hub." },
];

export const HOLDING_UNITS = [
  "کارخانه‌ها و خطوط تولید",
  "لجستیک، انبار و زنجیره سرد",
  "پخش سراسری و فروش B2B",
  "بازاریابی و تجارت الکترونیک",
  "فناوری اطلاعات و داده",
  "مالی، منابع انسانی و ستاد",
];
