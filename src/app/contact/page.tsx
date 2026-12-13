import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactInfoCard } from "@/components/forms/ContactInfoCard";
import { VisualSlot } from "@/components/ui/VisualSlot";


export const metadata: Metadata = {
  title: "تماس با ما",
  description: "نشانی دفتر مرکزی، تلفن‌های رسمی و راه‌های ارتباط مستقیم با دبیرخانه مرکز نوآوری Nature Hub.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="تماس با ما"
        title="ارتباط با مرکز نوآوری و دفتر مرکزی"
        subtitle="برای هماهنگی جلسات، همکاری‌های اکوسیستمی یا پرسش‌های عمومی با ما در تماس باشید."
        backdropImage="/images/contact-hq-map.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "تماس با ما" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <ContactInfoCard />
              <VisualSlot
                slotId="contact-hq-map"
                label="دفتر مرکزی هلدینگ طبیعت"
                aspect="wide"
              />
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
