"use client";

import { useState } from "react";
import { Check, CheckCircle2, Copy, Lightbulb, Send } from "lucide-react";
import { HOLDING_UNITS } from "@/data/corporate-innovation";

export function IntrapreneurForm() {
  const [fullName, setFullName] = useState("");
  const [unit, setUnit] = useState(HOLDING_UNITS[0]);
  const [contact, setContact] = useState("");
  const [ideaTitle, setIdeaTitle] = useState("");
  const [description, setDescription] = useState("");
  const [impact, setImpact] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim() || !ideaTitle.trim() || !description.trim()) return;
    setCode(`CI-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  const copyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  if (code) {
    return (
      <div className="glass-panel-sage rounded-[28px] p-8 text-center sm:p-10">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F6B43] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-[22px] font-extrabold text-[#133A27]">
          ایده شما در دبیرخانه نوآوری درون‌سازمانی ثبت شد
        </h3>
        <p className="mx-auto mt-2.5 max-w-[480px] text-[14px] leading-7 text-[#4A5E53]">
          سپاس از مشارکت شما، <strong>{fullName}</strong>. تیم نوآوری Nature Hub ایده «{ideaTitle}» را ظرف ۱۰ روز کاری بررسی و با شما هماهنگ می‌کند.
        </p>
        <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#133A27] shadow-xs">
          <span>کد پیگیری:</span>
          <span className="ltr-num text-[#1F6B43]">{code}</span>
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EEF4F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#133A27] hover:bg-[#133A27] hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "کپی شد" : "کپی"}</span>
          </button>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setCode(null);
              setIdeaTitle("");
              setDescription("");
              setImpact("");
            }}
            className="btn-primary-green cursor-pointer rounded-full px-6 py-2.5 text-[13px] font-semibold"
          >
            ثبت ایده جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[28px] p-6 sm:p-9 space-y-5">
      <div className="flex items-center gap-2.5 text-[#133A27]">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DCEBE2] text-[#1F6B43]">
          <Lightbulb className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-[19px] font-extrabold">فرم ثبت ایده همکاران هلدینگ طبیعت</h3>
          <p className="text-[12.5px] text-[#4B5F54]">ویژه کارکنان شرکت‌های زیرمجموعه، کارخانه‌ها و شعب پخش</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">نام و نام خانوادگی *</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="نام و نام خانوادگی همکار"
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">واحد یا شرکت محل خدمت *</label>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          >
            {HOLDING_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">عنوان ایده یا راهکار *</label>
          <input
            type="text"
            required
            value={ideaTitle}
            onChange={(e) => setIdeaTitle(e.target.value)}
            placeholder="مثلاً: کاهش پرت بسته‌بندی در خط تولید..."
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">ایمیل سازمانی یا شماره تماس *</label>
          <input
            type="text"
            dir="ltr"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="name@tabiat.ir / 0912..."
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-left text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">شرح مسئله و راهکار پیشنهادی *</label>
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="چه گلوگاهی در واحد شما وجود دارد و راهکار پیشنهادی چگونه آن را حل می‌کند؟"
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] leading-7 text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">برآورد اثرگذاری (اختیاری)</label>
        <input
          type="text"
          value={impact}
          onChange={(e) => setImpact(e.target.value)}
          placeholder="مثلاً: کاهش ۱۵٪ زمان بارگیری یا صرفه‌جویی ماهانه در انرژی"
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-bold"
      >
        <Send className="h-4 w-4" />
        <span>ثبت ایده در دبیرخانه نوآوری</span>
      </button>
    </form>
  );
}
