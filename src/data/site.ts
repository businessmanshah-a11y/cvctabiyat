export interface NavItem {
  label: string;
  href: string;
  description?: string;
  accent?: boolean;
}

export interface NavPillar {
  id: string;
  title: string;
  items: NavItem[];
}

export const SITE_META = {
  brandFa: "Nature Hub",
  brandEn: "NATURE HUB",
  brandFullFa: "مرکز نوآوری Nature Hub",
  holdingFa: "هلدینگ طبیعت سبز پارس کهن",
  holdingEn: "Tabiat Holding",
  tagline: "شرکت مرکز نوآوری و سرمایه‌گذاری خطرپذیر (CVC) هلدینگ طبیعت — شامل Nature Ventures، Nature Lab و Nature Advisory",
  taglineEn: "Corporate Venture Capital (Nature Ventures), Accelerator (Nature Lab) & Innovation Advisory of Tabiat Holding",
  address: "تهران، کوی ارم، باکری جنوب، ناصر حجازی غرب، خیابان بنفشه، خیابان گلها، پلاک ۲",
  addressEn: "No. 2, Golha St., Eram, Tehran, Iran",
  hqPhone: "021-47190000",
  hqPhoneHref: "tel:+982147190000",
  distributionPhone: "021-49640000",
  distributionPhoneHref: "tel:+982149640000",
  email: "ventures@naturehub.ir",
};

export const NAV_PILLARS: NavPillar[] = [
  {
    id: "investment",
    title: "سرمایه‌گذاری و رشد (Nature Ventures)",
    items: [
      { label: "تز سرمایه‌گذاری", href: "/investment-thesis/", description: "۴ عمود Nature Ventures" },
      { label: "پورتفولیو", href: "/portfolio/", description: "استارتاپ‌ها و پایلوت‌ها" },
      { label: "Nature Studio & Lab", href: "/startup-studio/", description: "شتابدهی (۵–۱۵٪) و استودیو (۵۱–۸۰٪)" },
      { label: "قیف جریان معاملات", href: "/process/", description: "۵ گام از جذب تا پایلوت و خروج" },
      { label: "کمیته سرمایه‌گذاری", href: "/admission-committee/", description: "آیین‌نامه حاکمیتی ۳ سطحی" },
    ],
  },
  {
    id: "open-innovation",
    title: "نوآوری باز و اکوسیستم",
    items: [
      { label: "چالش‌ها و ریورس پیچ", href: "/challenges/", description: "فراخوان‌های ۷ کارخانه و پخش" },
      { label: "نقشه اکوسیستم طبیعت", href: "/ecosystem-map/", description: "۷ کارخانه، +۸۰ شعبه و هایمارت" },
      { label: "بازوها و Nature Advisory", href: "/value-add/", description: "Ventures، Lab و مشاوره دانش‌بنیان" },
      { label: "شبکه منتورها", href: "/mentors/", description: "منتورینگ مدیران صنعت و عملیات" },
      { label: "نوآوری درون‌سازمانی", href: "/corporate-innovation/", description: "ثبت ایده همکاران هلدینگ" },
      { label: "جایزه و مدار نوآوری", href: "/innovation-prize/", description: "رویداد سالانه نوآوری گروه" },
    ],
  },
  {
    id: "knowledge",
    title: "مرکز دانش و رویدادها",
    items: [
      { label: "اخبار و بینش‌ها", href: "/insights/", description: "مقالات و راهنماهای بنیان‌گذاران" },
      { label: "گزارش‌های تخصصی PDF", href: "/reports/", description: "پژوهش‌های صنعت غذا و لجستیک" },
      { label: "رویدادها و دمو دی", href: "/events/", description: "نشست‌ها، دمو دی و هکاتون" },
      { label: "پادکست Nature Hub", href: "/podcast/", description: "گفتگو با بنیان‌گذاران و مدیران" },
    ],
  },
  {
    id: "about",
    title: "درباره Nature Hub و ارتباط",
    items: [
      { label: "هیئت‌مدیره و تیم اجرایی", href: "/about-team/", description: "اعضای هیئت‌مدیره و تیم مستقر" },
      { label: "امور بین‌الملل", href: "/international/", description: "انتقال فناوری و همکاری منطقه‌ای" },
      { label: "فرصت‌های شغلی", href: "/careers/", description: "پست‌های کلیدی در انتظار جذب" },
      { label: "سوالات متداول", href: "/faq/", description: "پاسخ پرسش‌های بنیان‌گذاران" },
      { label: "قوانین و NDA", href: "/terms/", description: "تعهد محرمانگی Pitch Deck" },
      { label: "تماس با ما", href: "/contact/", description: "دفتر مرکزی و ارتباط مستقیم" },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  { label: "صفحه اصلی", href: "/", description: "نمای کلی اکوسیستم Nature Hub" },
  ...NAV_PILLARS.flatMap((p) => p.items),
  { label: "ارسال طرح", href: "/apply/", description: "ثبت آنلاین استارتاپ و Pitch Deck", accent: true },
];

export const KEY_STATS = [
  { num: 7, prefix: "", label: "مجتمع کارخانه‌ای", sub: "آمل، ساوه، شیراز، قزوین و..." },
  { num: 80, prefix: "+", label: "شعبه پخش سراسری", sub: "پوشش کامل شبکه توزیع کشور" },
  { num: 5000, prefix: "+", label: "نیروی انسانی متخصص", sub: "در اکوسیستم هلدینگ طبیعت" },
  { num: 50, prefix: "+", label: "طرح هدف سال اول", sub: "در قیف Nature Ventures" },
];
