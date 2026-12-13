export interface PortfolioStartup {
  slug: string;
  name: string;
  sector: string;
  stage: "Pre-Seed" | "Seed";
  collaborationType: "پایلوت فعال" | "همکاری تجاری" | "سرمایه‌گذاری";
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
    slug: "radyab-yar",
    name: "ردیاب‌یار",
    sector: "لجستیک هوشمند",
    stage: "Pre-Seed",
    collaborationType: "پایلوت فعال",
    status: "پایلوت فعال",
    isPilot: true,
    holdingUnit: "واحد لجستیک و ناوگان سردخانه‌ای پخش طبیعت",
    relatedChallengeSlug: "cold-chain-iot",
    summary: "پایش هوشمند دما و وضعیت محموله‌های حساس در حمل‌ونقل بین‌شهری.",
    problem: "نوسان دما در مسیرهای بین‌شهری باعث افت کیفیت و ضایعات محموله‌ها می‌شود.",
    solution: "حسگرهای IoT و هشدار لحظه‌ای برای کنترل دقیق دما و موقعیت ناوگان.",
    impactMetric: "۲۲٪-",
    impactLabel: "کاهش خطای دمایی",
    achievements: [
      "پایش بیش از ۴۰ مسیر حمل‌ونقل بین‌شهری در فاز پایلوت",
      "کاهش ۲۲ درصدی خطاهای مرتبط با نوسان دمایی",
      "اتصال مستقیم گزارش‌ها به داشبورد عملیات ناوگان",
    ],
    assetSlot: "portfolio-radyab-yar",
    foundedYear: "۱۴۰۳",
  },
  {
    slug: "anbar-pulse",
    name: "انبارپالس",
    sector: "زنجیره تامین",
    stage: "Seed",
    collaborationType: "همکاری تجاری",
    status: "همکاری تجاری",
    holdingUnit: "مدیریت زنجیره تامین و انبارهای منطقه‌ای",
    relatedChallengeSlug: "waste-inventory",
    summary: "پیش‌بینی تقاضا و بهینه‌سازی موجودی در انبارهای منطقه‌ای.",
    problem: "عدم تعادل موجودی بین شعب باعث خواب سرمایه یا کمبود مقطعی می‌شود.",
    solution: "تحلیل فروش و پیشنهاد هوشمند نقطه سفارش برای هر انبار.",
    impactMetric: "۱۸٪+",
    impactLabel: "دقت پیش‌بینی تقاضا",
    achievements: [
      "بهبود ۱۸ درصدی دقت پیش‌بینی تقاضای فصلی",
      "گزارش‌گیری لحظه‌ای موجودی انبارهای منطقه‌ای",
      "کاهش چشمگیر ریسک انقضای کالاهای پرتقاضا",
    ],
    assetSlot: "portfolio-anbar-pulse",
    foundedYear: "۱۴۰۲",
  },
  {
    slug: "sefaresh-net",
    name: "سفارش‌نت",
    sector: "تجارت B2B",
    stage: "Seed",
    collaborationType: "سرمایه‌گذاری",
    status: "سرمایه‌گذاری Seed",
    holdingUnit: "معاونت فروش مویرگی و شبکه خرده‌فروشی",
    relatedChallengeSlug: "retail-loyalty",
    summary: "پلتفرم سفارش‌گیری سریع و هوشمند برای فروشگاه‌ها و عاملان توزیع.",
    problem: "ثبت سفارش سنتی فروشگاه‌ها زمان‌بر و فاقد پیشنهاد هوشمند است.",
    solution: "اپلیکیشن سریع سفارش مجدد با پیگیری لحظه‌ای ارسال و وفادارسازی.",
    impactMetric: "۳x",
    impactLabel: "سرعت ثبت سفارش مجدد",
    achievements: [
      "افزایش ۳ برابری سرعت ثبت سفارش مجدد توسط فروشگاه‌ها",
      "پیگیری شفاف وضعیت ارسال تا لحظه تحویل",
      "اجرای کمپین‌های وفادارسازی هدفمند در کانال B2B",
    ],
    assetSlot: "portfolio-sefaresh-net",
    foundedYear: "۱۴۰۳",
  },
];

export const FOUNDER_QUOTE = {
  quote: "«دسترسی به بستر واقعی عملیات و بازخورد مستقیم تیم‌های میدانی، مسیر اعتبارسنجی محصول ما را چند برابر کوتاه‌تر کرد.»",
  author: "هم‌بنیان‌گذار ردیاب‌یار",
  role: "عضو دوره پایلوت Nature Hub",
};
