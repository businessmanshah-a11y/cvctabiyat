import Link from "next/link";
import { ArrowUpLeft, CheckCircle2, Clock, Scale, ShieldCheck } from "lucide-react";
import { COMMITTEE_MEMBERS, COMMITTEE_SLA, EVALUATION_CRITERIA } from "@/data/committee";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function AdmissionCommitteePage() {
  return (
    <div>
      <PageHero
        eyebrow="کمیته پذیرش و سرمایه‌گذاری"
        title="شفافیت کامل در داوری، معیارها و زمان‌بندی تصمیم‌گیری"
        subtitle="در طبیعت‌لب، هر طرح استارتاپی بر اساس ۵ معیار وزن‌دار توسط ترکیبی از مدیران سرمایه‌گذاری و عملیات هلدینگ ارزیابی می‌شود."
        backdropImage="/images/committee-boardroom-960.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "فرآیند ارزیابی", href: "/process/" },
          { label: "کمیته پذیرش" },
        ]}
      />

      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <VisualSlot
            slotId="committee-boardroom"
            label="جلسه کمیته پذیرش و سرمایه‌گذاری طبیعت‌لب"
            aspect="cinema"
          />
        </div>
      </section>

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
                <p className="mt-1.5 text-[20px] font-extrabold text-[#133A27]">{sla.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Members */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="اعضای تصمیم‌گیر"
            title="ترکیب کمیته پذیرش و سرمایه‌گذاری"
            subtitle="حضور هم‌زمان تیم CVC و مدیران عملیات باعث می‌شود تصمیم‌گیری هم سریع باشد و هم مبتنی بر واقعیت بازار."
          />

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMITTEE_MEMBERS.map((member) => (
              <div key={member.id} className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-5">
                <div>
                  <VisualSlot slotId={member.assetSlot} label={member.roleTitle} aspect="portrait" />
                  <span className="mt-4 inline-block rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                    {member.department}
                  </span>
                  <h3 className="mt-3 text-[18.5px] font-bold text-[#133A27]">{member.roleTitle}</h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{member.bio}</p>
                </div>

                <div className="mt-4 rounded-[16px] bg-[#EEF4F0]/85 px-4 py-3 text-[12px] font-semibold text-[#133A27]">
                  <span className="text-[#1F6B43]">محور ارزیابی: </span>
                  {member.evaluationFocus}
                </div>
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
                  ۵ معیار امتیازدهی کمیته پذیرش
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-[#DCEBE2]">
                <ShieldCheck className="h-4 w-4" />
                حفظ کامل محرمانگی Pitch Deck
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {EVALUATION_CRITERIA.map((cr) => (
                <div
                  key={cr.title}
                  className="rounded-[22px] border border-white/15 bg-white/10 p-5 backdrop-blur-xs"
                >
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
                <span>ارسال طرح برای بررسی کمیته</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/process/"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
              >
                <span>مشاهده ۴ گام فرآیند</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="طرح شما آماده ارائه به کمیته است؟"
        subtitle="فرم ارسال طرح را تکمیل کنید تا ظرف ۵ تا ۷ روز کاری بازخورد اولیه دریافت کنید."
        secondaryLabel="شبکه منتورها"
        secondaryHref="/mentors/"
      />
    </div>
  );
}
