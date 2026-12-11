"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft, Building2, CalendarClock, CheckCircle2, Flame, Lock } from "lucide-react";
import { CHALLENGES, type ChallengeStatus } from "@/data/challenges";
import { VisualSlot } from "@/components/ui/VisualSlot";

const STATUS_FILTERS: { key: "all" | ChallengeStatus; label: string }[] = [
  { key: "all", label: "همه فراخوان‌ها" },
  { key: "open", label: "پذیرش باز" },
  { key: "closed", label: "تکمیل / بسته‌شده" },
];

export function ChallengesExplorer() {
  const [statusFilter, setStatusFilter] = useState<"all" | ChallengeStatus>("all");
  const [sectorFilter, setSectorFilter] = useState<string>("همه");

  const sectors = useMemo(
    () => ["همه", ...Array.from(new Set(CHALLENGES.map((c) => c.sectorValue)))],
    []
  );

  const filtered = useMemo(() => {
    return CHALLENGES.filter((ch) => {
      const okStatus = statusFilter === "all" || ch.status === statusFilter;
      const okSector = sectorFilter === "همه" || ch.sectorValue === sectorFilter;
      return okStatus && okSector;
    });
  }, [statusFilter, sectorFilter]);

  return (
    <div>
      {/* Filter Controls Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-[24px] border border-[#133A27]/10 bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st.key}
              type="button"
              onClick={() => setStatusFilter(st.key)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                statusFilter === st.key
                  ? "bg-[#133A27] text-white shadow-xs"
                  : "bg-[#EEF4F0] text-[#133A27] hover:bg-[#DCEBE2]"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#4B5F54]">حوزه:</span>
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSectorFilter(sec)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                sectorFilter === sec
                  ? "bg-[#1F6B43] text-white"
                  : "border border-[#133A27]/12 bg-[#F8FAF8] text-[#133A27] hover:bg-[#DCEBE2]"
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-6">
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-[26px] p-10 text-center text-[14.5px] text-[#4A5E53]">
            فراخوانی با فیلترهای انتخاب‌شده یافت نشد.
          </div>
        ) : (
          filtered.map((ch) => {
            const isOpen = ch.status === "open";
            return (
              <div
                key={ch.id}
                data-stagger-item
                className="glass-panel glass-specular-card grid grid-cols-1 items-center gap-6 rounded-[28px] p-5 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <Link href={`/challenges/${ch.slug}/`} className="block">
                    <VisualSlot slotId={ch.assetSlot} label={ch.title} aspect="wide" showHoverArrow />
                  </Link>
                </div>

                <div className="p-1 sm:p-2 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span dir="ltr" className="rounded-full bg-[#EEF4F0] px-3 py-0.5 text-[12px] font-bold text-[#133A27]">
                        {ch.code}
                      </span>
                      <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[12px] font-semibold text-[#133A27]">
                        {ch.sectorValue}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[12px] font-semibold ${
                        isOpen
                          ? "bg-[#FBE9E9] text-[#C82829]"
                          : "bg-[#EEF4F0] text-[#4B5F54]"
                      }`}
                    >
                      {isOpen ? <Flame className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                      {ch.urgency}
                    </span>
                  </div>

                  <Link href={`/challenges/${ch.slug}/`} className="group block">
                    <h2 className="mt-3 text-[21px] font-extrabold text-[#133A27] transition group-hover:text-[#1F6B43] sm:text-[24px]">
                      {ch.title}
                    </h2>
                  </Link>
                  <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{ch.summary}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#4B5F54]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {ch.sponsorUnit}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarClock className="h-3.5 w-3.5 text-[#1F6B43]" />
                      {ch.deadline}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {ch.goals.map((g) => (
                      <span
                        key={g}
                        className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3.5 py-1 text-[12px] font-medium text-[#133A27]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                        {g}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/challenges/${ch.slug}/`}
                      className="btn-primary-green inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                    >
                      <span>جزئیات فراخوان و KPIها</span>
                      <ArrowUpLeft className="h-4 w-4" />
                    </Link>

                    {isOpen ? (
                      <Link
                        href={`/apply/?challenge=${encodeURIComponent(ch.code)}&sector=${encodeURIComponent(ch.sectorValue)}`}
                        className="btn-cta-red inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                      >
                        <span>ارسال راهکار مستقیم</span>
                        <ArrowUpLeft className="h-4 w-4" />
                      </Link>
                    ) : (
                      ch.relatedPortfolioSlug && (
                        <Link
                          href={`/portfolio/${ch.relatedPortfolioSlug}/`}
                          className="glass-capsule inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
                        >
                          <span>مشاهده نتیجه پایلوت</span>
                          <ArrowUpLeft className="h-4 w-4" />
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
