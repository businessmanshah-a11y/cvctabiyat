"use client";

import { useState } from "react";
import { ArrowUpLeft, Clock, X } from "lucide-react";
import { INSIGHTS, type InsightItem } from "@/data/insights";
import { VisualSlot } from "@/components/ui/VisualSlot";

const CATEGORIES = ["همه", "گزارش تحلیلی", "فراخوان", "راهنمای بنیان‌گذاران"];

export function InsightsClient() {
  const [selected, setSelected] = useState<InsightItem | null>(null);
  const [activeCat, setActiveCat] = useState("همه");

  const filtered =
    activeCat === "همه" ? INSIGHTS : INSIGHTS.filter((p) => p.category === activeCat);

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCat(cat)}
            className={`cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition ${
              activeCat === cat
                ? "bg-[#133A27] text-white shadow-sm"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((post) => (
          <article
            key={post.id}
            className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-4"
          >
            <div>
              <VisualSlot slotId={post.assetSlot} label={post.title} aspect="card" />
              <div className="mt-4 flex items-center justify-between text-[11.5px] text-[#4B5F54]">
                <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
              <h2 className="mt-3 text-[18px] font-bold leading-snug text-[#133A27]">
                {post.title}
              </h2>
              <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">{post.excerpt}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#133A27]/8 pt-3.5">
              <span className="text-[12px] text-[#4B5F54]">{post.date}</span>
              <button
                type="button"
                onClick={() => setSelected(post)}
                className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-semibold text-[#1F6B43] hover:text-[#133A27]"
              >
                <span>مطالعه</span>
                <ArrowUpLeft className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#133A27]/35 px-4 py-10 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="glass-capsule-strong max-h-[85vh] w-full max-w-[680px] overflow-y-auto rounded-[28px] p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                  {selected.category} · {selected.date}
                </span>
                <h2 className="mt-3 text-[21px] font-extrabold leading-snug text-[#133A27]">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="بستن"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EEF4F0] text-[#133A27] hover:bg-[#133A27] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-[14.5px] leading-8 text-[#4A5E53]">
              {selected.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
