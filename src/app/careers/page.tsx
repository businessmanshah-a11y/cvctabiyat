import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CareersBoard } from "@/components/careers/CareersBoard";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "فرصت‌های شغلی و همکاری",
  description: "موقعیت‌های شغلی فعال در شرکت مرکز نوآوری Nature Hub (اولویت P1 تا P5) در کنار تیم هلدینگ طبیعت.",
};

export default function CareersPage() {
  return (
    <div>
      <PageHero
        eyebrow="فرصت‌های شغلی اکوسیستم Nature Hub"
        title="در کنار تیم Nature Hub و استارتاپ‌های پورتفولیو بسازید"
        subtitle="موقعیت‌های شغلی باز در تیم سرمایه‌گذاری Nature Hub و استارتاپ‌های تحت حمایت ما در حوزه‌های هوش مصنوعی، IoT و تجارت B2B."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "درباره ما و تیم", href: "/about-team/" },
          { label: "فرصت‌های شغلی" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <CareersBoard />
        </div>
      </section>

      <CtaBanner
        title="بنیان‌گذار فنی هستید و به دنبال ساخت استارتاپ خودتان هستید؟"
        subtitle="به جای استخدام، به‌عنوان هم‌بنیان‌گذار در استارتاپ استودیو Nature Hub همراه ما شوید."
        primaryLabel="استارتاپ استودیو"
        primaryHref="/startup-studio/"
        secondaryLabel="پورتفولیو"
        secondaryHref="/portfolio/"
      />
    </div>
  );
}
