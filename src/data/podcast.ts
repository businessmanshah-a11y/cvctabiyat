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
    id: "ep-01",
    number: "محور ۰۱ · به‌زودی",
    title: "سرمایه‌گذاری خطرپذیر شرکتی (CVC) در صنعت غذا و FMCG",
    guest: "تیم Nature Ventures و مدیران هلدینگ طبیعت",
    duration: "فصل اول",
    date: "در مرحله تولید",
    summary: "گفتگو درباره تفاوت سرمایه هوشمند شرکتی با VC سنتی و نقش دسترسی به ۷ کارخانه و +۸۰ شعبه در رشد استارتاپ‌ها.",
    topics: ["Nature Ventures", "CVC"],
    assetSlot: "podcast-studio",
  },
  {
    id: "ep-02",
    number: "محور ۰۲ · به‌زودی",
    title: "هوشمندسازی زنجیره تامین، لجستیک و پخش مویرگی",
    guest: "مدیران پخش سراسری و بنیان‌گذاران حوزه لجستیک",
    duration: "فصل اول",
    date: "در مرحله تولید",
    summary: "بررسی گلوگاه‌های واقعی زنجیره سرد، مسیریابی ناوگان و مدیریت موجودی در مقیاس کشوری.",
    topics: ["لجستیک هوشمند", "زنجیره سرد"],
    assetSlot: "portfolio-anbar-pulse",
  },
  {
    id: "ep-03",
    number: "محور ۰۳ · به‌زودی",
    title: "از ایده و MVP تا قرارداد تجاری در Nature Lab",
    guest: "تیم شتابدهی Nature Lab و کارشناسان دانش‌بنیان",
    duration: "فصل اول",
    date: "در مرحله تولید",
    summary: "چگونه تیم‌های اولیه از مسیر شتابدهی (۵ تا ۱۵٪) و خدمات Nature Advisory وارد بازار می‌شوند.",
    topics: ["Nature Lab", "دانش‌بنیان"],
    assetSlot: "insight-cvc-supply",
  },
  {
    id: "ep-04",
    number: "محور ۰۴ · به‌زودی",
    title: "آینده FoodTech، بسته‌بندی پایدار و هوش مصنوعی صنعتی",
    guest: "متخصصان R&D، کنترل کیفیت و هوش مصنوعی صنعتی",
    duration: "فصل اول",
    date: "در مرحله تولید",
    summary: "نگاهی به روندهای جهانی فناوری غذا، نگهداری پیشگویانه خطوط تولید و محصولات فراسودمند.",
    topics: ["FoodTech", "AI صنعتی"],
    assetSlot: "thesis-foodtech",
  },
];
