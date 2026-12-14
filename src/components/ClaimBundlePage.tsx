import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  FolderCode,
  MessageSquare,
  Presentation,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  DELIVERY_OPTIONS,
  DeliverySpeed,
  ProjectConfig,
  STUDENT_BUNDLE_OFFER,
  calculateEstimate,
  formatINR,
} from '../utils/pricing';
import { ApiError, submitEnquiry } from '../utils/apiClient';
import {
  STUDIO_WHATSAPP_DISPLAY,
  buildClaimBundleWhatsAppMessage,
  buildClaimBundleWhatsAppUrl,
  triggerWhatsAppRedirect,
} from '../utils/whatsapp';
import { AppRoute } from '../utils/router';

interface ClaimBundlePageProps {
  onNavigate: (route: AppRoute) => void;
}

const BUNDLE_TRACKS = [
  { id: 'bundle_web', label: 'Web Application', stack: 'React / HTML / Flask' },
  { id: 'bundle_python', label: 'Python & Automation', stack: 'Scripts / CLI / Streamlit' },
  { id: 'bundle_datascience', label: 'Data Science & EDA', stack: 'Jupyter / Pandas / Charts' },
  { id: 'bundle_aiml', label: 'Starter AI / ML', stack: 'Scikit-Learn / NLP / Classifier' },
] as const;

interface ClaimFormState {
  fullName: string;
  contactMethod: string;
  college: string;
  department: string;
  projectTitle: string;
  academicContext: string;
  deadline: string;
  techStack: string;
  detailedRequirements: string;
}

interface ClaimValidationErrors {
  fullName?: string;
  contactMethod?: string;
  projectTitle?: string;
  deadline?: string;
  detailedRequirements?: string;
}

const INITIAL_FORM: ClaimFormState = {
  fullName: '',
  contactMethod: '',
  college: '',
  department: '',
  projectTitle: '',
  academicContext: 'Final Year Capstone Project',
  deadline: '',
  techStack: '',
  detailedRequirements: '',
};

