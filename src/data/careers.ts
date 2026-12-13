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
    id: "nh-finance-dd",
    title: "کارشناس ارشد مالی، تحلیل سرمایه‌گذاری و قراردادها",
    company: "Nature Hub (اولویت ۱ · ستادی)",
    department: "مالی، ارزش‌گذاری و DD",
    location: "تهران",
    type: "جذب فوری (P1)",
    summary: "ارزش‌گذاری استارتاپ‌ها، Due Diligence مالی/حقوقی و تنظیم Term Sheet زیر نظر مدیرعامل.",
    skills: ["ارزش‌گذاری", "Due Diligence", "تنظیم Term Sheet"],
  },
  {
    id: "nh-dealflow",
    title: "متخصص جذب و شبکه‌سازی اکوسیستم (Deal Flow Manager)",
    company: "Nature Hub (اولویت ۲ · فوری)",
    department: "Nature Ventures",
    location: "تهران",
    type: "جذب فوری (P1)",
    summary: "تأمین قیف مستمر +۵۰ طرح استارتاپی در سال و تعامل با صندوق‌ها، شتابدهنده‌ها و دانشگاه‌ها.",
    skills: ["Deal Flow", "شبکه‌سازی اکوسیستم", "غربالگری طرح"],
  },
  {
    id: "nh-lab-manager",
    title: "مدیر شتابدهنده و پورتفولیو (Nature Lab)",
    company: "Nature Hub (اولویت ۳)",
    department: "Nature Lab",
    location: "تهران",
    type: "تمام‌وقت (P2)",
    summary: "راه‌اندازی چرخه نخست شتابدهی (۶ تا ۱۰ تیم)، تست MVP و مدیریت سبد تیم‌های اولیه.",
    skills: ["مدیریت شتابدهنده", "تست MVP", "مدیریت پورتفولیو"],
  },
  {
    id: "nh-corporate-liaison",
    title: "رابط کسب‌وکار و فناوری هلدینگ (Corporate Liaison)",
    company: "Nature Hub (اولویت ۴)",
    department: "عملیات و هلدینگ",
    location: "تهران",
    type: "تمام‌وقت (P2)",
    summary: "اتصال عملیاتی استارتاپ‌ها به ۷ مجتمع کارخانه‌ای، معاونت فنی/تولید و +۸۰ شعبه پخش.",
    skills: ["نوآوری باز", "مدیریت پایلوت", "ارتباط با کارخانه‌ها"],
  },
  {
    id: "nh-future-arms",
    title: "تیم‌های واحدهای توسعه آتی (Studio · Academy · Coworking · Venture Client)",
    company: "Nature Hub (اولویت ۵)",
    department: "توسعه آتی",
    location: "تهران",
    type: "توسعه آتی",
    summary: "تکمیل ساختار ۴ واحد آتی Nature Hub پس از تثبیت عملیات Nature Ventures و Nature Lab.",
    skills: ["Venture Building", "آموزش کارآفرینی", "مدیریت فضای کار"],
  },
];
