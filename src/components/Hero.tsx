import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Code2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { STUDENT_BUNDLE_OFFER } from '../utils/pricing';
import { AppRoute } from '../utils/router';
import { SkillVisualizationSection } from './SkillVisualizationSection';
import { ProjectsCatalogSection } from './ProjectsCatalogSection';
import { WhyHariSection } from './WhyHariSection';

interface HeroProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAiModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenAiModal }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 relative z-10 space-y-16">
        {/* Clean 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Editorial Copy + Single Primary Claim CTA */}
          <div className="lg:col-span-6 space-y-6 bg-[#FFFFFF]/80 backdrop-blur-2xl border border-white/80 rounded-3xl p-7 sm:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.03)]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5]">
              Independent Student Project Studio · 1-on-1 with Hari Nandan K.
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#171717]">
              <span className="block">Your idea.</span>
              <span className="block text-[#71717A]">Built properly.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
              Complete student software, Python, data science, and AI projects built 1-on-1 with clean source code, presentation slides, and formatted documentation.
            </p>

            {/* Single Dominant Primary Action */}
            <div className="pt-1 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate('/claim-999')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-white bg-[#4778F5] hover:bg-[#3360D4] rounded-xl transition-all shadow-md shadow-[#4778F5]/20 active:scale-[0.99]"
              >
                <span>Claim ₹999 Student Bundle</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quiet Secondary Utility Links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#52525B] pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/custom-pricing')}
                  className="inline-flex items-center gap-1.5 font-medium text-[#171717] hover:text-[#4778F5] transition-colors"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#4778F5]" />
                  <span>Custom Variable Calculator</span>
                </button>
                <span className="text-[#D4D4D8]">·</span>
                <button
                  type="button"
                  onClick={onOpenAiModal}
                  className="inline-flex items-center gap-1.5 font-medium text-[#171717] hover:text-[#4778F5] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#4778F5]" />
                  <span>AI OCR Syllabus Quote</span>
                </button>
              </div>
            </div>

            {/* Quiet 3-Point Trust Footer */}
            <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#52525B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                Zero AI slop · Resume-ready code
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                Viva Defence Doc + 1-on-1 handover
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/refund-policy')}
                className="inline-flex items-center gap-1.5 text-[#171717] font-medium hover:text-[#4778F5] transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>100% Refund Guarantee (T&amp;C)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Clean 4:3 Offer Showcase Card */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onNavigate('/claim-999')}
              className="group block w-full text-left bg-white rounded-3xl border border-[#E4E4E7] p-4 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:border-[#4778F5]/60 transition-all"
            >
              <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F5F5F7] aspect-[4/3]">
                {!imageFailed ? (
                  <img
                    src={STUDENT_BUNDLE_OFFER.imageUrl}
                    alt="Build With Hari : Student Project Offer. First 25 students get a complete project, PPT, report and documentation for just ₹999."
                    width={1448}
                    height={1086}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4778F5] mb-1">
                      First 25 Students Offer
                    </span>
                    <span className="text-5xl font-extrabold text-[#171717] tabular-nums">₹999</span>
                    <span className="text-xs text-[#52525B] mt-2">
                      Complete Project + PPT + Report + Documentation
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-3.5 px-1">
                <div>
                  <div className="text-sm font-bold text-[#171717]">
                    First 25 Students · ₹999 Complete Bundle
                  </div>
                  <div className="text-xs text-[#6B6B73]">
                    Complete Project + PPT + Report + Documentation
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4778F5] shrink-0">
                  <span>Claim Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Clean 4-Card Dedicated Page Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/claim-999')}
            className="group text-left bg-white/90 backdrop-blur-md rounded-2xl border border-[#E4E4E7] hover:border-[#4778F5] p-5 transition-all"
          >
            <div className="text-xs font-semibold text-[#4778F5] mb-1.5">Fixed Offer</div>
            <div className="text-sm font-bold text-[#171717] mb-1">₹999 Student Bundle</div>
            <p className="text-xs text-[#6B6B73] leading-relaxed mb-3">
              Fill one form for project, PPT, report &amp; docs and jump directly to WhatsApp.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] group-hover:text-[#4778F5]">
              <span>Claim Offer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/custom-pricing')}
            className="group text-left bg-white/90 backdrop-blur-md rounded-2xl border border-[#E4E4E7] hover:border-[#4778F5] p-5 transition-all"
          >
            <div className="text-xs font-semibold text-[#6B6B73] mb-1.5">Variable Rates</div>
            <div className="text-sm font-bold text-[#171717] mb-1">Custom Calculator</div>
            <p className="text-xs text-[#6B6B73] leading-relaxed mb-3">
              Configure custom web, Python, ML, or ₹10-₹99 micro-tweaks with live pricing.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] group-hover:text-[#4778F5]">
              <span>Open Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="group text-left bg-white/90 backdrop-blur-md rounded-2xl border border-[#E4E4E7] hover:border-[#4778F5] p-5 transition-all"
          >
            <div className="text-xs font-semibold text-[#6B6B73] mb-1.5 flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </div>
            <div className="text-sm font-bold text-[#171717] mb-1">Work &amp; Services</div>
            <p className="text-xs text-[#6B6B73] leading-relaxed mb-3">
              Browse selected web apps, Python pipelines, data science &amp; AI systems.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] group-hover:text-[#4778F5]">
              <span>Explore Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="group text-left bg-white/90 backdrop-blur-md rounded-2xl border border-[#E4E4E7] hover:border-[#4778F5] p-5 transition-all"
          >
            <div className="text-xs font-semibold text-[#6B6B73] mb-1.5 flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Studio</span>
            </div>
            <div className="text-sm font-bold text-[#171717] mb-1">About &amp; Process</div>
            <p className="text-xs text-[#6B6B73] leading-relaxed mb-3">
              Meet Hari Nandan K., review the 4-step workflow, FAQs &amp; academic standards.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] group-hover:text-[#4778F5]">
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Skill Set Visualization (5 Engineering Domains & Stack Matrix) */}
      <div className="mt-16">
        <SkillVisualizationSection onNavigate={onNavigate} />
      </div>

      {/* Curated Flagship Engineering Projects Preview */}
      <ProjectsCatalogSection mode="home" onNavigate={onNavigate} />

      {/* Focused Why Choose Hari + 100% Refund Guarantee Showcase */}
      <WhyHariSection onNavigate={onNavigate} />
    </section>
  );
};
