export interface PodcastEpisode {
  id: string;
  number: string;
  title: string;
  guest: string;
  duration: string;
  date: string;
  summary: string;
  topics: string[];
  assetSlot: string;
}

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "ep-04",
    number: "اپیزود ۰۴",
    title: "پشت صحنه پایلوت ۹۰ روزه در پخش سراسری",
    guest: "هم‌بنیان‌گذار ردیاب‌یار و راهبر لجستیک",
    duration: "۳۴ دقیقه",
    date: "دی ۱۴۰۵",
    summary: "تجربه اعتبارسنجی IoT روی ۴۰ مسیر یخچال‌دار و کاهش ۲۲٪ خطای دمایی.",
    topics: ["پایلوت", "زنجیره سرد"],
    assetSlot: "portfolio-radyab-yar",
  },
  {
    id: "ep-03",
    number: "اپیزود ۰۳",
    title: "تفاوت سرمایه هوشمند CVC با VC سنتی",
    guest: "مسئول سرمایه‌گذاری طبیعت‌لب",
    duration: "۲۸ دقیقه",
    date: "آذر ۱۴۰۵",
    summary: "زمان مناسب جذب سرمایه شرکتی و ارزش دسترسی به اولین مشتری بزرگ.",
    topics: ["CVC", "ارزش‌گذاری"],
    assetSlot: "insight-cvc-supply",
  },
  {
    id: "ep-02",
    number: "اپیزود ۰۲",
    title: "هوش مصنوعی در پیش‌بینی تقاضای FMCG",
    guest: "تیم محصول انبارپالس",
    duration: "۴۱ دقیقه",
    date: "آبان ۱۴۰۵",
    summary: "مدیریت نوسانات فصلی و جلوگیری از خواب سرمایه در انبارهای منطقه‌ای.",
    topics: ["هوش مصنوعی", "انبارداری"],
    assetSlot: "portfolio-anbar-pulse",
  },
  {
    id: "ep-01",
    number: "اپیزود ۰۱",
    title: "چرا استارتاپ استودیو در صنعت غذا ضروری است؟",
    guest: "مدیر برنامه نوآوری طبیعت‌لب",
    duration: "۳۱ دقیقه",
    date: "مهر ۱۴۰۵",
    summary: "مدل هم‌آفرینی طبیعت‌لب و جذب هم‌بنیان‌گذاران فنی (EIR).",
    topics: ["استودیو", "FoodTech"],
    assetSlot: "thesis-foodtech",
  },
];
