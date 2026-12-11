"use client";

import { useState } from "react";
import { CheckCircle2, Ticket } from "lucide-react";

export function EventRegisterForm({ eventTitle, isUpcoming }: { eventTitle: string; isUpcoming: boolean }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [role, setRole] = useState("بنیان‌گذار استارتاپ");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  if (!isUpcoming) {
    return (
      <div className="glass-panel rounded-[26px] p-6 text-center">
        <p className="text-[14px] font-bold text-[#4B5F54]">این رویداد برگزار شده است.</p>
        <p className="mt-1.5 text-[12.5px] text-[#4A5E53]">
          برای اطلاع از دوره‌های بعدی، سایر رویدادهای پیش‌رو را مشاهده کنید.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setTicketCode(`EV-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  if (ticketCode) {
    return (
      <div className="glass-panel-sage rounded-[26px] p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
        <h3 className="mt-3 text-[18px] font-extrabold text-[#133A27]">ثبت‌نام اولیه انجام شد</h3>
        <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">
          جایگاه <strong>{name}</strong> برای رویداد «{eventTitle}» رزرو شد.
        </p>
        <p className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-[13px] font-bold text-[#133A27]">
          کد بلیت: <span className="ltr-num text-[#1F6B43]">{ticketCode}</span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[26px] p-6 space-y-4">
      <div className="flex items-center gap-2.5 text-[#133A27]">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBE9E9] text-[#C82829]">
          <Ticket className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-[16.5px] font-extrabold">ثبت‌نام رایگان در رویداد</h3>
          <p className="text-[12px] text-[#4B5F54]">تاییدیه حضور از طریق ایمیل/پیامک ارسال می‌شود</p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">نام و نام خانوادگی *</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="نام کامل شما"
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">شماره تماس یا ایمیل *</label>
        <input
          type="text"
          dir="ltr"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="09120000000"
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-left text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">جایگاه شما</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-3.5 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        >
          <option value="بنیان‌گذار استارتاپ">بنیان‌گذار / عضو تیم استارتاپ</option>
          <option value="سرمایه‌گذار">سرمایه‌گذار / صندوق VC</option>
          <option value="مدیر صنعتی">مدیر یا متخصص صنعت FMCG</option>
          <option value="همکار هلدینگ طبیعت">همکار هلدینگ طبیعت</option>
        </select>
      </div>

      <button
        type="submit"
        className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-bold"
      >
        <Ticket className="h-4 w-4" />
        <span>تکمیل ثبت‌نام رویداد</span>
      </button>
    </form>
  );
}
