import { CHALLENGES } from "@/data/challenges";
import { PageHero } from "@/components/ui/PageHero";
import { ChallengesExplorer } from "@/components/challenges/ChallengesExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function ChallengesPage() {
  const openCount = CHALLENGES.filter((c) => c.status === "open").length;

  return (
    <div>
      <PageHero
        eyebrow="فراخوان‌ها و ریورس پیچ (Reverse Pitch)"
        title="مسائل واقعی هلدینگ طبیعت، آماده دریافت راهکار"
        subtitle="هر فراخوان مستقیماً از سوی واحدهای عملیاتی هلدینگ تعریف شده و با بودجه پایلوت و مسیر قرارداد تجاری همراه است."
        tone="crimson"
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "چالش‌های نوآوری باز" },
        ]}
      />

      {/* Quick KPI Strip */}
      <section className="pb-4">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="glass-panel-crimson-soft rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#C82829]">فراخوان‌های فعال</span>
              <p className="mt-1 text-[24px] font-extrabold text-[#133A27]">{openCount} چالش باز</p>
            </div>
            <div className="glass-panel rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#4B5F54]">مدت اجرای پایلوت</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#133A27]">۸ تا ۱۲ هفته میدانی</p>
            </div>
            <div className="glass-panel-sage rounded-[22px] p-5">
              <span className="text-[12px] font-semibold text-[#1F6B43]">پشتیبانی و مقیاس</span>
              <p className="mt-1 text-[22px] font-extrabold text-[#133A27]">تامین بودجه + قرارداد تجاری</p>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <ChallengesExplorer />
        </div>
      </section>

      <CtaBanner
        title="راهکاری خارج از این فراخوان‌ها دارید؟"
        subtitle="درهای Nature Hub به روی همه ایده‌های اثرگذار در زنجیره ارزش باز است."
        secondaryLabel="استارتاپ استودیو"
        secondaryHref="/startup-studio/"
      />
    </div>
  );
}
