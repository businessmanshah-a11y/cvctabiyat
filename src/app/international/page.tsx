import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, CheckCircle2, Globe2, Handshake } from "lucide-react";
import { INTERNATIONAL_PILLARS } from "@/data/international";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "امور بین‌الملل و همکاری‌های برون‌مرزی",
  description: "محورهای توسعه‌ای انتقال فناوری FoodTech، همکاری با شتابدهنده‌های منطقه و مقیاس‌دهی صادراتی.",
};

export default function InternationalPage() {
  return (
    <div>
      <PageHero
        eyebrow="امور بین‌الملل و همکاری‌های برون‌مرزی · فاز توسعه‌ای"
        title="اتصال اکوسیستم نوآوری طبیعت به فناوری و بازارهای منطقه‌ای"
        subtitle="چشم‌انداز همکاری Nature Hub با شتابدهنده‌ها، شرکت‌های فناور و شرکای صادراتی منطقه برای انتقال فناوری و مقیاس‌دهی استارتاپ‌ها."
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "درباره ما و تیم", href: "/about-team/" },
          { label: "امور بین‌الملل" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="محور توسعه‌ای هم‌راستا با شبکه صادرات هلدینگ"
            title="برنامه‌های همکاری بین‌المللی در فاز توسعه‌ای اجرایی می‌شوند"
            description="شرکای بین‌المللی، استارتاپ‌های منطقه‌ای و شتابدهنده‌های همکار می‌توانند از هم‌اکنون از طریق بخش انگلیسی یا صفحه تماس برای آغاز گفتگو ارتباط بگیرند."
            ctaLabel="نسخه انگلیسی (English)"
            ctaHref="/en/"
          />
        </div>
      </section>

      {/* Pillars */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INTERNATIONAL_PILLARS.map((p) => (
              <div key={p.titleFa} className="glass-panel glass-specular-card rounded-[28px] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DCEBE2] text-[#1F6B43]">
                  <Globe2 className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[19px] font-extrabold text-[#133A27]">{p.titleFa}</h2>
                <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{p.descFa}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tagsFa.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[12px] font-medium text-[#133A27]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* English Gateway Banner */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald rounded-[32px] p-6 text-white sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <VisualSlot slotId="value-scale" label="همکاری‌های بین‌المللی Nature Hub" aspect="wide" />
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#DCEBE2]">
                  <Handshake className="h-4 w-4" />
                  درگاه انگلیسی شرکای بین‌المللی
                </p>
                <h2 className="text-[24px] font-extrabold sm:text-[30px]">
                  معرفی رسمی Nature Hub به شرکا و استارتاپ‌های خارجی
                </h2>
                <p className="text-[14px] leading-7 text-white/80">
                  برای ارسال معرفی‌نامه رسمی به شرکای فناوری خارجی، نمایشگاه‌های بین‌المللی و استارتاپ‌های منطقه‌ای می‌توانید مستقیماً از نسخه انگلیسی وب‌سایت استفاده کنید.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/en/international/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-bold"
                  >
                    <span>مشاهده نسخه انگلیسی (English Portal)</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
                  >
                    <span>تماس با واحد بین‌الملل</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="پیشنهاد همکاری بین‌المللی یا انتقال فناوری دارید؟"
        subtitle="با تیم توسعه اکوسیستم و بین‌الملل Nature Hub در ارتباط باشید."
        secondaryLabel="نسخه انگلیسی"
        secondaryHref="/en/"
      />
    </div>
  );
}
