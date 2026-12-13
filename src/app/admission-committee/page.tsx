import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, CheckCircle2, Clock, Scale, ShieldCheck } from "lucide-react";
import { COMMITTEE_SLA, EVALUATION_CRITERIA, GOVERNANCE_LEVELS } from "@/data/committee";
import { BOARD_MEMBERS } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";


export const metadata: Metadata = {
  title: "کمیته سرمایه‌گذاری و منشور حاکمیتی (IC Charter)",
  description: "ساختار ۳ سطحی تصمیم‌گیری، اصل استقلال ارزیابی مالی/حقوقی (DD) و معیارهای ارزیابی طرح‌ها در Nature Hub.",
};

export default function AdmissionCommitteePage() {
  return (
    <div>
      <PageHero
        eyebrow="آیین‌نامه حاکمیتی (IC Charter)"
        title="کمیته سرمایه‌گذاری و حدود اختیارات ۳ سطحی"
        subtitle="ساختار شفاف تصمیم‌گیری در Nature Hub بر پایه گزارش مستقل ارزیابی مالی (Due Diligence)."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "قیف معاملات", href: "/process/" },
          { label: "کمیته سرمایه‌گذاری" },
        ]}
      />

      {/* SLA Strip */}
      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {COMMITTEE_SLA.map((sla) => (
              <div key={sla.label} className="glass-panel-sage rounded-[22px] p-5">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1F6B43]">
                  <Clock className="h-3.5 w-3.5" />
                  {sla.label}
                </span>
                <p className="mt-1.5 text-[18px] font-extrabold text-[#133A27]">{sla.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Level Governance Charter */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="ساختار حاکمیت شرکتی"
            title="حدود اختیارات ۳ سطحی تصویب طرح‌ها"
          />

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {GOVERNANCE_LEVELS.map((gov) => (
              <div key={gov.level} data-stagger-item className="glass-panel glass-specular-card flex flex-col justify-between rounded-[26px] p-6">
                <div>
                  <span className="inline-block rounded-full bg-[#133A27] px-3.5 py-1 text-[12px] font-bold text-white">
                    {gov.level}
                  </span>
                  <h2 className="mt-4 text-[18.5px] font-extrabold text-[#133A27]">{gov.title}</h2>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{gov.scope}</p>
                </div>
                <div className="mt-5 rounded-[14px] bg-[#EEF4F0]/90 px-4 py-3 text-[12px] font-semibold text-[#133A27]">
                  <span className="text-[#1F6B43]">مرجع تصمیم: </span>
                  {gov.authority}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board Members Strip */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="اعضای هیئت‌مدیره Nature Hub"
            title="مرجع عالی تصویب سرمایه‌گذاری‌های رشد و M&A"
          />

          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {BOARD_MEMBERS.map((m) => (
              <div key={m.id} data-stagger-item className="glass-panel rounded-[24px] p-4 text-center">
                <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-[#DCEBE2]">
                  <img
                    src={`${BASE_PATH}${m.photo}`}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <h3 className="mt-3 text-[16px] font-extrabold text-[#133A27]">{m.name}</h3>
                <p className="mt-0.5 text-[12px] font-semibold text-[#1F6B43]">{m.badge}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weighted Evaluation Matrix */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald rounded-[32px] p-6 text-white sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#DCEBE2]">
                  <Scale className="h-4 w-4" />
                  ماتریس شفاف داوری
                </p>
                <h2 className="mt-2 text-[24px] font-extrabold sm:text-[30px]">
                  ۵ معیار امتیازدهی در Nature Ventures
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-[#DCEBE2]">
                <ShieldCheck className="h-4 w-4" />
                اصل استقلال گزارش DD مالی
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {EVALUATION_CRITERIA.map((cr) => (
                <div key={cr.title} className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <CheckCircle2 className="h-5 w-5 text-[#DCEBE2]" />
                    <span className="rounded-full bg-white px-3 py-0.5 text-[13px] font-extrabold text-[#133A27]">
                      وزن {cr.weight}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16.5px] font-bold text-white">{cr.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-white/80">{cr.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/apply/"
                className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-bold"
              >
                <span>ارسال طرح برای بررسی</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/process/"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
              >
                <span>قیف ۵ مرحله‌ای معاملات</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="طرح شما آماده ارائه به کمیته است؟"
        subtitle="ارسال طرح در Nature Hub تحت تعهد کامل محرمانگی (NDA) انجام می‌شود."
        secondaryLabel="هیئت‌مدیره و تیم"
        secondaryHref="/about-team/"
      />
    </div>
  );
}
