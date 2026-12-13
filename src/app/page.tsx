import Link from "next/link";
import { ArrowUpLeft, Flame, Sparkles } from "lucide-react";
import { SITE_META } from "@/data/site";
import { FOCUS_AREAS } from "@/data/thesis";
import { PORTFOLIO_STARTUPS } from "@/data/portfolio";
import { VALUE_ADD_PILLARS } from "@/data/team";
import { CHALLENGES } from "@/data/challenges";
import { PROCESS_STEPS } from "@/data/process";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { AnimatedStats } from "@/components/ui/AnimatedStats";
import { TypewriterHeadline } from "@/components/ui/TypewriterHeadline";

export default function HomePage() {
  return (
    <div id="top">
      {/* EDITORIAL MAGAZINE HERO */}
      <section className="pt-24 pb-8 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage relative overflow-hidden rounded-[28px] sm:rounded-[36px] p-5 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div
                  data-hero-stagger
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-semibold text-[#1F6B43] shadow-xs"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1F6B43]" />
                  <span>{SITE_META.holdingFa}</span>
                </div>

                <TypewriterHeadline prefix="نوآوری استارتاپی در " accent="مقیاس واقعی" />

                <p
                  data-hero-stagger
                  className="mt-3.5 max-w-[480px] text-[15px] leading-8 text-[#4A5E53] sm:text-[16.5px]"
                >
                  شرکت مرکز نوآوری Nature Hub؛ سرمایه‌گذاری خطرپذیر (Nature Ventures)، شتابدهی (Nature Lab) و مشاوره دانش‌بنیان (Nature Advisory).
                </p>

                <div data-hero-stagger className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/apply/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-semibold"
                  >
                    <span>ارسال طرح</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/investment-thesis/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-[#133A27] transition hover:bg-[#133A27] hover:text-white"
                  >
                    <span>حوزه‌های تمرکز</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div data-hero-stagger className="relative lg:col-span-6">
                <VisualSlot
                  slotId="home-hero-main"
                  label="مرکز نوآوری Nature Hub"
                  aspect="hero"
                />
                {/* Floating Glass Scale Badge over Hero Corner */}
                <Link
                  href="/ecosystem-map/"
                  className="glass-capsule-strong absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-[12px] font-bold text-[#133A27] transition hover:scale-[1.02]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1F6B43] text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[13px] font-extrabold">۷ کارخانه · +۸۰ شعبه · هایمارت</span>
                    <span className="block text-[11px] font-medium text-[#4A5E53]">مشاهده نقشه اکوسیستم طبیعت</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED COUNT-UP STATS STRIP */}
      <AnimatedStats />

      {/* INVESTMENT THESIS FOCUS AREAS */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="تز سرمایه‌گذاری"
            title="چهار محور تمرکز ما"
            actionLabel="جزئیات تز"
            actionHref="/investment-thesis/"
          />

          <div data-stagger-group className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FOCUS_AREAS.map((area) => (
              <Link
                key={area.id}
                href="/investment-thesis/"
                data-stagger-item
                className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[26px] p-4"
              >
                <div>
                  <VisualSlot slotId={area.assetSlot} label={area.title} aspect="card" showHoverArrow parallax />
                  <p dir="ltr" className="mt-3.5 text-right text-[11px] font-semibold text-[#4B5F54]">
                    {area.enTitle}
                  </p>
                  <h3 className="mt-1 text-[17px] font-bold text-[#133A27]">{area.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{area.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE-ADD / SMART CAPITAL */}
      <section data-scroll-reveal className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[28px] sm:rounded-[32px] p-5 sm:p-10">
            <SectionHeading
              eyebrow="سرمایه هوشمند"
              title="فراتر از سرمایه مالی"
              actionLabel="مرکز نوآوری"
              actionHref="/value-add/"
            />

            <div data-stagger-group className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {VALUE_ADD_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-stagger-item
                  className="glass-specular-card rounded-[24px] border border-white/85 bg-white/95 p-4"
                >
                  <VisualSlot slotId={pillar.assetSlot} label={pillar.title} aspect="card" parallax />
                  <h3 className="mt-4 text-[17px] font-bold text-[#133A27]">{pillar.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5-STEP HORIZONTAL PROCESS STRIP */}
      <section data-scroll-reveal className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="مسیر همکاری"
            title="از دریافت طرح تا قرارداد در ۵ گام"
            actionLabel="جزئیات فرآیند"
            actionHref="/process/"
          />

          <div data-stagger-group className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div
              data-process-line
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-11 right-12 left-12 h-px bg-gradient-to-l from-[#1F6B43]/40 via-[#1F6B43]/30 to-[#C82829]/40"
            />
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} data-stagger-item className="glass-panel glass-specular-card relative rounded-[24px] p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#133A27] text-[15px] font-extrabold text-white">
                    {step.step}
                  </span>
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11px] font-semibold text-[#133A27]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-[17px] font-bold text-[#133A27]">{step.title}</h3>
                <p className="mt-1 text-[13px] leading-6 text-[#4A5E53]">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO COHORT 01 PREVIEW */}
      <section className="cv-auto py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="پورتفولیو · دوره نخست پذیرش"
            title="ظرفیت‌های سرمایه‌گذاری و پایلوت سال اول"
            actionLabel="مشاهده ظرفیت‌ها"
            actionHref="/portfolio/"
          />

          <div data-stagger-group className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PORTFOLIO_STARTUPS.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}/`}
                data-stagger-item
                className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-4"
              >
                <div>
                  <VisualSlot slotId={item.assetSlot} label={item.name} aspect="card" showHoverArrow parallax />
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11.5px] font-semibold text-[#133A27]">
                      {item.sector}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                        item.isPilot ? "bg-[#FBE9E9] text-[#C82829]" : "bg-[#EEF4F0] text-[#4A5E53]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[19px] font-bold text-[#133A27]">{item.name}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#4A5E53]">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN CHALLENGES */}
      <section className="cv-auto py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="نوآوری باز · به‌زودی"
            title="محورهای اولویت‌دار چالش‌های صنعتی"
            actionLabel="همه محورها"
            actionHref="/challenges/"
          />

          <div data-stagger-group className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CHALLENGES.slice(0, 3).map((ch) => (
              <div key={ch.id} data-stagger-item className="glass-panel glass-specular-card rounded-[26px] p-4">
                <VisualSlot slotId={ch.assetSlot} label={ch.title} aspect="card" />
                <div className="mt-3.5 flex items-center justify-between gap-2">
                  <span className="ltr-num text-[11.5px] font-bold text-[#4B5F54]">{ch.code}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FBE9E9] px-3 py-0.5 text-[11px] font-semibold text-[#C82829]">
                    <Flame className="h-3 w-3" />
                    {ch.urgency}
                  </span>
                </div>
                <h3 className="mt-2 text-[16px] font-bold leading-snug text-[#133A27]">{ch.title}</h3>
                <Link
                  href={`/apply/?sector=${encodeURIComponent(ch.sectorValue)}&challenge=${encodeURIComponent(ch.code)}`}
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#C82829] hover:text-[#A81E20]"
                >
                  <span>ارسال راهکار</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <CtaBanner
        title="آماده مقیاس‌پذیری در هلدینگ طبیعت هستید؟"
        subtitle="طرح خود را ثبت کنید تا در کوتاه‌ترین زمان با شما گفت‌وگو کنیم."
        primaryLabel="ارسال طرح"
        primaryHref="/apply/"
        secondaryLabel="فرآیند ارزیابی"
        secondaryHref="/process/"
      />
    </div>
  );
}
