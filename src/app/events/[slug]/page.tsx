import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, MapPin, Mic, Users } from "lucide-react";
import { TABIAT_EVENTS } from "@/data/events";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { EventRegisterForm } from "@/components/events/EventRegisterForm";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return TABIAT_EVENTS.map((ev) => ({ slug: ev.slug }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = TABIAT_EVENTS.find((e) => e.slug === slug);

  if (!ev) {
    notFound();
  }

  const isUpcoming = ev.status === "upcoming";

  return (
    <div>
      <PageHero
        eyebrow={`${ev.type} · ${ev.date}`}
        title={ev.title}
        subtitle={ev.summary}
        tone={isUpcoming ? "crimson" : "sage"}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "رویدادها", href: "/events/" },
          { label: ev.type },
        ]}
      />

      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <VisualSlot slotId={ev.assetSlot} label={ev.title} aspect="wide" />

              <div className="glass-panel rounded-[26px] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#133A27]">
                  <Clock className="h-5 w-5 text-[#1F6B43]" />
                  <h2 className="text-[18px] font-extrabold">برنامه زمانی رویداد</h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-[14px] text-[#4A5E53]">
                  {ev.agenda.map((item) => (
                    <li key={item} className="rounded-[14px] bg-[#F8FAF8] px-4 py-2.5 font-semibold text-[#133A27]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel-sage rounded-[26px] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[#133A27]">
                  <Mic className="h-5 w-5 text-[#1F6B43]" />
                  <h2 className="text-[18px] font-extrabold">سخنرانان و ارائه‌دهندگان</h2>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ev.speakers.map((sp) => (
                    <div key={sp.role} className="rounded-[18px] bg-white/90 p-4">
                      <p className="text-[14.5px] font-bold text-[#133A27]">{sp.role}</p>
                      <p className="mt-1 text-[12.5px] text-[#4A5E53]">{sp.topic}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="glass-panel rounded-[24px] p-5 space-y-3 text-[13.5px] text-[#133A27]">
                <p className="flex items-center gap-2 font-semibold">
                  <CalendarDays className="h-4 w-4 text-[#1F6B43]" />
                  <span>
                    {ev.date} — {ev.time}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#1F6B43]" />
                  <span>{ev.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#1F6B43]" />
                  <span>{ev.capacity}</span>
                </p>
              </div>

              <EventRegisterForm eventTitle={ev.title} isUpcoming={isUpcoming} />

              <Link
                href="/events/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
              >
                <ArrowRight className="h-4 w-4" />
                <span>بازگشت به همه رویدادها</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="به دنبال چالش‌های باز نوآوری هستید؟"
        subtitle="فراخوان‌های فعال هلدینگ طبیعت را بررسی و راهکار خود را ارسال کنید."
        secondaryLabel="چالش‌های باز"
        secondaryHref="/challenges/"
      />
    </div>
  );
}
