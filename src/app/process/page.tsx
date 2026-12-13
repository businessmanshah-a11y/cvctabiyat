import type { Metadata } from "next";
import { PROCESS_STEPS } from "@/data/process";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "فرآیند ۵ مرحله‌ای ارزیابی و جذب",
  description: "مسیر شفاف از دریافت طرح و غربالگری تا جلسه هم‌افزایی، ارزیابی مستقل DD و تصویب در کمیته سرمایه‌گذاری.",
};

export default function ProcessPage() {
  return (
    <div>
      <PageHero
        eyebrow="قیف جریان معاملات (Deal Flow Funnel)"
        title="۵ گام شفاف از جذب طرح تا سرمایه‌گذاری و پایلوت"
        subtitle="مسیر استاندارد ارزیابی در Nature Ventures، Nature Lab و واحد مشاوره Nature Advisory."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "قیف جریان معاملات" },
        ]}
      />

      <section data-scroll-reveal className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <VisualSlot
            slotId="process-journey"
            label="قیف جریان معاملات Nature Hub"
            aspect="cinema"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                data-stagger-item
                className="glass-panel glass-specular-card flex flex-col justify-between rounded-[26px] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#133A27] text-[15px] font-extrabold text-white">
                      {step.step}
                    </span>
                    <span className="rounded-full bg-[#DCEBE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#133A27]">
                      {step.duration}
                    </span>
                  </div>
                  <h2 className="mt-4 text-[17px] font-bold text-[#133A27]">{step.title}</h2>
                  <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">{step.summary}</p>
                </div>

                <div className="mt-5 rounded-[14px] bg-[#EEF4F0]/85 px-3 py-2.5 text-[11.5px] font-semibold text-[#1F6B43]">
                  {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="گام اول را همین امروز بردارید"
        subtitle="ارسال طرح کمتر از ۵ دقیقه زمان می‌برد. آیین‌نامه کمیته سرمایه‌گذاری را هم ببینید."
        secondaryLabel="کمیته سرمایه‌گذاری"
        secondaryHref="/admission-committee/"
      />
    </div>
  );
}
