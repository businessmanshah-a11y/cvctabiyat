"use client";

import { useEffect, useState } from "react";

interface TypewriterHeadlineProps {
  prefix: string;
  accent: string;
}

export function TypewriterHeadline({ prefix, accent }: TypewriterHeadlineProps) {
  const full = `${prefix}${accent}`;
  const [count, setCount] = useState(full.length);
  const [done, setDone] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Gentle typewriter reveal on initial mount
    setCount(0);
    setDone(false);
    let i = 0;
    const interval = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= full.length) {
        window.clearInterval(interval);
        setDone(true);
      }
    }, 36);

    return () => window.clearInterval(interval);
  }, [full.length]);

  const visiblePrefix = prefix.slice(0, Math.min(count, prefix.length));
  const visibleAccent = count > prefix.length ? accent.slice(0, count - prefix.length) : "";

  return (
    <h1 className="mt-4 sm:mt-5 min-h-[2.5em] sm:min-h-0 text-[30px] font-extrabold leading-[1.24] text-[#133A27] sm:text-[46px] lg:text-[54px]">
      <span>{visiblePrefix}</span>
      <span className="text-[#1F6B43]">{visibleAccent}</span>
      {!done && (
        <span
          aria-hidden="true"
          className="mr-1 inline-block h-[0.88em] w-[3px] translate-y-1 animate-pulse rounded-full bg-[#C82829]"
        />
      )}
    </h1>
  );
}
