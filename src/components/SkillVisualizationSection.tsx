import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Github,
  Globe2,
  Layers,
  Radar,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  CURATED_PROJECTS,
  PORTFOLIO_INVENTORY_STATS,
  SKILL_IDENTITIES,
  STACK_CAPABILITY_ROWS,
  SkillDomainId,
  computeRadarPoint,
  computeRadarPolygonPoints,
} from '../utils/portfolioData';
import { AppRoute } from '../utils/router';

interface SkillVisualizationSectionProps {
  onNavigate: (route: AppRoute) => void;
}

const DOMAIN_ICONS: Record<SkillDomainId, React.ComponentType<{ className?: string }>> = {
  applied_ai: Sparkles,
  systems_hardware: Cpu,
  scientific_space: Globe2,
  cybersecurity: Shield,
  fullstack_products: Layers,
};

const RADAR_CENTER_X = 270;
const RADAR_CENTER_Y = 186;
const RADAR_MAX_RADIUS = 104;
const RADAR_RINGS = [25, 50, 75, 100];

const RADAR_LABEL_LINES: Record<SkillDomainId, string[]> = {
  applied_ai: ['Applied AI'],
  systems_hardware: ['Hardware &', 'Systems'],
  scientific_space: ['Scientific &', 'Space'],
  cybersecurity: ['Cybersecurity'],
  fullstack_products: ['Full-Stack', 'Products'],
};

