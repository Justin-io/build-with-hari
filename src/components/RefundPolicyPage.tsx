import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  REFUND_ELIGIBLE_CONDITIONS,
  REFUND_NON_ELIGIBLE_ANTI_ABUSE_CONDITIONS,
  REFUND_PROCESS_STEPS,
} from '../utils/refundPolicy';
import { AppRoute } from '../utils/router';
import { STUDIO_WHATSAPP_DISPLAY, buildWhatsAppChatUrl } from '../utils/whatsapp';

interface RefundPolicyPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const RefundPolicyPage: React.FC<RefundPolicyPageProps> = ({ onNavigate }) => {
  const supportWhatsAppUrl = buildWhatsAppChatUrl(
    'Hi Hari, I have a question regarding the 100% Satisfaction Refund Policy & Terms on BUILD WITH HARI.'
  );

  return (
    <section className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Back link & Header */}
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#71717A] hover:text-[#171717] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="border-b border-[#E4E4E7] pb-6 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
              100% Satisfaction Refund Guarantee · Transparent Terms &amp; Conditions
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
              Refund Policy &amp; Fair-Use Protection Terms
            </h1>
            <p className="text-sm sm:text-base text-[#52525B] max-w-2xl leading-relaxed">
              We stand behind our engineering with a genuine 100% refund guarantee during pre-handover verification, paired with strict, transparent fair-use rules that prevent bad-faith claims after digital source code and documents are delivered.
            </p>
          </div>
        </div>

        {/* Key Golden Rule Summary */}
        <div className="bg-[#171717] text-white rounded-2xl p-6 sm:p-7 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#16A34A]/15 border border-[#16A34A]/30 text-[#4ADE80] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">
              How Verification Protects Both Sides (Live Demo First, Handover Second)
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              Before final source code, PPT slides, reports, or Viva Defence documents are transferred, Hari conducts a live working demonstration so you can inspect every agreed feature. Refund eligibility applies strictly before final deliverable handover. Once irreversible digital files are transferred, the order is final.
            </p>
          </div>
        </div>

        {/* Section 1: Eligible Conditions */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
              Section 01 · Covered Guarantee
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#171717] mt-0.5">
              When You Qualify for a 100% Refund
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REFUND_ELIGIBLE_CONDITIONS.map((item) => (
              <div
                key={item.code}
                className="bg-white rounded-2xl border border-[#E4E4E7] p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{item.code}</span>
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#171717]">{item.title}</h3>
                <p className="text-xs text-[#52525B] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Strict Non-Refundable & Anti-Abuse Clauses */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#EF4444]">
              Section 02 · Mandatory Exclusions &amp; Anti-Abuse Clauses
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#171717] mt-0.5">
              Strict Terms Where Refund Claims Are Not Eligible
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              To keep student pricing accessible (including the ₹999 bundle) and prevent fraudulent or bad-faith refund attempts, the following conditions strictly apply to all orders:
            </p>
          </div>

          <div className="space-y-3">
            {REFUND_NON_ELIGIBLE_ANTI_ABUSE_CONDITIONS.map((rule) => (
              <div
                key={rule.code}
                className="bg-white rounded-2xl border border-[#E4E4E7] p-5 flex items-start gap-3.5"
              >
                <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 text-[#EF4444] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono font-bold text-[#71717A]">
                      {rule.code}
                    </span>
                    <h3 className="text-sm font-bold text-[#171717]">{rule.title}</h3>
                  </div>
                  <p className="text-xs text-[#52525B] leading-relaxed">{rule.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: How a Valid Refund Claim Works */}
        <div className="bg-white rounded-2xl border border-[#E4E4E7] p-6 sm:p-8 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5]">
              Section 03 · Verification Procedure
            </p>
            <h2 className="text-xl font-bold text-[#171717] mt-0.5">
              How Eligible Refund Requests Are Processed
            </h2>
          </div>

          <ol className="space-y-3">
            {REFUND_PROCESS_STEPS.map((step, index) => (
              <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-[#3F3F46]">
                <span className="w-6 h-6 rounded-lg bg-[#F5F5F7] border border-[#E4E4E7] text-[#171717] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="leading-relaxed pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <p className="text-[11px] text-[#71717A] pt-3 border-t border-[#E4E4E7]">
            By confirming a project scope or claiming the ₹999 Student Bundle on BUILD WITH HARI, you acknowledge and agree to these Refund Policy &amp; Fair-Use Terms in full.
          </p>
        </div>

        {/* Clean Footer Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <a
            href={supportWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E4E4E7] hover:border-[#16A34A] text-xs font-semibold text-[#171717] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#16A34A]" />
            <span>Ask Hari on WhatsApp ({STUDIO_WHATSAPP_DISPLAY})</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('/claim-999')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#4778F5] hover:bg-[#3360D4] text-white text-xs font-semibold transition-colors"
          >
            <span>Proceed to ₹999 Student Bundle</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
