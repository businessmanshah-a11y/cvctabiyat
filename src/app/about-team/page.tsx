import Link from "next/link";
import { ArrowUpLeft, Briefcase, HeartHandshake, Target } from "lucide-react";
import { ABOUT_STORY, OPEN_POSITIONS, TEAM_MEMBERS } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export default function AboutTeamPage() {
  return (
    <div>
      <PageHero
        eyebrow="درباره ما و تیم"
        title="پیوند اعتبار هلدینگ طبیعت با چابکی اکوسیستم استارتاپی"
        subtitle={ABOUT_STORY.holding}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "درباره ما و تیم" },
        ]}
      />

      {/* Mission & Values */}
      <section data-scroll-reveal className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-panel-emerald flex flex-col justify-between rounded-[28px] p-8 text-white lg:col-span-5">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Target className="h-6 w-6 text-[#DCEBE2]" />
                </div>
                <p className="mt-5 text-[12px] font-semibold text-[#DCEBE2]">ماموریت طبیعت‌لب</p>
                <h2 className="mt-2 text-[24px] font-extrabold leading-snug">{ABOUT_STORY.mission}</h2>
              </div>
              <p className="mt-6 text-[13.5px] leading-7 text-white/75">
                با تکیه بر تجربه هلدینگ طبیعت سبز پارس کهن از سال ۱۳۹۱، در کنار بنیان‌گذاران جسور می‌ایستیم.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {ABOUT_STORY.values.map((val) => (
                <div key={val.title} className="glass-panel rounded-[24px] p-6">
                  <HeartHandshake className="h-5 w-5 text-[#1F6B43]" />
                  <h3 className="mt-3 text-[17px] font-bold text-[#133A27]">{val.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section data-scroll-reveal className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[24px] font-extrabold text-[#133A27] sm:text-[30px]">
              تیم اجرایی و سرمایه‌گذاری
            </h2>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/admission-committee/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>کمیته پذیرش</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/mentors/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>شبکه منتورها</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/corporate-innovation/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>نوآوری درون‌سازمانی</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/innovation-prize/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>جایزه نوآوری</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.role} className="glass-panel glass-specular-card rounded-[28px] p-5">
                <VisualSlot slotId={member.assetSlot} label={member.role} aspect="portrait" />
                <h3 className="mt-4 text-[18px] font-bold text-[#133A27]">{member.role}</h3>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{member.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section data-scroll-reveal className="py-8 sm:py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[28px] p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[#133A27]">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#1F6B43]" />
                <h2 className="text-[22px] font-bold">موقعیت‌های شغلی باز</h2>
              </div>
              <Link
                href="/careers/"
                className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold"
              >
                <span>مشاهده همه فرصت‌های شغلی اکوسیستم</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {OPEN_POSITIONS.map((pos) => (
                <div
                  key={pos.title}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white/85 px-5 py-4"
                >
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#133A27]">{pos.title}</h3>
                    <p className="mt-1 text-[12.5px] text-[#4B5F54]">
                      {pos.dept} · {pos.type}
                    </p>
                  </div>
                  <Link
                    href="/contact/"
                    className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold"
                  >
                    <span>ارسال رزومه / تماس</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="می‌خواهید با تیم ما گفت‌وگو کنید؟"
        subtitle="برای ارسال طرح سرمایه‌گذاری یا هماهنگی جلسات همکاری اکوسیستمی در کنار شما هستیم."
        secondaryLabel="تماس با ما"
        secondaryHref="/contact/"
      />
    </div>
  );
}
