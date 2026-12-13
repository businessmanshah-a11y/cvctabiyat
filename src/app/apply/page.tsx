import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpLeft, HelpCircle, ListChecks } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ApplyForm } from "@/components/forms/ApplyForm";


export const metadata: Metadata = {
  title: "ارسال طرح و درخواست سرمایه‌گذاری",
  description: "ثبت Pitch Deck و درخواست همکاری با Nature Ventures، شتابدهی Nature Lab یا مشاوره دانش‌بنیان Nature Advisory.",
};

export default function ApplyPage() {
  return (
    <div>
      <PageHero
        eyebrow="ارسال طرح استارتاپی"
        title="ثبت درخواست سرمایه‌گذاری یا پایلوت عملیاتی"
        subtitle="اگر راهکاری دارید که می‌تواند در مقیاس بزرگ اثرگذار باشد، اطلاعات اولیه تیم خود را ثبت کنید تا بررسی شود."
        tone="crimson"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "ارسال طرح" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Suspense fallback={<div className="glass-panel rounded-[28px] p-8 text-[14px]">در حال بارگذاری فرم...</div>}>
                <ApplyForm />
              </Suspense>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="glass-panel-sage rounded-[24px] p-6">
                <ListChecks className="h-6 w-6 text-[#1F6B43]" />
                <h2 className="mt-3 text-[18px] font-bold text-[#133A27]">مراحل بررسی چطور است؟</h2>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">
                  از ثبت فرم تا غربالگری اولیه، جلسه ارزیابی و اجرای پایلوت، همه مراحل شفاف و زمان‌بندی‌شده است.
                </p>
                <Link
                  href="/process/"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F6B43]"
                >
                  <span>مشاهده فرآیند ارزیابی و جذب</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>

              <div className="glass-panel rounded-[24px] p-6">
                <HelpCircle className="h-6 w-6 text-[#1F6B43]" />
                <h2 className="mt-3 text-[18px] font-bold text-[#133A27]">سوالی درباره شرایط دارید؟</h2>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">
                  پاسخ سوالات رایج درباره ثبت شرکت، زمان بررسی و امکان همکاری پایلوت را در سوالات متداول ببینید.
                </p>
                <Link
                  href="/faq/"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F6B43]"
                >
                  <span>مشاهده سوالات متداول</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
