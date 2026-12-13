import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpLeft,
  Building2,
  CalendarClock,
  CheckCircle2,
  Flame,
  Lock,
  Target,
  Wallet,
} from "lucide-react";
import { CHALLENGES } from "@/data/challenges";
import { PORTFOLIO_STARTUPS } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return CHALLENGES.map((item) => ({ slug: item.slug }));
}

export default async function ChallengeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = CHALLENGES.find((c) => c.slug === slug);

  if (!challenge) {
    notFound();
  }

  const isOpen = challenge.status === "open";
  const relatedStartup = challenge.relatedPortfolioSlug
    ? PORTFOLIO_STARTUPS.find((s) => s.slug === challenge.relatedPortfolioSlug)
    : null;

  return (
    <div>
      <PageHero
        eyebrow={`${challenge.code} · ${challenge.sectorValue}`}
        title={challenge.title}
        subtitle={challenge.summary}
        tone={isOpen ? "crimson" : "sage"}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "چالش‌های نوآوری باز", href: "/challenges/" },
          { label: challenge.code },
        ]}
      />

      {/* Metadata KPI Strip */}
      <section className="pb-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-panel rounded-[22px] p-4">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B5F54]">
                {isOpen ? <Flame className="h-3.5 w-3.5 text-[#C82829]" /> : <Lock className="h-3.5 w-3.5" />}
                وضعیت فراخوان
              </span>
              <p className={`mt-1.5 text-[17px] font-extrabold ${isOpen ? "text-[#C82829]" : "text-[#4B5F54]"}`}>
                {challenge.urgency}
              </p>
            </div>

            <div className="glass-panel rounded-[22px] p-4">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B5F54]">
                <CalendarClock className="h-3.5 w-3.5 text-[#1F6B43]" />
                مهلت ارسال پروپوزال
              </span>
              <p className="mt-1.5 text-[16px] font-bold text-[#133A27]">{challenge.deadline}</p>
            </div>

            <div className="glass-panel rounded-[22px] p-4">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B5F54]">
                <Building2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                واحد متقاضی در هلدینگ
              </span>
              <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#133A27]">{challenge.sponsorUnit}</p>
            </div>

            <div className="glass-panel-sage rounded-[22px] p-4">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1F6B43]">
                <Wallet className="h-3.5 w-3.5" />
                حمایت و بودجه پایلوت
              </span>
              <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#133A27]">{challenge.pilotBudget}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <VisualSlot slotId={challenge.assetSlot} label={challenge.title} aspect="wide" />

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/challenges/"
                  className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>همه فراخوان‌ها</span>
                </Link>

                {isOpen && (
                  <Link
                    href={`/apply/?challenge=${encodeURIComponent(challenge.code)}&sector=${encodeURIComponent(challenge.sectorValue)}`}
                    className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-[13px] font-semibold"
                  >
                    <span>ارسال پروپوزال برای این چالش</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                )}
              </div>

              {relatedStartup && (
                <div className="glass-panel-sage rounded-[24px] p-5">
                  <p className="text-[11.5px] font-bold text-[#1F6B43]">تجربه مشابه در پورتفولیو Nature Hub</p>
                  <h3 className="mt-1.5 text-[17px] font-extrabold text-[#133A27]">{relatedStartup.name}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#4A5E53]">{relatedStartup.summary}</p>
                  <Link
                    href={`/portfolio/${relatedStartup.slug}/`}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#1F6B43] hover:text-[#133A27]"
                  >
                    <span>مشاهده مطالعه موردی</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-extrabold text-[#133A27]">شرح کامل مسئله عملیاتی</h2>
                <p className="mt-2.5 text-[14.5px] leading-8 text-[#4A5E53]">{challenge.problemStatement}</p>
              </div>

              <div className="glass-panel-sage rounded-[26px] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#133A27]">
                  <Target className="h-5 w-5 text-[#1F6B43]" />
                  <h2 className="text-[18px] font-extrabold">شاخص‌های کلیدی موفقیت (KPIهای ارزیابی)</h2>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#133A27]">
                  {challenge.kpis.map((kpi) => (
                    <li key={kpi} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6B43]" />
                      <span>{kpi}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-extrabold text-[#133A27]">اقلام تحویلی مورد انتظار در فاز پایلوت</h2>
                <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#4A5E53]">
                  {challenge.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F6B43]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title={isOpen ? `آماده ارائه راهکار برای ${challenge.code} هستید؟` : "راهکار مشابهی برای زنجیره تامین دارید؟"}
        subtitle="پروپوزال یا Pitch Deck تیم خود را ارسال کنید تا ظرف ۵ تا ۷ روز کاری بررسی شود."
        primaryLabel={isOpen ? "ارسال راهکار مستقیم" : "ارسال طرح جدید"}
        primaryHref={
          isOpen
            ? `/apply/?challenge=${encodeURIComponent(challenge.code)}&sector=${encodeURIComponent(challenge.sectorValue)}`
            : "/apply/"
        }
        secondaryLabel="فرآیند ارزیابی و کمیته"
        secondaryHref="/admission-committee/"
      />
    </div>
  );
}
