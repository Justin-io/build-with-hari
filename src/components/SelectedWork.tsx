import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { ProjectsCatalogSection } from './ProjectsCatalogSection';

export const SelectedWork: React.FC = () => {
  const [activeVoideTab, setActiveVoideTab] = useState<'terminal' | 'waveform'>('terminal');

  return (
    <section id="work" className="py-16 sm:py-24 bg-[#101114] text-white relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wider text-[#60A5FA] mb-2">
              Demonstrated Engineering · Audited Portfolio
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 text-balance">
              Built with curiosity. Engineered with purpose.
            </h2>
            <p className="text-base sm:text-lg text-[#A1A1AA]">
              Inspect real code repositories, verified technology stacks, and engineering architectures built by Hari across AI, hardware, space research, cybersecurity, and full-stack systems.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <a
              href="https://github.com/Justin-io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191A1F] hover:bg-[#23252C] border border-[#2A2B33] text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Github className="w-3.5 h-3.5" />
              <span>github.com/Justin-io</span>
              <ExternalLink className="w-3 h-3 text-[#A1A1AA]" />
            </a>
          </div>
        </div>

        {/* FEATURED FLAGSHIP SPOTLIGHT: V.O.I.D.E. */}
        <div className="bg-[#191A1F] rounded-3xl border border-[#2A2B33] p-7 sm:p-10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#A1A1AA] flex-wrap">
                <span className="text-[#60A5FA] font-semibold">Best AI/ML Solution</span>
                <span aria-hidden="true">·</span>
                <span>YUKTHI 2026</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D4D4D8] font-medium">Team HOPE-INT-CORE</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                V.O.I.D.E.
              </h3>
              <p className="text-xs tracking-wider text-[#A1A1AA] font-mono">
                Autonomous Industrial Intelligence System
              </p>

              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                Industrial telemetry anomaly detection and digital twin for equipment health, chiller monitoring, and predictive maintenance built with multivariate statistical modelling, Mahalanobis contextual analysis, WebSockets, and a Flutter engineering dashboard.
              </p>

              <p className="text-xs font-mono text-[#A1A1AA] leading-relaxed pt-1">
                Python · FastAPI · WebSockets · NumPy · Pandas · Scikit-learn · Pydantic · Flutter
              </p>

              <div className="pt-2 flex items-center gap-4">
                <a
                  href="https://github.com/Justin-io/V.O.I.D.E"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4778F5] hover:bg-[#3464DC] text-xs font-semibold text-white transition-all shadow-sm whitespace-nowrap"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect Repository</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Right Visual Console Preview */}
            <div className="lg:col-span-7 bg-[#101114] rounded-2xl border border-[#2A2B33] p-4 sm:p-6 font-mono text-xs overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-[#2A2B33] text-[#71717A]">
                <span className="text-[11px] text-[#A1A1AA] truncate">voide_telemetry_engine.py</span>

                <div className="flex items-center gap-1 bg-[#191A1F] p-0.5 rounded-lg border border-[#2A2B33] shrink-0 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setActiveVoideTab('terminal')}
                    className={`px-3 py-1.5 rounded text-[11px] transition-colors whitespace-nowrap ${
                      activeVoideTab === 'terminal' ? 'bg-[#2A2B33] text-white' : 'text-[#71717A] hover:text-white'
                    }`}
                  >
                    Telemetry Log
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveVoideTab('waveform')}
                    className={`px-3 py-1.5 rounded text-[11px] transition-colors whitespace-nowrap ${
                      activeVoideTab === 'waveform' ? 'bg-[#2A2B33] text-white' : 'text-[#71717A] hover:text-white'
                    }`}
                  >
                    Signal Drift
                  </button>
                </div>
              </div>

              {activeVoideTab === 'terminal' ? (
                <div className="space-y-2.5 text-[#D4D4D8] text-[11px] sm:text-xs leading-relaxed overflow-x-auto">
                  <div className="flex items-start gap-2 break-all sm:break-normal">
                    <span className="text-[#71717A] font-mono shrink-0 tabular-nums">[09:02:14]</span>
                    <span>Loading multivariate baseline: <code className="text-[#93C5FD]">MahalanobisContextModel()</code></span>
                  </div>

                  <div className="flex items-start gap-2 break-all sm:break-normal text-[#34D399]">
                    <span className="text-[#71717A] font-mono shrink-0 tabular-nums">[09:02:15]</span>
                    <span>Industrial sensor stream connected: Vibration, Thermal, Pressure, RPM</span>
                  </div>

                  <div className="flex items-start gap-2 break-all sm:break-normal text-[#A1A1AA]">
                    <span className="text-[#71717A] font-mono shrink-0 tabular-nums">[09:02:16]</span>
                    <span>Checking temporal anomaly persistence across sliding window (w=12)</span>
                  </div>

                  <div className="p-3 my-2 rounded-xl bg-[#191A1F] border border-[#2A2B33] text-[#93C5FD] break-words">
                    <span className="text-[#A1A1AA]">Evidence Reasoning:</span> Elevated bearing vibration correlated with thermal rise. Health score flagged for preventive inspection.
                  </div>

                  <div className="flex items-start gap-2 break-all sm:break-normal text-[#34D399]">
                    <span className="text-[#71717A] font-mono shrink-0 tabular-nums">[09:02:17]</span>
                    <span>Flutter engineering dashboard synced: Equipment Health Panel active</span>
                  </div>
                </div>
              ) : (
                <div className="py-4 sm:py-6 flex flex-col items-center justify-center space-y-4">
                  <div className="text-[#A1A1AA] text-[11px] text-center">Multivariate Anomaly Persistence &amp; Mahalanobis Distance</div>
                  <div className="w-full h-24 flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-4 bg-[#191A1F] rounded-xl border border-[#2A2B33] overflow-hidden">
                    {[18, 26, 34, 40, 48, 62, 74, 88, 95, 84, 72, 58, 45, 38, 32, 28, 24, 20].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 sm:w-2 rounded-full bg-gradient-to-t from-[#4778F5] to-[#60A5FA] transition-all duration-300 shrink-0"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 w-full px-1 text-[10px] text-[#A1A1AA]">
                    <span>Model: Mahalanobis Contextual</span>
                    <span>Persistence: Verified</span>
                    <span>UI: Flutter Dashboard</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* FULL 15-PROJECT CURATED ENGINEERING ARCHIVE */}
        <ProjectsCatalogSection mode="archive" />

        {/* Direct Link to Hari's Personal Portfolio */}
        <div className="mt-12 p-6 rounded-2xl bg-[#191A1F] border border-[#2A2B33] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <span>
            Want to inspect additional case studies and frontend work? Visit Hari&apos;s personal portfolio.
          </span>
          <a
            href="https://justinalexia.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#60A5FA] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>justinalexia.vercel.app</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
