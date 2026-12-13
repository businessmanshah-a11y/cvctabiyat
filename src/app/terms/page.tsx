import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, FileCheck2, Lock, Scale, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";

const CLAUSES = [
  {
    icon: Lock,
    title: "۱. محرمانگی Pitch Deck (NDA)",
    body: "تمام فایل‌ها و اطلاعات ارسالی صرفاً توسط دبیرخانه و کمیته پذیرش بررسی شده و در اختیار هیچ شخص ثالثی قرار نمی‌گیرد.",
  },
  {
    icon: ShieldCheck,
    title: "۲. حفظ کامل مالکیت فکری (IP)",
    body: "ارسال طرح یا شرکت در جلسات ارزیابی هیچ حقی نسبت به کد، برند یا مالکیت فکری استارتاپ ایجاد نمی‌کند.",
  },
  {
    icon: FileCheck2,
    title: "۳. حریم خصوصی داده‌ها",
    body: "اطلاعات تماس و رزومه‌ها فقط برای پیگیری همان درخواست استفاده شده و به درخواست شما قابل حذف است.",
  },
  {
    icon: Scale,
    title: "۴. شفافیت فرآیند پذیرش",
    body: "پذیرش نهایی منوط به تایید کمیته پذیرش است و نتیجه هر مرحله به‌صورت شفاف به تیم اعلام می‌شود.",
  },
];


export const metadata: Metadata = {
  title: "قوانین، حریم خصوصی و تعهد محرمانگی (NDA)",
  description: "چارچوب حفظ محرمانگی اسناد، مالکیت فکری استارتاپ‌ها و شرایط استفاده از سامانه Nature Hub.",
};

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="حاکمیت و محرمانگی"
        title="قوانین و تعهد محرمانگی (NDA)"
        subtitle="حفاظت کامل از اطلاعات و مالکیت فکری استارتاپ‌ها."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "قوانین و NDA" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[960px] grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-8 lg:px-10">
          {CLAUSES.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="glass-panel rounded-[24px] p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCEBE2] text-[#1F6B43]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h2 className="text-[16.5px] font-extrabold text-[#133A27]">{c.title}</h2>
                </div>
                <p className="mt-3 text-[13.5px] leading-7 text-[#4A5E53]">{c.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-6 max-w-[960px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage flex flex-wrap items-center justify-between gap-4 rounded-[22px] p-5">
            <p className="text-[13.5px] font-semibold text-[#133A27]">آماده ارسال امن طرح خود هستید؟</p>
            <Link
              href="/apply/"
              className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>فرم ارسال طرح</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner title="سوالی درباره قراردادهای پایلوت دارید؟" subtitle="با دبیرخانه Nature Hub در ارتباط باشید." />
    </div>
  );
}
