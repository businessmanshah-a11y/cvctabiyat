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
    urgency: "فراخوان به‌زودی",
    deadline: "زمان‌بندی به‌زودی اعلام می‌شود",
    sponsorUnit: "انبارهای مرکزی و ۷ مجتمع کارخانه‌ای",
    pilotBudget: "تعیین‌شده در بریف رسمی فراخوان",
    summary: "پایش تاریخ انقضا، چیدمان هوشمند و افزایش دقت موجودی در شبکه انبارها و خطوط تولید.",
    problemStatement: "راهکارهای نرم‌افزاری، AI یا IoT برای پایش لحظه‌ای موجودی، چیدمان FEFO و کاهش ضایعات در زنجیره تولید و انبارداری.",
    goals: ["موجودی لحظه‌ای", "کاهش ضایعات", "هشدار FEFO"],
    kpis: ["ارتقای دقت موجودی انبار", "کاهش ضایعات انقضا", "اتصال استاندارد به سیستم‌های هلدینگ"],
    deliverables: ["طراحی پایلوت میدانی در انبار منتخب", "داشبورد پایش و هشدار"],
    assetSlot: "challenge-inventory",
    relatedPortfolioSlug: "foodtech-supply-track",
  },
  {
    id: "fleet-routing",
    slug: "fleet-routing",
    code: "CH-02",
    title: "بهینه‌سازی مسیر و زمان‌بندی ناوگان پخش",
    sectorValue: "لجستیک",
    status: "open",
    urgency: "فراخوان به‌زودی",
    deadline: "زمان‌بندی به‌زودی اعلام می‌شود",
    sponsorUnit: "شرکت پخش سراسری طبیعت (+۸۰ شعبه)",
    pilotBudget: "تعیین‌شده در بریف رسمی فراخوان",
    summary: "مسیریابی پویا (VRP) و بهینه‌سازی هزینه‌های توزیع در شبکه پخش مویرگی سراسری.",
    problemStatement: "موتور مسیریابی هوشمند برای کاهش مسافت خالی، بهینه‌سازی مصرف سوخت و افزایش نرخ تحویل به‌موقع در شعب سراسر کشور.",
    goals: ["کاهش هزینه حمل", "تحویل به‌موقع", "مسیریابی پویا"],
    kpis: ["بهینه‌سازی مسافت و سوخت ناوگان", "افزایش نرخ تحویل به‌موقع", "برنامه‌ریزی سریع دیسپچ"],
    deliverables: ["پایلوت روی مسیرهای منتخب پخش", "پنل مدیریت ناوگان و راننده"],
    assetSlot: "challenge-fleet",
    relatedPortfolioSlug: "smart-logistics-track",
  },
  {
    id: "retail-loyalty",
    slug: "retail-loyalty",
    code: "CH-03",
    title: "تحلیل رفتار خرید و وفادارسازی B2B و هورکا",
    sectorValue: "هوش مصنوعی",
    status: "open",
    urgency: "فراخوان به‌زودی",
    deadline: "زمان‌بندی به‌زودی اعلام می‌شود",
    sponsorUnit: "هایمارت (سلام بازار) و واحد فروش B2B",
    pilotBudget: "تعیین‌شده در بریف رسمی فراخوان",
    summary: "پیشنهاد هوشمند سفارش مجدد، تحلیل سبد خرید و وفادارسازی شبکه خرده‌فروشی و هورکا.",
    problemStatement: "مدل‌های تحلیل داده و یادگیری ماشین برای خوشه‌بندی فروشگاه‌ها، پیش‌بینی نیاز سفارش مجدد و ارتقای تجربه خرید B2B.",
    goals: ["تحلیل سبد خرید", "پیشنهاد هوشمند", "وفادارسازی B2B"],
    kpis: ["افزایش تکرار سفارش", "دقت پیش‌بینی تقاضا", "یکپارچه‌سازی با پلتفرم فروش"],
    deliverables: ["پایلوت روی گروه منتخب فروشگاه‌ها", "داشبورد تحلیل رفتار خرید"],
    assetSlot: "challenge-loyalty",
    relatedPortfolioSlug: "retailtech-b2b-track",
  },
  {
    id: "cold-chain-iot",
    slug: "cold-chain-iot",
    code: "CH-04",
    title: "پایش لحظه‌ای زنجیره سرد و کنترل کیفیت",
    sectorValue: "لجستیک",
    status: "open",
    urgency: "در حال تدوین بریف",
    deadline: "زمان‌بندی به‌زودی اعلام می‌شود",
    sponsorUnit: "معاونت فنی، کنترل کیفیت و لجستیک",
    pilotBudget: "تعیین‌شده در بریف رسمی فراخوان",
    summary: "ثبت و هشدار برخط دمای محموله‌های حساس و کنترل کیفیت هوشمند در حمل بین‌شهری.",
    problemStatement: "به‌کارگیری حسگرهای IoT و سیستم‌های هشدار لحظه‌ای جهت تضمین کیفیت محموله‌های غذایی از کارخانه تا نقطه فروش.",
    goals: ["پایش دمایی برخط", "تضمین کیفیت", "ردیابی مزرعه تا سفره"],
    kpis: ["ثبت دقیق و پیوسته دما", "هشدار سریع انحراف دمایی", "گزارش‌گیری استاندارد QC"],
    deliverables: ["پایلوت حسگر IoT روی ناوگان منتخب", "اتصال به داشبورد کنترل کیفیت"],
    assetSlot: "challenge-cold-chain",
    relatedPortfolioSlug: "smart-logistics-track",
  },
];
