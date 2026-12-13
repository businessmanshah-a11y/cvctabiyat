import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, ListOrdered } from "lucide-react";
import { INDUSTRY_REPORTS } from "@/data/reports";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { ReportDownloadBox } from "@/components/reports/ReportDownloadBox";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return INDUSTRY_REPORTS.map((r) => ({ slug: r.slug }));
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const report = INDUSTRY_REPORTS.find((r) => r.slug === slug);

  if (!report) {
    notFound();
  }

  return (
    <div>
      <PageHero
        eyebrow={`${report.code} · ${report.category} · ${report.publishDate}`}
        title={report.title}
        subtitle={report.summary}
        tone="sage"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "گزارش‌های تخصصی", href: "/reports/" },
          { label: report.code },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <VisualSlot slotId={report.assetSlot} label={report.title} aspect="wide" />

              <div className="glass-panel-sage rounded-[26px] p-6 sm:p-7">
                <h2 className="text-[18px] font-extrabold text-[#133A27]">یافته‌ها و محورهای کلیدی گزارش</h2>
                <ul className="mt-3.5 space-y-2.5 text-[14px] leading-7 text-[#133A27]">
                  {report.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#1F6B43]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#133A27]">
                  <ListOrdered className="h-5 w-5 text-[#1F6B43]" />
                  <h2 className="text-[18px] font-extrabold">فهرست فصل‌های گزارش</h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[#4A5E53]">
                  {report.tableOfContents.map((ch) => (
                    <li key={ch} className="rounded-[14px] bg-[#F8FAF8] px-4 py-2.5 font-semibold text-[#133A27]">
                      {ch}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="glass-panel rounded-[22px] p-5 flex items-center justify-between text-[13px]">
                <span className="inline-flex items-center gap-2 font-bold text-[#133A27]">
                  <FileText className="h-4 w-4 text-[#1F6B43]" />
                  مشخصات فایل
                </span>
                <span className="rounded-full bg-[#DCEBE2] px-3 py-1 font-bold text-[#133A27]">
                  {report.pagesCount}
                </span>
              </div>

              <ReportDownloadBox reportTitle={report.title} reportCode={report.code} />

              <Link
                href="/reports/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
              >
                <ArrowRight className="h-4 w-4" />
                <span>بازگشت به همه گزارش‌ها</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="طرحی هم‌راستا با یافته‌های این گزارش دارید؟"
        subtitle="پروپوزال خود را برای بررسی در کمیته پذیرش Nature Hub ارسال کنید."
        secondaryLabel="چالش‌های باز"
        secondaryHref="/challenges/"
      />
    </div>
  );
}
