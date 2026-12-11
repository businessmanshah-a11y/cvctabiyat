import Link from "next/link";
import { ArrowUpLeft, MapPin, Phone } from "lucide-react";
import { PRIMARY_NAV, SECONDARY_NAV, SITE_META } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-12 sm:mt-16 border-t border-[#133A27]/10 bg-[#EEF4F0]/80 pb-24 pt-10 sm:pt-14 lg:pb-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12">
          {/* Column 1: Brand Summary & Controlled Red CTA */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-3 w-3 rounded-full bg-[#1F6B43] ring-4 ring-[#1F6B43]/15" />
              <span className="text-[19px] sm:text-[20px] font-bold text-[#133A27]">{SITE_META.brandFa}</span>
              <span className="tabiat-wordmark text-[11.5px] font-semibold text-[#4A5E53]">
                {SITE_META.brandEn}
              </span>
            </div>
            <p className="mt-2.5 max-w-[340px] text-[13px] leading-6 sm:leading-7 text-[#4A5E53]">
              {SITE_META.tagline}.
            </p>
            <div className="mt-4">
              <Link
                href="/apply/"
                className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
              >
                <span>ارسال طرح سرمایه‌گذاری</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Columns 2 & 3: Side-by-Side 2-Col Grid on Mobile for Compact Ergonomics */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5">
            <div>
              <h3 className="text-[13px] font-bold text-[#133A27]">صفحات اصلی</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#4A5E53]">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="editorial-underline inline-block hover:text-[#133A27]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-bold text-[#133A27]">صفحات تکمیلی</h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[#4A5E53]">
                {SECONDARY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="editorial-underline inline-block hover:text-[#133A27]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Compact Contact Block */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold text-[#133A27]">اطلاعات تماس</h3>
            <div className="mt-3 space-y-2.5 text-[12.5px] leading-6 text-[#4A5E53]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#1F6B43]" />
                <span>{SITE_META.address}</span>
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-0.5 lg:flex-col">
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#1F6B43]" />
                  <span>مرکزی:</span>
                  <a href={SITE_META.hqPhoneHref} className="ltr-num font-semibold text-[#133A27] hover:text-[#1F6B43]">
                    {SITE_META.hqPhone}
                  </a>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#1F6B43]" />
                  <span>پخش:</span>
                  <a
                    href={SITE_META.distributionPhoneHref}
                    className="ltr-num font-semibold text-[#133A27] hover:text-[#1F6B43]"
                  >
                    {SITE_META.distributionPhone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#133A27]/10 pt-5 text-[12px] text-[#4B5F54]">
          <p>© ۱۴۰۵ {SITE_META.brandFa} — {SITE_META.holdingFa}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/terms/" className="editorial-underline font-semibold text-[#133A27] hover:text-[#1F6B43]">
              قوانین و تعهد محرمانگی (NDA)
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
