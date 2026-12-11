import Link from "next/link";
import { ArrowUpRight, Globe2, Sparkles } from "lucide-react";
import { EN_FOCUS_AREAS, EN_PORTFOLIO, EN_STATS } from "@/data/en";
import { VisualSlot } from "@/components/ui/VisualSlot";

export default function EnglishHomePage() {
  return (
    <div className="pt-24 pb-12 sm:pt-32">
      {/* Hero */}
      <section className="pb-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-sage rounded-[32px] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[12px] font-semibold text-[#1F6B43] shadow-xs">
                  <Globe2 className="h-3.5 w-3.5" />
                  Tabiat Holding Corporate Venture Capital
                </span>

                <h1 className="mt-4 text-[34px] font-extrabold leading-[1.18] text-[#133A27] sm:text-[46px]">
                  Startup Innovation at{" "}
                  <span className="text-[#1F6B43]">Industrial Scale</span>
                </h1>

                <p className="mt-4 max-w-[500px] text-[15.5px] leading-7 text-[#4A5E53]">
                  TabiatLab is the corporate venture capital (CVC) and open innovation arm of Tabiat Holding — investing smart capital and offering real-world pilots across 50+ branches and 250+ fleet vehicles.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/en/apply/"
                    className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-bold"
                  >
                    <span>Submit Pitch Deck</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/en/investment-thesis/"
                    className="glass-capsule inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-[#133A27] hover:bg-[#133A27] hover:text-white"
                  >
                    <span>Investment Thesis</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <VisualSlot slotId="home-hero-main" label="TabiatLab Innovation Center" aspect="hero" />
                <div className="glass-capsule-strong absolute bottom-4 left-4 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-[12px] font-bold text-[#133A27]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1F6B43] text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[13px] font-extrabold">50+ Branches · 250+ Fleet</span>
                    <span className="block text-[11px] font-medium text-[#4A5E53]">Nationwide FMCG Pilot Bed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {EN_STATS.map((st) => (
              <div key={st.label} className="glass-panel rounded-[24px] p-5">
                <p className="text-[28px] font-extrabold text-[#133A27]">{st.value}</p>
                <p className="mt-1 text-[14px] font-bold text-[#1F6B43]">{st.label}</p>
                <p className="mt-0.5 text-[12px] text-[#4A5E53]">{st.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section data-scroll-reveal className="py-10">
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
              <span>Explore Thesis</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {EN_FOCUS_AREAS.map((area) => (
              <div key={area.title} className="glass-panel glass-specular-card rounded-[26px] p-4">
                <VisualSlot slotId={area.assetSlot} label={area.title} aspect="card" />
                <h3 className="mt-4 text-[17px] font-bold text-[#133A27]">{area.title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-[#4A5E53]">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section data-scroll-reveal className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#1F6B43]">Portfolio & Pilots</p>
              <h2 className="mt-1 text-[26px] font-extrabold text-[#133A27] sm:text-[32px]">
                Selected Ventures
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EN_PORTFOLIO.map((st) => (
              <div key={st.name} className="glass-panel glass-specular-card rounded-[28px] p-5">
                <VisualSlot slotId={st.assetSlot} label={st.name} aspect="card" />
                <div className="mt-4 flex items-center justify-between text-[11.5px]">
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-semibold text-[#133A27]">
                    {st.sector} · {st.stage}
                  </span>
                  <span className="font-bold text-[#1F6B43]">{st.impact}</span>
                </div>
                <h3 className="mt-3 text-[19px] font-extrabold text-[#133A27]">{st.name}</h3>
                <p className="mt-1.5 text-[13.5px] leading-6 text-[#4A5E53]">{st.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="glass-panel-emerald flex flex-col items-start justify-between gap-6 rounded-[32px] p-8 text-white sm:flex-row sm:items-center sm:p-11">
            <div>
              <h2 className="text-[24px] font-extrabold sm:text-[30px]">
                Building in FoodTech, Cold-Chain, or Retail AI?
              </h2>
              <p className="mt-2 max-w-[560px] text-[14.5px] leading-7 text-white/80">
                Submit your Pitch Deck or explore cross-border tech transfer with Tabiat Holding.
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
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white hover:bg-white hover:text-[#133A27]"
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
