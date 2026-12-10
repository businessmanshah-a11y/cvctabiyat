"use client";

import { useEffect, useRef } from "react";
import { KEY_STATS } from "@/data/site";

function toPersianDigits(num: number): string {
  return num.toLocaleString("fa-IR");
}

function CountUpStat({ num, prefix, label, sub }: { num: number; prefix: string; label: string; sub: string }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 850;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            if (numRef.current) {
              numRef.current.textContent = `${prefix}${toPersianDigits(Math.round(num * eased))}`;
            }
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [num, prefix]);

  return (
    <div
      ref={cardRef}
      data-stagger-item
      className="glass-panel glass-specular-card rounded-[22px] sm:rounded-[24px] p-4 sm:p-6"
    >
      <p className="text-[28px] font-extrabold text-[#1F6B43] tabular-nums sm:text-[40px]">
        <span ref={numRef}>
          {prefix}
          {toPersianDigits(num)}
        </span>
      </p>
      <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] font-bold text-[#133A27]">{label}</p>
      <p className="mt-0.5 text-[11.5px] text-[#4B5F54]">{sub}</p>
    </div>
  );
}

export function AnimatedStats() {
  return (
    <section className="py-5 sm:py-8">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div data-stagger-group className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {KEY_STATS.map((stat) => (
            <CountUpStat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
