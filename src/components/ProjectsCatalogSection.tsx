import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import {
  CURATED_PROJECTS,
  SKILL_IDENTITIES,
  SkillDomainId,
  filterCuratedProjects,
  getFeaturedHomeProjects,
} from '../utils/portfolioData';
import { AppRoute } from '../utils/router';

interface ProjectsCatalogSectionProps {
  mode: 'home' | 'archive';
  onNavigate?: (route: AppRoute) => void;
}

export const ProjectsCatalogSection: React.FC<ProjectsCatalogSectionProps> = ({
  mode,
  onNavigate,
}) => {
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | 'all'>('all');

  const projects =
    mode === 'home' ? getFeaturedHomeProjects() : filterCuratedProjects(activeDomain);

  if (mode === 'home') {
    return (
      <section
        aria-labelledby="featured-projects-heading"
        className="py-16 sm:py-20 bg-[#F5F5F7] border-t border-[#E4E4E7] relative z-10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#4778F5]">
                Selected Engineering Portfolio · Verified Source Code
              </p>
              <h2
                id="featured-projects-heading"
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#171717] leading-tight text-balance"
              >
                Real systems built across AI, space, security &amp; hardware.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Curated strictly from substantial, original engineering repositories. Generic templates, forks, and small classroom exercises are intentionally omitted.
              </p>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#171717] hover:bg-[#4778F5] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>View All 15 Curated Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <article
                key={project.id}
                className="bg-white rounded-2xl border border-[#E4E4E7] p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="text-xs text-[#52525B] flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-[#4778F5]">{project.domainLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.tier}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#171717] tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-[#52525B] mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                    {project.summary}
                  </p>

                  <p className="text-[11px] font-mono text-[#71717A] leading-relaxed pt-1">
                    {project.stack.slice(0, 6).join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-[#171717] truncate">
                    {project.highlightNote || project.repoSlug}
                  </span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4778F5] hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Full 15-Project Interactive Archive (Rendered inside dark SelectedWork on /work)
  return (
    <div id="curated-projects" className="mt-14 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#2A2B33]">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-semibold tracking-wider text-[#60A5FA]">
            Curated GitHub Engineering Archive · 15 Substantive Systems
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            High-Signal Projects Across All 5 Technical Identities
          </h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            Filtered from 86 public repositories to highlight original engineering architectures, verified dependency stacks, and research builds. Generic templates, third-party forks, and incomplete concepts are excluded.
          </p>
        </div>

        <div className="text-xs font-mono text-[#A1A1AA] tabular-nums shrink-0">
          Showing {projects.length} of {CURATED_PROJECTS.length} curated systems
        </div>
      </div>

      {/* Accessible Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter curated engineering projects by domain"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeDomain === 'all'}
          onClick={() => setActiveDomain('all')}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            activeDomain === 'all'
              ? 'bg-[#4778F5] text-white'
              : 'bg-[#191A1F] text-[#A1A1AA] hover:text-white border border-[#2A2B33]'
          }`}
        >
          <span>All Curated</span>
          <span className="font-mono text-[11px] opacity-80 tabular-nums">
            {CURATED_PROJECTS.length}
          </span>
        </button>

        {SKILL_IDENTITIES.map((identity) => {
          const count = filterCuratedProjects(identity.id).length;
          const isActive = activeDomain === identity.id;
          return (
            <button
              key={identity.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveDomain(identity.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#4778F5] text-white'
                  : 'bg-[#191A1F] text-[#A1A1AA] hover:text-white border border-[#2A2B33]'
              }`}
            >
              <span>{identity.shortLabel}</span>
              <span className="font-mono text-[11px] opacity-80 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Curated Project Cards Grid */}
      <div
        role="tabpanel"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project) => (
          <article
            key={project.id}
            className="bg-[#191A1F] rounded-2xl border border-[#2A2B33] p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="text-xs text-[#A1A1AA] flex items-center gap-1.5 flex-wrap">
                <span className="font-semibold text-[#60A5FA]">{project.domainLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.tier}</span>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white tracking-tight">
                  {project.name}
                </h4>
                <p className="text-xs font-medium text-[#A1A1AA] mt-0.5">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                {project.summary}
              </p>

              <div className="pt-1">
                <div className="text-[11px] font-semibold text-[#71717A] mb-1">
                  Verified Stack
                </div>
                <p className="text-[11px] font-mono text-[#A1A1AA] leading-relaxed">
                  {project.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2B33] flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#93C5FD] font-medium truncate">
                {project.highlightNote || project.repoSlug}
              </span>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Inspect</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
