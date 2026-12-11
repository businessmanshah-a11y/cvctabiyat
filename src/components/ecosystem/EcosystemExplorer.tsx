"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft, CheckCircle2, Flame, Layers } from "lucide-react";
import { ECOSYSTEM_ASSETS, ECOSYSTEM_LAYERS, type EcosystemLayer } from "@/data/ecosystem";
import { VisualSlot } from "@/components/ui/VisualSlot";

export function EcosystemExplorer() {
  const [activeLayer, setActiveLayer] = useState<"همه لایه‌ها" | EcosystemLayer>("همه لایه‌ها");

  const filtered = useMemo(() => {
    if (activeLayer === "همه لایه‌ها") return ECOSYSTEM_ASSETS;
    return ECOSYSTEM_ASSETS.filter((a) => a.layer === activeLayer);
  }, [activeLayer]);

  return (
    <div>
      {/* Layer Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {(["همه لایه‌ها", ...ECOSYSTEM_LAYERS] as const).map((layer) => (
          <button
            key={layer}
            type="button"
            onClick={() => setActiveLayer(layer)}
            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
              activeLayer === layer
                ? "bg-[#133A27] text-white shadow-xs"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {layer}
          </button>
        ))}
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((asset) => (
          <div
            key={asset.id}
            data-stagger-item
            className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-5"
          >
            <div>
              <VisualSlot slotId={asset.assetSlot} label={asset.title} aspect="wide" />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                  <Layers className="h-3.5 w-3.5 text-[#1F6B43]" />
                  {asset.layer}
                </span>
                <span className="rounded-full bg-[#EEF4F0] px-3 py-1 text-[11.5px] font-bold text-[#1F6B43]">
                  {asset.metric}
                </span>
              </div>

              <h2 className="mt-3 text-[20px] font-extrabold text-[#133A27]">{asset.title}</h2>
              <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{asset.summary}</p>

              <div className="mt-4 rounded-[18px] bg-[#EEF4F0]/85 p-3.5 text-[12.5px] leading-6 text-[#133A27]">
                <span className="font-bold text-[#1F6B43]">ظرفیت پایلوت: </span>
                {asset.pilotCapacity}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {asset.targetStartups.map((st) => (
                  <span
                    key={st}
                    className="inline-flex items-center gap-1 rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[11.5px] font-medium text-[#133A27]"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#1F6B43]" />
                    {st}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#133A27]/8 pt-4">
              {asset.relatedChallengeSlug && (
                <Link
                  href={`/challenges/${asset.relatedChallengeSlug}/`}
                  className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold"
                >
                  <Flame className="h-3.5 w-3.5" />
                  <span>چالش مرتبط این لایه</span>
                  <ArrowUpLeft className="h-3.5 w-3.5" />
                </Link>
              )}
              <Link
                href="/apply/"
                className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#133A27] hover:text-white"
              >
                <span>درخواست پایلوت</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
