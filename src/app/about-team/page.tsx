import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpLeft, Briefcase, Eye, HeartHandshake, ShieldCheck, Target, Users } from "lucide-react";
import { ABOUT_STORY, BOARD_MEMBERS, EXECUTIVE_TEAM, OPEN_POSITIONS } from "@/data/team";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";


export const metadata: Metadata = {
  title: "درباره ما، هیئت‌مدیره و تیم اجرایی",
  description: "معرفی شرکت مرکز نوآوری Nature Hub، اعضای هیئت‌مدیره، تیم اجرایی و جایگاه حقوقی در هلدینگ طبیعت سبز پارس کهن.",
};

export default function AboutTeamPage() {
  return (
    <div>
      <PageHero
        eyebrow="درباره Nature Hub · هیئت‌مدیره و تیم"
        title="شرکت مرکز نوآوری هلدینگ طبیعت"
        subtitle={ABOUT_STORY.holding}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "هیئت‌مدیره و تیم اجرایی" },
        ]}
      />

      {/* Vision, Mission & Values */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-panel-emerald flex flex-col justify-between gap-6 rounded-[28px] p-7 text-white lg:col-span-5">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                  <Eye className="h-5 w-5 text-[#DCEBE2]" />
                </div>
                <p className="mt-4 text-[12px] font-semibold text-[#DCEBE2]">چشم‌انداز راهبردی (Vision)</p>
                <h2 className="mt-1.5 text-[19px] font-extrabold leading-relaxed">{ABOUT_STORY.vision}</h2>
              </div>
              <div className="border-t border-white/15 pt-5">
                <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#DCEBE2]">
                  <Target className="h-4 w-4" />
                  مأموریت شرکتی (Mission)
                </p>
                <p className="mt-1.5 text-[13.5px] leading-7 text-white/85">{ABOUT_STORY.mission}</p>
              </div>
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

      {/* Official Board of Directors (Real Names & Photos) */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="حاکمیت شرکتی"
            title="اعضای هیئت‌مدیره شرکت Nature Hub"
            subtitle="ترکیب حاکمیتی شرکت مستقل Nature Hub به عنوان بازوی راهبردی نوآوری و سرمایه‌گذاری هلدینگ طبیعت."
          />

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOARD_MEMBERS.map((member) => (
              <div
                key={member.id}
                data-stagger-item
                className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-4"
              >
                <div>
                  <div className="aspect-square w-full overflow-hidden rounded-[22px] border border-[#133A27]/10 bg-[#EEF4F0]">
                    <img
                      src={`${BASE_PATH}${member.photo}`}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11px] font-bold text-[#133A27]">
                    <ShieldCheck className="h-3 w-3 text-[#1F6B43]" />
                    {member.badge}
                  </span>
                  <h3 className="mt-2.5 text-[18.5px] font-extrabold text-[#133A27]">{member.name}</h3>
                  <p className="mt-0.5 text-[12.5px] font-semibold text-[#1F6B43]">{member.role}</p>
                  <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Executive Team (Real Names & Photos) */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#1F6B43]">
                <Users className="h-4 w-4" />
                هسته عملیاتی مستقر
              </p>
              <h2 className="mt-1 text-[24px] font-extrabold text-[#133A27] sm:text-[30px]">
                تیم اجرایی فعال Nature Hub
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/admission-committee/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>آیین‌نامه کمیته سرمایه‌گذاری</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/corporate-innovation/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#DCEBE2]"
              >
                <span>نوآوری درون‌سازمانی</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXECUTIVE_TEAM.map((member) => (
              <div
                key={member.id}
                data-stagger-item
                className="glass-panel-sage glass-specular-card rounded-[28px] p-5"
              >
                <div className="aspect-square w-full overflow-hidden rounded-[22px] border border-[#133A27]/10 bg-white">
                  <img
                    src={`${BASE_PATH}${member.photo}`}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="mt-4 inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-bold text-[#1F6B43]">
                  {member.badge}
                </span>
                <h3 className="mt-2.5 text-[19px] font-extrabold text-[#133A27]">{member.name}</h3>
                <p className="mt-0.5 text-[13px] font-bold text-[#1F6B43]">{member.role}</p>
                <p className="mt-2 text-[13.5px] leading-6 text-[#4A5E53]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[28px] p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[#133A27]">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#1F6B43]" />
                <h2 className="text-[21px] font-bold">پست‌های کلیدی در انتظار جذب</h2>
              </div>
              <Link
                href="/careers/"
                className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold"
              >
                <span>همه فرصت‌های شغلی</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {OPEN_POSITIONS.map((pos) => (
                <div
                  key={pos.title}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white/90 px-5 py-4"
                >
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#133A27]">{pos.title}</h3>
                    <p className="mt-1 text-[12.5px] text-[#4B5F54]">
                      {pos.dept} · {pos.type}
                    </p>
                  </div>
                  <Link
                    href="/careers/"
                    className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-semibold"
                  >
                    <span>ارسال رزومه</span>
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="می‌خواهید با تیم Nature Hub گفت‌وگو کنید؟"
        subtitle="برای ارسال طرح سرمایه‌گذاری یا همکاری با واحد مشاوره دانش‌بنیان در کنار شما هستیم."
        secondaryLabel="تماس با ما"
        secondaryHref="/contact/"
      />
    </div>
  );
}
