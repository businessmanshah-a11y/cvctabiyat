import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Award, CalendarDays, CheckCircle2, Compass, Trophy } from "lucide-react";
import { ORBIT_ROLES, PRIZE_TIMELINE, PRIZE_TRACKS } from "@/data/innovation-prize";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "جایزه و مدار نوآوری طبیعت",
  description: "محورهای داوری و ساختار جایزه نوآوری هلدینگ طبیعت برای تقدیر از پروژه‌های برتر (به‌زودی).",
};

export default function InnovationPrizePage() {
  return (
    <div>
      <PageHero
        eyebrow="جایزه و مدار نوآوری طبیعت · به‌زودی"
        title="رویداد سالانه تقدیر از پروژه‌ها و تیم‌های نوآور هلدینگ"
        subtitle="چارچوب جایزه نوآوری طبیعت برای شناسایی، داوری استاندارد و مقیاس‌دهی بهترین نوآوری‌های عملیاتی و فناورانه در میان شرکت‌های گروه."
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "نوآوری درون‌سازمانی", href: "/corporate-innovation/" },
          { label: "جایزه و مدار نوآوری" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="برنامه فاز توسعه‌ای · تقویم به‌زودی"
            title="فراخوان نخستین دوره جایزه نوآوری طبیعت به‌زودی اعلام می‌شود"
            description="محورهای رقابت و ساختار ۴ مرحله‌ای داوری در این صفحه معرفی شده است و تاریخ دقیق فراخوان پس از تصویب نهایی در هلدینگ منتشر خواهد شد."
            ctaLabel="آشنایی با بازوهای فعال"
            ctaHref="/value-add/"
          />
        </div>
      </section>

      {/* 4 Award Tracks */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="محورهای رقابت و داوری"
            title="چهار محور اصلی جایزه نوآوری طبیعت"
            subtitle="پروژه‌های اجراشده و ایده‌های دارای پایلوت در یکی از این ۴ محور ارزیابی می‌شوند."
          />

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PRIZE_TRACKS.map((tr) => (
              <div key={tr.code} className="glass-panel glass-specular-card rounded-[28px] p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEBE2] px-3.5 py-1 text-[12px] font-bold text-[#133A27]">
                    <Trophy className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {tr.code}
                  </span>
                </div>
                <h2 className="mt-4 text-[19.5px] font-extrabold text-[#133A27]">{tr.title}</h2>
                <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{tr.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tr.examples.map((ex) => (
                    <span
                      key={ex}
                      className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[12px] font-medium text-[#133A27]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="تقویم اجرایی"
            title="زمان‌بندی مراحل جایزه نوآوری"
          />

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRIZE_TIMELINE.map((item) => (
              <div
                key={item.phase}
                className="glass-panel-sage glass-specular-card flex flex-col justify-between rounded-[26px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 items-center justify-center rounded-xl bg-[#133A27] px-3.5 text-[13px] font-extrabold text-white">
                      {item.phase}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {item.dateRange}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17.5px] font-bold text-[#133A27]">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-[#4A5E53]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Orbit & Ambassadors */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald rounded-[32px] p-6 text-white sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <VisualSlot
                  slotId="innovation-prize-trophy"
                  label="تندیس جایزه نوآوری هلدینگ طبیعت"
                  aspect="wide"
                />
              </div>

              <div className="space-y-4 lg:col-span-7">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#DCEBE2]">
                  <Compass className="h-4 w-4" />
                  مدار نوآوری و سفیران واحدها
                </p>
                <h2 className="text-[24px] font-extrabold sm:text-[30px]">
                  هم‌افزایی شرکت‌های زیرمجموعه در یک مدار مشترک
                </h2>

                <div className="space-y-3 pt-1">
                  {ORBIT_ROLES.map((role) => (
                    <div key={role.title} className="rounded-[20px] border border-white/15 bg-white/10 p-4">
                      <h3 className="flex items-center gap-2 text-[15.5px] font-bold text-white">
                        <Award className="h-4 w-4 text-[#DCEBE2]" />
                        <span>{role.title}</span>
                      </h3>
                      <p className="mt-1 text-[13px] leading-6 text-white/80">{role.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/corporate-innovation/#submit-idea"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-bold"
                  >
                    <span>ثبت پروژه / ایده واحد</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/challenges/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
                  >
                    <span>چالش‌های نوآوری باز</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="آماده شرکت در دوره جدید جایزه نوآوری طبیعت هستید؟"
        subtitle="ایده یا پروژه اجراشده خود را در دبیرخانه نوآوری درون‌سازمانی ثبت کنید."
        primaryLabel="ثبت ایده و پروژه"
        primaryHref="/corporate-innovation/#submit-idea"
        secondaryLabel="نقشه اکوسیستم هلدینگ"
        secondaryHref="/ecosystem-map/"
      />
    </div>
  );
}
