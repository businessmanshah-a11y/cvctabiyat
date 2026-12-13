export interface OfficialPerson {
  id: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  photo: string;
}

export const VALUE_ADD_PILLARS = [
  {
    title: "Nature Ventures (CVC · اولویت ۱)",
    desc: "سرمایه‌گذاری هوشمند در استارتاپ‌های مرحله رشد و معاملات M&A هم‌افزا با ۷ کارخانه و +۸۰ شعبه طبیعت.",
    assetSlot: "value-pilot",
  },
  {
    title: "Nature Lab (شتابدهنده · اولویت ۲)",
    desc: "جذب تیم‌های اولیه، تست سریع MVP در بستر واقعی و مدل سهامداری استاندارد ۵ تا ۱۵ درصد.",
    assetSlot: "value-scale",
  },
  {
    title: "Nature Advisory (مشاوره دانش‌بنیان · فعال)",
    desc: "دانش‌بنیان‌کردن شرکت‌های هلدینگ و استارتاپ‌ها و جذب تسهیلات، گرنت‌ها و معافیت‌های مالیاتی.",
    assetSlot: "value-add-hub-space",
  },
];

export const FUTURE_ARMS = [
  { title: "Nature Studio", tag: "سهم ۵۱ تا ۸۰٪", desc: "خلق کسب‌وکار از صفر در شکاف‌های استراتژیک صنعت غذا و پخش." },
  { title: "Venture Client", tag: "نوآوری باز", desc: "خرید محصول یا پایلوت سریع از استارتاپ‌های بالغ بدون الزام به سهامداری." },
  { title: "Coworking Space", tag: "استقرار تیم‌ها", desc: "فضای کار اشتراکی مدرن در پارک علم و فناوری برای جامعه نوآوری طبیعت." },
  { title: "Nature Academy", tag: "آموزش و مهارت", desc: "بوت‌کمپ‌ها و دوره‌های تخصصی کارآفرینی برای استارتاپ‌ها و مدیران هلدینگ." },
];

export const HUB_FACILITIES = [
  {
    title: "اولویت استقرار در پارک علم و فناوری",
    desc: "بهره‌مندی از معافیت‌های مالیاتی ماده ۹ و اتصال مستقیم به هسته‌های فناور دانشگاهی.",
  },
  {
    title: "پایلوت مستقیم در ۷ کارخانه و +۸۰ شعبه",
    desc: "دسترسی واقعی به کارخانه‌های آمل، ساوه، شیراز، قزوین، مامونیه و شبکه پخش سراسری.",
  },
  {
    title: "خدمات فعال Nature Advisory",
    desc: "همراهی تخصصی در اخذ تاییدیه دانش‌بنیان و تسهیلات صندوق نوآوری و شکوفایی.",
  },
];

export const ABOUT_STORY = {
  holding:
    "شرکت مستقل Nature Hub، بازوی راهبردی نوآوری و سرمایه‌گذاری هلدینگ طبیعت (طبیعت سبز پارس کهن) با ۷ مجتمع کارخانه‌ای، +۸۰ شعبه پخش و +۵,۰۰۰ نیروی متخصص.",
  vision:
    "تبدیل شدن Nature Hub به برترین شرکت نوآوری و CVC در زنجیره ارزش صنایع غذایی، کشاورزی هوشمند، لجستیک و خرده‌فروشی ایران.",
  mission:
    "شناسایی، سرمایه‌گذاری و شتابدهی استارتاپ‌ها از طریق Nature Ventures و Nature Lab، و توانمندسازی دانش‌بنیان شرکت‌های هلدینگ طبیعت.",
  values: [
    { title: "تمرکز عمودی دقیق", desc: "سرمایه‌گذاری صرفاً روی ۴ عمود هم‌افزا با هلدینگ." },
    { title: "سرمایه هوشمند واقعی", desc: "اتصال به ۷ کارخانه، +۸۰ شعبه و هایمارت." },
    { title: "استقلال ارزیابی مالی", desc: "تصمیم‌گیری مبتنی بر گزارش مستقل Due Diligence." },
    { title: "خلق ارزش سریع", desc: "خدمات فعال Nature Advisory از روز اول." },
  ],
};

