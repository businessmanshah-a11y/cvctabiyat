"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { PORTFOLIO_STARTUPS } from "@/data/portfolio";
import { VisualSlot } from "@/components/ui/VisualSlot";

const SECTORS = ["همه", "لجستیک هوشمند", "زنجیره تامین", "تجارت B2B"];
const COLLAB_TYPES = ["همه مدل‌ها", "پایلوت و شتابدهی", "همکاری تجاری", "سرمایه‌گذاری CVC"];

export function PortfolioGrid() {
  const [activeSector, setActiveSector] = useState("همه");
  const [activeCollab, setActiveCollab] = useState("همه مدل‌ها");

  const filtered = useMemo(() => {
    return PORTFOLIO_STARTUPS.filter((s) => {
      const okSec = activeSector === "همه" || s.sector === activeSector;
      const okCol = activeCollab === "همه مدل‌ها" || s.collaborationType === activeCollab;
      return okSec && okCol;
    });
  }, [activeSector, activeCollab]);

  return (
    <div>
      {/* Combined Sector + Collaboration Type Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-[24px] border border-[#133A27]/10 bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {SECTORS.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setActiveSector(sec)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                activeSector === sec
                  ? "bg-[#133A27] text-white shadow-xs"
                  : "bg-[#EEF4F0] text-[#133A27] hover:bg-[#DCEBE2]"
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#4B5F54]">مدل همکاری:</span>
          {COLLAB_TYPES.map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => setActiveCollab(col)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                activeCollab === col
                  ? "bg-[#1F6B43] text-white"
                  : "border border-[#133A27]/12 bg-[#F8FAF8] text-[#133A27] hover:bg-[#DCEBE2]"
              }`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-[26px] p-10 text-center text-[14.5px] text-[#4A5E53]">
          استارتاپی با ترکیب فیلترهای انتخاب‌شده یافت نشد.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}/`}
              className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-5"
            >
              <div>
                <VisualSlot slotId={item.assetSlot} label={`پروژه ${item.name}`} aspect="card" showHoverArrow />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                      {item.sector}
                    </span>
                    <span dir="ltr" className="rounded-full bg-[#EEF4F0] px-2.5 py-1 text-[11px] font-bold text-[#4A5E53]">
                      {item.stage}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      item.isPilot ? "bg-[#FBE9E9] text-[#C82829]" : "bg-[#EEF4F0] text-[#4A5E53]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h2 className="mt-3 text-[20px] font-bold text-[#133A27]">{item.name}</h2>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{item.summary}</p>

                <div className="mt-4 flex items-center justify-between rounded-[16px] bg-[#EEF4F0]/80 px-3.5 py-2.5">
                  <span className="text-[11.5px] font-semibold text-[#4B5F54]">{item.impactLabel}</span>
                  <span className="ltr-num text-[16px] font-extrabold text-[#1F6B43]">{item.impactMetric}</span>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F6B43]">
                <span>مشاهده جزئیات مسیر پذیرش</span>
                <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
