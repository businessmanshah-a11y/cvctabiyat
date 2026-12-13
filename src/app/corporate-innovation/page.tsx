import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Award, Sparkles, TrendingUp } from "lucide-react";
import {
  INTRAPRENEUR_BENEFITS,
  INTRAPRENEUR_STEPS,
  MATURITY_LEVELS,
} from "@/data/corporate-innovation";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IntrapreneurForm } from "@/components/corporate/IntrapreneurForm";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "نوآوری درون‌سازمانی",
  description: "چارچوب کارآفرینی سازمانی و تبدیل دانش متخصصان هلدینگ طبیعت به پروژه‌های پایلوت و کسب‌وکارهای نوآورانه.",
};

export default function CorporateInnovationPage() {
  return (
    <div>
      <PageHero
        eyebrow="نوآوری درون‌سازمانی · برنامه توسعه‌ای"
        title="تبدیل دانش +۵,۰۰۰ متخصص هلدینگ طبیعت به ارزش پایدار"
        subtitle="چارچوب کارآفرینی سازمانی برای تبدیل ایده‌های کارکنان کارخانه‌ها و شعب پخش به پروژه‌های پایلوت و کسب‌وکارهای نوآورانه."
        backdropImage="/images/corporate-innovation-hub-960.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "درباره ما و تیم", href: "/about-team/" },
          { label: "نوآوری درون‌سازمانی" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="برنامه فاز توسعه‌ای Nature Hub · به‌زودی"
            title="سازوکار رسمی کارآفرینی درون‌سازمانی در فاز توسعه‌ای فعال می‌شود"
            description="در زیر ساختار پیشنهادی و فرم پیش‌نمایش ثبت ایده همکاران نمایش داده شده است؛ آیین‌نامه اجرایی پس از استقرار کامل ۳ بازوی اولویت‌دار سال اول ابلاغ خواهد شد."
            ctaLabel="مشاهده ۳ بازوی فعال سال اول"
            ctaHref="/value-add/"
          />
        </div>
      </section>

      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <VisualSlot
            slotId="corporate-innovation-hub"
            label="کارگاه ایده‌پردازی کارکنان و مهندسان هلدینگ طبیعت"
            aspect="cinema"
          />
        </div>
      </section>

      {/* 4-Level Innovation Maturity Model */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="مدل بلوغ نوآوری طبیعت"
            title="۴ سطح تکامل نوآوری در شرکت‌های زیرمجموعه"
            subtitle="چارچوب یکپارچه ارزیابی و ارتقای توان نوآوری در تمام شرکت‌های گروه طبیعت."
          />

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MATURITY_LEVELS.map((lv) => (
              <div
                key={lv.level}
                className="glass-panel-sage glass-specular-card flex flex-col justify-between rounded-[26px] p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#133A27] px-3.5 py-1 text-[11.5px] font-bold text-white">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {lv.level}
                  </span>
                  <h2 className="mt-4 text-[18px] font-extrabold text-[#133A27]">{lv.title}</h2>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{lv.summary}</p>
                </div>
                <div className="mt-5 rounded-[14px] bg-white/85 px-3.5 py-2.5 text-[12px] font-semibold text-[#1F6B43]">
                  خروجی: {lv.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Intrapreneurship Journey + Benefits */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeading
                eyebrow="مسیر کارآفرینی درون‌سازمانی"
                title="از یک ایده عملیاتی تا اجرا و پاداش"
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {INTRAPRENEUR_STEPS.map((st) => (
                  <div key={st.step} className="glass-panel rounded-[24px] p-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEBE2] text-[15px] font-extrabold text-[#133A27]">
                      {st.step}
                    </span>
                    <h3 className="mt-3 text-[16.5px] font-bold text-[#133A27]">{st.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel-emerald flex h-full flex-col justify-between rounded-[28px] p-6 text-white sm:p-8">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#DCEBE2]">
                    <Sparkles className="h-4 w-4" />
                    مشوق‌ها و حمایت‌های هلدینگ
                  </p>
                  <h3 className="mt-2 text-[22px] font-extrabold">چه حمایتی از همکاران نوآور می‌شود؟</h3>
                  <div className="mt-5 space-y-3.5">
                    {INTRAPRENEUR_BENEFITS.map((b) => (
                      <div key={b.title} className="rounded-[18px] border border-white/15 bg-white/10 p-4">
                        <h4 className="text-[14.5px] font-bold text-white">{b.title}</h4>
                        <p className="mt-1 text-[12.5px] leading-6 text-white/80">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link
                    href="/innovation-prize/"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#133A27] transition hover:bg-[#DCEBE2]"
                  >
                    <Award className="h-4 w-4 text-[#1F6B43]" />
                    <span>جایزه و مدار نوآوری</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/startup-studio/"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
                  >
                    <span>مسیر Spin-off</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Employee Idea Submission Form */}
      <section data-scroll-reveal id="submit-idea" className="py-6 sm:py-10">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8 lg:px-10">
          <IntrapreneurForm />
        </div>
      </section>

      <CtaBanner
        title="به دنبال معرفی پروژه واحد خود در رویداد سالانه هستید؟"
        subtitle="محورهای داوری و زمان‌بندی جایزه و مدار نوآوری طبیعت را ببینید."
        primaryLabel="جایزه نوآوری طبیعت"
        primaryHref="/innovation-prize/"
        secondaryLabel="نقشه اکوسیستم"
        secondaryHref="/ecosystem-map/"
      />
    </div>
  );
}
