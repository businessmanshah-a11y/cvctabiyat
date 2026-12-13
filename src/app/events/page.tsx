import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "رویدادها، دمو دی و هکاتون‌ها",
  description: "تقویم رویدادها، دمودی دوره نخست Nature Lab و نشست‌های تخصصی صنعت غذا و لجستیک (به‌زودی).",
};

export default function EventsPage() {
  return (
    <div>
      <PageHero
        eyebrow="رویدادها، دمو دی و هکاتون‌ها · به‌زودی"
        title="تقویم رویدادها و نشست‌های اکوسیستم Nature Hub"
        subtitle="برنامه رویدادهای سال نخست در حال تدوین است؛ از هم‌اکنون می‌توانید برای دریافت اطلاع‌رسانی و پیش‌ثبت‌نام اقدام کنید."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: "رویدادها و بوت‌کمپ‌ها" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="تقویم سال اول در حال تدوین"
            title="تاریخ دقیق نخستین رویدادها به‌زودی اعلام می‌شود"
            description="قالب رویدادهای رسمی Nature Hub شامل دمودی Nature Lab، نشست مدیران ۷ کارخانه و هکاتون داده در زیر معرفی شده است. با ثبت‌نام اولیه، در اولویت دعوت‌نامه قرار خواهید گرفت."
            ctaLabel="ارتباط برای همکاری رویدادی"
            ctaHref="/contact/"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <EventsExplorer />
        </div>
      </section>

      <CtaBanner
        title="می‌خواهید در دمو دی بعدی طرح خود را ارائه دهید؟"
        subtitle="طرح استارتاپی خود را ارسال کنید تا وارد فرآیند پذیرش فصل جدید شوید."
        secondaryLabel="پادکست Nature Hub"
        secondaryHref="/podcast/"
      />
    </div>
  );
}