export const SkillVisualizationSection: React.FC<SkillVisualizationSectionProps> = ({
  onNavigate,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomainId>('applied_ai');
  const [visualMode, setVisualMode] = useState<'radar' | 'matrix'>('radar');

  const activeIdentity =
    SKILL_IDENTITIES.find((item) => item.id === selectedDomain) || SKILL_IDENTITIES[0];
  const ActiveIcon = DOMAIN_ICONS[activeIdentity.id];

  const activeDomainProjects = CURATED_PROJECTS.filter(
    (project) => project.domainId === activeIdentity.id
  );

  const radarScores = SKILL_IDENTITIES.map((item) => item.depthScore);
  const dataPolygonPoints = computeRadarPolygonPoints(
    radarScores,
    RADAR_MAX_RADIUS,
    RADAR_CENTER_X,
    RADAR_CENTER_Y
  );

  const activeVertexPoint = computeRadarPoint(
    activeIdentity.axisIndex,
    SKILL_IDENTITIES.length,
    (activeIdentity.depthScore / 100) * RADAR_MAX_RADIUS,
    RADAR_CENTER_X,
    RADAR_CENTER_Y,
    30
  );

  const maxStackProjects = Math.max(...STACK_CAPABILITY_ROWS.map((row) => row.projectCount));

  return (
    <section
      aria-labelledby="skill-visualization-heading"
      className="py-16 sm:py-20 bg-[#F5F5F7] border-t border-[#E4E4E7] relative z-10"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#4778F5]">
              Verified Technical Depth · Audited GitHub Portfolio
            </p>
            <h2
              id="skill-visualization-heading"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#171717] leading-tight text-balance"
            >
              Five engineering domains. Proven by shipped repositories.
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Before trusting anyone with your academic or portfolio build, inspect their actual engineering breadth. Explore the interactive skill radar derived from Hari&apos;s verified repositories.
            </p>
          </div>

          {/* Interactive View Toggle */}
          <div
            role="tablist"
            aria-label="Skill visualization view"
            className="inline-flex items-center p-1 rounded-xl bg-white border border-[#E4E4E7] self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'radar'}
              onClick={() => setVisualMode('radar')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                visualMode === 'radar'
                  ? 'bg-[#171717] text-white'
                  : 'text-[#52525B] hover:text-[#171717]'
              }`}
            >
              <Radar className="w-3.5 h-3.5" />
              <span>Capability Radar</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'matrix'}
              onClick={() => setVisualMode('matrix')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                visualMode === 'matrix'
                  ? 'bg-[#171717] text-white'
                  : 'text-[#52525B] hover:text-[#171717]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Stack Depth Matrix</span>
            </button>
          </div>
        </div>

        {/* Main Dark Precision Instrument Surface */}
        <div className="bg-[#101114] text-white rounded-3xl border border-[#23252C] p-6 sm:p-8 lg:p-10 space-y-8">
          {visualMode === 'radar' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left 6 Cols: Interactive 5-Axis Capability Radar SVG */}
              <div className="lg:col-span-6 flex flex-col justify-between bg-[#15171C] rounded-2xl border border-[#23252C] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-xs text-[#A1A1AA] pb-3 border-b border-[#23252C]">
                  <span className="font-semibold text-white">Engineering Domain Topology</span>
                  <span className="font-mono text-[11px] tabular-nums">
                    Click any axis node to inspect
                  </span>
                </div>

                <div className="w-full flex items-center justify-center py-2">
                  <svg
                    viewBox="0 0 540 360"
                    className="w-full max-w-[500px] h-auto select-none overflow-visible"
                    role="img"
                    aria-label={`Five-axis engineering skill radar highlighting ${activeIdentity.label}`}
                  >
                    <defs>
                      <linearGradient id="skillRadarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4778F5" stopOpacity="0.42" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.14" />
                      </linearGradient>
                    </defs>

                    {/* Concentric Guide Pentagons */}
                    {RADAR_RINGS.map((ringLevel) => {
                      const ringPoly = computeRadarPolygonPoints(
                        SKILL_IDENTITIES.map(() => ringLevel),
                        RADAR_MAX_RADIUS,
                        RADAR_CENTER_X,
                        RADAR_CENTER_Y
                      );
                      return (
                        <polygon
                          key={ringLevel}
                          points={ringPoly}
                          fill="none"
                          stroke="#262933"
                          strokeWidth={ringLevel === 100 ? 1.25 : 0.9}
                          strokeDasharray={ringLevel === 50 ? '3 3' : undefined}
                        />
                      );
                    })}

                    {/* Radial Axis Spokes */}
                    {SKILL_IDENTITIES.map((identity) => {
                      const outer = computeRadarPoint(
                        identity.axisIndex,
                        SKILL_IDENTITIES.length,
                        RADAR_MAX_RADIUS,
                        RADAR_CENTER_X,
                        RADAR_CENTER_Y,
                        28
                      );
                      const isActive = identity.id === activeIdentity.id;
                      return (
                        <line
                          key={`spoke-${identity.id}`}
                          x1={RADAR_CENTER_X}
                          y1={RADAR_CENTER_Y}
                          x2={outer.x}
                          y2={outer.y}
                          stroke={isActive ? '#4778F5' : '#262933'}
                          strokeWidth={isActive ? 1.8 : 1}
                        />
                      );
                    })}

                    {/* Filled Capability Polygon */}
                    <polygon
                      points={dataPolygonPoints}
                      fill="url(#skillRadarFill)"
                      stroke="#60A5FA"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {/* Highlighted Active Axis Vector */}
                    <line
                      x1={RADAR_CENTER_X}
                      y1={RADAR_CENTER_Y}
                      x2={activeVertexPoint.x}
                      y2={activeVertexPoint.y}
                      stroke="#93C5FD"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Center Hub */}
                    <circle
                      cx={RADAR_CENTER_X}
                      cy={RADAR_CENTER_Y}
                      r="4"
                      fill="#101114"
                      stroke="#60A5FA"
                      strokeWidth="1.75"
                    />

                    {/* Interactive Vertex Nodes & Labels */}
                    {SKILL_IDENTITIES.map((identity) => {
                      const radius = (identity.depthScore / 100) * RADAR_MAX_RADIUS;
                      const dataPt = computeRadarPoint(
                        identity.axisIndex,
                        SKILL_IDENTITIES.length,
                        radius,
                        RADAR_CENTER_X,
                        RADAR_CENTER_Y,
                        28
                      );
                      const labelPt = computeRadarPoint(
                        identity.axisIndex,
                        SKILL_IDENTITIES.length,
                        RADAR_MAX_RADIUS,
                        RADAR_CENTER_X,
                        RADAR_CENTER_Y,
                        22
                      );
                      const isActive = identity.id === activeIdentity.id;
                      const lines = RADAR_LABEL_LINES[identity.id];

                      let textAnchor: 'middle' | 'start' | 'end' = 'middle';
                      let labelX = labelPt.labelX;
                      let labelY = labelPt.labelY;

                      if (identity.axisIndex === 0) {
                        textAnchor = 'middle';
                        labelY = labelPt.labelY - 6;
                      } else if (identity.axisIndex === 1) {
                        textAnchor = 'start';
                        labelX = labelPt.labelX + 2;
                        labelY = labelPt.labelY - 2;
                      } else if (identity.axisIndex === 2) {
                        textAnchor = 'start';
                        labelX = labelPt.labelX - 6;
                        labelY = labelPt.labelY + 10;
                      } else if (identity.axisIndex === 3) {
                        textAnchor = 'end';
                        labelX = labelPt.labelX + 6;
                        labelY = labelPt.labelY + 14;
                      } else {
                        textAnchor = 'end';
                        labelX = labelPt.labelX - 2;
                        labelY = labelPt.labelY - 2;
                      }

                      return (
                        <g
                          key={identity.id}
                          onClick={() => setSelectedDomain(identity.id)}
                          className="cursor-pointer"
                        >
                          {isActive && (
                            <circle
                              cx={dataPt.x}
                              cy={dataPt.y}
                              r="12"
                              fill="#4778F5"
                              fillOpacity="0.24"
                              stroke="#60A5FA"
                              strokeWidth="1.2"
                            />
                          )}
                          <circle
                            cx={dataPt.x}
                            cy={dataPt.y}
                            r={isActive ? 6 : 4.5}
                            fill={isActive ? '#FFFFFF' : '#4778F5'}
                            stroke="#101114"
                            strokeWidth="2"
                          />
                          <text
                            x={labelX}
                            y={labelY}
                            textAnchor={textAnchor}
                            fill={isActive ? '#FFFFFF' : '#A1A1AA'}
                            fontSize="12"
                            fontWeight={isActive ? '700' : '500'}
                          >
                            {lines.map((line, lineIdx) => (
                              <tspan
                                key={line}
                                x={labelX}
                                dy={lineIdx === 0 ? 0 : 15}
                              >
                                {line}
                              </tspan>
                            ))}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Accessible Domain Selector Buttons (Zero Clipping, Touch-Ready) */}
                <div
                  role="tablist"
                  aria-label="Select engineering skill domain"
                  className="flex flex-wrap gap-1.5 pt-3 border-t border-[#23252C]"
                >
                  {SKILL_IDENTITIES.map((identity) => {
                    const isActive = identity.id === activeIdentity.id;
                    return (
                      <button
                        key={identity.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDomain(identity.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                          isActive
                            ? 'bg-[#4778F5] text-white border-[#4778F5]'
                            : 'bg-[#101114] text-[#A1A1AA] hover:text-white border-[#23252C]'
                        }`}
                      >
                        {identity.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 6 Cols: Live Selected Domain Dossier */}
              <div
                role="tabpanel"
                aria-label={activeIdentity.label}
                className="lg:col-span-6 flex flex-col justify-between bg-[#15171C] rounded-2xl border border-[#23252C] p-6 sm:p-7 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
                      <ActiveIcon className="w-4 h-4 text-[#60A5FA]" />
                      <span>
                        Identity 0{activeIdentity.axisIndex + 1} / 05
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-white font-medium">
                        {activeIdentity.verifiedRepoCount} audited repos
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {activeIdentity.label}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#93C5FD] mt-1">
                      {activeIdentity.headline}
                    </p>
                  </div>

                  {/* Concrete Student Benefit */}
                  <div className="rounded-xl bg-[#101114] border border-[#23252C] p-4 space-y-1">
                    <div className="text-[11px] font-semibold tracking-wider text-[#A1A1AA]">
                      Why this matters for your project
                    </div>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                      {activeIdentity.studentValue}
                    </p>
                  </div>

                  {/* Verified Stack (Clean Unboxed Monospace Text) */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold tracking-wider text-[#A1A1AA]">
                      Verified Production &amp; Research Stack
                    </div>
                    <p className="text-xs font-mono text-[#E4E4E7] leading-relaxed">
                      {activeIdentity.coreTechnologies.join(' · ')}
                    </p>
                  </div>

                  {/* Flagship Proof Repositories in Selected Domain */}
                  <div className="space-y-2.5 pt-2 border-t border-[#23252C]">
                    <div className="text-[11px] font-semibold tracking-wider text-[#A1A1AA]">
                      Shipped Proof Systems in This Domain
                    </div>
                    <div className="space-y-2">
                      {activeDomainProjects.map((project) => (
                        <div
                          key={project.id}
                          className="flex items-start justify-between gap-4 py-2 border-b border-[#23252C]/70 last:border-b-0"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-white truncate">
                              {project.name}
                            </div>
                            <div className="text-xs text-[#A1A1AA] leading-snug">
                              {project.subtitle}
                            </div>
                          </div>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Inspect ${project.name} on GitHub`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 pt-0.5"
                          >
                            <span>Repo</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/work')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4778F5] hover:bg-[#3360D4] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore All 15 Curated Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href="https://github.com/Justin-io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>github.com/Justin-io</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Stack Depth Matrix View */
            <div
              role="tabpanel"
              aria-label="Stack Depth Matrix"
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#23252C]">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Verified Stack Distribution Across Curated Systems
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    Counts reflect actual dependency manifests and source entrypoints across Hari&apos;s curated projects.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#93C5FD] tabular-nums shrink-0">
                  15 Flagship Systems Analyzed
                </span>
              </div>

              <div className="space-y-4">
                {STACK_CAPABILITY_ROWS.map((row) => {
                  const widthPercent = Math.round((row.projectCount / maxStackProjects) * 100);
                  return (
                    <div
                      key={row.category}
                      className="bg-[#15171C] rounded-2xl border border-[#23252C] p-5 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          {row.category}
                        </h4>
                        <span className="text-xs font-mono text-[#93C5FD] tabular-nums whitespace-nowrap shrink-0">
                          {row.projectCount} verified systems
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-[#101114] overflow-hidden border border-[#23252C]">
                        <div
                          className="h-full rounded-full bg-[#4778F5]"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>

                      <p className="text-xs font-mono text-[#E4E4E7] leading-relaxed">
                        {row.technologies}
                      </p>

                      <div className="text-xs text-[#A1A1AA]">
                        Proof systems: <span className="text-[#D4D4D8]">{row.proofSystems}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Verified Portfolio Proof Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#23252C]">
            <div className="space-y-0.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {PORTFOLIO_INVENTORY_STATS.publicRepositories}
              </div>
              <div className="text-xs font-semibold text-[#D4D4D8]">Public Repositories</div>
              <div className="text-[11px] text-[#71717A] tabular-nums">
                {PORTFOLIO_INVENTORY_STATS.totalAccessibleRepositories} total accessible on GitHub
              </div>
            </div>

            <div className="space-y-0.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {PORTFOLIO_INVENTORY_STATS.curatedFlagshipCount}
              </div>
              <div className="text-xs font-semibold text-[#D4D4D8]">Curated Flagship Systems</div>
              <div className="text-[11px] text-[#71717A]">
                Substantial builds only; templates &amp; forks excluded
              </div>
            </div>

            <div className="space-y-0.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                {PORTFOLIO_INVENTORY_STATS.technicalIdentitiesCount}
              </div>
              <div className="text-xs font-semibold text-[#D4D4D8]">Engineering Identities</div>
              <div className="text-[11px] text-[#71717A]">
                AI, Hardware/FPGA, Space, Security &amp; Full-Stack
              </div>
            </div>

            <div className="space-y-0.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                1-on-1
              </div>
              <div className="text-xs font-semibold text-[#D4D4D8]">Direct Build &amp; Handover</div>
              <div className="text-[11px] text-[#71717A]">
                Zero outsourcing; engineered directly by Hari
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
