import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe2, Sparkles } from "lucide-react";
import { EN_FOCUS_AREAS, EN_PORTFOLIO, EN_STATS } from "@/data/en";
import { VisualSlot } from "@/components/ui/VisualSlot";


export const metadata: Metadata = {
  title: "Corporate Venture Capital & Innovation Hub",
  description: "Nature Hub — Official Corporate Innovation Center & CVC arm of Tabiat Holding (7 factories, 80+ branches, 5,000+ specialists).",
};

export default function EnglishHomePage() {
  return (
    <div id="top">
      {/* EDITORIAL MAGAZINE HERO (Exact CIREL Match) */}
      <section className="pt-24 pb-8 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage relative overflow-hidden rounded-[28px] sm:rounded-[36px] p-5 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-semibold text-[#1F6B43] shadow-xs">
                  <Globe2 className="h-3.5 w-3.5" />
                  Tabiat Holding Corporate Venture Capital
                </span>

                <h1 className="mt-4 text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#133A27] sm:text-[48px]">
                  Startup Innovation at{" "}
                  <span className="text-[#1F6B43]">Real Scale</span>
                </h1>

                <p className="mt-3.5 max-w-[480px] text-[15px] leading-7 text-[#4A5E53] sm:text-[16px]">
                  Tabiat Holding’s official innovation center — spanning Nature Ventures (CVC &amp; M&amp;A), Nature Lab (accelerator, 5–15%), and Nature Advisory (knowledge-based grants).
                </p>

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/en/apply/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold"
                  >
                    <span>Submit Pitch Deck</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/en/investment-thesis/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-[#133A27] transition hover:bg-[#133A27] hover:text-white"
                  >
                    <span>Focus Areas</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <VisualSlot slotId="home-hero-main" label="Nature Hub Innovation Center" aspect="hero" />
                <div className="glass-capsule-strong absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-[12px] font-bold text-[#133A27]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1F6B43] text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[13px] font-extrabold">7 Factories · 80+ Branches · Haimart</span>
                    <span className="block text-[11px] font-medium text-[#4A5E53]">Live FMCG Pilot Bed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section data-scroll-reveal className="py-4 sm:py-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {EN_STATS.map((st) => (
              <div key={st.label} data-stagger-item className="glass-panel rounded-[24px] p-5">
                <p className="text-[28px] font-extrabold text-[#133A27]">{st.value}</p>
                <p className="mt-1 text-[13.5px] font-bold text-[#1F6B43]">{st.label}</p>
                <p className="mt-0.5 text-[12px] text-[#4A5E53]">{st.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT THESIS VERTICALS */}
      <section data-scroll-reveal className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#1F6B43]">Investment Thesis</p>
              <h2 className="mt-1 text-[26px] font-extrabold text-[#133A27] sm:text-[32px]">
                Four Core Verticals
              </h2>
            </div>
            <Link
              href="/en/investment-thesis/"
              className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>Full Thesis</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {EN_FOCUS_AREAS.map((area) => (
              <Link
                key={area.title}
                href="/en/investment-thesis/"
                data-stagger-item
                className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[26px] p-4"
              >
                <div>
                  <VisualSlot slotId={area.assetSlot} label={area.title} aspect="card" showHoverArrow parallax />
                  <h3 className="mt-4 text-[17px] font-bold text-[#133A27]">{area.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{area.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section data-scroll-reveal className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[28px] sm:rounded-[32px] p-5 sm:p-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#1F6B43]">Portfolio · Cohort 01 Open Call</p>
                <h2 className="mt-1 text-[26px] font-extrabold text-[#133A27] sm:text-[32px]">
                  Cohort 01 Investment &amp; Pilot Tracks
                </h2>
              </div>
              <Link
                href="/en/portfolio/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27]"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {EN_PORTFOLIO.map((st) => (
                <div
                  key={st.name}
                  data-stagger-item
                  className="glass-specular-card rounded-[24px] border border-white/85 bg-white/95 p-4"
                >
                  <VisualSlot slotId={st.assetSlot} label={st.name} aspect="card" parallax />
                  <div className="mt-4 flex items-center justify-between text-[11.5px]">
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                      {st.sector} · {st.stage}
                    </span>
                    <span className="font-bold text-[#1F6B43]">{st.impact}</span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-extrabold text-[#133A27]">{st.name}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#4A5E53]">{st.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section data-scroll-reveal className="py-6 sm:py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald flex flex-col items-start justify-between gap-6 rounded-[32px] p-8 text-white sm:flex-row sm:items-center sm:p-11">
            <div>
              <h2 className="text-[24px] font-extrabold sm:text-[30px]">
                Building in FoodTech, Logistics, or Retail AI?
              </h2>
              <p className="mt-2 max-w-[520px] text-[14px] leading-7 text-white/80">
                Apply to Nature Ventures (CVC), Nature Lab (5–15% accelerator), or cross-border partnerships with Tabiat Holding.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/en/apply/"
                className="btn-cta-red inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/en/international/"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-white hover:text-[#133A27]"
              >
                <span>International</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
