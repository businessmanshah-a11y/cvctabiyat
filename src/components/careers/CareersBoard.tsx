"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpLeft, Briefcase, Building2, CheckCircle2, MapPin, Send, X } from "lucide-react";
import { CAREER_OPENINGS, type CareerOpening } from "@/data/careers";

export function CareersBoard() {
  const [companyFilter, setCompanyFilter] = useState("همه شرکت‌ها");
  const [selectedJob, setSelectedJob] = useState<CareerOpening | null>(null);
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [code, setCode] = useState<string | null>(null);

  const companies = useMemo(
    () => ["همه شرکت‌ها", ...Array.from(new Set(CAREER_OPENINGS.map((c) => c.company)))],
    []
  );

  const filtered = useMemo(() => {
    if (companyFilter === "همه شرکت‌ها") return CAREER_OPENINGS;
    return CAREER_OPENINGS.filter((j) => j.company === companyFilter);
  }, [companyFilter]);

  const closeModal = () => {
    setSelectedJob(null);
    setCode(null);
    setFullName("");
    setContact("");
    setLinkedin("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) return;
    setCode(`CR-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div>
      {/* Company Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {companies.map((comp) => (
          <button
            key={comp}
            type="button"
            onClick={() => setCompanyFilter(comp)}
            className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
              companyFilter === comp
                ? "bg-[#133A27] text-white shadow-xs"
                : "glass-capsule text-[#133A27] hover:bg-[#DCEBE2]"
            }`}
          >
            {comp}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filtered.map((job) => (
          <div
            key={job.id}
            data-stagger-item
            className="glass-panel glass-specular-card flex flex-col justify-between gap-5 rounded-[26px] p-5 sm:p-6 lg:flex-row lg:items-center"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEBE2] px-3 py-0.5 font-bold text-[#133A27]">
                  <Building2 className="h-3.5 w-3.5 text-[#1F6B43]" />
                  {job.company}
                </span>
                <span className="rounded-full bg-[#EEF4F0] px-3 py-0.5 font-semibold text-[#4B5F54]">
                  {job.department}
                </span>
                <span className="inline-flex items-center gap-1 text-[#4B5F54]">
                  <MapPin className="h-3.5 w-3.5 text-[#1F6B43]" />
                  {job.location} · {job.type}
                </span>
              </div>

              <h2 className="text-[19px] font-extrabold text-[#133A27]">{job.title}</h2>
              <p className="max-w-[680px] text-[13.5px] leading-7 text-[#4A5E53]">{job.summary}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {job.skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-full border border-[#133A27]/10 bg-[#F8FAF8] px-3 py-1 text-[11.5px] font-semibold text-[#133A27]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              {job.startupSlug && (
                <Link
                  href={`/portfolio/${job.startupSlug}/`}
                  className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-semibold text-[#133A27]"
                >
                  <span>درباره استارتاپ</span>
                  <ArrowUpLeft className="h-3.5 w-3.5" />
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSelectedJob(job)}
                className="btn-primary-green inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
              >
                <Briefcase className="h-4 w-4" />
                <span>ارسال رزومه</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Static Apply Modal */}
      {selectedJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ارسال رزومه"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#133A27]/35 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-[500px] rounded-[28px] border border-white/90 bg-[#F8FAF8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11.5px] font-bold text-[#1F6B43]">{selectedJob.company}</span>
                <h3 className="mt-1 text-[18px] font-extrabold text-[#133A27]">{selectedJob.title}</h3>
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

            {code ? (
              <div className="mt-6 rounded-[22px] bg-[#DCEBE2]/75 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F6B43]" />
                <h4 className="mt-3 text-[17px] font-extrabold text-[#133A27]">درخواست همکاری ثبت شد</h4>
                <p className="mt-2 text-[13px] leading-6 text-[#4A5E53]">
                  اطلاعات شما برای موقعیت «{selectedJob.title}» ثبت شد و تیم جذب ظرف ۵ روز کاری پاسخ می‌دهد.
                </p>
                <p className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-[12.5px] font-bold text-[#133A27]">
                  کد پیگیری: <span className="ltr-num text-[#1F6B43]">{code}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">نام و نام خانوادگی *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="نام کامل شما"
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-3.5 py-2.5 text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43]"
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
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-3.5 py-2.5 text-left text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#133A27]">لینک لینکدین یا رزومه</label>
                  <input
                    type="url"
                    dir="ltr"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-[14px] border border-[#133A27]/15 bg-white px-3.5 py-2.5 text-left text-[13.5px] text-[#133A27] outline-none focus:border-[#1F6B43]"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-bold"
                >
                  <Send className="h-4 w-4" />
                  <span>ارسال درخواست همکاری</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
