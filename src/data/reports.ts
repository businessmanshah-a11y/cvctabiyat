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
    publishDate: "به‌زودی منتشر می‌شود",
    pagesCount: "در دست تدوین",
    title: "چشم‌انداز FoodTech و بسته‌بندی پایدار در صنعت غذا",
    summary: "تحلیل روندهای فناوری فرآوری غذا، کاهش ضایعات و فرصت‌های سرمایه‌گذاری در صنعت FMCG.",
    highlights: [
      "بررسی روندهای نوین فناوری غذا و کشاورزی قراردادی",
      "نقشه کاهش ضایعات از خط تولید تا قفسه فروشگاه",
      "تحلیل فرصت‌های بسته‌بندی پایدار و هوشمند",
    ],
    tableOfContents: [
      "فصل ۱: تصویر کلان صنعت غذا و FMCG",
      "فصل ۲: فناوری‌های فرآوری و بسته‌بندی پایدار",
      "فصل ۳: مدل‌های همکاری استارتاپ با کارخانه‌ها",
      "فصل ۴: محورهای سرمایه‌گذاری Nature Ventures",
    ],
    assetSlot: "report-foodtech-cover",
  },
  {
    slug: "cold-chain-smart-logistics",
    code: "RPT-02",
    category: "لجستیک و زنجیره سرد",
    publishDate: "به‌زودی منتشر می‌شود",
    pagesCount: "در دست تدوین",
    title: "لجستیک زنجیره سرد و پخش هوشمند در مقیاس کشوری",
    summary: "ارزیابی راهکارهای IoT زنجیره سرد، مسیریابی پویا (VRP) و انبارداری داده‌محور.",
    highlights: [
      "سنجش کاربرد حسگرهای دمایی و پایش برخط ناوگان",
      "مرور الگوریتم‌های بهینه‌سازی مسیر در پخش مویرگی",
      "الزامات یکپارچه‌سازی سیستم‌های انبار با زیرساخت هلدینگ",
    ],
    tableOfContents: [
      "فصل ۱: ساختار شبکه پخش و زنجیره سرد",
      "فصل ۲: پایش لحظه‌ای دما و تضمین کیفیت",
      "فصل ۳: بهینه‌سازی ناوگان و انبارداری هوشمند",
      "فصل ۴: چک‌لیست اجرای پایلوت میدانی",
    ],
    assetSlot: "thesis-logistics",
  },
  {
    slug: "startup-cvc-collaboration-playbook",
    code: "RPT-03",
    category: "سرمایه‌گذاری CVC",
    publishDate: "به‌زودی منتشر می‌شود",
    pagesCount: "در دست تدوین",
    title: "راهنمای همکاری استارتاپ‌ها با CVCهای صنعتی",
    summary: "مسیر عملی از آماده‌سازی Pitch Deck تا ارزیابی مستقل DD، پایلوت و قرارداد تجاری.",
    highlights: [
      "تفاوت سرمایه هوشمند CVC با سرمایه‌گذاری مالی سنتی",
      "آشنایی با فرآیند ۵ مرحله‌ای پذیرش در Nature Hub",
      "بهره‌گیری از ظرفیت دانش‌بنیان و تسهیلات با Nature Advisory",
    ],
    tableOfContents: [
      "فصل ۱: منطق سرمایه هوشمند در هلدینگ‌های صنعتی",
      "فصل ۲: ساختار Pitch Deck موثر برای کمیته سرمایه‌گذاری",
      "فصل ۳: فرآیند ارزیابی، DD مستقل و حفاظت IP",
      "فصل ۴: تبدیل پایلوت به قرارداد تجاری و مقیاس",
    ],
    assetSlot: "insight-cvc-supply",
  },
];
