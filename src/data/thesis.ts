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
  "تمرکز عمودی دقیق Nature Ventures روی ۴ عمود هم‌افزا با ۷ کارخانه، +۸۰ شعبه پخش و برند هایمارت هلدینگ طبیعت.";

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "foodtech",
    title: "فودتک و کشاورزی هوشمند",
    enTitle: "FoodTech & AgriTech",
    shortDesc: "فرآوری غذا، کشاورزی قراردادی و کاهش ضایعات.",
    fullDesc: "فناوری‌های نوین فرآوری غذا، ردیابی مزرعه تا سفره، کاهش ضایعات و محصولات فراسودمند — هم‌افزا با ۷ مجتمع کارخانه‌ای (آمل، ساوه، شیراز، قزوین، مامونیه و...).",
    highlights: ["۷ مجتمع کارخانه‌ای", "ردیابی مزرعه تا سفره", "محصولات فراسودمند"],
    icon: "leaf",
    assetSlot: "thesis-foodtech",
  },
  {
    id: "logistics",
    title: "لجستیک و توزیع هوشمند",
    enTitle: "Smart Logistics & Distribution",
    shortDesc: "مسیریابی ناوگان، IoT انبار و پیش‌بینی تقاضا.",
    fullDesc: "بهینه‌سازی ناوگان، اینترنت اشیاء در انبار و حمل‌ونقل، پیش‌بینی تقاضا و کاهش هزینه توزیع مویرگی — هم‌افزا با +۸۰ شعبه پخش سراسری طبیعت.",
    highlights: ["+۸۰ شعبه پخش سراسری", "IoT انبار و ناوگان", "پیش‌بینی تقاضا"],
    icon: "truck",
    assetSlot: "thesis-logistics",
  },
  {
    id: "modern-trade",
    title: "خرده‌فروشی، هورکا و B2B",
    enTitle: "RetailTech, HoReCa & B2B",
    shortDesc: "پلتفرم‌های بنکداری، هورکا و وفادارسازی.",
    fullDesc: "فروش B2B بنکداری و هورکا (هتل و رستوران)، خرده‌فروشی هوشمند و تجارت الکترونیک FMCG — هم‌افزا با برند هایمارت (سلام بازار) و شبکه فروش طبیعت.",
    highlights: ["برند هایمارت (سلام بازار)", "پلتفرم B2B و HoReCa", "وفادارسازی مشتری"],
    icon: "store",
    assetSlot: "thesis-retail",
  },
  {
    id: "ai-enterprise",
    title: "هوش مصنوعی صنعتی، بسته‌بندی و فین‌تک",
    enTitle: "Industrial AI, Packaging & FinTech",
    shortDesc: "کنترل کیفیت AI، بسته‌بندی پایدار و فین‌تک تامین.",
    fullDesc: "نگهداری پیشگویانه خطوط تولید، بسته‌بندی پایدار و فین‌تک زنجیره تامین (اعتبارسنجی مشتریان) — هم‌افزا با معاونت فنی/تولید، IT و کنترل کیفیت هلدینگ.",
    highlights: ["AI کنترل کیفیت و QC", "بسته‌بندی پایدار", "فین‌تک زنجیره تامین"],
    icon: "cpu",
    assetSlot: "thesis-ai",
  },
];

export const STAGE_AND_TICKET = {
  stageTitle: "بازوهای سرمایه‌گذاری",
  stageValue: "Nature Ventures & Nature Lab",
  stageDesc: "سرمایه‌گذاری رشد و M&A در Nature Ventures · شتابدهی MVP با سهم ۵ تا ۱۵٪ در Nature Lab.",
  ticketTitle: "هدف سال اول",
  ticketValue: "+۵۰ طرح · ۲ تا ۴ معامله کلیدی",
  ticketDesc: "همراه با پذیرش ۶ تا ۱۰ تیم در چرخه نخست Nature Lab و خدمات تسهیلات Nature Advisory.",
};

export const RED_LINES = [
  "طرح‌های نامرتبط با ۴ عمود تخصصی زنجیره ارزش هلدینگ طبیعت",
  "فقدان تیم اجرایی متعهد یا مدل کسب‌وکار غیرشفاف",
  "عدم تایید گزارش مستقل ارزیابی مالی و حقوقی (Due Diligence)",
];
