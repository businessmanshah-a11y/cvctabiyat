export type EventStatus = "upcoming" | "past";

export interface TabiatEvent {
  slug: string;
  status: EventStatus;
  type: string;
  title: string;
  date: string;
  time: string;
  location: string;
  capacity: string;
  summary: string;
  agenda: string[];
  speakers: { role: string; topic: string }[];
  assetSlot: string;
}

export const TABIAT_EVENTS: TabiatEvent[] = [
  {
    slug: "pilot-season-demo-day",
    status: "upcoming",
    type: "Demo Day · به‌زودی",
    title: "دمو دی دوره نخست Nature Lab و Nature Ventures",
    date: "تاریخ به‌زودی اعلام می‌شود",
    time: "در حال برنامه‌ریزی",
    location: "مرکز نوآوری Nature Hub — تهران",
    capacity: "دعوت از مدیران هلدینگ و سرمایه‌گذاران",
    summary: "ارائه نتایج نخستین دوره پذیرش استارتاپ‌ها در حضور هیئت‌مدیره هلدینگ طبیعت و سرمایه‌گذاران همکار.",
    agenda: [
      "پذیرش و شبکه‌سازی بنیان‌گذاران و مدیران واحدها",
      "ارائه تیم‌های منتخب دوره نخست Nature Lab",
      "جلسات هم‌افزایی و بررسی همکاری با واحدهای هلدینگ",
    ],
    speakers: [
      { role: "مدیرعامل و تیم اجرایی Nature Hub", topic: "گزارش عملکرد دوره نخست" },
      { role: "واحد سرمایه‌گذاری Nature Ventures", topic: "محورهای سرمایه‌گذاری فصل بعدی" },
    ],
    assetSlot: "event-demo-day",
  },
  {
    slug: "cold-chain-rd-summit",
    status: "upcoming",
    type: "نشست تخصصی · به‌زودی",
    title: "نشست هم‌افزایی مدیران ۷ کارخانه و استارتاپ‌های FoodTech",
    date: "تاریخ به‌زودی اعلام می‌شود",
    time: "در حال برنامه‌ریزی",
    location: "دفتر مرکزی هلدینگ طبیعت (حضوری / آنلاین)",
    capacity: "پیش‌ثبت‌نام باز است",
    summary: "رونمایی از چالش‌های اولویت‌دار خطوط تولید، کنترل کیفیت، بسته‌بندی پایدار و زنجیره سرد.",
    agenda: [
      "تشریح نیازهای فناورانه ۷ مجتمع کارخانه‌ای",
      "معرفی مسیر Venture Client و پایلوت میدانی",
      "پرسش‌وپاسخ مستقیم استارتاپ‌ها با مدیران فنی",
    ],
    speakers: [
      { role: "معاونت فنی، تولید و کنترل کیفیت", topic: "اولویت‌های فناورانه کارخانه‌ها" },
      { role: "واحد مشاوره Nature Advisory", topic: "فرصت‌های دانش‌بنیان و تسهیلات" },
    ],
    assetSlot: "challenge-fleet",
  },
  {
    slug: "distribution-ai-hackathon",
    status: "upcoming",
    type: "هکاتون · به‌زودی",
    title: "هکاتون هوشمندسازی پخش و لجستیک با هوش مصنوعی",
    date: "تاریخ به‌زودی اعلام می‌شود",
    time: "در حال برنامه‌ریزی",
    location: "مرکز نوآوری Nature Hub",
    capacity: "پیش‌ثبت‌نام تیم‌های فنی",
    summary: "رویداد حل مسئله برای تیم‌های علم داده و هوش مصنوعی در حوزه پیش‌بینی تقاضا و مسیریابی شبکه پخش.",
    agenda: [
      "معرفی چالش‌های واقعی زنجیره تامین و پخش مویرگی",
      "منتورینگ تخصصی تیم‌ها و داوری نهایی برای ورود به Nature Lab",
    ],
    speakers: [
      { role: "واحد فناوری اطلاعات و داده هلدینگ", topic: "مسائل کلیدی تحلیل داده در FMCG" },
    ],
    assetSlot: "thesis-ai",
  },
];
