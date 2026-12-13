import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EN_PORTFOLIO } from "@/data/en";
import { VisualSlot } from "@/components/ui/VisualSlot";


export const metadata: Metadata = {
  title: "Portfolio & Cohort 01 Tracks",
  description: "Open investment and operational pilot tracks inside Tabiat Holding’s 7 factories, 80+ branches, and Haimart network.",
};

export default function EnglishPortfolioPage() {
  return (
    <div className="pt-28 pb-14 sm:pt-36">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="glass-panel-sage rounded-[32px] p-7 sm:p-11">
          <span className="rounded-full bg-white/90 px-3.5 py-1 text-[12px] font-bold text-[#1F6B43]">
            Portfolio · Cohort 01 Open Call
          </span>
          <h1 className="mt-3 text-[32px] font-extrabold text-[#133A27] sm:text-[42px]">
            Cohort 01 Investment & Pilot Tracks
          </h1>
          <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#4A5E53]">
            Nature Hub is actively sourcing its first cohort (50+ startups evaluated in Year 1; 6–10 teams accelerated in Nature Lab). Portfolio companies will be published here upon Investment Committee approval.
          </p>
        </div>

        <div data-scroll-reveal className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EN_PORTFOLIO.map((st) => (
            <div key={st.name} data-stagger-item className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-5">
              <div>
                <VisualSlot slotId={st.assetSlot} label={st.name} aspect="card" />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                    {st.sector} · {st.stage}
                  </span>
                  <span className="rounded-full bg-[#EEF4F0] px-3 py-0.5 font-semibold text-[#4A5E53]">
                    {st.status}
                  </span>
                </div>
                <h2 className="mt-3 text-[21px] font-extrabold text-[#133A27]">{st.name}</h2>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{st.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-[16px] bg-[#EEF4F0]/85 px-4 py-2.5">
                <span className="text-[12px] font-semibold text-[#4B5F54]">Holding Testbed</span>
                <span className="text-[14px] font-extrabold text-[#1F6B43]">{st.impact}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/en/apply/"
            className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3 text-[14px] font-bold"
          >
            <span>Apply for Next Cohort</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
