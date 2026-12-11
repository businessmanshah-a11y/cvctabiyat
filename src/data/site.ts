export interface NavItem {
  label: string;
  href: string;
  description?: string;
  accent?: boolean;
}

export const SITE_META = {
  brandFa: "طبیعت‌لب",
  brandEn: "TABIAT LAB",
  holdingFa: "هلدینگ طبیعت سبز پارس کهن",
  tagline: "بازوی سرمایه‌گذاری خطرپذیر شرکتی (CVC) و مرکز نوآوری هلدینگ طبیعت سبز پارس کهن",
  address: "تهران، کوی ارم، باکری جنوب، ناصر حجازی غرب، خیابان بنفشه، خیابان گلها، پلاک ۲",
  hqPhone: "021-47190000",
  hqPhoneHref: "tel:+982147190000",
  distributionPhone: "021-49640000",
  distributionPhoneHref: "tel:+982149640000",
  email: "ventures@tabiatlab.ir",
};

export const PRIMARY_NAV: NavItem[] = [
  { label: "صفحه اصلی", href: "/", description: "نمای کلی اکوسیستم طبیعت‌لب" },
  { label: "تز سرمایه‌گذاری", href: "/investment-thesis/", description: "صنایع هدف، مرحله رشد و بلیت سرمایه‌گذاری" },
  { label: "پورتفولیو", href: "/portfolio/", description: "استارتاپ‌ها و پایلوت‌های فعال" },
  { label: "خدمات و مرکز نوآوری", href: "/value-add/", description: "سرمایه هوشمند، زیرساخت و منتورینگ" },
  { label: "درباره ما و تیم", href: "/about-team/", description: "هلدینگ طبیعت، ماموریت و تیم اجرایی" },
  { label: "ارسال طرح", href: "/apply/", description: "ثبت آنلاین استارتاپ و ارسال Pitch Deck", accent: true },
];

export const SECONDARY_NAV: NavItem[] = [
  { label: "چالش‌های نوآوری باز", href: "/challenges/", description: "مسائل واقعی زنجیره تامین و توزیع" },
  { label: "استارتاپ استودیو", href: "/startup-studio/", description: "هم‌آفرینی و ساخت استارتاپ از صفر کنار طبیعت" },
  { label: "نقشه اکوسیستم هلدینگ", href: "/ecosystem-map/", description: "دارایی‌ها، کارخانه‌ها و ظرفیت پایلوت طبیعت" },
  { label: "نوآوری درون‌سازمانی", href: "/corporate-innovation/", description: "کارآفرینی داخلی و ثبت ایده همکاران هلدینگ" },
  { label: "جایزه و مدار نوآوری", href: "/innovation-prize/", description: "رویداد سالانه نوآوری شرکت‌های گروه طبیعت" },
  { label: "کمیته پذیرش", href: "/admission-committee/", description: "اعضای تصمیم‌گیر و معیارهای شفاف داوری" },
  { label: "شبکه منتورها", href: "/mentors/", description: "منتورینگ تخصصی مدیران صنعت و عملیات" },
  { label: "فرآیند ارزیابی و جذب", href: "/process/", description: "۴ گام شفاف از ثبت طرح تا سرمایه‌گذاری" },
  { label: "اخبار، رویدادها و بینش‌ها", href: "/insights/", description: "گزارش‌ها، فراخوان‌ها و راهنماها" },
  { label: "گزارش‌های تخصصی PDF", href: "/reports/", description: "پژوهش‌های صنعت غذا، زنجیره سرد و CVC" },
  { label: "رویدادها و هکاتون‌ها", href: "/events/", description: "دمو دی، نشست‌های تخصصی و کمپ‌ها" },
  { label: "پادکست طبیعت‌لب", href: "/podcast/", description: "گفتگو با بنیان‌گذاران و مدیران صنعت" },
  { label: "فرصت‌های شغلی اکوسیستم", href: "/careers/", description: "همکاری با طبیعت‌لب و استارتاپ‌های پورتفولیو" },
  { label: "امور بین‌الملل", href: "/international/", description: "انتقال فناوری و همکاری‌های منطقه‌ای" },
  { label: "قوانین و تعهد محرمانگی (NDA)", href: "/terms/", description: "حفاظت از مالکیت فکری و Pitch Deckها" },
  { label: "سوالات متداول", href: "/faq/", description: "پاسخ به پرسش‌های بنیان‌گذاران" },
  { label: "تماس با ما", href: "/contact/", description: "نشانی دفتر مرکزی و ارتباط مستقیم" },
];

export const KEY_STATS = [
  { num: 18, prefix: "+", label: "استارتاپ و تیم ارزیابی‌شده", sub: "در برنامه‌های پایلوت" },
  { num: 50, prefix: "+", label: "شعبه و شبکه توزیع", sub: "پوشش سراسری کشور" },
  { num: 250, prefix: "+", label: "ناوگان لجستیک فعال", sub: "حمل‌ونقل شهری و بین‌شهری" },
  { num: 4500, prefix: "+", label: "نیروی انسانی متخصص", sub: "در اکوسیستم هلدینگ طبیعت" },
];
