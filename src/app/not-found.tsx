import Link from "next/link";
import { ArrowRight, ArrowUpLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-16">
      <div className="glass-panel-sage mx-auto max-w-[540px] rounded-[32px] p-8 text-center sm:p-12">
        <p className="ltr-num text-[56px] font-extrabold text-[#1F6B43] leading-none">404</p>
        <h1 className="mt-4 text-[24px] font-extrabold text-[#133A27]">صفحه مورد نظر پیدا نشد</h1>
        <p className="mt-2.5 text-[14.5px] leading-7 text-[#4A5E53]">
          مسیر انتخاب‌شده وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحه اصلی برگردید یا طرح خود را ارسال کنید.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-primary-green inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[13.5px] font-semibold"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
          <Link
            href="/apply/"
            className="btn-cta-red inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[13.5px] font-semibold"
          >
            <span>ارسال طرح</span>
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
