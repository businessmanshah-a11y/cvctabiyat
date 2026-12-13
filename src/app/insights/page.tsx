import { PageHero } from "@/components/ui/PageHero";
import { InsightsClient } from "@/components/insights/InsightsClient";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function InsightsPage() {
  return (
    <div>
      <PageHero
        eyebrow="اخبار، رویدادها و بینش‌ها"
        title="تازه‌های اکوسیستم نوآوری و سرمایه‌گذاری Nature Hub"
        subtitle="گزارش‌های تحلیلی، فراخوان‌های پایلوت و راهنماهای کاربردی برای بنیان‌گذاران."
        backdropImage="/images/insight-cvc-supply.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار، رویدادها و بینش‌ها" },
        ]}
      />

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
