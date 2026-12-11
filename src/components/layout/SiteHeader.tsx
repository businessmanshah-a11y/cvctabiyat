"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpLeft, ArrowUpRight, MapPin, Phone, Search } from "lucide-react";
import { ALL_NAV_ITEMS, NAV_PILLARS, SITE_META } from "@/data/site";
import { EN_NAV } from "@/data/en";

export function SiteHeader() {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMenuOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) {
      window.__tabiatLenis?.stop();
    } else {
      window.__tabiatLenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      window.__tabiatLenis?.start();
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/" || href === "/en/") return pathname === href || pathname === href.replace(/\/$/, "");
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    if (isEn) {
      return EN_NAV.filter(
        (r) => r.label.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)
      ).map((r) => ({ label: r.label, href: r.href, description: r.desc }));
    }
    return ALL_NAV_ITEMS.filter(
      (r) => r.label.includes(q) || (r.description && r.description.includes(q))
    );
  }, [query, isEn]);

  const ArrowIcon = isEn ? ArrowUpRight : ArrowUpLeft;

  return (
    <>
      {/* Top Floating CIREL-style Capsule Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-4 sm:pt-5">
        <div
          dir={isEn ? "ltr" : "rtl"}
          className="mx-auto flex max-w-[1320px] items-center justify-between px-4 sm:px-8 lg:px-10"
        >
          {/* Brand Wordmark Capsule */}
          <Link
            href={isEn ? "/en/" : "/"}
            className="glass-capsule pointer-events-auto inline-flex h-[44px] sm:h-[46px] items-center gap-2.5 rounded-full px-4 sm:px-5 text-[#133A27] transition-all duration-300 hover:border-[#133A27]/20"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#1F6B43] ring-4 ring-[#1F6B43]/15" />
            <span className="text-[14.5px] font-bold tracking-tight text-[#133A27]">
              {isEn ? "TabiatLab" : SITE_META.brandFa}
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-[#133A27]/15" />
            <span className="tabiat-wordmark hidden sm:inline-block text-[11px] font-semibold text-[#4A5E53]">
              {isEn ? "CVC" : SITE_META.brandEn}
            </span>
          </Link>

          {/* Dead-Center (Desktop Only): Glassmorphic 3-Dot Atelier Menu Pill */}
          <div className="pointer-events-auto hidden lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 items-center justify-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="tabiat-atelier-menu"
              className="glass-capsule inline-flex h-[46px] cursor-pointer items-center gap-2.5 rounded-full px-6 text-[13.5px] font-medium text-[#133A27] transition-all duration-300 hover:bg-[#133A27] hover:text-[#F8FAF8] whitespace-nowrap"
            >
              <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
                <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current -translate-x-[3px] -translate-y-[3px]" />
                <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current -translate-x-[3px] translate-y-[3px]" />
                <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current translate-x-[3px] translate-y-0" />
              </span>
              <span>{isEn ? "Menu" : "منو"}</span>
            </button>
          </div>

          {/* Language Switcher + Controlled Red Primary CTA */}
          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <Link
              href={isEn ? "/" : "/en/"}
              className="glass-capsule inline-flex h-[42px] sm:h-[46px] items-center justify-center rounded-full px-3.5 text-[12px] font-bold text-[#133A27] transition hover:bg-[#133A27] hover:text-white"
              aria-label={isEn ? "Switch to Persian" : "Switch to English"}
            >
              {isEn ? "فا" : "EN"}
            </Link>
            <Link
              href={isEn ? "/en/apply/" : "/apply/"}
              className="btn-cta-red inline-flex h-[42px] sm:h-[46px] items-center gap-1.5 rounded-full px-4 sm:px-5 text-[13px] font-semibold whitespace-nowrap"
            >
              <span>{isEn ? "Apply" : "ارسال طرح"}</span>
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Bottom-Center (Mobile Only): Floating Menu Pill */}
      {!menuOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="tabiat-atelier-menu"
            className="glass-capsule-strong pointer-events-auto inline-flex h-[48px] cursor-pointer items-center gap-2.5 rounded-full px-7 text-[14px] font-semibold text-[#133A27] shadow-[0_18px_42px_-12px_rgba(19,58,39,0.28)] transition-all duration-200 active:scale-[0.97] hover:bg-[#133A27] hover:text-[#F8FAF8]"
          >
            <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
              <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current -translate-x-[3px] -translate-y-[3px]" />
              <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current -translate-x-[3px] translate-y-[3px]" />
              <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current translate-x-[3px] translate-y-0" />
            </span>
            <span>{isEn ? "Menu" : "منو"}</span>
          </button>
        </div>
      )}

      {/* FULL-SCREEN EDITORIAL ATELIER MEGA-MENU */}
      {menuOpen && (
        <div
          id="tabiat-atelier-menu"
          role="dialog"
          aria-modal="true"
          dir={isEn ? "ltr" : "rtl"}
          aria-label={isEn ? "TabiatLab Navigation" : "منوی ناوبری طبیعت‌لب"}
          className="fixed inset-0 z-50 flex flex-col bg-[#133A27]/25 p-2.5 backdrop-blur-md sm:p-4 lg:p-5"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="relative flex flex-1 flex-col overflow-hidden rounded-[26px] border border-white/90 bg-[#F8FAF8]/98 shadow-[0_32px_90px_-24px_rgba(19,58,39,0.34)] sm:rounded-[34px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Overlay Top Bar */}
            <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#133A27]/[0.07] px-4 py-3.5 sm:px-7 sm:py-4 lg:px-8">
              <Link
                href={isEn ? "/en/" : "/"}
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-[40px] sm:h-[44px] items-center gap-2 rounded-full border border-[#133A27]/10 bg-white/95 px-4 sm:px-5 text-[14px] font-bold text-[#133A27] whitespace-nowrap"
              >
                <span className="h-2 w-2 rounded-full bg-[#1F6B43]" />
                <span>{isEn ? "TabiatLab" : SITE_META.brandFa}</span>
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="hidden lg:inline-flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#133A27]/12 bg-[#EEF4F0]/95 px-6 text-[13.5px] font-medium text-[#133A27] transition-all duration-200 hover:bg-[#133A27] hover:text-[#F8FAF8]"
              >
                <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current -translate-x-[3px] translate-y-[2.5px]" />
                  <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current translate-x-[3px] translate-y-[2.5px]" />
                  <span className="absolute h-[3.5px] w-[3.5px] rounded-full bg-current translate-x-0 -translate-y-[3px]" />
                </span>
                <span>{isEn ? "Close" : "بستن"}</span>
              </button>

              <div className="flex items-center gap-2">
                <div className="hidden md:flex items-center gap-2 rounded-full border border-[#133A27]/10 bg-white px-3.5 py-2">
                  <Search className="h-3.5 w-3.5 text-[#4B5F54]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isEn ? "Quick search..." : "جستجوی سریع صفحات..."}
                    className="w-40 bg-transparent text-[12.5px] text-[#133A27] outline-none placeholder:text-[#4B5F54]"
                  />
                </div>
                <Link
                  href={isEn ? "/en/apply/" : "/apply/"}
                  onClick={() => setMenuOpen(false)}
                  className="btn-cta-red inline-flex h-[40px] sm:h-[44px] items-center gap-1.5 rounded-full px-4 sm:px-5 text-[13px] font-semibold whitespace-nowrap"
                >
                  <span>{isEn ? "Apply Now" : "ارسال طرح"}</span>
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Overlay Body */}
            <div
              data-lenis-prevent
              className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 pb-24 sm:px-8 sm:py-8 lg:px-10 lg:pb-8"
            >
              {filteredRoutes ? (
                <div className="mx-auto max-w-[680px] space-y-2.5">
                  <p className="text-[12px] font-semibold text-[#4B5F54]">
                    {isEn ? `Search results (${filteredRoutes.length})` : `نتایج جستجو (${filteredRoutes.length})`}
                  </p>
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-[18px] border border-[#133A27]/10 bg-white p-4 transition hover:border-[#1F6B43]/35 hover:bg-[#EEF4F0]"
                      >
                        <div>
                          <p className="text-[15.5px] font-bold text-[#133A27]">{item.label}</p>
                          {item.description && (
                            <p className="mt-0.5 text-[12px] text-[#4A5E53]">{item.description}</p>
                          )}
                        </div>
                        <ArrowIcon className="h-4 w-4 text-[#1F6B43]" />
                      </Link>
                    ))
                  ) : (
                    <p className="rounded-[18px] bg-white p-6 text-center text-[14px] text-[#4B5F54]">
                      {isEn ? "No matching page found." : "مسیری با این عبارت پیدا نشد."}
                    </p>
                  )}
                </div>
              ) : isEn ? (
                <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-4 sm:grid-cols-2">
                  {EN_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between rounded-[22px] border p-5 transition ${
                        item.accent
                          ? "border-[#C82829]/20 bg-[#FBE9E9]/70 text-[#C82829] hover:bg-[#C82829] hover:text-white"
                          : isActive(item.href)
                            ? "border-[#1F6B43]/30 bg-[#DCEBE2]/80 text-[#133A27]"
                            : "border-[#133A27]/10 bg-white text-[#133A27] hover:bg-[#EEF4F0]"
                      }`}
                    >
                      <div>
                        <p className="text-[18px] font-bold">{item.label}</p>
                        <p className="mt-0.5 text-[12.5px] opacity-80">{item.desc}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 opacity-60 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* 4 Domain Pillar Columns */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {NAV_PILLARS.map((pillar) => (
                      <div
                        key={pillar.id}
                        className="rounded-[24px] border border-[#133A27]/8 bg-white/95 p-5"
                      >
                        <p className="mb-3.5 text-[12px] font-extrabold text-[#1F6B43]">{pillar.title}</p>
                        <ul className="space-y-1.5">
                          {pillar.items.map((item) => {
                            const active = isActive(item.href);
                            return (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setMenuOpen(false)}
                                  className={`group flex items-center justify-between rounded-[14px] px-3 py-2.5 transition ${
                                    active
                                      ? "bg-[#133A27] text-white"
                                      : "text-[#133A27] hover:bg-[#EEF4F0]"
                                  }`}
                                >
                                  <div>
                                    <span className="block text-[14px] font-bold leading-snug">
                                      {item.label}
                                    </span>
                                    {item.description && (
                                      <span
                                        className={`mt-0.5 block text-[11px] ${
                                          active ? "text-white/75" : "text-[#4B5F54]"
                                        }`}
                                      >
                                        {item.description}
                                      </span>
                                    )}
                                  </div>
                                  <ArrowUpLeft className="h-3.5 w-3.5 shrink-0 opacity-45 group-hover:opacity-100" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Compact Bottom Contact + Direct CTA Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#133A27]/10 bg-[#EEF4F0]/80 px-5 py-4 text-[12.5px] text-[#4A5E53]">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      <span className="font-bold text-[#133A27]">{SITE_META.holdingFa}</span>
                      <a href={SITE_META.hqPhoneHref} className="inline-flex items-center gap-1.5 font-semibold text-[#133A27] hover:text-[#1F6B43]">
                        <Phone className="h-3.5 w-3.5 text-[#1F6B43]" />
                        <span className="ltr-num">{SITE_META.hqPhone}</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#1F6B43]" />
                        تهران، کوی ارم، خیابان گلها، پلاک ۲
                      </span>
                    </div>
                    <Link
                      href="/en/"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full bg-white px-4 py-1.5 text-[12px] font-bold text-[#133A27] shadow-xs hover:bg-[#133A27] hover:text-white"
                    >
                      English Portal
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Bottom Close Pill */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center lg:hidden">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="pointer-events-auto inline-flex h-[46px] cursor-pointer items-center gap-2.5 rounded-full bg-[#133A27] px-7 text-[13.5px] font-semibold text-white shadow-lg"
              >
                <span>{isEn ? "Close Menu" : "بستن منو"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
