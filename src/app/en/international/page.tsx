import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Globe2 } from "lucide-react";
import { INTERNATIONAL_PILLARS } from "@/data/international";


export const metadata: Metadata = {
  title: "International Partnerships & Tech Transfer",
  description: "Cross-border innovation, FoodTech transfer, and regional FMCG scale-up partnerships with Tabiat Holding.",
};

export default function EnglishInternationalPage() {
  return (
    <div className="pt-28 pb-14 sm:pt-36">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="glass-panel-sage rounded-[32px] p-7 sm:p-11">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1 text-[12px] font-bold text-[#1F6B43]">
            <Globe2 className="h-3.5 w-3.5" />
            International Partnerships · Expansion Phase
          </span>
          <h1 className="mt-3 text-[32px] font-extrabold text-[#133A27] sm:text-[42px]">
            Cross-Border Innovation & Tech Transfer
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#4A5E53]">
            Nature Hub connects Tabiat Holding’s industrial FMCG infrastructure with regional accelerators, deep-tech startups, and co-investment funds across MENA, Turkey, and Eurasia.
          </p>
        </div>

        <div data-scroll-reveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {INTERNATIONAL_PILLARS.map((p) => (
            <div key={p.titleEn} data-stagger-item className="glass-panel glass-specular-card rounded-[28px] p-6">
              <h2 className="text-[19px] font-extrabold text-[#133A27]">{p.titleEn}</h2>
              <p className="mt-2 text-[14px] leading-7 text-[#4A5E53]">{p.descEn}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tagsEn.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[12px] font-semibold text-[#133A27]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel-emerald mt-8 flex flex-col items-start justify-between gap-5 rounded-[30px] p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[22px] font-extrabold">Interested in a Cross-Border Pilot or Partnership?</h2>
            <p className="mt-1.5 text-[14px] text-white/80">
              Reach out directly to our international partnerships desk at ventures@naturehub.ir.
            </p>
          </div>
          <Link
            href="/en/apply/"
            className="btn-cta-red inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold"
          >
            <span>Submit Proposal</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
