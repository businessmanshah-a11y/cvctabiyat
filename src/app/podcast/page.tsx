import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { PodcastPlayerList } from "@/components/podcast/PodcastPlayerList";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "پادکست و ویدیوکست",
  description: "گفتگوهای تخصصی درباره نوآوری در صنعت غذا، زنجیره تامین و CVC در پادکست Nature Hub (فصل اول در مرحله تولید).",
};

export default function PodcastPage() {
  return (
    <div>
      <PageHero
        eyebrow="پادکست و ویدیوکست Nature Hub · به‌زودی"
        title="گفتگوهای واقعی درباره نوآوری در صنعت غذا و زنجیره تامین"
        subtitle="فصل اول پادکست Nature Hub در مرحله تولید است؛ در زیر ساختار پخش‌کننده و محورهای برنامه‌ریزی‌شده فصل اول را مشاهده می‌کنید."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: "پادکست Nature Hub" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="فصل اول در مرحله تولید"
            title="پادکست رسمی Nature Hub به‌زودی منتشر می‌شود"
            description="بخش پخش‌کننده صوتی و آرشیو اپیزودها آماده راه‌اندازی است و نخستین گفتگوها با مدیران هلدینگ طبیعت و بنیان‌گذاران حوزه فودتک و لجستیک به‌زودی در این صفحه منتشر خواهد شد."
            ctaLabel="پیشنهاد مهمان یا موضوع"
            ctaHref="/contact/"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <PodcastPlayerList />
        </div>
      </section>

      <CtaBanner
        title="داستان یا تجربه ارزشمندی در صنعت غذا و لجستیک دارید؟"
        subtitle="برای حضور در اپیزودهای آینده پادکست Nature Hub با تیم محتوا در ارتباط باشید."
        primaryLabel="ارتباط با تیم محتوا"
        primaryHref="/contact/"
        secondaryLabel="رویدادها"
        secondaryHref="/events/"
      />
    </div>
  );
}
