"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Copy, FileUp, Flame, Send, Trash2 } from "lucide-react";

function normalizeDigits(val: string): string {
  const persian = "۰۱۲۳۴۵۶۷۸۹";
  const arabic = "٠١٢٣٤٥٦٧٨٩";
  return val
    .replace(/[۰-۹]/g, (d) => String(persian.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabic.indexOf(d)));
}

const SECTORS = ["فودتک", "لجستیک", "هوش مصنوعی", "زنجیره تامین", "سایر"];
const STAGES = ["ایده", "MVP", "دارای مشتری اولیه", "در حال رشد"];

export function ApplyForm() {
  const searchParams = useSearchParams();
  const [startupName, setStartupName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [sector, setSector] = useState(SECTORS[0]);
  const [stage, setStage] = useState(STAGES[1]);
  const [summary, setSummary] = useState("");
  const [fileInfo, setFileInfo] = useState<{ name: string; size: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [challengeCode, setChallengeCode] = useState<string | null>(null);
  const [track, setTrack] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const qSector = searchParams.get("sector");
    const qChallenge = searchParams.get("challenge");
    const qTrack = searchParams.get("track");
    if (qSector && SECTORS.includes(qSector)) setSector(qSector);
    if (qChallenge) setChallengeCode(qChallenge);
    if (qTrack) setTrack(qTrack);
  }, [searchParams]);

  const handleFile = (file?: File | null) => {
    if (!file) return;
    const mb = (file.size / (1024 * 1024)).toFixed(2);
    setFileInfo({ name: file.name, size: `${mb} MB` });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!startupName.trim() || !contactName.trim() || !email.trim() || !phone.trim() || !summary.trim()) {
      setError("لطفاً تمام فیلدهای ستاره‌دار را تکمیل کنید.");
      return;
    }

    const cleanPhone = normalizeDigits(phone).replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("لطفاً شماره تماس معتبر وارد کنید.");
      return;
    }

    const code = `TL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedCode(code);
  };

  const copyCode = async () => {
    if (!submittedCode) return;
    try {
      await navigator.clipboard.writeText(submittedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  if (submittedCode) {
    return (
      <div className="glass-panel-sage rounded-[28px] p-8 text-center sm:p-12">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F6B43] text-white">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-[24px] font-extrabold text-[#133A27]">
          طرح شما با موفقیت در دبیرخانه Nature Hub ثبت شد
        </h2>
        <p className="mx-auto mt-3 max-w-[500px] text-[14.5px] leading-7 text-[#4A5E53]">
          اطلاعات تیم <strong>{startupName}</strong> دریافت شد و نتیجه غربالگری اولیه ظرف ۵ تا ۷ روز کاری به شما اعلام می‌شود.
        </p>
        <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#133A27] shadow-xs">
          <span>کد پیگیری:</span>
          <span className="ltr-num text-[#1F6B43]">{submittedCode}</span>
          <button
            type="button"
            onClick={copyCode}
            aria-label="کپی کد پیگیری"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EEF4F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#133A27] hover:bg-[#133A27] hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "کپی شد" : "کپی"}</span>
          </button>
        </div>
        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              setSubmittedCode(null);
              setStartupName("");
              setContactName("");
              setEmail("");
              setPhone("");
              setWebsite("");
              setSummary("");
              setFileInfo(null);
            }}
            className="btn-primary-green cursor-pointer rounded-full px-6 py-2.5 text-[13.5px] font-semibold"
          >
            ثبت طرح جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-[28px] p-5 sm:p-9 space-y-5">
      {challengeCode && (
        <div className="flex items-center justify-between gap-2 rounded-[16px] border border-[#C82829]/20 bg-[#FBE9E9]/70 px-4 py-3 text-[13px] font-semibold text-[#C82829]">
          <span className="inline-flex items-center gap-2">
            <Flame className="h-4 w-4" />
            در حال ارسال راهکار برای چالش <span className="ltr-num font-bold">{challengeCode}</span>
          </span>
          <button
            type="button"
            onClick={() => setChallengeCode(null)}
            className="cursor-pointer text-[11.5px] underline"
          >
            حذف
          </button>
        </div>
      )}

      {track === "studio" && (
        <div className="flex items-center justify-between gap-2 rounded-[16px] border border-[#1F6B43]/25 bg-[#DCEBE2]/75 px-4 py-3 text-[13px] font-semibold text-[#133A27]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#1F6B43]" />
            در حال ثبت درخواست برای مسیر <span className="font-extrabold">استارتاپ استودیو و هم‌آفرینی</span>
          </span>
          <button
            type="button"
            onClick={() => setTrack(null)}
            className="cursor-pointer text-[11.5px] underline"
          >
            حذف
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
            نام استارتاپ یا تیم *
          </label>
          <input
            type="text"
            required
            value={startupName}
            onChange={(e) => setStartupName(e.target.value)}
            placeholder="نام استارتاپ یا طرح شما"
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
            نام و نام خانوادگی رابط اصلی *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="نام و نام خانوادگی"
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">ایمیل *</label>
          <input
            type="email"
            dir="ltr"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@startup.ir"
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-left text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">شماره تماس *</label>
          <input
            type="tel"
            dir="ltr"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09120000000"
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-left text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
          لینک وب‌سایت، دمو یا شبکه اجتماعی
        </label>
        <input
          type="url"
          dir="ltr"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder="https://example.ir"
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-left text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">حوزه فعالیت *</label>
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          >
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
            مرحله فعلی پروژه *
          </label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
          >
            {STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-[13px] font-semibold text-[#133A27]">
            توضیح کوتاه مسئله و راه‌حل (حداکثر ۵۰۰ کاراکتر) *
          </label>
          <span className="text-[11.5px] text-[#4B5F54] tabular-nums">{summary.length} / ۵۰۰</span>
        </div>
        <textarea
          required
          maxLength={500}
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="مسئله کلیدی، راه‌حل محصول شما و نقطه هم‌افزایی با زنجیره تامین طبیعت..."
          className="w-full rounded-[16px] border border-[#133A27]/15 bg-[#F8FAF8] px-4 py-3 text-[14px] leading-7 text-[#133A27] outline-none transition focus:border-[#1F6B43] focus:bg-white"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-[13px] font-semibold text-[#133A27]">
          آپلود فایل Pitch Deck (PDF)
        </label>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`rounded-[20px] border border-dashed p-5 text-center transition ${
            dragging
              ? "border-[#1F6B43] bg-[#DCEBE2]/70"
              : "border-[#1F6B43]/35 bg-[#EEF4F0]/55 hover:bg-[#DCEBE2]/55"
          }`}
        >
          {fileInfo ? (
            <div className="flex items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3 text-[13px]">
              <div className="text-right">
                <p className="font-bold text-[#133A27]">{fileInfo.name}</p>
                <p className="ltr-num text-[11.5px] text-[#4B5F54]">{fileInfo.size}</p>
              </div>
              <button
                type="button"
                onClick={() => setFileInfo(null)}
                aria-label="حذف فایل"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FBE9E9] text-[#C82829]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center">
              <FileUp className="h-6 w-6 text-[#1F6B43]" />
              <span className="mt-2 text-[13.5px] font-semibold text-[#133A27]">
                فایل PDF را اینجا رها کنید یا برای انتخاب کلیک کنید
              </span>
              <span className="mt-0.5 text-[11.5px] text-[#4B5F54]">حداکثر ۲۰ مگابایت</span>
              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          )}
        </div>
      </div>

      {error && (
        <p className="rounded-[14px] bg-[#FBE9E9] px-4 py-2.5 text-[13px] font-semibold text-[#C82829]">
          {error}
        </p>
      )}

      <label className="flex cursor-pointer items-start gap-2.5 rounded-[16px] bg-[#EEF4F0]/70 px-4 py-3 text-[12.5px] leading-6 text-[#4A5E53]">
        <input
          type="checkbox"
          required
          defaultChecked
          className="mt-1 h-4 w-4 shrink-0 accent-[#1F6B43]"
        />
        <span>
          اطلاعات این فرم و فایل Pitch Deck تحت{" "}
          <Link href="/terms/" className="font-bold text-[#133A27] underline hover:text-[#1F6B43]">
            قوانین و تعهد محرمانگی (NDA) Nature Hub
          </Link>{" "}
          بررسی می‌شود و مطالعه و تایید آن را اعلام می‌کنم.
        </span>
      </label>

      <button
        type="submit"
        className="btn-cta-red inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 text-[15px] font-bold"
      >
        <Send className="h-4 w-4" />
        <span>ثبت و ارسال طرح</span>
      </button>
    </form>
  );
}
