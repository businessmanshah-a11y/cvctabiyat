"use client";

import { useState, useMemo } from "react";
import { CalendarPlus, CheckCircle2, Send, Sparkles, X } from "lucide-react";
import { MENTORS, type MentorProfile } from "@/data/mentors";
import { VisualSlot } from "@/components/ui/VisualSlot";

export function MentorsDirectory() {
  const [activeDomain, setActiveDomain] = useState("همه حوزه‌ها");
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);
  const [teamName, setTeamName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [topicNote, setTopicNote] = useState("");
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const domains = useMemo(
    () => ["همه حوزه‌ها", ...Array.from(new Set(MENTORS.map((m) => m.domain)))],
    []
  );

  const filtered = useMemo(
    () =>
      activeDomain === "همه حوزه‌ها"
        ? MENTORS
        : MENTORS.filter((m) => m.domain === activeDomain),
    [activeDomain]
  );

  const closeModal = () => {
    setSelectedMentor(null);
    setSubmittedCode(null);
    setTeamName("");
    setContactInfo("");
    setTopicNote("");
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !contactInfo.trim()) return;
    setSubmittedCode(`MN-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div>
      {/* Domain Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {domains.map((dom) => (
          <button
            key={dom}
            type="button"
            onClick={() => setActiveDomain(dom)}
            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
              activeDomain === dom
                ? "bg-[#133A27] text-white shadow-xs"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {dom}
          </button>
        ))}
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mentor) => (
          <div
            key={mentor.id}
            data-stagger-item
            className="glass-panel glass-specular-card flex flex-col justify-between rounded-[28px] p-5"
          >
            <div>
              <VisualSlot slotId={mentor.assetSlot} label={mentor.name} aspect="card" />
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#DCEBE2] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]">
                  {mentor.domain}
                </span>
              </div>
              <h2 className="mt-3 text-[18.5px] font-bold text-[#133A27]">{mentor.name}</h2>
              <p className="mt-1 text-[13px] font-semibold text-[#1F6B43]">{mentor.role}</p>
              <p className="mt-1.5 text-[12.5px] text-[#4B5F54]">{mentor.experience}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {mentor.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[11.5px] font-medium text-[#133A27]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedMentor(mentor)}
              className="btn-primary-green mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>درخواست جلسه منتورشیپ</span>
            </button>
          </div>
        ))}
      </div>

      {/* Static Mentorship Request Modal */}
      {selectedMentor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="درخواست جلسه منتورشیپ"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#133A27]/35 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-[520px] rounded-[28px] border border-white/90 bg-[#F8FAF8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#1F6B43]">
                  <Sparkles className="h-3.5 w-3.5" />
                  هماهنگی جلسه تخصصی
                </p>
                <h3 className="mt-1 text-[19px] font-extrabold text-[#133A27]">{selectedMentor.name}</h3>
                <p className="text-[12.5px] text-[#4A5E53]">{selectedMentor.role}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="بستن"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#EEF4F0] text-[#133A27] hover:bg-[#133A27] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedCode ? (
              <div className="mt-6 rounded-[22px] bg-[#DCEBE2]/70 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
                <h4 className="mt-3 text-[17px] font-extrabold text-[#133A27]">
                  درخواست منتورشیپ ثبت شد
                </h4>
                <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">
                  دبیرخانه Nature Hub زمان جلسه تیم <strong>{teamName}</strong> را ظرف ۳ روز کاری هماهنگ می‌کند.
                </p>
                <p className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-[12.5px] font-bold text-[#133A27]">
                  کد پیگیری: <span className="ltr-num text-[#1F6B43]">{submittedCode}</span>
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="btn-primary-green cursor-pointer rounded-full px-6 py-2 text-[13px] font-semibold"
                  >
                    بستن
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-[#133A27]">
                    نام استارتاپ یا تیم *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="نام استارتاپ یا تیم شما"
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-4 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-[#133A27]">
                    شماره تماس یا ایمیل *
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="09120000000 / founder@startup.ir"
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-4 py-2.5 text-left text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-semibold text-[#133A27]">
                    موضوع و سوال اصلی جلسه
                  </label>
                  <textarea
                    rows={3}
                    value={topicNote}
                    onChange={(e) => setTopicNote(e.target.value)}
                    placeholder="به‌صورت خلاصه چالشی که می‌خواهید در جلسه مطرح کنید..."
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-4 py-2.5 text-[13.5px] leading-6 text-[#133A27] outline-none focus:border-[#1F6B43]"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-bold"
                >
                  <Send className="h-4 w-4" />
                  <span>ثبت درخواست منتورشیپ</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
