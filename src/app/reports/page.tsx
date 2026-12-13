import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, BookOpen, FileText } from "lucide-react";
import { INDUSTRY_REPORTS } from "@/data/reports";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "گزارش‌های تخصصی و مرکز پژوهش",
  description: "گزارش‌های تحلیلی FoodTech، لجستیک زنجیره سرد و راهنمای همکاری با CVCهای صنعتی (در دست تدوین).",
};

export default function ReportsPage() {
  return (
    <div>
      <PageHero
        eyebrow="مرکز پژوهش و گزارش‌های تخصصی · به‌زودی"
        title="گزارش‌های تحلیلی صنعت غذا، لجستیک و CVC"
        subtitle="نخستین مجموعه گزارش‌های پژوهشی Nature Hub در دست تدوین است؛ سرفصل‌های پیشنهادی هر گزارش را می‌توانید مشاهده و برای دریافت نسخه اول ثبت‌نام کنید."
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: "گزارش‌های تخصصی" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="در دست تدوین · انتشار به‌زودی"
            title="گزارش‌های پژوهشی Nature Hub در مرحله آماده‌سازی است"
            description="نسخه PDF گزارش‌های زیر پس از تکمیل پژوهش و تایید علمی در همین بخش منتشر می‌شود. می‌توانید روی هر عنوان کلیک کنید، سرفصل‌ها را ببینید و ایمیل خود را برای دریافت نسخه نخست ثبت کنید."
            ctaLabel="پیشنهاد موضوع پژوهشی"
            ctaHref="/contact/"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {INDUSTRY_REPORTS.map((rep) => (
              <Link
                key={rep.slug}
                href={`/reports/${rep.slug}/`}
                data-stagger-item
                className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-5"
              >
                <div>
                  <VisualSlot slotId={rep.assetSlot} label={rep.title} aspect="card" showHoverArrow />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                      {rep.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#4B5F54]">
                      <FileText className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {rep.pagesCount}
                    </span>
                  </div>
                  <h2 className="mt-3 text-[18.5px] font-extrabold leading-snug text-[#133A27] group-hover:text-[#1F6B43]">
                    {rep.title}
                  </h2>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{rep.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#133A27]/8 pt-4">
                  <span className="text-[12px] text-[#4B5F54]">{rep.publishDate}</span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#1F6B43]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>مشاهده سرفصل‌ها و پیش‌ثبت‌نام</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="پیشنهاد موضوع پژوهشی یا همکاری علمی دارید؟"
        subtitle="تیم پژوهش Nature Hub آماده همکاری با دانشگاه‌ها، اندیشکده‌ها و استارتاپ‌های داده‌محور است."
        secondaryLabel="اخبار و مقالات"
        secondaryHref="/insights/"
      />
    </div>
  );
}
