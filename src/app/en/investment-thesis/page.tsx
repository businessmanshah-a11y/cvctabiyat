import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { EN_FOCUS_AREAS } from "@/data/en";
import { VisualSlot } from "@/components/ui/VisualSlot";


export const metadata: Metadata = {
  title: "Investment Thesis — 4 Core Verticals",
  description: "Nature Ventures focuses on FoodTech & AgriTech, Smart Logistics, RetailTech/HoReCa, and Industrial AI & FinTech.",
};

export default function EnglishThesisPage() {
  return (
    <div className="pt-28 pb-14 sm:pt-36">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="glass-panel-sage rounded-[32px] p-7 sm:p-11">
          <span className="rounded-full bg-white/90 px-3.5 py-1 text-[12px] font-bold text-[#1F6B43]">
            Investment Thesis
          </span>
          <h1 className="mt-3 text-[32px] font-extrabold text-[#133A27] sm:text-[42px]">
            Scalable Technologies Across the FMCG Value Chain
          </h1>
          <p className="mt-3 max-w-[660px] text-[15px] leading-7 text-[#4A5E53]">
            We invest in Pre-Seed and Seed teams building high-impact solutions in food technology, cold-chain logistics, AI supply optimization, and B2B retail commerce — backed by immediate industrial pilot access.
          </p>
        </div>

        <div data-scroll-reveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EN_FOCUS_AREAS.map((area) => (
            <div key={area.title} data-stagger-item className="glass-panel glass-specular-card rounded-[28px] p-5">
              <VisualSlot slotId={area.assetSlot} label={area.title} aspect="wide" />
              <h2 className="mt-4 text-[21px] font-extrabold text-[#133A27]">{area.title}</h2>
              <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{area.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {area.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EEF4F0] px-3 py-1 text-[12px] font-semibold text-[#133A27]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="glass-panel-sage rounded-[28px] p-7">
            <p className="text-[12px] font-bold text-[#1F6B43]">Active Arms (Year 1)</p>
            <p className="mt-2 text-[26px] font-extrabold text-[#133A27]">Nature Ventures · Nature Lab · Advisory</p>
            <p className="mt-2 text-[14px] text-[#4A5E53]">
              50+ startups evaluated via Nature Ventures CVC, 6–10 MVP teams accelerated in Nature Lab (5–15% equity), plus knowledge-based grant advisory.
            </p>
          </div>
          <div className="glass-panel-sage rounded-[28px] p-7">
            <p className="text-[12px] font-bold text-[#1F6B43]">Value Beyond Capital</p>
            <p className="mt-2 text-[26px] font-extrabold text-[#133A27]">Smart Capital + Industrial Testbed</p>
            <p className="mt-2 text-[14px] text-[#4A5E53]">
              Direct access to Tabiat Holding’s 7 factory complexes, 80+ nationwide branches, and Haimart (Salam Bazar).
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/en/apply/"
            className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3 text-[14px] font-bold"
          >
            <span>Submit Your Startup</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/en/portfolio/"
            className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-[#133A27]"
          >
            <span>Explore Portfolio</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
