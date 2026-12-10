"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __tabiatLenis?: {
      stop: () => void;
      start: () => void;
    };
  }
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const main = document.getElementById("main-content");
    if (!main) return;

    // Collect every card & showcase block across ALL 12 pages
    const candidates = Array.from(
      main.querySelectorAll<HTMLElement>(
        "[data-stagger-item], [data-reveal-fade], [data-scroll-reveal] .glass-panel, [data-scroll-reveal] .glass-panel-sage, [data-scroll-reveal] .glass-panel-emerald, [data-scroll-reveal] .glass-panel-crimson-soft"
      )
    );

    const uniqueTargets = Array.from(new Set(candidates));

    // Group siblings by parent so each row/grid unveils in a silky 90ms wave
    const parentCounts = new Map<Element, number>();
    const vh = window.innerHeight || 900;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = Number(el.dataset.unveilDelay || "0");
            window.setTimeout(() => {
              el.style.opacity = "1";
              el.style.transform = "scale(1)";
              el.style.clipPath = "inset(0% 0% 0% 0% round 24px)";
            }, delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    uniqueTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Keep above-the-fold LCP content immediately visible
      if (rect.top <= vh * 0.9) return;

      const parent = el.parentElement || main;
      const idx = parentCounts.get(parent) || 0;
      parentCounts.set(parent, idx + 1);

      el.dataset.unveilDelay = String((idx % 4) * 90);
      el.style.opacity = "0";
      el.style.transform = "scale(0.975)";
      el.style.clipPath = "inset(0% 0% 10% 0% round 24px)";
      el.style.transition =
        "opacity 640ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1), clip-path 700ms cubic-bezier(0.16, 1, 0.3, 1)";
      io.observe(el);
    });

    return () => {
      io.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}
