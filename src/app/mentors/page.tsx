import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { LaunchPreviewBanner } from "@/components/ui/LaunchStatusBadge";
import { MentorsDirectory } from "@/components/mentors/MentorsDirectory";
import { CtaBanner } from "@/components/ui/CtaBanner";


export const metadata: Metadata = {
  title: "شبکه منتورهای صنعتی",
  description: "کارگروه‌های تخصصی منتورینگ Nature Hub در حوزه‌های تولید، لجستیک، پخش B2B، هوش مصنوعی و دانش‌بنیان.",
};

export default function MentorsPage() {
  return (
    <div>
      <PageHero
        eyebrow="شبکه منتورهای صنعتی Nature Hub · در حال تکمیل"
        title="کارگروه‌های منتورینگ و راهبری تخصصی Nature Hub"
        subtitle="تیم‌های منتخب Nature Lab و Nature Ventures به تجربه مدیران عملیات، تولید، لجستیک، فروش و دانش‌بنیان هلدینگ متصل می‌شوند."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "خدمات و مرکز نوآوری", href: "/value-add/" },
          { label: "شبکه منتورها" },
        ]}
      />

      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <LaunchPreviewBanner
            badge="در حال تکمیل اعضای شبکه منتورها"
            title="معرفی رسمی منتورهای هر کارگروه به‌زودی منتشر می‌شود"
            description="ساختار ۶ کارگروه تخصصی منتورینگ متناسب با زیرساخت‌های هلدینگ طبیعت طراحی شده است و پروفایل فردی راهبران پس از تکمیل عضویت در این صفحه درج خواهد شد."
            ctaLabel="اعلام آمادگی برای عضویت به‌عنوان منتور"
            ctaHref="/contact/"
          />
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <MentorsDirectory />
        </div>
      </section>

      <CtaBanner
        title="هنوز طرح خود را در Nature Hub ثبت نکرده‌اید؟"
        subtitle="با ثبت طرح در دبیرخانه، علاوه بر ارزیابی سرمایه‌گذاری، به شبکه منتورها و زیرساخت پایلوت متصل می‌شوید."
        secondaryLabel="خدمات مرکز نوآوری"
        secondaryHref="/value-add/"
      />
    </div>
  );
}
