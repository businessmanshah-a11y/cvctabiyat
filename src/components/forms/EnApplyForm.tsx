"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function EnApplyForm() {
  const [startup, setStartup] = useState("");
  const [founder, setFounder] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState("FoodTech & Packaging");
  const [summary, setSummary] = useState("");
  const [code, setCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startup.trim() || !founder.trim() || !email.trim() || !summary.trim()) return;
    setCode(`TL-EN-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  if (code) {
    return (
      <div className="glass-panel-sage rounded-[28px] p-8 text-center sm:p-11">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#1F6B43]" />
        <h2 className="mt-4 text-[22px] font-extrabold text-[#133A27]">Application Received</h2>
        <p className="mx-auto mt-2 max-w-[460px] text-[14px] leading-7 text-[#4A5E53]">
          Thank you, <strong>{founder}</strong>. Our investment desk will review <strong>{startup}</strong> and respond within 5–7 business days.
        </p>
        <p className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-[13.5px] font-bold text-[#133A27]">
          Reference ID: <span className="text-[#1F6B43]">{code}</span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[28px] p-6 sm:p-9 space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">Startup / Company Name *</label>
          <input
            type="text"
            required
            value={startup}
            onChange={(e) => setStartup(e.target.value)}
            placeholder="e.g. ColdSense AI"
            className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">Founder / Contact Name *</label>
          <input
            type="text"
            required
            value={founder}
            onChange={(e) => setFounder(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">Work Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@startup.com"
            className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">Primary Vertical *</label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
          >
            <option>FoodTech & Packaging</option>
            <option>Cold-Chain & Smart Logistics</option>
            <option>AI & Supply Chain Data</option>
            <option>RetailTech & B2B Commerce</option>
            <option>Cross-Border Tech Transfer</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
          Executive Summary & Synergy with Tabiat Holding *
        </label>
        <textarea
          required
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Briefly describe your product, traction, and proposed pilot or partnership..."
          className="w-full rounded-[14px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] leading-7 text-[#133A27] outline-none focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-bold"
      >
        <Send className="h-4 w-4" />
        <span>Submit Application (NDA Protected)</span>
      </button>
    </form>
  );
}
