import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpLeft, Building2, CheckCircle2, Flame } from "lucide-react";
import { PORTFOLIO_STARTUPS } from "@/data/portfolio";
import { CHALLENGES } from "@/data/challenges";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return PORTFOLIO_STARTUPS.map((item) => ({ slug: item.slug }));
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = PORTFOLIO_STARTUPS.find((s) => s.slug === slug);

  if (!item) {
    notFound();
  }

  const relatedChallenge = item.relatedChallengeSlug
    ? CHALLENGES.find((c) => c.slug === item.relatedChallengeSlug)
    : null;

  return (
    <div>
      <PageHero
        eyebrow={`${item.sector} · ${item.stage} · ${item.status}`}
        title={item.name}
        subtitle={item.summary}
        backdropImage={`/images/${item.assetSlot}.webp`}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "پورتفولیو", href: "/portfolio/" },
          { label: item.name },
        ]}
      />

      {/* KPI Metric Strip */}
      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <div className="glass-panel rounded-[20px] p-4">
              <span className="text-[11.5px] text-[#4B5F54]">سال شروع همکاری</span>
              <p className="mt-1 text-[20px] font-extrabold text-[#133A27]">{item.foundedYear}</p>
            </div>
            <div className="glass-panel rounded-[20px] p-4">
              <span className="text-[11.5px] text-[#4B5F54]">حوزه و مرحله</span>
              <p className="mt-1 text-[16px] font-bold text-[#133A27]">
                {item.sector} · <span dir="ltr">{item.stage}</span>
              </p>
            </div>
            <div className="glass-panel rounded-[20px] p-4">
              <span className="text-[11.5px] text-[#4B5F54]">وضعیت همکاری</span>
              <p className="mt-1 text-[17px] font-bold text-[#1F6B43]">{item.status}</p>
            </div>
            <div className="glass-panel-sage rounded-[20px] p-4">
              <span className="text-[11.5px] text-[#1F6B43]">{item.impactLabel}</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#133A27]">{item.impactMetric}</p>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <VisualSlot slotId={`${item.assetSlot}-detail`} label={item.name} aspect="wide" />

              <div className="glass-panel rounded-[22px] p-5">
                <div className="flex items-center gap-2 text-[#1F6B43]">
                  <Building2 className="h-4 w-4" />
                  <span className="text-[12px] font-bold">واحد میزبان در هلدینگ طبیعت</span>
                </div>
                <p className="mt-1.5 text-[14px] font-bold text-[#133A27]">{item.holdingUnit}</p>
              </div>

              {relatedChallenge && (
                <div className="glass-panel-crimson-soft rounded-[22px] p-5">
                  <div className="flex items-center gap-2 text-[#C82829]">
                    <Flame className="h-4 w-4" />
                    <span className="text-[12px] font-bold">چالش مرتبط در Nature Hub ({relatedChallenge.code})</span>
                  </div>
                  <p className="mt-1.5 text-[14px] font-bold text-[#133A27]">{relatedChallenge.title}</p>
                  <Link
                    href={`/challenges/${relatedChallenge.slug}/`}
                    className="mt-2.5 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#C82829] hover:underline"
                  >
                    <span>مشاهده جزئیات فراخوان</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/portfolio/"
                  className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>بازگشت به پورتفولیو</span>
                </Link>
                <Link
                  href="/careers/"
                  className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                >
                  <span>فرصت‌های شغلی</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/apply/"
                  className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                >
                  <span>ثبت طرح مشابه</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-bold text-[#133A27]">مسئله</h2>
                <p className="mt-2 text-[14.5px] leading-8 text-[#4A5E53]">{item.problem}</p>
              </div>

              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-bold text-[#133A27]">راه‌حل</h2>
                <p className="mt-2 text-[14.5px] leading-8 text-[#4A5E53]">{item.solution}</p>
              </div>

              <div className="glass-panel-sage rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-bold text-[#133A27]">دستاوردها</h2>
                <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#133A27]">
                  {item.achievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="راهکاری مشابه برای زنجیره تامین دارید؟"
        subtitle="طرح خود را ارسال کنید تا فرصت پایلوت یا سرمایه‌گذاری مشترک را بررسی کنیم."
      />
    </div>
  );
}
