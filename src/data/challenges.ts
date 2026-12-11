export type ChallengeStatus = "open" | "closed";

export interface InnovationChallenge {
  id: string;
  slug: string;
  code: string;
  title: string;
  sectorValue: string;
  status: ChallengeStatus;
  urgency: string;
  deadline: string;
  sponsorUnit: string;
  pilotBudget: string;
  summary: string;
  problemStatement: string;
  goals: string[];
  kpis: string[];
  deliverables: string[];
  assetSlot: string;
  relatedPortfolioSlug?: string;
}

export const CHALLENGES: InnovationChallenge[] = [
  {
    id: "waste-inventory",
    slug: "waste-inventory",
    code: "CH-01",
    title: "کاهش ضایعات و مدیریت هوشمند انبار",
    sectorValue: "زنجیره تامین",
    status: "open",
    urgency: "اولویت‌دار",
    deadline: "۳۱ خرداد ۱۴۰۵",
    sponsorUnit: "انبارهای منطقه‌ای طبیعت",
    pilotBudget: "تا ۳ میلیارد تومان",
    summary: "پایش تاریخ انقضا و دقت موجودی در +۵۰ انبار منطقه‌ای.",
    problemStatement: "راهکار نرم‌افزاری یا IoT برای پایش لحظه‌ای موجودی، چیدمان FEFO و کاهش ضایعات تاریخ انقضا.",
    goals: ["موجودی لحظه‌ای", "کاهش ضایعات", "هشدار FEFO"],
    kpis: ["کاهش ۲۰٪ ضایعات انقضا", "دقت بالای ۹۸٪ موجودی", "اتصال سریع به ERP"],
    deliverables: ["پایلوت ۱۲ هفته‌ای در ۲ انبار", "داشبورد هشدار FEFO"],
    assetSlot: "challenge-inventory",
    relatedPortfolioSlug: "anbar-pulse",
  },
  {
    id: "fleet-routing",
    slug: "fleet-routing",
    code: "CH-02",
    title: "بهینه‌سازی مسیر و زمان‌بندی ناوگان",
    sectorValue: "لجستیک",
    status: "open",
    urgency: "فوری",
    deadline: "۱۵ تیر ۱۴۰۵",
    sponsorUnit: "لجستیک پخش طبیعت",
    pilotBudget: "تا ۴ میلیارد تومان",
    summary: "مسیریابی پویا برای بیش از ۲۵۰ ناوگان توزیع سراسری.",
    problemStatement: "موتور مسیریابی هوشمند (VRP) برای کاهش مسافت خالی و افزایش نرخ تحویل به‌موقع.",
    goals: ["کاهش هزینه حمل", "تحویل به‌موقع", "مسیریابی پویا"],
    kpis: ["کاهش ۱۲٪ هزینه سوخت", "نرخ OTIF بالای ۹۵٪", "برنامه‌ریزی زیر ۵ دقیقه"],
    deliverables: ["پایلوت روی ۵۰ خودرو", "اپلیکیشن راننده و پنل دیسپچ"],
    assetSlot: "challenge-fleet",
    relatedPortfolioSlug: "radyab-yar",
  },
  {
    id: "retail-loyalty",
    slug: "retail-loyalty",
    code: "CH-03",
    title: "تحلیل رفتار خرید و وفادارسازی B2B",
    sectorValue: "هوش مصنوعی",
    status: "open",
    urgency: "پذیرش باز",
    deadline: "۳۱ تیر ۱۴۰۵",
    sponsorUnit: "فروش B2B هلدینگ",
    pilotBudget: "تا ۲.۵ میلیارد تومان",
    summary: "پیشنهاد هوشمند سفارش مجدد در شبکه خرده‌فروشی.",
    problemStatement: "مدل یادگیری ماشین برای خوشه‌بندی فروشگاه‌ها، پیش‌بینی ریزش و افزایش سبد خرید.",
    goals: ["تحلیل سبد خرید", "پیشنهاد هوشمند", "کاهش ریزش"],
    kpis: ["افزایش ۱۵٪ سبد خرید", "دقت ۸۰٪ پیش‌بینی ریزش"],
    deliverables: ["پایلوت ۸ هفته‌ای روی ۵۰۰ فروشگاه", "داشبورد ROI پروموشن"],
    assetSlot: "challenge-loyalty",
    relatedPortfolioSlug: "sefaresh-net",
  },
  {
    id: "cold-chain-iot",
    slug: "cold-chain-iot",
    code: "CH-04",
    title: "پایش لحظه‌ای زنجیره سرد بین‌شهری",
    sectorValue: "لجستیک",
    status: "closed",
    urgency: "تکمیل‌شده",
    deadline: "زمستان ۱۴۰۴",
    sponsorUnit: "تضمین کیفیت و سردخانه",
    pilotBudget: "اجراشده با ردیاب‌یار",
    summary: "ثبت و هشدار برخط دمای محموله‌های حساس در حمل بین‌شهری.",
    problemStatement: "این فراخوان منجر به پایلوت موفق با ردیاب‌یار در بیش از ۴۰ مسیر بین‌شهری شد.",
    goals: ["پایش دمایی برخط", "کاهش افت کیفیت"],
    kpis: ["کاهش ۲۲٪ خطای دمایی (محقق‌شده)", "پایش ۴۰+ مسیر"],
    deliverables: ["نصب حسگر IoT روی ناوگان", "اتصال به مرکز کنترل"],
    assetSlot: "challenge-cold-chain",
    relatedPortfolioSlug: "radyab-yar",
  },
];
