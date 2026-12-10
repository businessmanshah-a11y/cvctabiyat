"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SITE_META } from "@/data/site";

export function ContactInfoCard() {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="glass-panel-sage rounded-[28px] p-6 sm:p-7 space-y-5">
      <h2 className="text-[20px] font-bold text-[#133A27]">نشانی و تلفن‌های ارتباطی</h2>
      <div className="flex items-start gap-3 text-[14px] leading-7 text-[#4A5E53]">
        <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#1F6B43]" />
        <span>{SITE_META.address}</span>
      </div>
      <div className="flex items-center gap-3 text-[14px] text-[#4A5E53]">
        <Phone className="h-5 w-5 shrink-0 text-[#1F6B43]" />
        <span>
          دفتر مرکزی:{" "}
          <a href={SITE_META.hqPhoneHref} className="ltr-num font-bold text-[#133A27] hover:text-[#1F6B43]">
            {SITE_META.hqPhone}
          </a>
        </span>
      </div>
      <div className="flex items-center gap-3 text-[14px] text-[#4A5E53]">
        <Phone className="h-5 w-5 shrink-0 text-[#1F6B43]" />
        <span>
          دفتر پخش:{" "}
          <a href={SITE_META.distributionPhoneHref} className="ltr-num font-bold text-[#133A27] hover:text-[#1F6B43]">
            {SITE_META.distributionPhone}
          </a>
        </span>
      </div>
      <div className="flex items-center gap-3 text-[14px] text-[#4A5E53]">
        <Mail className="h-5 w-5 shrink-0 text-[#1F6B43]" />
        <span className="ltr-num font-semibold text-[#133A27]">{SITE_META.email}</span>
      </div>

      <div className="flex flex-wrap gap-2.5 pt-1">
        <button
          type="button"
          onClick={copyAddress}
          className="glass-capsule inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#133A27] hover:bg-[#133A27] hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#1F6B43]" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "نشانی کپی شد" : "کپی نشانی"}</span>
        </button>
        <a
          href="https://maps.google.com/?q=تهران+کوی+ارم+خیابان+بنفشه+خیابان+گلها"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold"
        >
          <span>مسیریابی روی نقشه</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
