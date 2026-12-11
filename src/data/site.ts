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
  brandFa: "طبیعت‌لب",
  brandEn: "TABIAT LAB",
  holdingFa: "هلدینگ طبیعت سبز پارس کهن",
  holdingEn: "Tabiat Holding",
  tagline: "بازوی سرمایه‌گذاری خطرپذیر شرکتی (CVC) و مرکز نوآوری هلدینگ طبیعت سبز پارس کهن",
  taglineEn: "Corporate Venture Capital (CVC) & Open Innovation Arm of Tabiat Holding",
  address: "تهران، کوی ارم، باکری جنوب، ناصر حجازی غرب، خیابان بنفشه، خیابان گلها، پلاک ۲",
  addressEn: "No. 2, Golha St., Eram, Tehran, Iran",
  hqPhone: "021-47190000",
  hqPhoneHref: "tel:+982147190000",
  distributionPhone: "021-49640000",
  distributionPhoneHref: "tel:+982149640000",
  email: "ventures@tabiatlab.ir",
};

export const NAV_PILLARS: NavPillar[] = [
  {
    id: "investment",
    title: "سرمایه‌گذاری و رشد",
    items: [
      { label: "تز سرمایه‌گذاری", href: "/investment-thesis/", description: "صنایع هدف و بلیت سرمایه" },
      { label: "پورتفولیو", href: "/portfolio/", description: "استارتاپ‌ها و پایلوت‌ها" },
      { label: "استارتاپ استودیو", href: "/startup-studio/", description: "هم‌آفرینی از صفر کنار طبیعت" },
      { label: "فرآیند ارزیابی", href: "/process/", description: "۴ گام از طرح تا پایلوت" },
      { label: "کمیته پذیرش", href: "/admission-committee/", description: "اعضا و معیارهای داوری" },
    ],
  },
  {
    id: "open-innovation",
    title: "نوآوری باز و اکوسیستم",
    items: [
      { label: "چالش‌ها و ریورس پیچ", href: "/challenges/", description: "فراخوان‌های باز هلدینگ" },
      { label: "نقشه اکوسیستم هلدینگ", href: "/ecosystem-map/", description: "دارایی‌ها و ظرفیت پایلوت" },
      { label: "خدمات و مرکز نوآوری", href: "/value-add/", description: "سرمایه هوشمند و فضای کار" },
      { label: "شبکه منتورها", href: "/mentors/", description: "منتورینگ مدیران صنعت" },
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
      { label: "پادکست طبیعت‌لب", href: "/podcast/", description: "گفتگو با بنیان‌گذاران و مدیران" },
    ],
  },
  {
    id: "about",
    title: "طبیعت‌لب و ارتباط",
    items: [
      { label: "درباره ما و تیم", href: "/about-team/", description: "هلدینگ طبیعت و تیم اجرایی" },
      { label: "امور بین‌الملل", href: "/international/", description: "انتقال فناوری و همکاری منطقه‌ای" },
      { label: "فرصت‌های شغلی", href: "/careers/", description: "استخدام در طبیعت‌لب و پورتفولیو" },
      { label: "سوالات متداول", href: "/faq/", description: "پاسخ پرسش‌های بنیان‌گذاران" },
      { label: "قوانین و NDA", href: "/terms/", description: "تعهد محرمانگی Pitch Deck" },
      { label: "تماس با ما", href: "/contact/", description: "دفتر مرکزی و ارتباط مستقیم" },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  { label: "صفحه اصلی", href: "/", description: "نمای کلی اکوسیستم طبیعت‌لب" },
  ...NAV_PILLARS.flatMap((p) => p.items),
  { label: "ارسال طرح", href: "/apply/", description: "ثبت آنلاین استارتاپ و Pitch Deck", accent: true },
];

export const KEY_STATS = [
  { num: 18, prefix: "+", label: "استارتاپ و تیم ارزیابی‌شده", sub: "در برنامه‌های پایلوت" },
  { num: 50, prefix: "+", label: "شعبه و شبکه توزیع", sub: "پوشش سراسری کشور" },
  { num: 250, prefix: "+", label: "ناوگان لجستیک فعال", sub: "حمل‌ونقل شهری و بین‌شهری" },
  { num: 4500, prefix: "+", label: "نیروی انسانی متخصص", sub: "در اکوسیستم هلدینگ طبیعت" },
];
