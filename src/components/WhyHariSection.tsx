import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Code2,
  FileCode2,
  Presentation,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { WHY_HARI_PILLARS } from '../utils/refundPolicy';
import { FOUNDER_IDENTITY, HEADLINE_METRICS_2026 } from '../utils/founderProfile';
import { AppRoute } from '../utils/router';

interface WhyHariSectionProps {
  onNavigate: (route: AppRoute) => void;
  compact?: boolean;
}

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'no-ai-slop': Code2,
  'resume-worthy': Award,
  'code-by-code-docs': FileCode2,
  'viva-defence': BookOpenCheck,
  'professional-ppt': Presentation,
  'one-on-one-handover': Video,
};

export const WhyHariSection: React.FC<WhyHariSectionProps> = ({ onNavigate, compact = false }) => {
  return (
    <section
      className={
        compact
          ? 'pt-6 pb-8 bg-[#F5F5F7] relative z-10'
          : 'py-16 sm:py-20 bg-[#F5F5F7] border-t border-[#E4E4E7] relative z-10'
      }
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5]">
            Why Students Choose Build With Hari
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#171717] leading-tight">
            Focus on studying, not debugging AI slop.
          </h2>
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            Your semester exams and placements deserve your energy. Hari engineers your project to resume-ready precision, documents every function, prepares your Viva Defence guide, and walks you through it 1-on-1.
          </p>
        </div>

        {/* 6 Crisp Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_HARI_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Code2;
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl border border-[#E4E4E7] p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] border border-[#E4E4E7] flex items-center justify-center text-[#4778F5]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#171717] tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] font-medium text-[#4778F5] mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Who Am I & Why Me? Credentials Strip (Shown on Home; full interactive register lives on /about) */}
        {!compact && (
          <div className="bg-white rounded-2xl border border-[#E4E4E7] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5]">
                  {FOUNDER_IDENTITY.headlineQuestion}
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#171717] tracking-tight">
                  Work directly with {FOUNDER_IDENTITY.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#171717]">
                  {FOUNDER_IDENTITY.identityLine}
                </p>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  Backed by two 1st-place hackathon wins in 2026 (SINOVA&apos;26 &amp; JAIN University Kochi), Best AI/ML Solution at YUKTHI 2026 for V.O.I.D.E., two consecutive NASA Space Apps Global Nominations (2025-26), FPGA &amp; multi-physics hardware R&amp;D, invited college workshops, and STUDOLAB.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#F5F5F7] hover:bg-[#171717] hover:text-white border border-[#E4E4E7] text-xs font-semibold text-[#171717] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Full 2026 Achievement Register</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#E4E4E7]">
              {HEADLINE_METRICS_2026.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl bg-[#F5F5F7] border border-[#E4E4E7] p-4"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#171717] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-xs font-bold text-[#171717] mt-1">{metric.label}</div>
                  <div className="text-[11px] text-[#52525B] mt-0.5 leading-snug">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 100% Satisfaction Refund Guarantee Banner (T&C Applied) */}
        <div className="bg-[#171717] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-xl bg-[#16A34A]/15 border border-[#16A34A]/30 text-[#4ADE80] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
                100% Satisfaction Guarantee · Terms &amp; Conditions Apply
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Not satisfied during Live Demo Review? Get a 100% Refund.
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Every project is verified live before final file transfer. If a locked core feature fails and cannot be resolved across revision cycles, you receive a full refund, protected by clear anti-abuse terms so both honest students and engineering work stay safe.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/refund-policy')}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white text-[#171717] hover:bg-[#F5F5F7] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Read Refund T&amp;Cs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
