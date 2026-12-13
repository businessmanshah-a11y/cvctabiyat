import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { InsightsClient } from "@/components/insights/InsightsClient";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "اخبار، راهنماها و بینش‌ها",
  description: "راهنماهای رسمی بنیان‌گذاران درباره مدل CVC، بازوهای فعال Nature Hub و تازه‌های اکوسیستم نوآوری.",
};

export default function InsightsPage() {
  return (
    <div>
      <PageHero
        eyebrow="اخبار، راهنماها و بینش‌ها"
        title="راهنماهای رسمی و تازه‌های اکوسیستم Nature Hub"
        subtitle="یادداشت‌های رسمی درباره مدل CVC، بازوهای فعال Nature Hub و راهنمای بنیان‌گذاران؛ اخبار و اطلاعیه‌های جدید نیز به‌زودی در این بخش منتشر می‌شود."
        backdropImage="/images/insight-cvc-supply.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار، رویدادها و بینش‌ها" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="بخش تحریریه و اطلاع‌رسانی"
            title="اخبار رسمی و گزارش‌های پایلوت به‌زودی در این بخش منتشر می‌شود"
            description="هم‌اکنون ۳ راهنمای رسمی مبتنی بر سند استراتژیک Nature Hub برای آشنایی بنیان‌گذاران با فرآیند پذیرش و سرمایه‌گذاری در دسترس است."
            ctaLabel="ارسال طرح استارتاپی"
            ctaHref="/apply/"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <InsightsClient />
        </div>
      </section>

      <CtaBanner
        title="می‌خواهید در فراخوان بعدی حضور داشته باشید؟"
        subtitle="طرح خود را همین حالا ثبت کنید تا در اولویت بررسی فصل جدید قرار بگیرید."
      />
    </div>
  );
}