export const ClaimBundlePage: React.FC<ClaimBundlePageProps> = ({ onNavigate }) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('bundle_web');
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('standard');
  const [formData, setFormData] = useState<ClaimFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ClaimValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiNotice, setApiNotice] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const [submittedData, setSubmittedData] = useState<{
    referenceId?: string;
    whatsappUrl: string;
    whatsappMessage: string;
    totalINR: number;
    trackLabel: string;
    deliverySpeedLabel: string;
  } | null>(null);

  const selectedTrack =
    BUNDLE_TRACKS.find((t) => t.id === selectedTrackId) || BUNDLE_TRACKS[0];

  const bundleConfig: ProjectConfig = useMemo(
    () => ({
      projectType: 'student_bundle_999',
      complexity: 'basic',
      selectedScopeFeatures: [selectedTrackId],
      microAddOns: {},
      selectedLargerAddOns: [],
      deliverySpeed,
    }),
    [selectedTrackId, deliverySpeed]
  );

  const estimate = useMemo(() => calculateEstimate(bundleConfig), [bundleConfig]);

  const validate = (): boolean => {
    const nextErrors: ClaimValidationErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.contactMethod.trim() || formData.contactMethod.trim().length < 5) {
      nextErrors.contactMethod = 'Enter your WhatsApp number or email address.';
    }
    if (!formData.projectTitle.trim() || formData.projectTitle.trim().length < 3) {
      nextErrors.projectTitle = 'Enter your project title or topic.';
    }
    if (!formData.deadline.trim()) {
      nextErrors.deadline = 'Enter your submission deadline.';
    }
    if (formData.detailedRequirements.trim().length < 25) {
      nextErrors.detailedRequirements =
        'Please share at least 25 characters about your project scope and syllabus requirements.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      const firstErr = document.querySelector('.claim-error-anchor');
      if (firstErr) {
        firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    setApiNotice(null);

    const deliveryLabel = `${DELIVERY_OPTIONS[deliverySpeed].label} (${DELIVERY_OPTIONS[deliverySpeed].timeline})`;
    let referenceId: string | undefined;

    try {
      const res = await submitEnquiry({
        fullName: formData.fullName.trim(),
        contactMethod: formData.contactMethod.trim(),
        phoneWhatsapp: formData.contactMethod.trim(),
        college: formData.college.trim() || undefined,
        department: formData.department.trim() || undefined,
        projectTitle: formData.projectTitle.trim(),
        academicContext: formData.academicContext,
        deadline: formData.deadline.trim(),
        techStack: formData.techStack.trim() || selectedTrack.stack,
        budgetRange: `₹999 Student Bundle (${formatINR(estimate.totalINR)})`,
        detailedRequirements: formData.detailedRequirements.trim(),
        attachedConfig: bundleConfig,
      });
      referenceId = res.referenceId;
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) {
        const firstKey = Object.keys(err.fieldErrors)[0];
        const firstMsg = err.fieldErrors[firstKey]?.[0];
        setApiNotice(
          firstMsg
            ? `Saved locally for WhatsApp handoff (${firstMsg}).`
            : 'Continuing directly to WhatsApp chat with your details.'
        );
      } else {
        setApiNotice('Continuing directly to WhatsApp chat with all your filled details.');
      }
    } finally {
      const waPayload = {
        fullName: formData.fullName.trim(),
        contactMethod: formData.contactMethod.trim(),
        college: formData.college.trim() || undefined,
        department: formData.department.trim() || undefined,
        trackLabel: `${selectedTrack.label} (${selectedTrack.stack})`,
        projectTitle: formData.projectTitle.trim(),
        academicContext: formData.academicContext,
        deadline: formData.deadline.trim(),
        techStack: formData.techStack.trim() || undefined,
        detailedRequirements: formData.detailedRequirements.trim(),
        deliverySpeedLabel: deliveryLabel,
        totalINR: estimate.totalINR,
        referenceId,
      };

      const whatsappMessage = buildClaimBundleWhatsAppMessage(waPayload);
      const whatsappUrl = buildClaimBundleWhatsAppUrl(waPayload);

      setSubmittedData({
        referenceId,
        whatsappUrl,
        whatsappMessage,
        totalINR: estimate.totalINR,
        trackLabel: selectedTrack.label,
        deliverySpeedLabel: deliveryLabel,
      });
      setIsSubmitting(false);
      triggerWhatsAppRedirect(whatsappUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.whatsappMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted iframe
    }
  };

  const deliverableIcons = [FolderCode, Presentation, FileText, BookOpenCheck];

  return (
    <section className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Clean Back Link & Page Title */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#71717A] hover:text-[#171717] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4778F5] mb-1.5">
                First 25 Students Offer · Direct WhatsApp Claim
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#171717]">
                Claim the ₹999 Complete Student Bundle
              </h1>
            </div>
            <div className="text-left md:text-right shrink-0">
              <div className="text-3xl font-extrabold text-[#171717] tabular-nums">
                {formatINR(estimate.totalINR)}
              </div>
              <p className="text-xs text-[#16A34A] font-semibold">
                Project + PPT + Report + Documentation
              </p>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Offer Visual & Clear Inclusions */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#E4E4E7] p-4 space-y-4">
              <div className="overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F5F5F7] aspect-[4/3]">
                {!imageFailed ? (
                  <img
                    src={STUDENT_BUNDLE_OFFER.imageUrl}
                    alt="Build With Hari : Student Project Offer. First 25 students get a complete project, PPT, report and documentation for just ₹999."
                    width={1448}
                    height={1086}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4778F5] mb-1">
                      First 25 Students Offer
                    </span>
                    <span className="text-4xl font-extrabold text-[#171717] tabular-nums">₹999</span>
                    <span className="text-xs text-[#52525B] mt-1">
                      Complete Project + PPT + Report + Docs
                    </span>
                  </div>
                )}
              </div>

              {/* Concise Inclusions */}
              <div className="space-y-2.5 pt-1">
                {STUDENT_BUNDLE_OFFER.includedHighlights.map((item, idx) => {
                  const Icon = deliverableIcons[idx] || Check;
                  return (
                    <div key={item.title} className="flex items-start gap-2.5 text-xs">
                      <Icon className="w-4 h-4 text-[#4778F5] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-[#171717]">{item.title}</div>
                        <div className="text-[#6B6B73] leading-relaxed">{item.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean Value Breakdown */}
              <div className="pt-3 border-t border-[#E4E4E7] space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[#52525B]">
                  <span>Standard combined value</span>
                  <span className="line-through tabular-nums text-[#8E8E93]">
                    {formatINR(STUDENT_BUNDLE_OFFER.standardCombinedValueINR)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#52525B]">
                  <span>Delivery speed ({DELIVERY_OPTIONS[deliverySpeed].timeline})</span>
                  <span className="tabular-nums font-medium text-[#171717]">
                    {estimate.deliverySurchargeAmount > 0
                      ? `+${formatINR(estimate.deliverySurchargeAmount)}`
                      : 'Included'}
                  </span>
                </div>
                <div className="flex items-center justify-between font-bold text-sm text-[#171717] pt-2 border-t border-[#E4E4E7]">
                  <span>Bundle Total</span>
                  <span className="text-[#4778F5] tabular-nums">{formatINR(estimate.totalINR)}</span>
                </div>
              </div>
            </div>

            {/* 100% Satisfaction Refund Guarantee (T&C Applied) */}
            <div className="bg-white rounded-2xl border border-[#E4E4E7] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#171717]">
                <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>100% Satisfaction Refund Guarantee</span>
              </div>
              <p className="text-[11px] text-[#52525B] leading-relaxed">
                Verified during Live Demo Review before final handover. Includes Zero AI slop code, code-by-code docs, Viva Defence guide, professional PPT &amp; 1-on-1 handover session.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/refund-policy')}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4778F5] hover:underline"
              >
                <span>Read Refund Eligibility &amp; Fair-Use Terms &amp; Conditions</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Quiet Redirect for Complex Custom Projects */}
            <div className="bg-white rounded-2xl border border-[#E4E4E7] p-4 flex items-center justify-between gap-3">
              <div className="text-xs text-[#52525B]">
                Need custom multi-module pricing or ₹10-₹99 micro-tweaks?
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/custom-pricing')}
                className="text-xs font-semibold text-[#4778F5] hover:text-[#3360D4] whitespace-nowrap inline-flex items-center gap-1"
              >
                <span>Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>

          {/* Right 7 Columns: Direct Claim Form OR WhatsApp Redirect Confirmation */}
          <div className="lg:col-span-7">
            {submittedData ? (
              <div className="bg-white rounded-2xl border border-[#E4E4E7] p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                      Details Ready for WhatsApp
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#171717] mt-0.5">
                      Continue your ₹999 claim on WhatsApp
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52525B] mt-1 leading-relaxed">
                      Your form details have been packaged into a prefilled WhatsApp message to Hari Nandan K. ({STUDIO_WHATSAPP_DISPLAY}).
                      {submittedData.referenceId && (
                        <>
                          {' '}
                          Reference ID:{' '}
                          <span className="font-mono font-bold text-[#171717]">
                            {submittedData.referenceId}
                          </span>
                          .
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {apiNotice && (
                  <div className="p-3 rounded-xl bg-[#F5F5F7] border border-[#E4E4E7] text-xs text-[#52525B]">
                    {apiNotice}
                  </div>
                )}

                {/* Primary WhatsApp Launch CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="whatsapp-claim-link"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Chat ({STUDIO_WHATSAPP_DISPLAY})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-4 rounded-xl bg-[#F5F5F7] hover:bg-[#E4E4E7] text-[#171717] text-xs font-semibold transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedMessage ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>

                {/* Prefilled Message Preview */}
                <div className="rounded-xl bg-[#F5F5F7] border border-[#E4E4E7] p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B73] mb-2">
                    Prefilled WhatsApp Message Preview
                  </div>
                  <pre className="text-xs text-[#27272A] whitespace-pre-wrap font-mono leading-relaxed max-h-64 overflow-y-auto">
                    {submittedData.whatsappMessage}
                  </pre>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E4E4E7] text-xs">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="font-medium text-[#52525B] hover:text-[#171717]"
                  >
                    &larr; Edit Form Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="font-medium text-[#4778F5] hover:underline"
                  >
                    Return to Home
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-[#E4E4E7] p-6 sm:p-8 space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-[#171717]">
                    Fill Your Project Details
                  </h2>
                  <p className="text-xs text-[#6B6B73] mt-0.5">
                    Submitting registers your ₹999 slot and opens WhatsApp ({STUDIO_WHATSAPP_DISPLAY}) with all fields dynamically prefilled.
                  </p>
                </div>

                {/* Step 1: Track Selection */}
                <div>
                  <label className="block text-xs font-semibold text-[#171717] mb-2">
                    1. Choose Your Project Track (Included in ₹999)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BUNDLE_TRACKS.map((track) => {
                      const active = selectedTrackId === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setSelectedTrackId(track.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            active
                              ? 'border-[#4778F5] bg-[#4778F5]/6 ring-1 ring-[#4778F5]'
                              : 'border-[#E4E4E7] bg-white hover:border-[#A1A1AA]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#171717]">{track.label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#4778F5]" />}
                          </div>
                          <span className="text-[11px] text-[#6B6B73] block mt-0.5">
                            {track.stack}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Student Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="claim-fullName" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Full Name <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="claim-fullName"
                      type="text"
                      placeholder="e.g. Arjun Nair"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:ring-2 ${
                        errors.fullName
                          ? 'border-[#EF4444] ring-1 ring-[#EF4444] claim-error-anchor'
                          : 'border-[#E4E4E7] focus-visible:border-[#4778F5] focus-visible:ring-[#4778F5]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-[#EF4444] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="claim-contact" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Your Phone / WhatsApp or Email <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="claim-contact"
                      type="text"
                      placeholder="e.g. +91 9876543210"
                      value={formData.contactMethod}
                      onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:ring-2 ${
                        errors.contactMethod
                          ? 'border-[#EF4444] ring-1 ring-[#EF4444] claim-error-anchor'
                          : 'border-[#E4E4E7] focus-visible:border-[#4778F5] focus-visible:ring-[#4778F5]/20'
                      }`}
                    />
                    {errors.contactMethod && (
                      <p className="text-[11px] text-[#EF4444] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.contactMethod}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="claim-college" className="block text-xs font-medium text-[#52525B] mb-1.5">
                      College / University (Optional)
                    </label>
                    <input
                      id="claim-college"
                      type="text"
                      placeholder="e.g. KTU, VTU, Calicut University"
                      value={formData.college}
                      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:border-[#4778F5]"
                    />
                  </div>

                  <div>
                    <label htmlFor="claim-department" className="block text-xs font-medium text-[#52525B] mb-1.5">
                      Branch / Department (Optional)
                    </label>
                    <input
                      id="claim-department"
                      type="text"
                      placeholder="e.g. B.Tech CSE / BCA / MCA"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:border-[#4778F5]"
                    />
                  </div>
                </div>

                {/* Step 3: Project Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="claim-title" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Project Title / Topic <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="claim-title"
                      type="text"
                      placeholder="e.g. Smart Student Attendance & Analytics Web App"
                      value={formData.projectTitle}
                      onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:ring-2 ${
                        errors.projectTitle
                          ? 'border-[#EF4444] ring-1 ring-[#EF4444] claim-error-anchor'
                          : 'border-[#E4E4E7] focus-visible:border-[#4778F5] focus-visible:ring-[#4778F5]/20'
                      }`}
                    />
                    {errors.projectTitle && (
                      <p className="text-[11px] text-[#EF4444] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.projectTitle}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="claim-context" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Academic Context
                    </label>
                    <select
                      id="claim-context"
                      value={formData.academicContext}
                      onChange={(e) => setFormData({ ...formData, academicContext: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:border-[#4778F5]"
                    >
                      <option value="Final Year Capstone Project">Final Year Major / Capstone</option>
                      <option value="Mini Project (Pre-final year)">Mini Project</option>
                      <option value="Course Assignment / Lab Project">Lab / Course Project</option>
                      <option value="Hackathon / Competition Prototype">Hackathon Prototype</option>
                      <option value="Other">Other Academic Submission</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="claim-deadline" className="block text-xs font-semibold text-[#171717] mb-1.5">
                      Submission Deadline <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      id="claim-deadline"
                      type="text"
                      placeholder="e.g. 25th April or in 6 days"
                      value={formData.deadline}
                      onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:ring-2 ${
                        errors.deadline
                          ? 'border-[#EF4444] ring-1 ring-[#EF4444] claim-error-anchor'
                          : 'border-[#E4E4E7] focus-visible:border-[#4778F5] focus-visible:ring-[#4778F5]/20'
                      }`}
                    />
                    {errors.deadline && (
                      <p className="text-[11px] text-[#EF4444] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.deadline}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="claim-techStack" className="block text-xs font-medium text-[#52525B] mb-1.5">
                      Preferred Tech Stack (Optional)
                    </label>
                    <input
                      id="claim-techStack"
                      type="text"
                      placeholder="e.g. React, Python, Flask, SQLite"
                      value={formData.techStack}
                      onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E4E7] text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:border-[#4778F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                      Delivery Speed
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['standard', 'urgent', 'express'] as DeliverySpeed[]).map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setDeliverySpeed(spd)}
                          className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-colors ${
                            deliverySpeed === spd
                              ? 'bg-[#171717] text-white border-[#171717]'
                              : 'bg-white text-[#52525B] border-[#E4E4E7] hover:text-[#171717]'
                          }`}
                        >
                          {spd === 'standard' ? 'Std ₹999' : spd === 'urgent' ? 'Urgent' : 'Express'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Requirements Textarea */}
                <div>
                  <label htmlFor="claim-requirements" className="block text-xs font-semibold text-[#171717] mb-1.5">
                    Project Requirements &amp; Features <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    id="claim-requirements"
                    rows={4}
                    placeholder="Briefly describe the main features, user roles, dataset, or college report format needed..."
                    value={formData.detailedRequirements}
                    onChange={(e) =>
                      setFormData({ ...formData, detailedRequirements: e.target.value })
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#171717] bg-white focus-visible:outline-none focus-visible:ring-2 ${
                      errors.detailedRequirements
                        ? 'border-[#EF4444] ring-1 ring-[#EF4444] claim-error-anchor'
                        : 'border-[#E4E4E7] focus-visible:border-[#4778F5] focus-visible:ring-[#4778F5]/20'
                    }`}
                  />
                  {errors.detailedRequirements && (
                    <p className="text-[11px] text-[#EF4444] mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>{errors.detailedRequirements}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#4778F5] hover:bg-[#3360D4] text-white text-sm font-semibold transition-colors shadow-sm disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Preparing WhatsApp Chat...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          Claim ₹999 Bundle &amp; Continue to WhatsApp ({formatINR(estimate.totalINR)})
                        </span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] text-[#6B6B73] text-center">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>
                        Redirects dynamically to WhatsApp {STUDIO_WHATSAPP_DISPLAY}.
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/refund-policy')}
                      className="text-[#4778F5] font-medium hover:underline"
                    >
                      100% Refund T&amp;C Apply
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
