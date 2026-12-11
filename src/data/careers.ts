export interface CareerOpening {
  id: string;
  title: string;
  company: string;
  startupSlug?: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  skills: string[];
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "tl-investment-analyst",
    title: "کارشناس ارشد تحلیل سرمایه‌گذاری (CVC)",
    company: "طبیعت‌لب (مرکز نوآوری)",
    department: "سرمایه‌گذاری",
    location: "تهران — کوی ارم",
    type: "تمام‌وقت",
    summary: "ارزیابی مالی استارتاپ‌ها، مدل‌سازی ارزش‌گذاری و تهیه گزارش‌های کمیته پذیرش.",
    skills: ["مدل‌سازی مالی", "ارزش‌گذاری استارتاپ", "تحلیل بازار FMCG"],
  },
  {
    id: "tl-ecosystem-manager",
    title: "مدیر ارتباط با استارتاپ‌ها و پایلوت",
    company: "طبیعت‌لب (مرکز نوآوری)",
    department: "اکوسیستم و پایلوت",
    location: "تهران — کوی ارم",
    type: "تمام‌وقت",
    summary: "هماهنگی میان تیم‌های استارتاپی و واحدهای عملیاتی هلدینگ برای اجرای موفق پایلوت ۹۰ روزه.",
    skills: ["مدیریت پروژه چابک", "شبکه‌سازی اکوسیستم", "تعریف KPI"],
  },
  {
    id: "ry-iot-engineer",
    title: "مهندس سخت‌افزار و IoT (زنجیره سرد)",
    company: "ردیاب‌یار (پورتفولیو)",
    startupSlug: "radyab-yar",
    department: "فنی و مهندسی",
    location: "تهران — هیبریدی",
    type: "تمام‌وقت",
    summary: "توسعه و کالیبراسیون حسگرهای دمایی ناوگان و بهینه‌سازی مصرف باتری در مسیرهای بین‌شهری.",
    skills: ["Embedded C/C++", "MQTT / LoRa", "سخت‌افزار IoT"],
  },
  {
    id: "ap-data-scientist",
    title: "دانشمند داده و پیش‌بینی تقاضا",
    company: "انبارپالس (پورتفولیو)",
    startupSlug: "anbar-pulse",
    department: "هوش مصنوعی و داده",
    location: "تهران — هیبریدی",
    type: "تمام‌وقت",
    summary: "طراحی مدل‌های سری زمانی برای پیش‌بینی فروش شعب و بهینه‌سازی نقطه سفارش انبارها.",
    skills: ["Python", "Time-Series ML", "SQL / Spark"],
  },
  {
    id: "sn-frontend-lead",
    title: "توسعه‌دهنده ارشد فرانت‌اند (React / Next.js)",
    company: "سفارش‌نت (پورتفولیو)",
    startupSlug: "sefaresh-net",
    department: "فنی و مهندسی",
    location: "تهران — دورکار/هیبریدی",
    type: "تمام‌وقت",
    summary: "توسعه پنل سریع سفارش‌گیری فروشگاه‌ها و بهبود تجربه کاربری موبایل در شبکه B2B.",
    skills: ["React / Next.js", "TypeScript", "PWA"],
  },
];
