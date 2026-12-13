import { PageHero } from "@/components/ui/PageHero";
import { PodcastPlayerList } from "@/components/podcast/PodcastPlayerList";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function PodcastPage() {
  return (
    <div>
      <PageHero
        eyebrow="پادکست و ویدیوکست Nature Hub"
        title="گفتگوهای واقعی درباره نوآوری در صنعت غذا و زنجیره تامین"
        subtitle="روایت بی‌واسطه بنیان‌گذاران استارتاپ‌های پورتفولیو و مدیران عملیاتی هلدینگ طبیعت از چالش‌های اجرا و رشد."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: "پادکست Nature Hub" },
        ]}
      />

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
