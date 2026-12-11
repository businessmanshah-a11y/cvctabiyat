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
    title: "پشت صحنه پایلوت ۹۰ روزه در شبکه پخش سراسری",
    guest: "گفتگو با هم‌بنیان‌گذار ردیاب‌یار و راهبر لجستیک طبیعت",
    duration: "۳۴ دقیقه",
    date: "دی ۱۴۰۵",
    summary: "چگونه یک تیم استارتاپی IoT توانست محصول خود را روی ۴۰ مسیر یخچال‌دار هلدینگ طبیعت اعتبارسنجی کند و خطای دمایی را ۲۲٪ کاهش دهد.",
    topics: ["پایلوت میدانی", "زنجیره سرد", "IoT صنعتی"],
    assetSlot: "portfolio-radyab-yar",
  },
  {
    id: "ep-03",
    number: "اپیزود ۰۳",
    title: "تفاوت سرمایه هوشمند CVC با صندوق‌های سنتی VC",
    guest: "گفتگو با مسئول سرمایه‌گذاری طبیعت‌لب",
    duration: "۲۸ دقیقه",
    date: "آذر ۱۴۰۵",
    summary: "چه زمانی استارتاپ باید سراغ CVC برود، ساختار Term Sheet منصفانه چیست و ارزش دسترسی به اولین مشتری بزرگ چطور محاسبه می‌شود.",
    topics: ["CVC", "ارزش‌گذاری", "جذب سرمایه"],
    assetSlot: "insight-cvc-supply",
  },
  {
    id: "ep-02",
    number: "اپیزود ۰۲",
    title: "هوش مصنوعی در پیش‌بینی تقاضای کالاهای مصرفی (FMCG)",
    guest: "گفتگو با تیم محصول انبارپالس",
    duration: "۴۱ دقیقه",
    date: "آبان ۱۴۰۵",
    summary: "تجربه واقعی پاک‌سازی داده‌های فروش، مدیریت نوسانات فصلی و جلوگیری از خواب سرمایه در انبارهای منطقه‌ای.",
    topics: ["هوش مصنوعی", "انبارداری هوشمند", "داده فروش"],
    assetSlot: "portfolio-anbar-pulse",
  },
  {
    id: "ep-01",
    number: "اپیزود ۰۱",
    title: "چرا استارتاپ استودیو در صنعت غذا یک ضرورت است؟",
    guest: "گفتگو با مدیر برنامه نوآوری طبیعت‌لب",
    duration: "۳۱ دقیقه",
    date: "مهر ۱۴۰۵",
    summary: "معرفی مدل هم‌آفرینی طبیعت‌لب، جذب هم‌بنیان‌گذاران فنی (EIR) و مسیر تبدیل یک مسئله کارخانه‌ای به استارتاپ مستقل.",
    topics: ["استارتاپ استودیو", "FoodTech", "هم‌آفرینی"],
    assetSlot: "thesis-foodtech",
  },
];
