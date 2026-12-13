"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { NAV_PILLARS, SITE_META } from "@/data/site";
import { EN_NAV } from "@/data/en";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function SiteFooter() {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;

  if (isEn) {
    return (
      <footer
        dir="ltr"
        lang="en"
        className="cv-auto mt-12 sm:mt-16 border-t border-[#133A27]/10 bg-[#EEF4F0]/80 pb-24 pt-10 text-left sm:pt-14 lg:pb-12"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <img
                  src={`${BASE_PATH}/images/official/nature-hub-logo-sm.webp`}
                  alt="Nature Hub"
                  width={38}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-[19px] font-bold text-[#133A27]">Nature Hub</span>
                <span className="tabiat-wordmark text-[11px] font-semibold text-[#4A5E53]">CVC</span>
              </div>
              <p className="mt-2.5 max-w-[360px] text-[13px] leading-6 text-[#4A5E53]">
                {SITE_META.taglineEn}.
              </p>
              <div className="mt-4">
                <Link
                  href="/en/apply/"
                  className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
                >
                  <span>Submit Pitch Deck</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-[13px] font-bold text-[#133A27]">Navigation</h3>
              <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-[13px] text-[#4A5E53]">
                {EN_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="editorial-underline inline-block hover:text-[#133A27]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-bold text-[#133A27]">Contact</h3>
              <div className="mt-3 space-y-2 text-[12.5px] leading-6 text-[#4A5E53]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  <span>{SITE_META.addressEn}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#1F6B43]" />
                  <a href={SITE_META.hqPhoneHref} className="font-semibold text-[#133A27]">
                    +98 21 4719 0000
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#133A27]/10 pt-5 text-[12px] text-[#4B5F54]">
            <p>© 2026 Nature Hub — {SITE_META.holdingEn}</p>
            <div className="flex items-center gap-4">
              <Link href="/" className="editorial-underline font-semibold text-[#133A27]">
                نسخه فارسی
              </Link>
              <span>{SITE_META.email}</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="cv-auto mt-12 sm:mt-16 border-t border-[#133A27]/10 bg-[#EEF4F0]/80 pb-24 pt-10 sm:pt-14 lg:pb-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        {/* Top Brand + Contact Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#133A27]/10 pb-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={`${BASE_PATH}/images/official/nature-hub-logo-sm.webp`}
                alt="Nature Hub"
                width={42}
                height={36}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain"
              />
              <div>
                <span className="block text-[18px] font-extrabold leading-tight text-[#133A27]">
                  Nature Hub
                </span>
                <span className="block text-[11.5px] font-semibold text-[#1F6B43]">
                  مرکز نوآوری هلدینگ طبیعت
                </span>
              </div>
            </div>
            <p className="mt-2.5 max-w-[460px] text-[13px] leading-6 text-[#4A5E53]">
              {SITE_META.tagline}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_META.hqPhoneHref}
              className="glass-capsule inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1F6B43]" />
              <span>مرکزی:</span>
              <span className="ltr-num">{SITE_META.hqPhone}</span>
            </a>
            <Link
              href="/apply/"
              className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>ارسال طرح سرمایه‌گذاری</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Balanced 4-Pillar Sitemap Grid (Zero Tall Unbalanced Columns) */}
        <div className="mt-8 grid grid-cols-2 gap-7 md:grid-cols-4">
          {NAV_PILLARS.map((pillar) => (
            <div key={pillar.id}>
              <h3 className="text-[13px] font-extrabold text-[#133A27]">{pillar.title}</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#4A5E53]">
                {pillar.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="editorial-underline inline-block hover:text-[#133A27]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright + Address + Language */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[#133A27]/10 pt-5 text-[12px] text-[#4B5F54]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>© ۱۴۰۵ {SITE_META.brandFa} — {SITE_META.holdingFa}</p>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#1F6B43]" />
              تهران، کوی ارم، خیابان گلها، پلاک ۲
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/terms/" className="editorial-underline font-semibold text-[#133A27] hover:text-[#1F6B43]">
              قوانین و NDA
            </Link>
            <Link href="/en/" className="editorial-underline font-semibold text-[#133A27] hover:text-[#1F6B43]">
              English
            </Link>
            <span className="ltr-num">{SITE_META.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
