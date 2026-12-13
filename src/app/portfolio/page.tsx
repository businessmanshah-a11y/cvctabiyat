import { Quote } from "lucide-react";
import { FOUNDER_QUOTE } from "@/data/portfolio";
import { PageHero } from "@/components/ui/PageHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function PortfolioPage() {
  return (
    <div>
      <PageHero
        eyebrow="پورتفولیو و سوابق همکاری"
        title="استارتاپ‌ها و پایلوت‌های Nature Hub"
        subtitle="فهرست استارتاپ‌های سرمایه‌گذاری‌شده و پایلوت‌های عملیاتی فعال در اکوسیستم طبیعت."
        backdropImage="/images/portfolio-radyab-yar.webp"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "پورتفولیو" },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <PortfolioGrid />
        </div>
      </section>

      {/* Founder Quote */}
      <section data-scroll-reveal className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[32px] p-8 sm:p-11">
            <Quote className="h-9 w-9 text-[#1F6B43]/50" />
            <blockquote className="mt-4 max-w-[820px] text-[20px] font-bold leading-relaxed text-[#133A27] sm:text-[24px]">
              {FOUNDER_QUOTE.quote}
            </blockquote>
            <p className="mt-4 text-[13.5px] font-semibold text-[#1F6B43]">
              {FOUNDER_QUOTE.author} — <span className="font-normal text-[#4A5E53]">{FOUNDER_QUOTE.role}</span>
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="تیم بعدی در پورتفولیوی Nature Hub باشید"
        subtitle="فرقی نمی‌کند در مرحله پایلوت اولیه باشید یا آماده جذب سرمایه؛ طرح خود را برای بررسی ارسال کنید."
      />
    </div>
  );
}
