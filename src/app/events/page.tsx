import { PageHero } from "@/components/ui/PageHero";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function EventsPage() {
  return (
    <div>
      <PageHero
        eyebrow="رویدادها، دمو دی و هکاتون‌ها"
        title="نشست‌های تخصصی و دورهمی‌های اکوسیستم Nature Hub"
        subtitle="فرصت دیدار مستقیم با مدیران عملیات هلدینگ طبیعت، ارائه در Demo Day و مشارکت در هکاتون‌های صنعت غذا و لجستیک."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: "رویدادها و بوت‌کمپ‌ها" },
        ]}
      />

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
