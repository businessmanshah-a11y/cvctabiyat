"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(title.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // Only apply scroll-triggered typing to headings that start below the initial viewport
    if (rect.top <= window.innerHeight * 0.9) return;

    setShown(0);
    let timer: number | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          io.disconnect();
          setTyping(true);
          let i = 0;
          timer = window.setInterval(() => {
            i += 1;
            setShown(i);
            if (i >= title.length) {
              if (timer) window.clearInterval(timer);
              setTyping(false);
            }
          }, 28);
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, [title]);

  return (
    <div ref={ref} className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-[680px]">
        <p className="text-[12px] font-bold text-[#1F6B43]">{eyebrow}</p>
        <h2 className="mt-2 min-h-[1.3em] text-[26px] font-extrabold text-[#133A27] sm:text-[34px]">
          {title.slice(0, shown)}
          {typing && (
            <span
              aria-hidden="true"
              className="mr-1 inline-block h-[0.82em] w-[2.5px] translate-y-1 animate-pulse rounded-full bg-[#C82829]"
            />
          )}
        </h2>
        {subtitle && <p className="mt-2.5 text-[14.5px] leading-7 text-[#4A5E53]">{subtitle}</p>}
      </div>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#133A27] transition hover:bg-[#133A27] hover:text-white shrink-0"
        >
          <span>{actionLabel}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
