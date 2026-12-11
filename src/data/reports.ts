export interface IndustryReport {
  slug: string;
  code: string;
  category: string;
  publishDate: string;
  pagesCount: string;
  title: string;
  summary: string;
  highlights: string[];
  tableOfContents: string[];
  assetSlot: string;
}

export const INDUSTRY_REPORTS: IndustryReport[] = [
  {
    slug: "iran-foodtech-packaging-2026",
    code: "RPT-01",
    category: "فودتک و بسته‌بندی",
    publishDate: "پاییز ۱۴۰۵",
    pagesCount: "۴۸ صفحه PDF",
    title: "چشم‌انداز FoodTech و بسته‌بندی هوشمند ایران",
    summary: "تحلیل روندهای فناوری غذا، کاهش ضایعات و فرصت‌های سرمایه‌گذاری FMCG.",
    highlights: ["بررسی ۲۴ استارتاپ FoodTech منطقه", "نقشه کاهش ضایعات تولید تا قفسه", "برآورد بازار بسته‌بندی پایدار"],
    tableOfContents: ["فصل ۱: تصویر کلان صنعت غذا", "فصل ۲: بسته‌بندی هوشمند", "فصل ۳: مطالعات موردی پایلوت", "فصل ۴: فرصت‌های سرمایه‌گذاری"],
    assetSlot: "report-foodtech-cover",
  },
  {
    slug: "cold-chain-smart-logistics",
    code: "RPT-02",
    category: "لجستیک و زنجیره سرد",
    publishDate: "تابستان ۱۴۰۵",
    pagesCount: "۵۴ صفحه PDF",
    title: "لجستیک زنجیره سرد و ناوگان هوشمند FMCG",
    summary: "ارزیابی راهکارهای IoT، مسیریابی VRP و انبارداری سردخانه‌ای.",
    highlights: ["سنجش ROI حسگر دمایی ناوگان", "مقایسه الگوریتم‌های VRP بومی", "الزامات اتصال WMS به ERP"],
    tableOfContents: ["فصل ۱: ساختار زنجیره سرد ایران", "فصل ۲: پایش لحظه‌ای دما", "فصل ۳: بهینه‌سازی سوخت ناوگان", "فصل ۴: چک‌لیست پایلوت ۹۰ روزه"],
    assetSlot: "thesis-logistics",
  },
  {
    slug: "startup-cvc-collaboration-playbook",
    code: "RPT-03",
    category: "سرمایه‌گذاری CVC",
    publishDate: "بهار ۱۴۰۵",
    pagesCount: "۳۶ صفحه PDF",
    title: "راهنمای همکاری استارتاپ‌ها با CVCهای صنعتی",
    summary: "مسیر عملی از Pitch Deck تا قرارداد پایلوت و مقیاس‌دهی با هلدینگ‌ها.",
    highlights: ["الگوی طراحی پایلوت ۹۰ روزه", "تفاوت Term Sheet در CVC و VC", "اشتباهات رایج در مذاکره سازمانی"],
    tableOfContents: ["فصل ۱: منطق سرمایه هوشمند", "فصل ۲: ساختار Pitch Deck", "فصل ۳: حفاظت IP در پایلوت", "فصل ۴: تبدیل پایلوت به قرارداد"],
    assetSlot: "insight-cvc-supply",
  },
];
