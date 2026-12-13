"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpLeft, ArrowUpRight, ChevronDown, MapPin, Phone, Search } from "lucide-react";
import { ALL_NAV_ITEMS, NAV_PILLARS, SITE_META } from "@/data/site";
import { EN_NAV } from "@/data/en";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const FEATURED_PRIMARY = [
  { label: "صفحه اصلی", href: "/", description: "نمای کلی Nature Hub" },
  { label: "تز سرمایه‌گذاری", href: "/investment-thesis/", description: "صنایع هدف و بلیت سرمایه" },
  { label: "پورتفولیو", href: "/portfolio/", description: "استارتاپ‌ها و پایلوت‌ها" },
  { label: "چالش‌ها و ریورس پیچ", href: "/challenges/", description: "فراخوان‌های باز هلدینگ" },
  { label: "نقشه اکوسیستم", href: "/ecosystem-map/", description: "دارایی‌ها و ظرفیت پایلوت" },
  { label: "ارسال طرح", href: "/apply/", description: "ثبت آنلاین Pitch Deck", accent: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openPillar, setOpenPillar] = useState<string>(NAV_PILLARS[0].id);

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
          <Link
            href={isEn ? "/en/" : "/"}
            className="glass-capsule pointer-events-auto inline-flex h-[44px] sm:h-[46px] items-center gap-2.5 rounded-full px-3.5 sm:px-4 text-[#133A27] transition-all duration-300 hover:border-[#133A27]/20"
          >
            <img
              src={`${BASE_PATH}/images/official/nature-hub-logo-sm.webp`}
              alt="Nature Hub"
              width={33}
              height={28}
              decoding="async"
              className="h-7 w-auto object-contain"
            />
            <span className="hidden sm:inline-block h-3.5 w-px bg-[#133A27]/15" />
            <span className="tabiat-wordmark hidden sm:inline-block text-[11px] font-bold text-[#133A27]">
              NATURE HUB
            </span>
          </Link>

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

          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <Link
              href={isEn ? "/" : "/en/"}
              className="glass-capsule inline-flex h-[42px] sm:h-[46px] items-center justify-center rounded-full px-3.5 text-[12px] font-bold text-[#133A27] transition hover:bg-[#133A27] hover:text-white"
              aria-label={isEn ? "فا — تغییر زبان به فارسی" : "EN — Switch to English"}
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

      {/* RESTORED CIREL 3-COLUMN EDITORIAL ATELIER MENU OVERLAY */}
      {menuOpen && (
        <div
          id="tabiat-atelier-menu"
          role="dialog"
          aria-modal="true"
          dir={isEn ? "ltr" : "rtl"}
          aria-label={isEn ? "Nature Hub Navigation" : "منوی ناوبری Nature Hub"}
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
                <span>{isEn ? "Nature Hub" : SITE_META.brandFa}</span>
                <span className="tabiat-wordmark hidden sm:inline text-[11px] font-semibold text-[#4A5E53]">
                  {isEn ? "CVC" : SITE_META.brandEn}
                </span>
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
                    className="w-36 bg-transparent text-[12.5px] text-[#133A27] outline-none placeholder:text-[#4B5F54]"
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

            {/* Overlay 3-Column Editorial Body */}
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
                          <p className="text-[16px] font-bold text-[#133A27]">{item.label}</p>
                          {item.description && (
                            <p className="mt-0.5 text-[12.5px] text-[#4A5E53]">{item.description}</p>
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
                <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-5">
                    <Link
                      href="/en/investment-thesis/"
                      onClick={() => setMenuOpen(false)}
                      className="group relative flex min-h-[190px] flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 p-6 text-left shadow-md"
                    >
                      <img
                        src={`${BASE_PATH}/images/home-hero-main-640.webp`}
                        width={640}
                        height={640}
                        loading="lazy"
                        alt="Investment Thesis"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#133A27]/85 via-[#133A27]/35 to-[#133A27]/15" />
                      <span className="relative z-10 w-fit rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        Pre-Seed & Seed
                      </span>
                      <div className="relative z-10 mt-8 flex items-end justify-between gap-3">
                        <p className="text-[24px] font-extrabold leading-tight text-white">Investment Thesis</p>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md group-hover:bg-white group-hover:text-[#133A27]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>

                    <Link
                      href="/en/international/"
                      onClick={() => setMenuOpen(false)}
                      className="group relative flex min-h-[190px] flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 p-6 text-left shadow-md"
                    >
                      <img
                        src={`${BASE_PATH}/images/value-add-hub-space-640.webp`}
                        width={640}
                        height={360}
                        loading="lazy"
                        alt="International Partnerships"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#133A27]/85 via-[#133A27]/35 to-[#133A27]/15" />
                      <span className="relative z-10 w-fit rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                        Cross-Border CVC
                      </span>
                      <div className="relative z-10 mt-8 flex items-end justify-between gap-3">
                        <p className="text-[24px] font-extrabold leading-tight text-white">International & Tech Transfer</p>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md group-hover:bg-white group-hover:text-[#133A27]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </div>

                  <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between">
                    <nav className="space-y-2">
                      {EN_NAV.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={`group flex items-center justify-between rounded-[18px] px-5 py-4 transition ${
                            item.accent
                              ? "bg-[#FBE9E9]/70 text-[#C82829] hover:bg-[#C82829] hover:text-white"
                              : isActive(item.href)
                                ? "bg-[#DCEBE2]/85 text-[#133A27]"
                                : "text-[#133A27] hover:bg-[#EEF4F0]"
                          }`}
                        >
                          <div>
                            <span className="block text-[21px] font-bold">{item.label}</span>
                            <span className="block text-[12px] opacity-75">{item.desc}</span>
                          </div>
                          <ArrowUpRight className="h-5 w-5 opacity-55 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </nav>
                  </div>
                </div>
              ) : (
                <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Column 1 (lg:col-span-5): Iconic 2 Full-Bleed Editorial Photo Showcase Cards */}
                  <div className="order-3 flex flex-col gap-4 lg:order-1 lg:col-span-5">
                    <Link
                      href="/investment-thesis/"
                      onClick={() => setMenuOpen(false)}
                      className="group relative flex min-h-[190px] sm:min-h-[220px] lg:max-h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 p-6 text-start shadow-[0_20px_48px_-28px_rgba(19,58,39,0.28)]"
                    >
                      <img
                        src={`${BASE_PATH}/images/home-hero-main-640.webp`}
                        width={640}
                        height={640}
                        loading="lazy"
                        alt="تز سرمایه‌گذاری Nature Hub"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#133A27]/85 via-[#133A27]/35 to-[#133A27]/15"
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                          Nature Ventures
                        </span>
                        <span className="text-[11.5px] font-medium text-white/85">۴ عمود تخصصی CVC</span>
                      </div>
                      <div className="relative z-10 mt-8 flex items-end justify-between gap-3">
                        <p className="text-[24px] sm:text-[28px] font-extrabold leading-tight text-white">
                          تز سرمایه‌گذاری Nature Ventures
                        </p>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-[#133A27]">
                          <ArrowUpLeft className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>

                    <Link
                      href="/ecosystem-map/"
                      onClick={() => setMenuOpen(false)}
                      className="group relative flex min-h-[180px] sm:min-h-[210px] lg:max-h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 p-6 text-start shadow-[0_20px_48px_-28px_rgba(19,58,39,0.28)]"
                    >
                      <img
                        src={`${BASE_PATH}/images/value-add-hub-space-640.webp`}
                        width={640}
                        height={360}
                        loading="lazy"
                        alt="نقشه اکوسیستم هلدینگ طبیعت"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#133A27]/85 via-[#133A27]/35 to-[#133A27]/15"
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                          Smart Money
                        </span>
                        <span className="text-[11.5px] font-medium text-white/85">۷ کارخانه · +۸۰ شعبه · هایمارت</span>
                      </div>
                      <div className="relative z-10 mt-8 flex items-end justify-between gap-3">
                        <p className="text-[24px] sm:text-[28px] font-extrabold leading-tight text-white">
                          نقشه اکوسیستم و پایلوت واقعی
                        </p>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-[#133A27]">
                          <ArrowUpLeft className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </div>

                  {/* Column 2 (lg:col-span-4): Primary Editorial Navigation */}
                  <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-4">
                    <div>
                      <p className="mb-3.5 text-[12px] font-bold text-[#1F6B43]">مسیرهای اصلی</p>
                      <nav className="space-y-1.5">
                        {FEATURED_PRIMARY.map((item) => {
                          const active = isActive(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              className={`group flex items-center justify-between rounded-[18px] px-4 py-3 transition-all duration-200 ${
                                item.accent
                                  ? "bg-[#FBE9E9]/70 text-[#C82829] hover:bg-[#C82829] hover:text-white"
                                  : active
                                    ? "bg-[#DCEBE2]/85 text-[#133A27]"
                                    : "text-[#133A27] hover:bg-[#EEF4F0]"
                              }`}
                            >
                              <div>
                                <span className="block text-[19px] sm:text-[21px] font-bold leading-snug">
                                  {item.label}
                                </span>
                                <span
                                  className={`mt-0.5 block text-[11.5px] ${
                                    item.accent
                                      ? "opacity-80 group-hover:text-white/90"
                                      : "text-[#4B5F54]"
                                  }`}
                                >
                                  {item.description}
                                </span>
                              </div>
                              <ArrowUpLeft className="h-5 w-5 shrink-0 opacity-50 transition-transform group-hover:-translate-x-1 group-hover:opacity-100" />
                            </Link>
                          );
                        })}
                      </nav>
                    </div>
                  </div>

                  {/* Column 3 (lg:col-span-3): Structured Collapsible Sub-Groups + Contact */}
                  <div className="order-2 flex flex-col justify-between lg:order-3 lg:col-span-3">
                    <div>
                      <p className="mb-3.5 text-[12px] font-bold text-[#1F6B43]">بخش‌ها و زیرمجموعه‌ها</p>
                      <div className="space-y-2">
                        {NAV_PILLARS.map((pillar) => {
                          const expanded = openPillar === pillar.id;
                          return (
                            <div
                              key={pillar.id}
                              className="overflow-hidden rounded-[16px] border border-[#133A27]/10 bg-white"
                            >
                              <button
                                type="button"
                                onClick={() => setOpenPillar(expanded ? "" : pillar.id)}
                                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-[13.5px] font-bold text-[#133A27] hover:bg-[#EEF4F0]/70"
                              >
                                <span>{pillar.title}</span>
                                <ChevronDown
                                  className={`h-4 w-4 text-[#1F6B43] transition-transform ${
                                    expanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                              {expanded && (
                                <ul className="space-y-1 border-t border-[#133A27]/6 px-2.5 py-2">
                                  {pillar.items.map((sub) => (
                                    <li key={sub.href}>
                                      <Link
                                        href={sub.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`flex items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-semibold transition ${
                                          isActive(sub.href)
                                            ? "bg-[#133A27] text-white"
                                            : "text-[#4A5E53] hover:bg-[#EEF4F0] hover:text-[#133A27]"
                                        }`}
                                      >
                                        <span>{sub.label}</span>
                                        <ArrowUpLeft className="h-3.5 w-3.5 opacity-55" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 rounded-[20px] border border-[#133A27]/10 bg-white p-4 text-[12px] text-[#4A5E53]">
                      <p className="text-[11px] font-bold text-[#1F6B43]">{SITE_META.holdingFa}</p>
                      <div className="mt-2 flex items-center gap-2 font-semibold text-[#133A27]">
                        <Phone className="h-3.5 w-3.5 text-[#1F6B43]" />
                        <a href={SITE_META.hqPhoneHref} className="ltr-num hover:text-[#1F6B43]">
                          {SITE_META.hqPhone}
                        </a>
                      </div>
                      <div className="mt-1.5 flex items-start gap-1.5 text-[11px] text-[#4B5F54]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F6B43]" />
                        <span>تهران، کوی ارم، خیابان گلها، پلاک ۲</span>
                      </div>
                    </div>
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
