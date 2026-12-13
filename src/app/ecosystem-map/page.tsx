import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { ECOSYSTEM_METRICS, SCALE_PATH_STEPS } from "@/data/ecosystem";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EcosystemRadialMap } from "@/components/ecosystem/EcosystemRadialMap";
import { EcosystemExplorer } from "@/components/ecosystem/EcosystemExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "نقشه اکوسیستم هلدینگ طبیعت",
  description: "نقشه تعاملی ۷ مجتمع کارخانه‌ای، +۸۰ شعبه پخش سراسری، هایمارت، شرکت‌های هم‌گروه و بازوهای Nature Hub.",
};

export default function EcosystemMapPage() {
  return (
    <div>
      <PageHero
        eyebrow="نقشه اکوسیستم و دارایی‌های هلدینگ طبیعت"
        title="بستر واقعی برای تست و مقیاس‌دهی استارتاپ شما"
        subtitle="در Nature Hub، «سرمایه هوشمند» یعنی دسترسی مستقیم به کارخانه‌های تولید غذا، سردخانه‌ها، بیش از ۵۰ شعبه توزیع و +۲۵۰ ناوگان فعال."
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "خدمات و مرکز نوآوری", href: "/value-add/" },
          { label: "نقشه اکوسیستم هلدینگ" },
        ]}
      />

      {/* Interactive Radial Hub-and-Spoke Ecosystem Map */}
      <section className="pb-8 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <EcosystemRadialMap />
        </div>
      </section>

      {/* Macro Holding Metrics Strip */}
      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {ECOSYSTEM_METRICS.map((m) => (
              <div key={m.label} className="glass-panel-sage rounded-[22px] p-5">
                <span className="text-[11.5px] font-semibold text-[#1F6B43]">{m.label}</span>
                <p className="mt-1 text-[22px] font-extrabold text-[#133A27] sm:text-[26px]">{m.value}</p>
                <p className="mt-0.5 text-[12px] text-[#4A5E53]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Layer Ecosystem Map */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="لایه به لایه زنجیره ارزش"
            title="دارایی‌های آماده همکاری با استارتاپ‌ها"
            subtitle="لایه مرتبط با محصول خود را انتخاب کنید تا ظرفیت پایلوت و چالش‌های فعال آن را ببینید."
          />
          <div className="mt-7">
            <EcosystemExplorer />
          </div>
        </div>
      </section>

      {/* Scale Path Banner */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald rounded-[32px] p-6 text-white sm:p-10">
            <p className="text-[12px] font-bold text-[#DCEBE2]">مسیر رشد در اکوسیستم طبیعت</p>
            <h2 className="mt-2 text-[24px] font-extrabold sm:text-[30px]">
              چگونه یک پایلوت محدود به مقیاس سراسری می‌رسد؟
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SCALE_PATH_STEPS.map((st) => (
                <div key={st.step} className="rounded-[22px] border border-white/15 bg-white/10 p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[15px] font-extrabold text-[#133A27]">
                    {st.step}
                  </span>
                  <h3 className="mt-3.5 text-[17px] font-bold text-white">{st.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-white/80">{st.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/apply/"
                className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-bold"
              >
                <span>ارسال طرح برای پایلوت</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/corporate-innovation/"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
              >
                <span>نوآوری درون‌سازمانی هلدینگ</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="محصول شما در کدام لایه زنجیره ارزش طبیعت می‌نشیند؟"
        subtitle="طرح خود را بفرستید تا واحد میزبان پایلوت را با هم مشخص کنیم."
        secondaryLabel="چالش‌های باز"
        secondaryHref="/challenges/"
      />
    </div>
  );
}
