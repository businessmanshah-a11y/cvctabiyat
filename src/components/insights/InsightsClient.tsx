"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft, Clock, Search } from "lucide-react";
import { INSIGHTS } from "@/data/insights";
import { VisualSlot } from "@/components/ui/VisualSlot";

const CATEGORIES = ["همه", "اخبار", "گزارش تحلیلی", "راهنمای بنیان‌گذاران", "فراخوان"];

export function InsightsClient() {
  const [activeCat, setActiveCat] = useState("همه");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim();
    return INSIGHTS.filter((p) => {
      const okCat = activeCat === "همه" || p.category === activeCat;
      const okQuery =
        !q ||
        p.title.includes(q) ||
        p.excerpt.includes(q) ||
        p.tags.some((t) => t.includes(q));
      return okCat && okQuery;
    });
  }, [activeCat, query]);

  return (
    <div>
      {/* Search & Category Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-[24px] border border-[#133A27]/10 bg-white/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                activeCat === cat
                  ? "bg-[#133A27] text-white shadow-xs"
                  : "bg-[#EEF4F0] text-[#133A27] hover:bg-[#DCEBE2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#133A27]/12 bg-[#F8FAF8] px-4 py-2 sm:w-64">
          <Search className="h-4 w-4 shrink-0 text-[#4B5F54]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در اخبار و مقالات..."
            className="w-full bg-transparent text-[13px] text-[#133A27] outline-none placeholder:text-[#4B5F54]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-[26px] p-10 text-center text-[14.5px] text-[#4A5E53]">
          مطلبی با این جستجو یا دسته‌بندی یافت نشد.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.id}
              data-stagger-item
              className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[28px] p-4"
            >
              <div>
                <Link href={`/insights/${post.slug}/`} className="block">
                  <VisualSlot slotId={post.assetSlot} label={post.title} aspect="card" showHoverArrow />
                </Link>
                <div className="mt-4 flex items-center justify-between text-[11.5px] text-[#4B5F54]">
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <Link href={`/insights/${post.slug}/`} className="block">
                  <h2 className="mt-3 text-[18px] font-bold leading-snug text-[#133A27] transition group-hover:text-[#1F6B43]">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">{post.excerpt}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#133A27]/8 pt-3.5">
                <span className="text-[12px] text-[#4B5F54]">{post.date}</span>
                <Link
                  href={`/insights/${post.slug}/`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1F6B43] hover:text-[#133A27]"
                >
                  <span>مطالعه کامل</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
