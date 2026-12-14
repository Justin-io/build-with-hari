import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, UserCheck, TerminalSquare, RefreshCw, FileCode, CheckCircle2, ArrowRight } from 'lucide-react';
import { AppRoute } from '../utils/router';

interface TrustSectionProps {
  onNavigate?: (route: AppRoute) => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const trustPillars = [
    {
      title: 'One Developer, Direct Communication',
      icon: UserCheck,
      desc: 'You talk directly with Hari Nandan K., the software engineer writing the code. No middle managers or junior outsourced handoffs.',
    },
    {
      title: 'Fixed Scope Before Payment',
      icon: ShieldCheck,
      desc: 'Every deliverable, feature list, and revision boundary is formally documented and mutually agreed upon before work begins.',
    },
    {
      title: 'Complete Source Code & Git History',
      icon: FileCode,
      desc: 'You receive full ownership of the clean source code, package files, environment configs, and local run scripts.',
    },
    {
      title: 'Local Setup Walkthrough & Support',
      icon: TerminalSquare,
      desc: 'Every project includes a clear step-by-step setup guide and optional video or remote setup assistance to run it on your machine.',
    },
    {
      title: 'Defined Revision Period',
      icon: RefreshCw,
      desc: 'Every project comes with an agreed post-delivery revision window for bug fixes and scope adjustments according to the agreed plan.',
    },
    {
      title: 'Academic Integrity & Learning Focus',
      icon: CheckCircle2,
      desc: 'Positioned around genuine engineering, tutoring, and architectural understanding so you can confidently explain your build in your viva.',
    },
  ];

  const faqs = [
    {
      q: 'How does the 100% Satisfaction Refund Guarantee work?',
      a: 'Every project goes through a Live Working Demo Review before final source code and documents are transferred. If a locked core feature fails and cannot be resolved within 48 hours across two revision cycles, or if we miss a confirmed deadline without approval, you receive a 100% refund. To prevent bad-faith abuse, refunds cannot be claimed after final source code/files are handed over, for unagreed scope creep, topic changes by your college guide, or without completing the 2-cycle revision window.',
    },
    {
      q: 'What makes BUILD WITH HARI different from AI-generated projects?',
      a: 'AI-generated codebases often break during live demos, hide brittle dependencies, and fail technical questioning in viva. Hari personally engineers every project with clean architecture, resume-ready code quality, code-by-code & function-by-function documentation, a well-designed professional PPT, a dedicated Viva Defence Document, and a live 1-on-1 handover session.',
    },
    {
      q: 'What is included in the price?',
      a: 'Every build includes clean, modular, resume-ready source code, code-by-code & function-by-function documentation, a dedicated Viva Defence Document, a 1-on-1 handover session, and local setup instructions. The ₹999 First 25 Students Bundle also includes a professionally designed 8-10 slide PPT and formatted academic report at no extra fee.',
    },
    {
      q: 'Can I showcase the finished project on my resume and GitHub?',
      a: 'Yes, 100%. Projects are engineered with real-world folder structure, clean typing, and documented architecture, not throwaway student scripts, so you can confidently showcase the project on your resume and explain every function in placement interviews.',
    },
    {
      q: 'How does the 1-on-1 handover session & Viva Defence Document work?',
      a: 'Before submission, Hari conducts a 1-on-1 handover walkthrough covering local laptop setup, architecture flow, and key functions, paired with a Dedicated Viva Defence Document listing likely examiner questions and crisp technical answers tailored to your project.',
    },
    {
      q: 'What happens if my college guide asks for changes?',
      a: 'Minor adjustments, parameter tweaks, and bug fixes within the originally agreed scope are handled promptly during the revision window. If your guide introduces major new services outside the initial locked scope, we agree on a fair variable add-on rate.',
    },
    {
      q: 'How are payments handled?',
      a: 'Payments are milestone-based via UPI or bank transfer. Final source code and editable deliverables are transferred once you verify the working project during the live demonstration.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 relative">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#4778F5] mb-2">
            Standards & Expectations
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mb-4">
            Built on mutual trust and engineering clarity.
          </h2>
          <p className="text-base sm:text-lg text-[#6B6B73]">
            What you can count on when working with BUILD WITH HARI, and how we handle
            scope, delivery, and support.
          </p>
        </div>

        {/* 6 Trust Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-7 border border-[#E4E4E7] shadow-[0_1px_4px_rgba(0,0,0,0.02)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] flex items-center justify-center text-[#171717] mb-4">
                  <Icon className="w-5 h-5 text-[#4778F5]" />
                </div>
                <h3 className="text-base font-bold text-[#171717] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6B73] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] mb-2">
              Frequently Asked Questions
            </h3>
            <p className="text-xs sm:text-sm text-[#6B6B73]">
              Practical, honest answers to common student questions.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#FFFFFF] rounded-xl border border-[#E4E4E7] overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#171717] hover:text-[#4778F5] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8E8E93] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#4778F5]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#6B6B73] leading-relaxed border-t border-[#F5F5F7]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {onNavigate && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => onNavigate('/refund-policy')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4778F5] hover:underline"
              >
                <span>Read the complete 100% Refund Guarantee &amp; Anti-Abuse Terms</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
