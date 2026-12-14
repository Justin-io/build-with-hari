import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Cpu,
  ExternalLink,
  Github,
  Info,
  Layers,
  Linkedin,
  Mail,
  Rocket,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  AchievementCategoryId,
  FOUNDER_IDENTITY,
  HEADLINE_METRICS_2026,
} from '../utils/founderProfile';

const CATEGORY_ICONS: Record<AchievementCategoryId, React.ComponentType<{ className?: string }>> = {
  awards: Trophy,
  teaching: BookOpen,
  hardware: Cpu,
  ai_software: Sparkles,
  cybersecurity: Shield,
  studolab: Rocket,
  earlier: Award,
};

export const FounderSection: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<AchievementCategoryId>('awards');

  const activeCategory =
    ACHIEVEMENT_CATEGORIES.find((cat) => cat.id === activeCategoryId) || ACHIEVEMENT_CATEGORIES[0];

  return (
    <section id="about" className="py-12 sm:py-16 relative">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Card 1: Who Am I & Why Me? Founder Identity & 2026 Headline Stats */}
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E4E4E7] p-7 sm:p-11 shadow-[0_2px_16px_rgba(0,0,0,0.02)] space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Identity Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5]">
                {FOUNDER_IDENTITY.headlineQuestion}
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
                {FOUNDER_IDENTITY.name}
              </h2>

              <p className="text-xs sm:text-sm font-semibold text-[#171717] leading-relaxed">
                {FOUNDER_IDENTITY.identityLine}
              </p>

              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                {FOUNDER_IDENTITY.shortBio}
              </p>

              {/* Professional Domains Line */}
              <div className="pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] block mb-1.5">
                  Professional Domains
                </span>
                <p className="text-xs text-[#3F3F46] leading-relaxed">
                  {FOUNDER_IDENTITY.domains.join(' · ')}
                </p>
              </div>

              {/* Verified Profile Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="https://justinalexia.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#4778F5] text-xs font-semibold text-white transition-colors"
                >
                  <span>Personal Portfolio</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/Justin-io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E4E4E7] border border-[#E4E4E7] text-xs font-semibold text-[#171717] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub (@Justin-io)</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/justinalexia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E4E4E7] border border-[#E4E4E7] text-xs font-semibold text-[#171717] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="mailto:harinandhan972@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E4E4E7] border border-[#E4E4E7] text-xs font-semibold text-[#171717] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#6B6B73]" />
                  <span>harinandhan972@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Studio Standards Summary */}
            <div className="lg:col-span-4 bg-[#F5F5F7] rounded-2xl p-6 border border-[#E4E4E7] space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-[#171717] text-white flex items-center justify-center font-bold text-lg tracking-tight shrink-0">
                  HN
                </div>
                <div>
                  <div className="text-base font-bold text-[#171717]">{FOUNDER_IDENTITY.name}</div>
                  <div className="text-xs text-[#52525B]">Founder of STUDOLAB &amp; BUILD WITH HARI</div>
                  <div className="text-[11px] text-[#71717A] mt-0.5">Kerala, India · Worldwide</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E4E4E7] text-xs space-y-2">
                <div className="font-semibold text-[#171717]">Why Students Choose Hari:</div>
                <div className="text-[#52525B] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                  <span>Zero AI slop, resume-worthy engineering</span>
                </div>
                <div className="text-[#52525B] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                  <span>Code-by-code &amp; function-by-function docs</span>
                </div>
                <div className="text-[#52525B] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                  <span>Dedicated Viva Defence Doc + sharp PPT</span>
                </div>
                <div className="text-[#52525B] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                  <span>1-on-1 handover + 100% Refund Guarantee (T&amp;C)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Headline 2026 Achievement Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#E4E4E7]">
            {HEADLINE_METRICS_2026.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] p-5 space-y-1.5"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[#171717] tabular-nums tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs font-bold text-[#171717]">{metric.label}</div>
                <div className="text-[11px] text-[#52525B] leading-relaxed">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Interactive 2026 Annual Achievement Register (Categorized to Stay Uncluttered) */}
        <div
          id="achievements-register"
          className="bg-[#FFFFFF] rounded-3xl border border-[#E4E4E7] p-7 sm:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)] space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5] mb-1">
                Verified Track Record · 32 Documented Entries
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717] tracking-tight">
                {FOUNDER_IDENTITY.registerTitle}
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-[#52525B]">
              <Layers className="w-3.5 h-3.5 text-[#4778F5]" />
              <span>Filter by category below</span>
            </div>
          </div>

          {/* Segmented Category Tab Navigation */}
          <div
            role="tablist"
            aria-label="2026 Achievement Register categories"
            className="flex flex-wrap gap-2 pb-4 border-b border-[#E4E4E7]"
          >
            {ACHIEVEMENT_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors border ${
                    isSelected
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-[#F5F5F7] text-[#3F3F46] border-[#E4E4E7] hover:text-[#171717] hover:border-[#A1A1AA]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#60A5FA]' : 'text-[#4778F5]'}`} />
                  <span>{category.tabLabel}</span>
                  <span
                    className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-white text-[#52525B]'
                    }`}
                  >
                    {category.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div role="tabpanel" className="space-y-5">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#4778F5]">
                {activeCategory.sectionCode}
              </span>
              <h4 className="text-lg sm:text-xl font-bold text-[#171717] mt-0.5">
                {activeCategory.heading}
              </h4>
              <p className="text-xs sm:text-sm text-[#52525B] mt-0.5">{activeCategory.subheading}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCategory.items.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-mono font-bold text-[#71717A]">
                        #{String(item.number).padStart(2, '0')}
                      </span>
                      {item.statusTag && (
                        <span className="text-[11px] font-semibold text-[#4778F5] bg-white border border-[#E4E4E7] px-2.5 py-0.5 rounded-lg">
                          {item.statusTag}
                        </span>
                      )}
                    </div>

                    <h5 className="text-sm sm:text-base font-bold text-[#171717] leading-snug">
                      {item.title}
                    </h5>

                    {item.meta && (
                      <p className="text-[11px] font-medium text-[#52525B]">{item.meta}</p>
                    )}

                    {item.summary && (
                      <p className="text-xs text-[#3F3F46] leading-relaxed">{item.summary}</p>
                    )}

                    <ul className="space-y-1.5 pt-1">
                      {item.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-[#52525B] leading-relaxed flex items-start gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#4778F5] mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Transparent Credibility Qualification */}
          <div className="rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] p-4 flex items-start gap-3 text-xs text-[#52525B] leading-relaxed">
            <Info className="w-4 h-4 text-[#4778F5] shrink-0 mt-0.5" />
            <p>{FOUNDER_IDENTITY.credibilityQualification}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