export const BOARD_MEMBERS: OfficialPerson[] = [
  {
    id: "eng-mokhtariani",
    name: "مهندس مختاریانی",
    role: "رئیس هیئت‌مدیره Nature Hub · مدیرعامل هلدینگ طبیعت",
    badge: "رئیس هیئت‌مدیره",
    bio: "مدیرعامل هلدینگ صنایع غذایی طبیعت (طبیعت سبز پارس کهن) و راهبر عالی سیاست‌های کلان و تخصیص سرمایه گروه.",
    photo: "/images/official/board-4.jpg",
  },
  {
    id: "morteza-danesh",
    name: "مرتضی دانش",
    role: "مدیرعامل و عضو هیئت‌مدیره Nature Hub",
    badge: "مدیرعامل (CEO)",
    bio: "راهبری کلان و اجرایی شرکت مستقل Nature Hub، توسعه Nature Ventures و Nature Lab و مدیریت تیم عملیاتی.",
    photo: "/images/official/board-2.jpg",
  },
  {
    id: "dr-mokhtariani",
    name: "دکتر محمود مختاریانی",
    role: "عضو هیئت‌مدیره Nature Hub",
    badge: "عضو هیئت‌مدیره",
    bio: "مشارکت در تصمیم‌گیری‌های راهبردی، تصویب برنامه‌های توسعه و نظارت عالیه سرمایه‌گذاری.",
    photo: "/images/official/board-1.jpg",
  },
  {
    id: "masoud-farsi",
    name: "مسعود فارسی",
    role: "عضو هیئت‌مدیره Nature Hub",
    badge: "عضو هیئت‌مدیره",
    bio: "مشارکت در حاکمیت شرکتی، هم‌افزایی سازمانی و توسعه سرمایه انسانی با هلدینگ طبیعت.",
    photo: "/images/official/board-3.jpg",
  },
];

export const EXECUTIVE_TEAM: OfficialPerson[] = [
  {
    id: "exec-danesh",
    name: "مرتضی دانش",
    role: "مدیرعامل · Head of Nature Hub",
    badge: "مدیریت عامل",
    bio: "راهبری کلان شرکت مستقل Nature Hub، مدیریت روابط با هیئت‌مدیره هلدینگ و ریاست تیم اجرایی.",
    photo: "/images/official/board-2.jpg",
  },
  {
    id: "exec-khalili",
    name: "علی خلیلی",
    role: "سرپرست CVC · Nature Ventures",
    badge: "اولویت ۱ · فعال",
    bio: "راهبری سرمایه‌گذاری‌های خطرپذیر شرکتی (CVC)، ارزیابی هم‌افزایی استارتاپ‌ها و معاملات M&A.",
    photo: "/images/official/ali-khalili.jpg",
  },
  {
    id: "exec-nazari",
    name: "مهدی نظری",
    role: "مشاور نوآوری · Nature Advisory",
    badge: "واحد فعال",
    bio: "مشاوره تخصصی دانش‌بنیان‌شدن شرکت‌های هلدینگ و استارتاپ‌ها و جذب تسهیلات و گرنت‌های نوآوری.",
    photo: "/images/official/mehdi-nazari.jpg",
  },
];

export const OPEN_POSITIONS = [
  { title: "کارشناس ارشد مالی، تحلیل سرمایه‌گذاری و قراردادها", type: "اولویت ۱ · ستادی", dept: "مالی و DD" },
  { title: "متخصص جذب و شبکه‌سازی اکوسیستم (Deal Flow Manager)", type: "اولویت ۲ · فوری", dept: "Nature Ventures" },
  { title: "مدیر شتابدهنده و پورتفولیو (Nature Lab)", type: "اولویت ۳", dept: "Nature Lab" },
];
