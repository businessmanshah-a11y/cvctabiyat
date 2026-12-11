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
    title: "تحلیل‌گر ارشد سرمایه‌گذاری (CVC)",
    company: "طبیعت‌لب",
    department: "سرمایه‌گذاری",
    location: "تهران",
    type: "تمام‌وقت",
    summary: "ارزش‌گذاری استارتاپ‌ها و تهیه گزارش کمیته پذیرش.",
    skills: ["مدل‌سازی مالی", "ارزش‌گذاری"],
  },
  {
    id: "tl-ecosystem-manager",
    title: "مدیر پایلوت و ارتباط با استارتاپ‌ها",
    company: "طبیعت‌لب",
    department: "اکوسیستم",
    location: "تهران",
    type: "تمام‌وقت",
    summary: "هماهنگی اجرای پایلوت ۹۰ روزه میان استارتاپ‌ها و واحدهای هلدینگ.",
    skills: ["مدیریت پروژه", "KPI پایلوت"],
  },
  {
    id: "ry-iot-engineer",
    title: "مهندس سخت‌افزار و IoT",
    company: "ردیاب‌یار (پورتفولیو)",
    startupSlug: "radyab-yar",
    department: "فنی",
    location: "تهران — هیبریدی",
    type: "تمام‌وقت",
    summary: "توسعه حسگرهای دمایی ناوگان یخچال‌دار بین‌شهری.",
    skills: ["Embedded C++", "MQTT / LoRa"],
  },
  {
    id: "ap-data-scientist",
    title: "دانشمند داده و پیش‌بینی تقاضا",
    company: "انبارپالس (پورتفولیو)",
    startupSlug: "anbar-pulse",
    department: "هوش مصنوعی",
    location: "تهران — هیبریدی",
    type: "تمام‌وقت",
    summary: "طراحی مدل‌های سری زمانی برای بهینه‌سازی موجودی انبارها.",
    skills: ["Python", "Time-Series ML"],
  },
  {
    id: "sn-frontend-lead",
    title: "توسعه‌دهنده ارشد React / Next.js",
    company: "سفارش‌نت (پورتفولیو)",
    startupSlug: "sefaresh-net",
    department: "فنی",
    location: "تهران — دورکار",
    type: "تمام‌وقت",
    summary: "توسعه اپلیکیشن سفارش‌گیری سریع شبکه فروشگاه‌های B2B.",
    skills: ["Next.js", "TypeScript"],
  },
];
