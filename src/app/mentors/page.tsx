import { PageHero } from "@/components/ui/PageHero";
import { MentorsDirectory } from "@/components/mentors/MentorsDirectory";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function MentorsPage() {
  return (
    <div>
      <PageHero
        eyebrow="شبکه منتورهای صنعتی Nature Hub"
        title="تجربه اجرایی مدیران صنعت، در کنار تیم‌های استارتاپی"
        subtitle="تیم‌های حاضر در برنامه‌های پایلوت و پورتفولیو Nature Hub می‌توانند جلسات منتورینگ تخصصی با مدیران عملیات، تولید، لجستیک و سرمایه‌گذاری هلدینگ برگزار کنند."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "خدمات و مرکز نوآوری", href: "/value-add/" },
          { label: "شبکه منتورها" },
        ]}
      />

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
