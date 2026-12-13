export type EcosystemLayer =
  | "۷ مجتمع کارخانه‌ای و تولید"
  | "پخش سراسری و لجستیک (+۸۰ شعبه)"
  | "خرده‌فروشی، هایمارت و هم‌گروه"
  | "بازوهای نوآوری Nature Hub";

export interface EcosystemAsset {
  id: string;
  layer: EcosystemLayer;
  title: string;
  metric: string;
  summary: string;
  pilotCapacity: string;
  targetStartups: string[];
  relatedChallengeSlug?: string;
  assetSlot: string;
}

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  "۷ مجتمع کارخانه‌ای و تولید",
  "پخش سراسری و لجستیک (+۸۰ شعبه)",
  "خرده‌فروشی، هایمارت و هم‌گروه",
  "بازوهای نوآوری Nature Hub",
];

export const ECOSYSTEM_METRICS = [
  { label: "مجتمع‌های کارخانه‌ای", value: "۷ کارخانه", sub: "آمل، ساوه، شیراز، قزوین و..." },
  { label: "شبکه پخش سراسری", value: "+۸۰ شعبه", sub: "پوشش کامل کشور" },
  { label: "نیروی انسانی متخصص", value: "+۵,۰۰۰ نفر", sub: "هلدینگ طبیعت سبز پارس کهن" },
  { label: "برتری صنعتی منطقه", value: "رتبه ۱ خاورمیانه", sub: "کارخانه تن ماهی و برنج" },
];

export const ECOSYSTEM_ASSETS: EcosystemAsset[] = [
  {
    id: "food-factories",
    layer: "۷ مجتمع کارخانه‌ای و تولید",
    title: "۷ مجتمع کارخانه‌ای هلدینگ طبیعت",
    metric: "آمل · ساوه · شیراز · قزوین",
    summary: "شامل بزرگ‌ترین کارخانه تن ماهی و برنج خاورمیانه (آمل، شیراز، ساوه، ورامین، مامونیه، خوزستان، قزوین).",
    pilotCapacity: "پایلوت خط تولید، AI کنترل کیفیت (QC) و بسته‌بندی پایدار",
    targetStartups: ["FoodTech & AgriTech", "AI صنعتی و QC", "بسته‌بندی پایدار"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "ecosystem-factory",
  },
  {
    id: "rd-quality-labs",
    layer: "۷ مجتمع کارخانه‌ای و تولید",
    title: "معاونت فنی، تولید و کنترل کیفیت",
    metric: "استاندارد صادراتی",
    summary: "تست فرمولاسیون محصولات فراسودمند، ردیابی مزرعه تا سفره و نگهداری پیشگویانه.",
    pilotCapacity: "اعتبارسنجی فنی در کنار مهندسان تولید و QC",
    targetStartups: ["محصولات فراسودمند", "کشاورزی قراردادی"],
    assetSlot: "value-pilot",
  },
  {
    id: "cold-chain-fleet",
    layer: "پخش سراسری و لجستیک (+۸۰ شعبه)",
    title: "شرکت پخش سراسری طبیعت",
    metric: "+۸۰ شعبه سراسر کشور",
    summary: "بزرگ‌ترین شبکه توزیع مویرگی و ناوگان حمل‌ونقل شهری و بین‌شهری گروه.",
    pilotCapacity: "پایلوت مسیریابی هوشمند (VRP) و IoT پایش زنجیره سرد",
    targetStartups: ["Smart Logistics", "IoT حمل‌ونقل", "بهینه‌سازی ناوگان"],
    relatedChallengeSlug: "fleet-routing",
    assetSlot: "challenge-fleet",
  },
  {
    id: "regional-warehouses",
    layer: "پخش سراسری و لجستیک (+۸۰ شعبه)",
    title: "انبارهای مرکزی و زنجیره تامین",
    metric: "شبکه ملی انبارداری",
    summary: "مدیریت هوشمند موجودی، پیش‌بینی تقاضا و کاهش ضایعات تاریخ انقضا.",
    pilotCapacity: "پایلوت WMS، چیدمان FEFO و پیش‌بینی تقاضا",
    targetStartups: ["انبارداری هوشمند", "AI پیش‌بینی تقاضا"],
    relatedChallengeSlug: "waste-inventory",
    assetSlot: "challenge-inventory",
  },
  {
    id: "b2b-retail-network",
    layer: "خرده‌فروشی، هایمارت و هم‌گروه",
    title: "هایمارت (سلام بازار) و شرکت‌های هم‌گروه",
    metric: "هایمارت · آفتاب دشت پارت · تندیس صنعت",
    summary: "شبکه خرده‌فروشی، پلتفرم فروش B2B، هورکا (هتل و رستوران) و صادرات بین‌المللی.",
    pilotCapacity: "آزمون ابزارهای RetailTech، وفادارسازی و فین‌تک زنجیره تامین",
    targetStartups: ["RetailTech & HoReCa", "فین‌تک تامین", "تجارت B2B"],
    relatedChallengeSlug: "retail-loyalty",
    assetSlot: "thesis-retail",
  },
  {
    id: "innovation-hub-data",
    layer: "بازوهای نوآوری Nature Hub",
    title: "Nature Ventures، Nature Lab و Nature Advisory",
    metric: "CVC · شتابدهنده · دانش‌بنیان",
    summary: "سرمایه‌گذاری رشد و M&A، شتابدهی MVP (۵–۱۵٪) و مشاوره دانش‌بنیان و تسهیلات.",
    pilotCapacity: "استقرار، منتورینگ، جذب تسهیلات و اتصال مستقیم به هیئت‌مدیره",
    targetStartups: ["استارتاپ‌های رشد", "تیم‌های MVP", "شرکت‌های دانش‌بنیان"],
    assetSlot: "value-add-hub-space",
  },
];

export const SCALE_PATH_STEPS = [
  { step: "۱", title: "پایلوت در کارخانه یا شعبه", desc: "اجرای سریع و هدفمند در یکی از ۷ کارخانه یا شعب منتخب." },
  { step: "۲", title: "تایید DD و قرارداد", desc: "ارزیابی مستقل مالی/فنی و امضای قرارداد تجاری یا Term Sheet." },
  { step: "۳", title: "مقیاس به +۸۰ شعبه و صادرات", desc: "گسترش سراسری در کل هلدینگ و جذب تسهیلات از طریق Nature Advisory." },
];
