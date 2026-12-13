import type { Metadata } from "next";
import { EnApplyForm } from "@/components/forms/EnApplyForm";


export const metadata: Metadata = {
  title: "Submit Pitch Deck",
  description: "Apply to Nature Ventures CVC, Nature Lab accelerator, or cross-border pilot programs under strict NDA.",
};

export default function EnglishApplyPage() {
  return (
    <div className="pt-28 pb-14 sm:pt-36">
      <div className="mx-auto max-w-[820px] px-4 sm:px-8 lg:px-10">
        <div className="glass-panel-sage mb-7 rounded-[30px] p-7 sm:p-10">
          <span className="rounded-full bg-white/90 px-3.5 py-1 text-[12px] font-bold text-[#1F6B43]">
            Apply to Nature Hub CVC
          </span>
          <h1 className="mt-3 text-[30px] font-extrabold text-[#133A27] sm:text-[40px]">
            Submit Your Startup or Tech Transfer Proposal
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-7 text-[#4A5E53]">
            All submissions are treated under strict confidentiality (NDA) and reviewed continuously by the Nature Hub Deal Flow team.
          </p>
        </div>

        <EnApplyForm />
      </div>
    </div>
  );
}
