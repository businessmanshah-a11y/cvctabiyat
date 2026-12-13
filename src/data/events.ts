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
    type: "Demo Day",
    title: "دمو دی فصل پایلوت Nature Hub",
    date: "۲۵ اردیبهشت ۱۴۰۵",
    time: "۱۴ تا ۱۸",
    location: "مرکز نوآوری Nature Hub — تهران",
    capacity: "ظرفیت: ۱۲۰ نفر",
    summary: "ارائه نتایج پایلوت‌های ۹۰ روزه در حضور مدیران هلدینگ و سرمایه‌گذاران.",
    agenda: ["۱۴:۰۰ — پذیرش و شبکه‌سازی", "۱۵:۰۰ — ارائه ۵ تیم منتخب پایلوت", "۱۷:۰۰ — جلسات B2B با کمیته"],
    speakers: [
      { role: "مدیر برنامه نوآوری", topic: "گزارش اثرگذاری پایلوت‌ها" },
      { role: "مسئول سرمایه‌گذاری CVC", topic: "تز فصل جدید" },
    ],
    assetSlot: "event-demo-day",
  },
  {
    slug: "cold-chain-rd-summit",
    status: "upcoming",
    type: "نشست تخصصی",
    title: "نشست مدیران R&D و زنجیره سرد",
    date: "۱۸ خرداد ۱۴۰۵",
    time: "۹:۳۰ تا ۱۳",
    location: "دفتر مرکزی طبیعت (حضوری/آنلاین)",
    capacity: "ظرفیت: ۸۰ نفر",
    summary: "کاهش ضایعات دمایی و رونمایی از فراخوان‌های جدید واحد لجستیک.",
    agenda: ["۰۹:۳۰ — چالش‌های زنجیره سرد", "۱۰:۳۰ — تجربه پایلوت IoT ناوگان", "۱۱:۳۰ — رونمایی ریورس پیچ‌ها"],
    speakers: [
      { role: "راهبر لجستیک هلدینگ", topic: "اولویت‌های ۱۴۰۵" },
      { role: "هم‌بنیان‌گذار ردیاب‌یار", topic: "درس‌آموخته‌های پایلوت" },
    ],
    assetSlot: "challenge-fleet",
  },
  {
    slug: "distribution-ai-hackathon",
    status: "past",
    type: "هکاتون",
    title: "هکاتون بهینه‌سازی پخش با هوش مصنوعی",
    date: "بهمن ۱۴۰۴",
    time: "برگزارشده",
    location: "مرکز نوآوری Nature Hub",
    capacity: "۱۸ تیم فنی",
    summary: "رقابت ۴۸ ساعته تیم‌های علم داده روی داده‌های واقعی فروش و مسیر.",
    agenda: ["روز اول: معرفی دیتاست و منتورینگ", "روز دوم: داوری و انتخاب ۳ تیم پایلوت"],
    speakers: [{ role: "راهبر هوش مصنوعی", topic: "ارزیابی مدل‌های پیش‌بینی" }],
    assetSlot: "thesis-ai",
  },
];
