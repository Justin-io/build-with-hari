import React, { useState } from 'react';
import { Github, Linkedin, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { AppRoute } from '../utils/router';
import { STUDIO_WHATSAPP_NUMBER, STUDIO_WHATSAPP_DISPLAY, buildWhatsAppChatUrl } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'academic' | null>(null);

  const handleLink = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  const quickWhatsApp = buildWhatsAppChatUrl(
    'Hi Hari, I visited BUILD WITH HARI and would like to discuss a student project.',
    STUDIO_WHATSAPP_NUMBER
  );

  return (
    <footer className="py-14 bg-[#FFFFFF] border-t border-[#E4E4E7] relative">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-[#E4E4E7] text-xs">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-base font-bold text-[#171717] tracking-tight">BUILD WITH HARI</div>
            <p className="text-[#52525B] max-w-sm leading-relaxed">
              Independent Software &amp; Student Project Studio operated by Hari Nandan K.
              Custom software engineering, Python, data science, and AI projects built 1-on-1.
            </p>
            <div className="pt-1 text-[11px] text-[#71717A]">
              Founder: <span className="text-[#171717] font-medium">Hari Nandan K.</span> · Kozhikode, Kerala
            </div>
          </div>

          {/* Dedicated Pages Navigation */}
          <div className="space-y-2.5">
            <div className="font-semibold text-[#171717] text-xs">Pages</div>
            <ul className="space-y-2 text-[#52525B]">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-[#171717] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/claim-999"
                  onClick={(e) => handleLink(e, '/claim-999')}
                  className="hover:text-[#171717] transition-colors"
                >
                  ₹999 Student Offer
                </a>
              </li>
              <li>
                <a
                  href="/custom-pricing"
                  onClick={(e) => handleLink(e, '/custom-pricing')}
                  className="hover:text-[#171717] transition-colors"
                >
                  Custom Pricing Calculator
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  onClick={(e) => handleLink(e, '/work')}
                  className="hover:text-[#171717] transition-colors"
                >
                  Selected Work &amp; Services
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="hover:text-[#171717] transition-colors"
                >
                  About, Process &amp; FAQs
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  onClick={(e) => handleLink(e, '/refund-policy')}
                  className="hover:text-[#171717] transition-colors"
                >
                  100% Refund Policy (T&amp;C)
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="space-y-2.5">
            <div className="font-semibold text-[#171717] text-xs">Direct Channels</div>
            <ul className="space-y-2 text-[#52525B]">
              <li>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#16A34A] transition-colors inline-flex items-center gap-1.5 font-medium text-[#171717]"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>WhatsApp ({STUDIO_WHATSAPP_DISPLAY})</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:harinandhan972@gmail.com"
                  className="hover:text-[#4778F5] transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#71717A]" />
                  <span>harinandhan972@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Justin-io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#4778F5] transition-colors inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub (@Justin-io)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/justinalexia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#4778F5] transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://justinalexia.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#4778F5] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>justinalexia.vercel.app</span>
                  <ExternalLink className="w-3 h-3 text-[#71717A]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <div>&copy; {new Date().getFullYear()} BUILD WITH HARI · All rights reserved.</div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/refund-policy"
              onClick={(e) => handleLink(e, '/refund-policy')}
              className="hover:text-[#171717] transition-colors font-medium text-[#171717]"
            >
              100% Refund Policy
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveModal('academic')}
              className="hover:text-[#171717] transition-colors"
            >
              Academic Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="hover:text-[#171717] transition-colors"
            >
              Privacy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveModal('terms')}
              className="hover:text-[#171717] transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[#E4E4E7] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E4E7] mb-4">
              <h3 className="text-base font-bold text-[#171717]">
                {activeModal === 'academic' && 'Academic Policy & Scope'}
                {activeModal === 'privacy' && 'Privacy Policy'}
                {activeModal === 'terms' && 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-xs font-semibold text-[#52525B] hover:text-[#171717] px-2.5 py-1 rounded bg-[#F5F5F7]"
              >
                Close
              </button>
            </div>

            <div className="text-xs text-[#52525B] leading-relaxed space-y-3 max-h-80 overflow-y-auto">
              {activeModal === 'academic' && (
                <>
                  <p>
                    <strong>Legitimate Development &amp; Tutoring Support:</strong> BUILD WITH HARI provides custom
                    software development, architectural consultation, code refactoring, and technical walkthroughs.
                  </p>
                  <p>
                    All students receive fully documented code and setup guidance to understand the project deeply. We do not guarantee institutional grades or bypass academic oversight.
                  </p>
                </>
              )}
              {activeModal === 'privacy' && (
                <>
                  <p>
                    Any project requirements, problem statements, or syllabus documents submitted through this website are used strictly by Hari Nandan K. for scoping and development.
                  </p>
                  <p>
                    Uploaded documents in the AI estimator are OCR-extracted in memory and never stored on disk or forwarded raw to third-party AI providers.
                  </p>
                </>
              )}
              {activeModal === 'terms' && (
                <>
                  <p>
                    <strong>Agreed Milestones &amp; Live Demo Verification:</strong> Before development begins, an itemized scope of deliverables and timeline is confirmed. Every build is demonstrated live before final source code handover.
                  </p>
                  <p>
                    <strong>100% Satisfaction Refund Guarantee (Fair-Use T&amp;C):</strong> Full refunds apply if a locked core feature fails during Live Demo Review and cannot be resolved across 2 revision cycles (within 48 hours). To prevent bad-faith abuse, refunds are strictly unavailable after final source code/document handover, for unagreed scope creep, guide topic switches, or claims filed without completing the revision window.
                  </p>
                  <p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        onNavigate('/refund-policy');
                      }}
                      className="text-[#4778F5] font-semibold hover:underline"
                    >
                      View full Refund Policy &amp; Anti-Abuse Clauses &rarr;
                    </button>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
