import Link from "next/link";
import { ArrowUpLeft, FileCheck2, Lock, Scale, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";

const CLAUSES = [
  {
    icon: Lock,
    title: "۱. تعهد محرمانگی اطلاعات و Pitch Deck (NDA)",
    body: "تمامی فایل‌های معرفی طرح (Pitch Deck)، مدل‌های مالی، مستندات فنی و اطلاعات تیم‌ها که از طریق فرم‌های وب‌سایت طبیعت‌لب ارسال می‌شوند، صرفاً در اختیار دبیرخانه و اعضای کمیته پذیرش قرار می‌گیرند و بدون رضایت کتبی بنیان‌گذاران در اختیار هیچ شخص ثالثی قرار نخواهند گرفت.",
  },
  {
    icon: ShieldCheck,
    title: "۲. حفظ کامل مالکیت فکری استارتاپ‌ها (IP Protection)",
    body: "ارسال طرح، شرکت در جلسات ارزیابی یا ارائه در دمو دی هیچ‌گونه حقی نسبت به مالکیت فکری، کد منبع یا علامت تجاری استارتاپ برای هلدینگ طبیعت ایجاد نمی‌کند. مالکیت فکری به‌طور کامل متعلق به تیم بنیان‌گذار باقی می‌ماند و در صورت ورود به فاز پایلوت یا سرمایه‌گذاری، شرایط به‌صورت شفاف در قرارداد رسمی تنظیم می‌شود.",
  },
  {
    icon: FileCheck2,
    title: "۳. حریم خصوصی و نگهداری داده‌های کاربران",
    body: "اطلاعات تماس، ایمیل و رزومه‌های ثبت‌شده در بخش‌های ارسال طرح، رویدادها، گزارش‌های تخصصی و فرصت‌های شغلی صرفاً برای پیگیری همان درخواست و اطلاع‌رسانی مرتبط با برنامه‌های طبیعت‌لب استفاده می‌شود و هر زمان به درخواست کاربر قابل حذف است.",
  },
  {
    icon: Scale,
    title: "۴. شرایط استفاده از فراخوان‌ها و وب‌سایت",
    body: "ارسال پروپوزال برای فراخوان‌های نوآوری باز به معنای پذیرش خودکار برای اجرای پایلوت یا سرمایه‌گذاری نیست؛ پذیرش نهایی منوط به طی فرآیند ۴ گامی ارزیابی و تایید کمیته پذیرش خواهد بود. در هر مرحله نتیجه ارزیابی به‌صورت شفاف و محترمانه به تیم اعلام می‌شود.",
  },
];

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="حاکمیت، حریم خصوصی و محرمانگی"
        title="قوانین استفاده و تعهدنامه محرمانگی ارسال طرح (NDA)"
        subtitle="اعتماد بنیان‌گذاران سرمایه اصلی ماست. تمام طرح‌ها و فایل‌های ارسالی به طبیعت‌لب تحت حفاظت کامل محرمانگی و احترام به مالکیت فکری بررسی می‌شوند."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "قوانین و تعهد محرمانگی" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[960px] space-y-5 px-4 sm:px-8 lg:px-10">
          {CLAUSES.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="glass-panel rounded-[26px] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#DCEBE2] text-[#1F6B43]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="text-[18.5px] font-extrabold text-[#133A27]">{c.title}</h2>
                </div>
                <p className="mt-3.5 text-[14.5px] leading-8 text-[#4A5E53]">{c.body}</p>
              </div>
            );
          })}

          <div className="glass-panel-sage flex flex-wrap items-center justify-between gap-4 rounded-[24px] p-6">
            <p className="text-[13.5px] font-semibold text-[#133A27]">
              سوالی درباره مفاد محرمانگی یا قراردادهای پایلوت دارید؟
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/apply/"
                className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
              >
                <span>بازگشت به فرم ارسال طرح</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/contact/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
              >
                <span>تماس با دبیرخانه</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="آماده ارسال امن Pitch Deck تیم خود هستید؟"
        subtitle="فایل شما ظرف ۵ تا ۷ روز کاری توسط تیم سرمایه‌گذاری بررسی می‌شود."
        secondaryLabel="کمیته پذیرش"
        secondaryHref="/admission-committee/"
      />
    </div>
  );
}
