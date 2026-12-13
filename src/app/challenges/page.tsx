import type { Metadata } from "next";
import { CHALLENGES } from "@/data/challenges";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { ChallengesExplorer } from "@/components/challenges/ChallengesExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "چالش‌های نوآوری باز و ریورس پیچ",
  description: "محورهای اولویت‌دار چالش‌های صنعتی در ۷ کارخانه، شبکه پخش سراسری و هایمارت (فراخوان رسمی به‌زودی).",
};

export default function ChallengesPage() {
  const openCount = CHALLENGES.length;

  return (
    <div>
      <PageHero
        eyebrow="نوآوری باز و ریورس پیچ · به‌زودی"
        title="محورهای اولویت‌دار چالش‌های صنعتی هلدینگ طبیعت"
        subtitle="فراخوان‌های رسمی Reverse Pitch در حال تدوین با مدیران ۷ کارخانه و شبکه پخش است؛ تیم‌های دارای راهکار می‌توانند از هم‌اکنون اعلام آمادگی کنند."
        tone="crimson"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "چالش‌های نوآوری باز" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="در حال تدوین بریف رسمی با واحدهای هلدینگ"
            title="فراخوان‌های رسمی چالش‌های صنعتی به‌زودی منتشر می‌شوند"
            description="بریف فنی، شاخص‌های ارزیابی و بودجه هر چالش پس از نهایی‌شدن با واحدهای کارخانه‌ای و پخش در این صفحه منتشر خواهد شد. در صورت داشتن راهکار آماده، می‌توانید هم‌اکنون طرح خود را پیش‌ثبت‌نام کنید."
            ctaLabel="اعلام آمادگی و ارسال راهکار"
            ctaHref="/apply/"
          />
        </div>
      </section>

      {/* Quick KPI Strip */}
      <section className="pb-4 pt-2">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="glass-panel-crimson-soft rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#C82829]">محورهای اولویت‌دار</span>
              <p className="mt-1 text-[24px] font-extrabold text-[#133A27]">{openCount} محور کلیدی</p>
            </div>
            <div className="glass-panel rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#4B5F54]">بستر تست و پایلوت</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#133A27]">۷ کارخانه و +۸۰ شعبه</p>
            </div>
            <div className="glass-panel-sage rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#1F6B43]">مسیر همکاری</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#133A27]">پایلوت · Venture Client · CVC</p>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ChallengesExplorer />
        </div>
      </section>

      <CtaBanner
        title="راهکاری خارج از این فراخوان‌ها دارید؟"
        subtitle="درهای Nature Hub به روی همه ایده‌های اثرگذار در زنجیره ارزش باز است."
        secondaryLabel="استارتاپ استودیو"
        secondaryHref="/startup-studio/"
      />
    </div>
  );
}
