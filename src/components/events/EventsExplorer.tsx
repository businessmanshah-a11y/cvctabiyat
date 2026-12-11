"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft, CalendarDays, MapPin, Users } from "lucide-react";
import { TABIAT_EVENTS, type EventStatus } from "@/data/events";
import { VisualSlot } from "@/components/ui/VisualSlot";

const FILTERS: { key: "all" | EventStatus; label: string }[] = [
  { key: "all", label: "همه رویدادها" },
  { key: "upcoming", label: "رویدادهای پیش‌رو" },
  { key: "past", label: "آرشیو برگزارشده" },
];

export function EventsExplorer() {
  const [filter, setFilter] = useState<"all" | EventStatus>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return TABIAT_EVENTS;
    return TABIAT_EVENTS.filter((e) => e.status === filter);
  }, [filter]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition ${
              filter === f.key
                ? "bg-[#133A27] text-white shadow-xs"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((ev) => {
          const isUpcoming = ev.status === "upcoming";
          return (
            <Link
              key={ev.slug}
              href={`/events/${ev.slug}/`}
              data-stagger-item
              className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-5"
            >
              <div>
                <VisualSlot slotId={ev.assetSlot} label={ev.title} aspect="card" showHoverArrow />
                <div className="mt-4 flex items-center justify-between gap-2 text-[11.5px]">
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                    {ev.type}
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 font-bold ${
                      isUpcoming ? "bg-[#FBE9E9] text-[#C82829]" : "bg-[#EEF4F0] text-[#4B5F54]"
                    }`}
                  >
                    {isUpcoming ? "ثبت‌نام باز" : "برگزارشده"}
                  </span>
                </div>

                <h2 className="mt-3 text-[18.5px] font-extrabold leading-snug text-[#133A27] group-hover:text-[#1F6B43]">
                  {ev.title}
                </h2>
                <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">{ev.summary}</p>

                <div className="mt-4 space-y-1.5 text-[12px] text-[#4B5F54]">
                  <p className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-[#1F6B43]" />
                    <span>
                      {ev.date} · {ev.time}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#1F6B43]" />
                    <span>{ev.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#1F6B43]" />
                    <span>{ev.capacity}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1 text-[13px] font-bold text-[#1F6B43]">
                <span>{isUpcoming ? "برنامه و ثبت‌نام" : "مشاهده گزارش رویداد"}</span>
                <ArrowUpLeft className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
