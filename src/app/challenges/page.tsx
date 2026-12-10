import Link from "next/link";
import { ArrowUpLeft, CheckCircle2, Flame } from "lucide-react";
import { CHALLENGES } from "@/data/challenges";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function ChallengesPage() {
  return (
    <div>
      <PageHero
        eyebrow="چالش‌های نوآوری باز"
        title="مسائل واقعی آماده دریافت راهکار"
        subtitle="هر چالش مستقیماً به فرم ارسال راهکار متصل است."
        tone="crimson"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "چالش‌های نوآوری باز" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] space-y-6 px-5 sm:px-8 lg:px-10">
          {CHALLENGES.map((ch) => (
            <div
              key={ch.id}
              className="glass-panel glass-specular-card grid grid-cols-1 items-center gap-6 rounded-[28px] p-5 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <VisualSlot slotId={ch.assetSlot} label={ch.title} aspect="wide" />
              </div>

              <div className="lg:col-span-7 p-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span dir="ltr" className="rounded-full bg-[#EEF4F0] px-3 py-0.5 text-[12px] font-bold text-[#133A27]">
                      {ch.code}
                    </span>
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[12px] font-semibold text-[#133A27]">
                      {ch.sectorValue}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FBE9E9] px-3 py-0.5 text-[12px] font-semibold text-[#C82829]">
                    <Flame className="h-3.5 w-3.5" />
                    {ch.urgency}
                  </span>
                </div>

                <h2 className="mt-3 text-[21px] font-extrabold text-[#133A27] sm:text-[24px]">
                  {ch.title}
                </h2>
                <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{ch.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {ch.goals.map((g) => (
                    <span
                      key={g}
                      className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3.5 py-1 text-[12px] font-medium text-[#133A27]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {g}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <Link
                    href={`/apply/?sector=${encodeURIComponent(ch.sectorValue)}`}
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>ارسال راهکار</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="راهکاری خارج از این ۳ چالش دارید؟"
        subtitle="درهای طبیعت‌لب به روی همه ایده‌های اثرگذار باز است."
        secondaryLabel="تز سرمایه‌گذاری"
        secondaryHref="/investment-thesis/"
      />
    </div>
  );
}
