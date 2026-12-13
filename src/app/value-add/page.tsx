import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Building2, CalendarDays, Compass, Layers } from "lucide-react";
import { FUTURE_ARMS, HUB_FACILITIES, VALUE_ADD_PILLARS } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "بازوهای مرکز نوآوری و سرمایه هوشمند",
  description: "معرفی ۳ بازوی فعال (Nature Ventures، Nature Lab، Nature Advisory) و ۴ بازوی توسعه‌ای Nature Hub.",
};

export default function ValueAddPage() {
  return (
    <div>
      <PageHero
        eyebrow="بازوهای خلق ارزش Nature Hub"
        title="Nature Ventures، Nature Lab و Nature Advisory"
        subtitle="ترکیب سرمایه هوشمند، شتابدهی عملیاتی و مشاوره تخصصی دانش‌بنیان و تسهیلات."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "بازوها و خدمات مرکز نوآوری" },
        ]}
      />

      {/* 3 Core Official Arms */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUE_ADD_PILLARS.map((item) => (
              <div key={item.title} data-stagger-item className="glass-panel glass-specular-card rounded-[28px] p-4">
                <VisualSlot slotId={item.assetSlot} label={item.title} aspect="card" />
                <h2 className="mt-4 text-[18px] font-bold text-[#133A27]">{item.title}</h2>
                <p className="mt-1.5 text-[13.5px] leading-6 text-[#4A5E53]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Future / Level Expansion Arms */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="واحدهای توسعه آتی Nature Hub"
            title="اکوسیستم کامل نوآوری پیرامون هلدینگ طبیعت"
          />
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FUTURE_ARMS.map((arm) => (
              <div key={arm.title} data-stagger-item className="glass-panel-sage rounded-[24px] p-5">
                <div className="flex items-center justify-between gap-2">
                  <Layers className="h-4 w-4 text-[#1F6B43]" />
                  <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-bold text-[#133A27]">
                    {arm.tag}
                  </span>
                </div>
                <h3 dir="ltr" className="mt-3 text-right text-[18px] font-extrabold text-[#133A27]">
                  {arm.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{arm.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STP Establishment & Facilities */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[32px] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <VisualSlot
                  slotId="value-add-hub-space"
                  label="مرکز نوآوری Nature Hub"
                  aspect="hero"
                />
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="text-[12px] font-bold text-[#1F6B43]">زیرساخت و مزایای قانونی</p>
                <h2 className="text-[24px] font-extrabold text-[#133A27] sm:text-[30px]">
                  استقرار در پارک علم و فناوری + دسترسی به هلدینگ
                </h2>
                <div className="space-y-3">
                  {HUB_FACILITIES.map((fac, i) => {
                    const Icon = i === 0 ? Building2 : i === 1 ? Compass : CalendarDays;
                    return (
                      <div key={fac.title} className="flex items-center gap-4 rounded-[20px] bg-white/90 p-4">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEBE2] text-[#133A27]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-[15.5px] font-bold text-[#133A27]">{fac.title}</h3>
                          <p className="text-[13px] text-[#4A5E53]">{fac.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/apply/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>ارسال طرح</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/ecosystem-map/"
                    className="btn-primary-green inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>نقشه اکوسیستم طبیعت</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/mentors/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-[#133A27]"
                  >
                    <span>شبکه منتورها</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="آماده اجرای پایلوت یا دریافت مشاوره دانش‌بنیان هستید؟"
        subtitle="از طریق فرم آنلاین با تیم Nature Hub ارتباط بگیرید."
      />
    </div>
  );
}
