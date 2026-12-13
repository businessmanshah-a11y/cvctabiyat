import Link from "next/link";
import { ArrowUpLeft, Clock, Sparkles } from "lucide-react";

interface LaunchStatusPillProps {
  label?: string;
  tone?: "emerald" | "amber" | "red";
}

export function LaunchStatusPill({
  label = "به‌زودی منتشر می‌شود",
  tone = "emerald",
}: LaunchStatusPillProps) {
  const styles = {
    emerald: "bg-[#DCEBE2] text-[#133A27] border-[#1F6B43]/15",
    amber: "bg-[#FEF3C7] text-[#92400E] border-[#D97706]/20",
    red: "bg-[#FBE9E9] text-[#C82829] border-[#C82829]/15",
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-bold ${styles}`}
    >
      <Clock className="h-3 w-3 shrink-0" />
      <span>{label}</span>
    </span>
  );
}

interface LaunchPreviewBannerProps {
  badge?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  dir?: "rtl" | "ltr";
}

export function LaunchPreviewBanner({
  badge = "فاز اول راه‌اندازی · پیش‌نمایش ساختار",
  title,
  description,
  ctaLabel = "ارسال طرح یا پیشنهاد",
  ctaHref = "/apply/",
  dir = "rtl",
}: LaunchPreviewBannerProps) {
  return (
    <div
      dir={dir}
      className="glass-panel-sage rounded-[26px] border border-[#1F6B43]/15 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-bold text-[#1F6B43] shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{badge}</span>
          </span>
          <h2 className="text-[17px] font-extrabold text-[#133A27] sm:text-[19px]">
            {title}
          </h2>
          <p className="max-w-[740px] text-[13.5px] leading-7 text-[#4A5E53]">
            {description}
          </p>
        </div>

        <Link
          href={ctaHref}
          className="btn-primary-green inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
        >
          <span>{ctaLabel}</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
