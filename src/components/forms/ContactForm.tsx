"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="glass-panel-sage rounded-[28px] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
        <h3 className="mt-3 text-[20px] font-bold text-[#133A27]">پیام شما با موفقیت ارسال شد</h3>
        <p className="mt-2 text-[14px] text-[#4A5E53]">
          سپاسگزاریم {name} عزیز؛ تیم دبیرخانه Nature Hub در اسرع وقت با شما تماس می‌گیرد.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
          className="btn-primary-green mt-5 cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-semibold"
        >
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[28px] p-6 sm:p-8 space-y-4">
      <h2 className="text-[20px] font-bold text-[#133A27]">فرم تماس عمومی</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">نام و نام خانوادگی *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] outline-none focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">ایمیل *</label>
          <input
            type="email"
            dir="ltr"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-left text-[14px] outline-none focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">موضوع پیام</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="همکاری، بازدید از مرکز نوآوری، ارسال رزومه و..."
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">متن پیام *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] leading-7 outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="btn-primary-green inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold"
      >
        <Send className="h-4 w-4" />
        <span>ارسال پیام</span>
      </button>
    </form>
  );
}
