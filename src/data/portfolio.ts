export interface PortfolioStartup {
  slug: string;
  name: string;
  sector: string;
  stage: "Pre-Seed" | "Seed";
  collaborationType: "پایلوت و شتابدهی" | "همکاری تجاری" | "سرمایه‌گذاری CVC";
  status: string;
  isPilot?: boolean;
  holdingUnit: string;
  relatedChallengeSlug?: string;
  summary: string;
  problem: string;
  solution: string;
  impactMetric: string;
  impactLabel: string;
  achievements: string[];
  assetSlot: string;
  foundedYear: string;
}

export const PORTFOLIO_STARTUPS: PortfolioStartup[] = [
  {
    slug: "smart-logistics-track",
    name: "مسیر پذیرش لجستیک و زنجیره سرد",
    sector: "لجستیک هوشمند",
    stage: "Pre-Seed",
    collaborationType: "پایلوت و شتابدهی",
    status: "پذیرش دوره نخست",
    isPilot: true,
    holdingUnit: "شرکت پخش سراسری طبیعت (+۸۰ شعبه)",
    relatedChallengeSlug: "fleet-routing",
    summary: "ظرفیت پذیرش استارتاپ‌های پایش هوشمند دما، IoT زنجیره سرد و مسیریابی پویا در شبکه پخش.",
    problem: "نوسان دما، هزینه‌های حمل‌ونقل و پیچیدگی توزیع مویرگی در مقیاس کشوری نیازمند راهکارهای داده‌محور است.",
    solution: "بستر پایلوت میدانی روی ناوگان و شعب پخش سراسری همراه با سرمایه‌گذاری Nature Ventures یا شتابدهی Nature Lab.",
    impactMetric: "+۸۰ شعبه",
    impactLabel: "بستر پایلوت و مقیاس",
    achievements: [
      "امکان اجرای پایلوت عملیاتی در شبکه پخش سراسری هلدینگ",
      "دسترسی مستقیم به تیم‌های عملیاتی لجستیک و ناوگان",
      "مسیر شفاف تبدیل پایلوت موفق به قرارداد تجاری و سرمایه‌گذاری",
    ],
    assetSlot: "portfolio-radyab-yar",
    foundedYear: "دوره نخست",
  },
  {
    slug: "foodtech-supply-track",
    name: "مسیر پذیرش FoodTech و انبار هوشمند",
    sector: "زنجیره تامین",
    stage: "Seed",
    collaborationType: "همکاری تجاری",
    status: "پذیرش دوره نخست",
    holdingUnit: "۷ مجتمع کارخانه‌ای و انبارهای مرکزی",
    relatedChallengeSlug: "waste-inventory",
    summary: "ظرفیت پذیرش تیم‌های فناوری غذا، پیش‌بینی تقاضا، AI کنترل کیفیت و مدیریت هوشمند موجودی.",
    problem: "بهینه‌سازی خطوط تولید، کاهش ضایعات و تعادل موجودی انبارها در مقیاس صنعتی نیازمند فناوری‌های نوین است.",
    solution: "همکاری در ۷ مجتمع کارخانه‌ای (آمل، ساوه، شیراز، قزوین و...) با پشتیبانی فنی، کنترل کیفیت و Nature Advisory.",
    impactMetric: "۷ کارخانه",
    impactLabel: "بستر تست صنعتی",
    achievements: [
      "دسترسی به خطوط تولید و آزمایشگاه‌های کنترل کیفیت هلدینگ",
      "پشتیبانی اخذ مجوز دانش‌بنیان و تسهیلات از طریق Nature Advisory",
      "امکان همکاری در قالب Venture Client یا سرمایه‌گذاری مستقیم",
    ],
    assetSlot: "portfolio-anbar-pulse",
    foundedYear: "دوره نخست",
  },
  {
    slug: "retailtech-b2b-track",
    name: "مسیر پذیرش RetailTech و تجارت B2B",
    sector: "تجارت B2B",
    stage: "Seed",
    collaborationType: "سرمایه‌گذاری CVC",
    status: "پذیرش دوره نخست",
    holdingUnit: "هایمارت (سلام بازار) و شرکت‌های هم‌گروه",
    relatedChallengeSlug: "retail-loyalty",
    summary: "ظرفیت پذیرش پلتفرم‌های فروش B2B، هورکا، وفادارسازی خرده‌فروشان و فین‌تک زنجیره تامین.",
    problem: "دیجیتال‌سازی سفارش‌گیری، تحلیل سبد خرید و تامین مالی زنجیره تامین فرصت بزرگ رشد در FMCG است.",
    solution: "اتصال استارتاپ‌های منتخب به شبکه هایمارت (سلام بازار)، آفتاب دشت پارت و شبکه فروش سراسری.",
    impactMetric: "۶ تا ۱۰ تیم",
    impactLabel: "هدف پذیرش سال اول",
    achievements: [
      "هم‌افزایی مستقیم با برند هایمارت و شبکه مشتریان B2B و هورکا",
      "ارزیابی و تصویب شفاف در کمیته سرمایه‌گذاری Nature Ventures",
      "امکان مقیاس‌دهی کشوری و دسترسی به بازارهای صادراتی گروه",
    ],
    assetSlot: "portfolio-sefaresh-net",
    foundedYear: "دوره نخست",
  },
];

export const FOUNDER_QUOTE = {
  quote: "«ماموریت Nature Hub اتصال ایده‌های فناورانه به زیرساخت واقعی ۷ کارخانه، بیش از ۸۰ شعبه پخش و برندهای پیشرو هلدینگ طبیعت است تا مسیر اعتبارسنجی تا مقیاس‌دهی کوتاه و شفاف شود.»",
  author: "دبیرخانه پذیرش Nature Hub",
  role: "فراخوان دوره نخست Nature Ventures و Nature Lab",
};
