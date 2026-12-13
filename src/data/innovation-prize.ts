export interface PrizeTrack {
  code: string;
  title: string;
  desc: string;
  examples: string[];
}

export interface PrizeTimelineItem {
  phase: string;
  title: string;
  dateRange: string;
  desc: string;
}

export const PRIZE_TRACKS: PrizeTrack[] = [
  { code: "محور ۰۱", title: "بهره‌وری تولید و کاهش ضایعات", desc: "ارتقای راندمان خطوط، صرفه‌جویی انرژی و کاهش پرت.", examples: ["کنترل کیفیت هوشمند", "کاهش توقف خط"] },
  { code: "محور ۰۲", title: "زنجیره تامین و لجستیک سرد", desc: "انبارداری هوشمند، پایش دما و سرعت تحویل.", examples: ["مسیریابی ناوگان", "چیدمان FEFO"] },
  { code: "محور ۰۳", title: "تحول دیجیتال و هوش مصنوعی", desc: "پیش‌بینی تقاضا، اتوماسیون و تحلیل فروش B2B.", examples: ["تحلیل سبد خرید", "داشبورد پیش‌بینانه"] },
  { code: "محور ۰۴", title: "محصول و بسته‌بندی پایدار", desc: "فرمولاسیون سلامت‌محور و بسته‌بندی دوستدار محیط زیست.", examples: ["بسته‌بندی بازیافتی", "افزایش ماندگاری"] },
];

export const PRIZE_TIMELINE: PrizeTimelineItem[] = [
  { phase: "فاز ۱", title: "فراخوان و سفیران", dateRange: "بهار ۱۴۰۵", desc: "معرفی سفیران واحدها و دریافت مستندات پروژه‌ها." },
  { phase: "فاز ۲", title: "داوری تخصصی", dateRange: "تابستان ۱۴۰۵", desc: "ارزیابی اثرگذاری مالی و عملیاتی پروژه‌ها." },
  { phase: "فاز ۳", title: "مدار نوآوری", dateRange: "پاییز ۱۴۰۵", desc: "نشست‌های هم‌اندیشی و تبادل تجربه تیم‌های برتر." },
  { phase: "فاز ۴", title: "اختتامیه و گرنت", dateRange: "زمستان ۱۴۰۵", desc: "اعطای تندیس جایزه و بودجه مقیاس‌دهی." },
];

export const ORBIT_ROLES = [
  { title: "سفیران نوآوری واحدها", desc: "رابط مستقیم هر کارخانه و شعبه با مرکز نوآوری Nature Hub." },
  { title: "انتقال بهترین تجربه‌ها", desc: "تعمیم پروژه‌های موفق یک واحد به کل شرکت‌های هلدینگ." },
  { title: "تندیس و گرنت توسعه", desc: "پاداش نقدی و بودجه اختصاصی برای اجرای گسترده‌تر." },
];
