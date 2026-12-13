import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Check, ShieldAlert } from "lucide-react";
import { FOCUS_AREAS, RED_LINES, STAGE_AND_TICKET, THESIS_SUMMARY } from "@/data/thesis";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "تز سرمایه‌گذاری و ۴ ورتیکال تمرکز",
  description: "چهار محور کلیدی سرمایه‌گذاری Nature Ventures: FoodTech و AgriTech، لجستیک هوشمند، RetailTech/HoReCa و AI صنعتی.",
};

export default function InvestmentThesisPage() {
  return (
    <div>
      <PageHero
        eyebrow="تز سرمایه‌گذاری"
        title="فناوری‌های مقیاس‌پذیر زنجیره ارزش"
        subtitle={THESIS_SUMMARY}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "تز سرمایه‌گذاری" },
        ]}
      />

      {/* 4 Target Industries with Full Visual Headers */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOCUS_AREAS.map((area) => (
              <div key={area.id} className="glass-panel glass-specular-card rounded-[28px] p-5">
                <VisualSlot slotId={area.assetSlot} label={area.title} aspect="wide" />
                <div className="mt-4 flex items-center justify-between">
                  <h2 className="text-[20px] font-bold text-[#133A27]">{area.title}</h2>
                  <span dir="ltr" className="text-[11.5px] font-semibold text-[#4B5F54]">
                    {area.enTitle}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{area.fullDesc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {area.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EEF4F0] px-3 py-1 text-[12px] font-medium text-[#133A27]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stage & Ticket Size */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel-sage rounded-[28px] p-7">
              <p className="text-[12px] font-bold text-[#1F6B43]">{STAGE_AND_TICKET.stageTitle}</p>
              <p dir="ltr" className="mt-2 text-right text-[28px] font-extrabold text-[#133A27]">
                {STAGE_AND_TICKET.stageValue}
              </p>
              <p className="mt-2 text-[14px] text-[#4A5E53]">{STAGE_AND_TICKET.stageDesc}</p>
            </div>

            <div className="glass-panel-sage rounded-[28px] p-7">
              <p className="text-[12px] font-bold text-[#1F6B43]">{STAGE_AND_TICKET.ticketTitle}</p>
              <p className="mt-2 text-[28px] font-extrabold text-[#133A27]">
                {STAGE_AND_TICKET.ticketValue}
              </p>
              <p className="mt-2 text-[14px] text-[#4A5E53]">{STAGE_AND_TICKET.ticketDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Red Lines */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="glass-panel-crimson-soft rounded-[28px] p-7">
            <div className="flex items-center gap-2 text-[#C82829]">
              <ShieldAlert className="h-5 w-5" />
              <h2 className="text-[18px] font-bold">خط قرمزهای پذیرش</h2>
            </div>
            <ul className="mt-3.5 space-y-2 text-[14px] text-[#4A5E53]">
              {RED_LINES.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C82829]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/challenges/"
                className="btn-primary-green inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
              >
                <span>چالش‌های باز</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/startup-studio/"
                className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-[#133A27]"
              >
                <span>استارتاپ استودیو</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/apply/"
                className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
              >
                <span>ارسال طرح</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="طرح شما هم‌راستای تز ماست؟"
        subtitle="معرفی‌نامه تیم خود را ارسال کنید."
      />
    </div>
  );
}
