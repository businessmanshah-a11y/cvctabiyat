import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Check, Layers, Sparkles } from "lucide-react";
import { STUDIO_STEPS, STUDIO_TRACKS, STUDIO_VALUE_PROPS } from "@/data/startup-studio";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "Nature Lab، استودیو و Venture Client",
  description: "آشنایی با شتابدهنده Nature Lab (۵–۱۵٪)، Nature Studio (۵۱–۸۰٪)، Venture Client و Nature Advisory.",
};

export default function StartupStudioPage() {
  return (
    <div>
      <PageHero
        eyebrow="استارتاپ استودیو و هم‌آفرینی (Venture Building)"
        title="ساخت استارتاپ از صفر، در کنار مقیاس هلدینگ طبیعت"
        subtitle="اگر بنیان‌گذار فنی یا محصولی هستید و هنوز ایده نهایی یا اولین مشتری بزرگ ندارید، در استارتاپ استودیو Nature Hub روی مسائل واقعی صنعت غذا و توزیع هم‌آفرینی می‌کنیم."
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "تز سرمایه‌گذاری", href: "/investment-thesis/" },
          { label: "استارتاپ استودیو" },
        ]}
      />

      {/* Studio Value Props */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_VALUE_PROPS.map((prop) => (
              <div key={prop.title} className="glass-panel glass-specular-card rounded-[26px] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DCEBE2] text-[#133A27]">
                  <Sparkles className="h-5 w-5 text-[#1F6B43]" />
                </span>
                <h2 className="mt-4 text-[17px] font-bold text-[#133A27]">{prop.title}</h2>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Co-Creation Model */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="مسیر هم‌آفرینی"
            title="از کشف مسئله تا استقلال شرکت (Spin-off)"
            subtitle="ساختار شفاف ۴ مرحله‌ای برای کاهش ریسک راه‌اندازی استارتاپ‌های صنعتی."
          />

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STUDIO_STEPS.map((st) => (
              <div
                key={st.step}
                className="glass-panel-sage glass-specular-card flex flex-col justify-between rounded-[26px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#133A27] text-[16px] font-extrabold text-white">
                      {st.step}
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-0.5 text-[11.5px] font-semibold text-[#133A27]">
                      {st.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#133A27]">{st.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-[#4A5E53]">{st.desc}</p>
                </div>
                <div className="mt-5 rounded-[14px] bg-white/85 px-3.5 py-2.5 text-[12px] font-semibold text-[#1F6B43]">
                  {st.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Studio Tracks */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="محورهای پذیرش هم‌بنیان‌گذار (EIR)"
            title="حوزه‌های اولویت‌دار هم‌آفرینی"
            subtitle="تیم‌ها و متخصصانی که در این ۳ حوزه تجربه اجرایی دارند در اولویت جذب استودیو هستند."
          />

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDIO_TRACKS.map((tr) => (
              <div key={tr.id} className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-5">
                <div>
                  <VisualSlot slotId={tr.assetSlot} label={tr.title} aspect="card" />
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11px] font-bold text-[#133A27]">
                      <Layers className="h-3 w-3 text-[#1F6B43]" />
                      مسیر استودیو
                    </span>
                    <span dir="ltr" className="text-[11px] font-semibold text-[#4B5F54]">
                      {tr.enTitle}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18.5px] font-bold text-[#133A27]">{tr.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{tr.desc}</p>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#133A27]/8 pt-4">
                  {tr.highlights.map((hl) => (
                    <p key={hl} className="flex items-center gap-2 text-[12.5px] font-semibold text-[#133A27]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#1F6B43]" />
                      <span>{hl}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/apply/?track=studio"
              className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3 text-[14px] font-bold"
            >
              <span>درخواست عضویت به‌عنوان هم‌بنیان‌گذار</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/challenges/"
              className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-[#133A27]"
            >
              <span>مشاهده چالش‌های باز</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="آماده ساخت محصول بعدی صنعت غذا و لجستیک هستید؟"
        subtitle="رزومه یا طرح اولیه خود را از مسیر استارتاپ استودیو ارسال کنید."
        primaryLabel="ثبت درخواست هم‌آفرینی"
        primaryHref="/apply/?track=studio"
        secondaryLabel="کمیته پذیرش"
        secondaryHref="/admission-committee/"
      />
    </div>
  );
}
