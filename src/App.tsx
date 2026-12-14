import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { FluidMagneticBackground } from './components/FluidMagneticBackground';
import { FerrofluidSphere } from './components/FerrofluidSphere';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClaimBundlePage } from './components/ClaimBundlePage';
import { ServicesSection } from './components/ServicesSection';
import { SelectedWork } from './components/SelectedWork';
import { ProcessSection } from './components/ProcessSection';
import { PricingConfigurator } from './components/PricingConfigurator';
import { RequirementsForm } from './components/RequirementsForm';
import { TrustSection } from './components/TrustSection';
import { FounderSection } from './components/FounderSection';
import { AcademicIntegritySection } from './components/AcademicIntegritySection';
import { WhyHariSection } from './components/WhyHariSection';
import { RefundPolicyPage } from './components/RefundPolicyPage';
import { Footer } from './components/Footer';
import { AiDocumentEstimatorModal } from './components/AiDocumentEstimatorModal';
import { ProjectTypeId, ProjectConfig } from './utils/pricing';
import { AppRoute, getRouteMeta, parseRoute } from './utils/router';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.hash)
  );

  // Configurator state carried over to custom checkout page
  const [selectedProjectType, setSelectedProjectType] = useState<ProjectTypeId>('web_app');
  const [attachedConfig, setAttachedConfig] = useState<ProjectConfig | null>(null);
  const [attachedTotalINR, setAttachedTotalINR] = useState<number | null>(null);
  const [aiPrefill, setAiPrefill] = useState<{ projectTitle: string; summary: string } | null>(null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const navigate = useCallback((route: AppRoute) => {
    setCurrentRoute(route);
    if (window.location.pathname !== route || window.location.hash) {
      window.history.pushState({}, '', route);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRoute(window.location.pathname, window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    document.title = meta.title;
  }, [currentRoute]);

  const handleSelectServiceCategory = (typeId: ProjectTypeId) => {
    setSelectedProjectType(typeId);
    navigate('/custom-pricing');
  };

  const handleSelectDocumentation = () => {
    navigate('/claim-999');
  };

  const handleContinueWithEstimate = (config: ProjectConfig, totalINR: number) => {
    setAttachedConfig(config);
    setAttachedTotalINR(totalINR);
    navigate('/checkout');
  };

  const handleApplyAiPlan = (
    config: ProjectConfig,
    totalINR: number,
    projectTitle: string,
    summary: string
  ) => {
    setAttachedConfig(config);
    setAttachedTotalINR(totalINR);
    setAiPrefill({ projectTitle, summary });
    if (config.projectType !== 'student_bundle_999') {
      setSelectedProjectType(config.projectType);
    }
    navigate('/checkout');
  };

  const handleClearAttachedEstimate = () => {
    setAttachedConfig(null);
    setAttachedTotalINR(null);
    setAiPrefill(null);
  };

  return (
    <div className="relative min-h-screen bg-[#F5F5F7] text-[#171717] selection:bg-[#4778F5] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Keep interactive 3D visuals strictly on Home so dedicated pages stay completely uncluttered */}
      {currentRoute === '/' && (
        <>
          <FerrofluidSphere />
          <FluidMagneticBackground />
        </>
      )}

      {/* Main Studio Shell */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          {currentRoute === '/' && (
            <Hero
              onNavigate={navigate}
              onOpenAiModal={() => setIsAiModalOpen(true)}
            />
          )}

          {currentRoute === '/claim-999' && (
            <ClaimBundlePage onNavigate={navigate} />
          )}

          {currentRoute === '/custom-pricing' && (
            <PricingConfigurator
              initialProjectType={selectedProjectType}
              onContinueWithEstimate={handleContinueWithEstimate}
              onCustomProjectClick={() => navigate('/checkout')}
              onNavigate={navigate}
              onOpenAiModal={() => setIsAiModalOpen(true)}
            />
          )}

          {currentRoute === '/checkout' && (
            <RequirementsForm
              attachedConfig={attachedConfig}
              attachedTotalINR={attachedTotalINR}
              aiPrefill={aiPrefill}
              onClearAttachedEstimate={handleClearAttachedEstimate}
              onEditEstimate={() => navigate('/custom-pricing')}
            />
          )}

          {currentRoute === '/work' && (
            <div className="pt-24">
              <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E4E7] pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5] mb-1.5">
                      Portfolio &amp; Engineering Services
                    </p>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
                      Selected Work &amp; Capabilities
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/claim-999')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4778F5] hover:bg-[#3360D4] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Claim ₹999 Bundle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <SelectedWork />

              <ServicesSection
                onSelectCategory={handleSelectServiceCategory}
                onSelectDocumentation={handleSelectDocumentation}
              />
            </div>
          )}

          {currentRoute === '/about' && (
            <div className="pt-24">
              <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E4E7] pb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5] mb-1.5">
                      Founder, Workflow &amp; Standards
                    </p>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
                      About Build With Hari
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/claim-999')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4778F5] hover:bg-[#3360D4] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Claim ₹999 Bundle</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <FounderSection />
              <WhyHariSection onNavigate={navigate} compact />
              <ProcessSection />
              <TrustSection onNavigate={navigate} />
              <AcademicIntegritySection />
            </div>
          )}

          {currentRoute === '/refund-policy' && (
            <RefundPolicyPage onNavigate={navigate} />
          )}
        </main>

        <Footer onNavigate={navigate} />

        {/* AI Document Scope & Budget Estimator Modal powered by Server-side JS OCR + Groq Fastest Model */}
        <AiDocumentEstimatorModal
          isOpen={isAiModalOpen}
          onClose={() => setIsAiModalOpen(false)}
          onApplyPlanToCart={handleApplyAiPlan}
        />
      </div>
    </div>
  );
}
