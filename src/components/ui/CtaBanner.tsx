import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  eyebrow = "آماده مقیاس‌پذیری هستید؟",
  title,
  subtitle,
  primaryLabel = "ارسال طرح",
  primaryHref = "/apply/",
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section data-reveal-fade className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="glass-panel-emerald isolate relative overflow-hidden rounded-[32px] p-8 text-white sm:p-12">
          {/* Cleanly clipped background photo (no mix-blend corner bleed) */}
          <img
            src={`${BASE_PATH}/images/cta-bg-botanical-960.webp`}
            width={960}
            height={540}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full rounded-[32px] object-cover opacity-22"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-l from-[#133A27]/92 via-[#133A27]/76 to-[#133A27]/62"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[620px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-[12px] font-medium text-[#DCEBE2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C82829]" />
                {eyebrow}
              </p>
              <h2 className="mt-4 text-[26px] font-extrabold leading-snug sm:text-[34px]">{title}</h2>
              <p className="mt-2.5 text-[14.5px] leading-7 text-white/85">{subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href={primaryHref}
                className="btn-cta-red inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold"
              >
                <span>{primaryLabel}</span>
                <ArrowUpLeft className="h-4 w-4" />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[14px] font-medium text-white transition hover:bg-white/20"
                >
                  <span>{secondaryLabel}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
