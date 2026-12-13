"use client";

import { useState } from "react";
import { Clock, Headphones, Pause, Play, Radio, User } from "lucide-react";
import { PODCAST_EPISODES, type PodcastEpisode } from "@/data/podcast";
import { VisualSlot } from "@/components/ui/VisualSlot";

export function PodcastPlayerList() {
  const [activeEp, setActiveEp] = useState<PodcastEpisode>(PODCAST_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectEpisode = (ep: PodcastEpisode) => {
    if (activeEp.id === ep.id) {
      setIsPlaying((p) => !p);
    } else {
      setActiveEp(ep);
      setIsPlaying(true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Featured Interactive Player Card */}
      <div className="glass-panel-emerald rounded-[32px] p-6 text-white sm:p-9">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <VisualSlot slotId={activeEp.assetSlot} label={activeEp.title} aspect="wide" />
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[12px] font-bold text-[#DCEBE2]">
                <Radio className="h-3.5 w-3.5" />
                {activeEp.number} · {activeEp.date}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/85">
                <Clock className="h-3.5 w-3.5" />
                {activeEp.duration}
              </span>
            </div>

            <h2 className="text-[22px] font-extrabold leading-snug sm:text-[28px]">{activeEp.title}</h2>
            <p className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#DCEBE2]">
              <User className="h-4 w-4" />
              {activeEp.guest}
            </p>
            <p className="text-[14px] leading-7 text-white/80">{activeEp.summary}</p>

            {/* Interactive Playback Preview Strip */}
            <div className="flex flex-wrap items-center gap-4 rounded-[20px] border border-white/15 bg-white/10 p-4">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#133A27] shadow-md transition hover:scale-105"
                aria-label={isPlaying ? "توقف پیش‌نمایش" : "پیش‌نمایش پخش‌کننده"}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-[11.5px] text-[#DCEBE2]">
                  <span>
                    {isPlaying
                      ? "پیش‌نمایش رابط پخش‌کننده — فایل صوتی فصل اول به‌زودی منتشر می‌شود"
                      : "در مرحله تولید · پیش‌نمایش ساختار پخش‌کننده"}
                  </span>
                  <span>به‌زودی</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className={`h-full rounded-full bg-[#DCEBE2] transition-all duration-700 ${
                      isPlaying ? "w-2/5" : "w-1/12"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Episodes Archive */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PODCAST_EPISODES.map((ep) => {
          const selected = activeEp.id === ep.id;
          return (
            <div
              key={ep.id}
              data-stagger-item
              className={`glass-panel glass-specular-card flex flex-col justify-between rounded-[26px] p-5 transition ${
                selected ? "ring-2 ring-[#1F6B43]/35" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 font-bold text-[#133A27]">
                    {ep.number}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#4B5F54]">
                    <Clock className="h-3.5 w-3.5 text-[#1F6B43]" />
                    {ep.duration} · {ep.date}
                  </span>
                </div>

                <h3 className="mt-3 text-[18px] font-extrabold text-[#133A27]">{ep.title}</h3>
                <p className="mt-1 text-[12.5px] font-semibold text-[#1F6B43]">{ep.guest}</p>
                <p className="mt-2 text-[13.5px] leading-7 text-[#4A5E53]">{ep.summary}</p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {ep.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[11.5px] font-medium text-[#133A27]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => selectEpisode(ep)}
                className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition ${
                  selected && isPlaying
                    ? "bg-[#1F6B43] text-white"
                    : "btn-primary-green"
                }`}
              >
                <Headphones className="h-4 w-4" />
                <span>{selected ? "مشاهده در پخش‌کننده بالا" : "پیش‌نمایش محور اپیزود"}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
