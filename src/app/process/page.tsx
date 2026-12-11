import { PROCESS_STEPS } from "@/data/process";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function ProcessPage() {
  return (
    <div>
      <PageHero
        eyebrow="فرآیند ارزیابی و جذب"
        title="۴ گام شفاف از ثبت طرح تا پایلوت"
        subtitle="مسیر ارزیابی ساختاریافته، سریع و شفاف."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "فرآیند ارزیابی" },
        ]}
      />

      {/* Cinematic Visual Bridge Banner */}
      <section data-scroll-reveal className="pb-6">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <VisualSlot
            slotId="process-journey"
            label="پل میان نوآوری استارتاپی و مقیاس سازمانی"
            aspect="cinema"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="glass-panel glass-specular-card flex flex-col justify-between rounded-[26px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#133A27] text-[17px] font-extrabold text-white">
                      {step.step}
                    </span>
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11.5px] font-semibold text-[#133A27]">
                      {step.duration}
                    </span>
                  </div>
                  <h2 className="mt-4 text-[19px] font-bold text-[#133A27]">{step.title}</h2>
                  <p className="mt-2 text-[13.5px] leading-6 text-[#4A5E53]">{step.summary}</p>
                </div>

                <div className="mt-5 rounded-[14px] bg-[#EEF4F0]/80 px-3.5 py-2.5 text-[12px] font-semibold text-[#133A27]">
                  {step.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="گام اول را همین امروز بردارید"
        subtitle="تکمیل فرم ارسال طرح کمتر از ۵ دقیقه زمان می‌برد. معیارهای دقیق داوری را در صفحه کمیته پذیرش ببینید."
        secondaryLabel="کمیته پذیرش و معیارها"
        secondaryHref="/admission-committee/"
      />
    </div>
  );
}
