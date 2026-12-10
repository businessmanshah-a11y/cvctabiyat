export interface InnovationChallenge {
  id: string;
  code: string;
  title: string;
  sectorValue: string;
  urgency: string;
  summary: string;
  goals: string[];
  assetSlot: string;
}

export const CHALLENGES: InnovationChallenge[] = [
  {
    id: "waste-inventory",
    code: "CH-01",
    title: "کاهش ضایعات و مدیریت هوشمند انبار",
    sectorValue: "زنجیره تامین",
    urgency: "اولویت‌دار",
    summary: "پایش تاریخ انقضا و دقت موجودی در انبارهای منطقه‌ای.",
    goals: ["موجودی لحظه‌ای", "کاهش ضایعات", "هشدار پیشگیرانه"],
    assetSlot: "challenge-inventory",
  },
  {
    id: "fleet-routing",
    code: "CH-02",
    title: "بهینه‌سازی مسیر و زمان‌بندی ناوگان",
    sectorValue: "لجستیک",
    urgency: "فوری",
    summary: "مسیریابی هوشمند برای بیش از ۲۵۰ ناوگان توزیع سراسری.",
    goals: ["کاهش هزینه حمل", "تحویل به‌موقع", "مدیریت پویا"],
    assetSlot: "challenge-fleet",
  },
  {
    id: "retail-loyalty",
    code: "CH-03",
    title: "تحلیل رفتار خرید و وفادارسازی",
    sectorValue: "هوش مصنوعی",
    urgency: "پذیرش باز",
    summary: "شخصی‌سازی پیشنهادها در شبکه خرده‌فروشی.",
    goals: ["تحلیل سبد خرید", "پیشنهاد هوشمند", "افزایش بازگشت"],
    assetSlot: "challenge-loyalty",
  },
];
