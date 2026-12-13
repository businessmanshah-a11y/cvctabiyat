"use client";

import { useState } from "react";
import { CheckCircle2, Download, FileText } from "lucide-react";

export function ReportDownloadBox({ reportTitle, reportCode }: { reportTitle: string; reportCode: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setUnlocked(true);
  };

  if (unlocked) {
    return (
      <div className="glass-panel-sage rounded-[26px] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
        <h3 className="mt-3 text-[17px] font-extrabold text-[#133A27]">
          پیش‌ثبت‌نام دریافت نسخه نخست ثبت شد
        </h3>
        <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">
          به محض انتشار گزارش <strong>{reportTitle}</strong> ({reportCode})، لینک دانلود آن به نشانی <span dir="ltr" className="font-semibold text-[#133A27]">{email}</span> ارسال می‌شود.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-bold text-[#1F6B43] shadow-xs">
          <FileText className="h-4 w-4" />
          <span>نسخه نمایشی استاتیک — اتصال خودکار در فاز وردپرس</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[26px] p-6 space-y-4">
      <div className="flex items-center gap-2.5 text-[#133A27]">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEBE2] text-[#1F6B43]">
          <Download className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-[16.5px] font-extrabold">پیش‌ثبت‌نام دریافت نسخه PDF (به‌زودی)</h3>
          <p className="text-[12px] text-[#4B5F54]">این گزارش در دست تدوین است؛ به محض انتشار برایتان ارسال می‌شود</p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">نام و نام خانوادگی *</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام شما"
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">ایمیل *</label>
        <input
          type="email"
          dir="ltr"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@company.ir"
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-left text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">نام شرکت یا استارتاپ</label>
        <input
          type="text"
          value={org}
          onChange={(e) => setOrg(e.target.value)}
          placeholder="اختیاری"
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-bold"
      >
        <Download className="h-4 w-4" />
        <span>اطلاع‌رسانی به محض انتشار</span>
      </button>
    </form>
  );
}
