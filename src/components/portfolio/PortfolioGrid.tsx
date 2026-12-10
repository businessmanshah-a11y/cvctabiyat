"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { PORTFOLIO_STARTUPS } from "@/data/portfolio";
import { VisualSlot } from "@/components/ui/VisualSlot";

const SECTORS = ["همه", "لجستیک هوشمند", "زنجیره تامین", "تجارت B2B"];

export function PortfolioGrid() {
  const [activeSector, setActiveSector] = useState("همه");

  const filtered =
    activeSector === "همه"
      ? PORTFOLIO_STARTUPS
      : PORTFOLIO_STARTUPS.filter((s) => s.sector === activeSector);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        {SECTORS.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveSector(sec)}
            className={`cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition ${
              activeSector === sec
                ? "bg-[#133A27] text-white shadow-sm"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/portfolio/${item.slug}/`}
            className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-5"
          >
            <div>
              <VisualSlot slotId={item.assetSlot} label={`پروژه ${item.name}`} aspect="card" />
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                  {item.sector}
                </span>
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
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F6B43]">
              <span>مشاهده جزئیات و دستاوردها</span>
              <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
