"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: Breadcrumb[];
  tone?: "sage" | "neutral" | "crimson";
  backdropImage?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  tone = "sage",
  backdropImage,
}: PageHeroProps) {
  const [shown, setShown] = useState(title.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setShown(0);
    setTyping(true);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= title.length) {
        window.clearInterval(timer);
        setTyping(false);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [title]);

  const panelClass =
    tone === "crimson"
      ? "glass-panel-crimson-soft"
      : tone === "neutral"
        ? "glass-panel"
        : "glass-panel-sage";

  return (
    <section className="pt-24 pb-8 sm:pt-32 sm:pb-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <nav aria-label="مسیر صفحه" className="mb-3.5 flex flex-wrap items-center gap-1.5 text-[12px] text-[#4B5F54]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronLeft className="h-3.5 w-3.5 opacity-60" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#133A27]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#133A27]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className={`${panelClass} isolate relative overflow-hidden rounded-[28px] sm:rounded-[32px] p-6 sm:p-11`}>
          {backdropImage && (
            <>
              <img
                src={`${BASE_PATH}${backdropImage}`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full rounded-[28px] sm:rounded-[32px] object-cover opacity-[0.11]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[32px] bg-gradient-to-l from-white/75 via-white/45 to-transparent"
              />
            </>
          )}
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-[12px] font-semibold text-[#1F6B43]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F6B43]" />
              {eyebrow}
            </p>
            <h1 className="mt-4 min-h-[1.3em] max-w-[820px] text-[28px] font-extrabold leading-tight text-[#133A27] sm:text-[42px]">
              {title.slice(0, shown)}
              {typing && (
                <span
                  aria-hidden="true"
                  className="mr-1 inline-block h-[0.82em] w-[3px] translate-y-1 animate-pulse rounded-full bg-[#C82829]"
                />
              )}
            </h1>
            <p className="mt-3 max-w-[680px] text-[14.5px] leading-8 text-[#4A5E53] sm:text-[16px]">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
