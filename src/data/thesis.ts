export interface FocusArea {
  id: string;
  title: string;
  enTitle: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  icon: "leaf" | "truck" | "cpu" | "store";
  assetSlot: string;
}

export const THESIS_SUMMARY =
  "سرمایه‌گذاری بر فناوری‌های مقیاس‌پذیر در زنجیره تامین، فودتک، لجستیک و تجارت هوشمند.";

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "foodtech",
    title: "فودتک و کشاورزی هوشمند",
    enTitle: "AgriTech & FoodTech",
    shortDesc: "پایش کیفیت، ردیابی و کاهش ضایعات غذایی.",
    fullDesc: "پایش کیفیت، ردیابی زنجیره تامین و کاهش ضایعات از مزرعه تا سفره.",
    highlights: ["پایش کیفیت", "ردیابی زنجیره", "کاهش ضایعات"],
    icon: "leaf",
    assetSlot: "thesis-foodtech",
  },
  {
    id: "logistics",
    title: "لجستیک و انبارداری هوشمند",
    enTitle: "Smart Logistics",
    shortDesc: "مسیریابی هوشمند ناوگان و مدیریت دقیق انبار.",
    fullDesc: "الگوریتم‌های مسیریابی ناوگان، پیش‌بینی تقاضا و هوشمندسازی انبارها.",
    highlights: ["مسیریابی ناوگان", "پیش‌بینی تقاضا", "مدیریت موجودی"],
    icon: "truck",
    assetSlot: "thesis-logistics",
  },
  {
    id: "ai-enterprise",
    title: "هوش مصنوعی سازمانی",
    enTitle: "Enterprise AI",
    shortDesc: "اتوماسیون عملیات و تحلیل داده فروش.",
    fullDesc: "هوش مصنوعی کاربردی برای تحلیل فروش و اتوماسیون فرآیندهای عملیاتی.",
    highlights: ["اتوماسیون", "تحلیل فروش", "دستیار عملیاتی"],
    icon: "cpu",
    assetSlot: "thesis-ai",
  },
  {
    id: "modern-trade",
    title: "تجارت و توزیع مدرن",
    enTitle: "Modern Trade",
    shortDesc: "سفارش‌گیری هوشمند B2B و وفادارسازی.",
    fullDesc: "ابزارهای سفارش‌گیری دیجیتال، تحلیل سبد خرید و وفادارسازی خرده‌فروشان.",
    highlights: ["سفارش B2B", "تحلیل خرید", "وفادارسازی"],
    icon: "store",
    assetSlot: "thesis-retail",
  },
];

export const STAGE_AND_TICKET = {
  stageTitle: "مرحله هدف",
  stageValue: "Pre-Seed & Seed",
  stageDesc: "از MVP معتبر تا رشد اولیه.",
  ticketTitle: "بلیت سرمایه‌گذاری",
  ticketValue: "۳ تا ۲۰ میلیارد تومان",
  ticketDesc: "متناسب با بلوغ تیم و هم‌افزایی عملیاتی.",
};

export const RED_LINES = [
  "طرح‌های صرفاً تئوری بدون تیم اجرایی و MVP",
  "تعارض منافع یا مدل کسب‌وکار غیرشفاف",
  "عدم انطباق با استانداردهای قانونی و ایمنی غذایی",
];
