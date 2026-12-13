import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "سوالات متداول",
  description: "پاسخ پرسش‌های رایج بنیان‌گذاران درباره فرآیند ارزیابی، سرمایه‌گذاری CVC، شتابدهی و حفظ محرمانگی در Nature Hub.",
};

export default function FaqPage() {
  return (
    <div>
      <PageHero
        eyebrow="سوالات متداول"
        title="پاسخ به پرسش‌های رایج بنیان‌گذاران"
        subtitle="ابهامات پرتکرار درباره شرایط ارسال طرح، زمان‌بندی بررسی و مدل‌های همکاری در Nature Hub."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "سوالات متداول" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <FaqAccordion />
        </div>
      </section>

      <CtaBanner
        title="پاسخ سوال خود را پیدا نکردید؟"
        subtitle="از طریق صفحه تماس با ما پیام خود را ارسال کنید یا مستقیماً طرح خود را ثبت نمایید."
        secondaryLabel="تماس با ما"
        secondaryHref="/contact/"
      />
    </div>
  );
}
