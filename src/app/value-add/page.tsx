import Link from "next/link";
import { ArrowUpLeft, Building2, CalendarDays, Compass } from "lucide-react";
import { HUB_FACILITIES, VALUE_ADD_PILLARS } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function ValueAddPage() {
  return (
    <div>
      <PageHero
        eyebrow="خدمات و مرکز نوآوری"
        title="سرمایه هوشمند و زیرساخت واقعی"
        subtitle="دسترسی به شبکه توزیع، منتورینگ عملیاتی و فضای کار تیمی."
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "خدمات و مرکز نوآوری" },
        ]}
      />

      {/* Smart Capital Pillars with Photos */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUE_ADD_PILLARS.map((item) => (
              <div key={item.title} className="glass-panel glass-specular-card rounded-[28px] p-4">
                <VisualSlot slotId={item.assetSlot} label={item.title} aspect="card" />
                <h2 className="mt-4 text-[18px] font-bold text-[#133A27]">{item.title}</h2>
                <p className="mt-1.5 text-[13.5px] leading-6 text-[#4A5E53]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Center Space */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[32px] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <VisualSlot
                  slotId="value-add-hub-space"
                  label="فضای کار مرکز نوآوری طبیعت‌لب"
                  aspect="hero"
                />
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="text-[12px] font-bold text-[#1F6B43]">امکانات مرکز نوآوری</p>
                <h2 className="text-[24px] font-extrabold text-[#133A27] sm:text-[30px]">
                  فضای کار، کارگاه‌ها و Demo Day
                </h2>
                <div className="space-y-3">
                  {HUB_FACILITIES.map((fac, i) => {
                    const Icon = i === 0 ? Building2 : i === 1 ? Compass : CalendarDays;
                    return (
                      <div key={fac.title} className="flex items-center gap-4 rounded-[20px] bg-white/90 p-4">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEBE2] text-[#133A27]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-[15.5px] font-bold text-[#133A27]">{fac.title}</h3>
                          <p className="text-[13px] text-[#4A5E53]">{fac.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/apply/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>ارسال طرح</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/mentors/"
                    className="btn-primary-green inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>شبکه منتورهای صنعتی</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/ecosystem-map/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-[#133A27]"
                  >
                    <span>نقشه دارایی‌های هلدینگ</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-[#133A27]"
                  >
                    <span>هماهنگی بازدید</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: Traditional Capital vs TabiatLab Smart Capital */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="glass-panel rounded-[26px] p-6 sm:p-8">
              <p className="text-[12px] font-bold text-[#4B5F54]">سرمایه‌گذاری سنتی</p>
              <h3 className="mt-2 text-[20px] font-bold text-[#133A27]">فقط تامین مالی</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#4A5E53]">
                <li>• تمرکز صرف بر سرمایه نقدی بدون زیرساخت عملیاتی</li>
                <li>• چالش طولانی برای جذب اولین مشتری بزرگ سازمانی</li>
                <li>• نبود بستر تست واقعی در زنجیره تامین و توزیع</li>
              </ul>
            </div>

            <div className="glass-panel-emerald rounded-[26px] p-6 sm:p-8 text-white">
              <p className="text-[12px] font-bold text-[#DCEBE2]">سرمایه هوشمند طبیعت‌لب</p>
              <h3 className="mt-2 text-[20px] font-extrabold">سرمایه + مقیاس واقعی هلدینگ</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/90">
                <li>✓ اجرای مستقیم پایلوت در بیش از ۵۰ شعبه و ۲۵۰ ناوگان</li>
                <li>✓ اتصال سریع به تصمیم‌گیران و مدیران عملیات گروه</li>
                <li>✓ فضای کار اختصاصی، منتورینگ تخصصی و قرارداد تجاری</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="آماده اجرای پایلوت در شبکه توزیع هستید؟"
        subtitle="طرح خود را ارسال کنید."
      />
    </div>
  );
}
