import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  Sparkles,
  AlertCircle,
  Plus,
  Minus,
  Clock,
  ArrowRight,
  MessageSquare,
  FileCheck,
  Info,
  ShieldCheck,
  ScanText,
  Zap,
} from 'lucide-react';
import {
  ProjectConfig,
  ProjectTypeId,
  ComplexityLevel,
  DeliverySpeed,
  PROJECT_TYPES,
  COMPLEXITY_CONFIG,
  MICRO_ADD_ON_OPTIONS,
  LARGER_ADD_ON_OPTIONS,
  DELIVERY_OPTIONS,
  calculateEstimate,
  formatINR,
} from '../utils/pricing';
import { estimateDocument } from '../utils/apiClient';
import { buildWhatsAppChatUrl, STUDIO_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface AiPlanResponse {
  projectTitle: string;
  summary: string;
  domain?: string;
  recommendedPlanTier?: 'student_bundle_999' | 'custom_variable';
  pricingRationale?: string;
  projectType: ProjectTypeId;
  complexity: ComplexityLevel;
  complexityReason?: string;
  webPagesCount?: number;
  selectedScopeFeatures?: string[];
  microAddOns: Array<{
    id: string;
    quantity: number;
    rationale: string;
  }>;
  selectedLargerAddOns: Array<{
    id: string;
    rationale: string;
  }>;
  recommendedDeliverySpeed: DeliverySpeed;
  timelineExplanation?: string;
  keyFeaturesIdentified: string[];
  vivaFocusAreas?: string[];
}

interface AiDocumentEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPlanToCart: (
    config: ProjectConfig,
    totalINR: number,
    projectTitle: string,
    summary: string
  ) => void;
}

const VALID_EXTENSIONS = ['.pdf', '.docx', '.doc', '.txt', '.md', '.png', '.jpg', '.jpeg', '.webp'];

function formatOcrMethodLabel(method?: string): string {
  switch (method) {
    case 'tesseract-ocr-js':
      return 'Server JS OCR (Tesseract.js)';
    case 'unpdf-text-extraction':
      return 'Server JS PDF Extraction';
    case 'mammoth-docx-extraction':
      return 'Server DOCX Extraction';
    case 'utf8-text-decode':
      return 'Server Text Extraction';
    default:
      return 'Direct Requirement Notes';
  }
}

function formatModelBadge(modelUsed: string): string {
  if (modelUsed === 'studio-ocr-rule-engine') {
    return 'Studio OCR Pricing Engine';
  }
  return `Groq · ${modelUsed}`;
}

export const AiDocumentEstimatorModal: React.FC<AiDocumentEstimatorModalProps> = ({
  isOpen,
  onClose,
  onApplyPlanToCart,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [manualNotes, setManualNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Returned plan & pipeline metadata
  const [aiPlan, setAiPlan] = useState<AiPlanResponse | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [modelUsed, setModelUsed] = useState<string>('openai/gpt-oss-20b');
  const [ocrMethod, setOcrMethod] = useState<string>('manual-notes-only');
  const [extractedChars, setExtractedChars] = useState<number>(0);

  // Interactive customization states
  const [customProjectType, setCustomProjectType] = useState<ProjectTypeId>('web_app');
  const [customComplexity, setCustomComplexity] = useState<ComplexityLevel>('basic');
  const [customMicroAddOns, setCustomMicroAddOns] = useState<Record<string, number>>({});
  const [customLargerAddOns, setCustomLargerAddOns] = useState<string[]>([]);
  const [customDeliverySpeed, setCustomDeliverySpeed] = useState<DeliverySpeed>('standard');
  const [customWebPagesCount, setCustomWebPagesCount] = useState<number>(1);
  const [customItemRationales, setCustomItemRationales] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const validateAndSetFile = (file?: File) => {
    setError(null);
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10MB limit. Please upload a smaller document or image.');
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExt = VALID_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
      setError('Supported formats: PDF, DOCX, DOC, TXT, MD, PNG, JPG, or WEBP.');
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    validateAndSetFile(e.dataTransfer.files?.[0]);
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !manualNotes.trim()) {
      setError('Please upload a syllabus document/image (PDF, DOCX, PNG, JPG) or enter your project requirements.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      let fileData: string | undefined;

      if (selectedFile) {
        setAnalysisStep('Extracting text via Server-Side JS OCR (in-memory only)...');
        fileData = await fileToBase64(selectedFile);
      } else {
        setAnalysisStep('Sending syllabus text to Groq fastest model...');
      }

      const result = await estimateDocument({
        fileData,
        fileName: selectedFile?.name,
        mimeType: selectedFile?.type || undefined,
        manualNotes: manualNotes.trim() || undefined,
      });

      setAnalysisStep('Computing authoritative INR pricing & modules...');

      const plan: AiPlanResponse = result.plan;
      setAiPlan(plan);
      setFallbackNotice(result.fallbackNotice || null);
      setModelUsed(result.modelUsed || 'openai/gpt-oss-20b');
      setOcrMethod(result.ocrMethod || 'manual-notes-only');
      setExtractedChars(result.extractedChars || 0);

      const allowedTypes: ProjectTypeId[] = [
        'student_bundle_999',
        'web_app',
        'python_script',
        'data_science',
        'ai_ml',
        'custom_build',
      ];
      const validProjectType = allowedTypes.includes(plan.projectType) ? plan.projectType : 'web_app';
      setCustomProjectType(validProjectType);

      const validComplexity = (['basic', 'intermediate', 'advanced'] as ComplexityLevel[]).includes(
        plan.complexity
      )
        ? plan.complexity
        : 'basic';
      setCustomComplexity(validComplexity);

      const microMap: Record<string, number> = {};
      const rationales: Record<string, string> = {};

      (plan.microAddOns || []).forEach((item) => {
        if (item.id && item.quantity > 0) {
          microMap[item.id] = item.quantity;
          rationales[item.id] = item.rationale;
        }
      });
      setCustomMicroAddOns(microMap);

      const largerIds: string[] = [];
      (plan.selectedLargerAddOns || []).forEach((item) => {
        if (item.id) {
          largerIds.push(item.id);
          rationales[item.id] = item.rationale;
        }
      });
      setCustomLargerAddOns(largerIds);

      const validSpeed = (['standard', 'urgent', 'express'] as DeliverySpeed[]).includes(
        plan.recommendedDeliverySpeed
      )
        ? plan.recommendedDeliverySpeed
        : 'standard';
      setCustomDeliverySpeed(validSpeed);

      setCustomWebPagesCount(plan.webPagesCount || 1);
      setCustomItemRationales(rationales);
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Please try again or enter project notes manually.');
    } finally {
      setIsAnalyzing(false);
      setAnalysisStep('');
    }
  };

  const currentConfig: ProjectConfig = {
    projectType: customProjectType,
    complexity: customComplexity,
    webPagesCount: customProjectType === 'web_app' ? customWebPagesCount : undefined,
    selectedScopeFeatures: aiPlan?.selectedScopeFeatures || [],
    microAddOns: customMicroAddOns,
    selectedLargerAddOns: customLargerAddOns,
    deliverySpeed: customDeliverySpeed,
  };

  const currentEstimate = calculateEstimate(currentConfig);
  const isBundleActive = customProjectType === 'student_bundle_999';

  const handleUpdateMicroQty = (id: string, delta: number) => {
    setCustomMicroAddOns((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      const copy = { ...prev };
      if (next === 0) {
        delete copy[id];
      } else {
        copy[id] = next;
      }
      return copy;
    });
  };

  const handleToggleLargerAddOn = (id: string) => {
    setCustomLargerAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyToCheckout = () => {
    if (!aiPlan) return;
    onApplyPlanToCart(
      currentConfig,
      currentEstimate.totalINR,
      aiPlan.projectTitle || `${PROJECT_TYPES[customProjectType].name} Build`,
      aiPlan.summary || 'Custom syllabus requirements'
    );
    onClose();
  };

  const generateWhatsAppUrl = () => {
    if (!aiPlan) return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`;

    const activeMicroCount = Object.values(customMicroAddOns).reduce((a, b) => a + b, 0);
    const text =
      `*BUILD WITH HARI: GROQ OCR SYLLABUS ESTIMATE*\n` +
      `------------------------------------\n` +
      `Document: ${selectedFile?.name || 'Project Syllabus Notes'}\n` +
      `Topic: ${aiPlan.projectTitle}\n` +
      `Domain: ${aiPlan.domain || 'Software Project'}\n` +
      `Package: ${PROJECT_TYPES[customProjectType]?.name} (${COMPLEXITY_CONFIG[customComplexity]?.label})\n` +
      `Micro Add-Ons (${activeMicroCount}): ${
        Object.entries(customMicroAddOns)
          .map(([id, q]) => `${q}x ${id}`)
          .join(', ') || 'None'
      }\n` +
      `Deliverables: ${customLargerAddOns.join(', ') || (isBundleActive ? 'PPT + Report + Docs Included' : 'None')}\n` +
      `Turnaround: ${DELIVERY_OPTIONS[customDeliverySpeed]?.label}\n` +
      `Estimated Total: ${formatINR(currentEstimate.totalINR)}\n` +
      `------------------------------------\n` +
      `Hi Hari, I ran my syllabus through the OCR + Groq estimator and would like to confirm this build.`;

    return buildWhatsAppChatUrl(text);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-estimator-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-3xl border border-[#E4E4E7] shadow-[0_24px_64px_rgba(0,0,0,0.18)] overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E4E4E7] bg-gradient-to-r from-[#F5F5F7] via-white to-blue-50/40 flex items-center justify-between shrink-0 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#4778F5] text-white flex items-center justify-center shadow-sm shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  id="ai-estimator-modal-title"
                  className="text-base sm:text-lg font-bold text-[#171717] tracking-tight"
                >
                  AI Syllabus Scope &amp; Pricing Architect
                </h3>
                <span className="text-[11px] font-semibold text-[#4778F5]">
                  · Groq Fast AI + Server JS OCR
                </span>
              </div>
              <p className="text-xs text-[#52525B]">
                Server-side JS OCR extracts text in memory and sends only text to Groq to configure ₹999 bundle or custom variable pricing.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI estimator modal"
            className="w-9 h-9 rounded-full bg-white border border-[#E4E4E7] hover:bg-[#F5F5F7] text-[#52525B] hover:text-[#171717] flex items-center justify-center transition-colors shadow-sm shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {error && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <div className="flex-1">
                <span className="font-bold block">Unable to complete analysis</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          {!aiPlan ? (
            /* Upload Screen */
            <div className="space-y-6">
              {/* Drag and Drop Zone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-10 text-center transition-all ${
                  selectedFile
                    ? 'border-[#16A34A] bg-green-50/40'
                    : 'border-[#E4E4E7] hover:border-[#4778F5] bg-[#F5F5F7]/50 hover:bg-[#F5F5F7]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.doc,.txt,.md,.png,.jpg,.jpeg,.webp"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {selectedFile ? (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mx-auto">
                      <FileCheck className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#171717]">{selectedFile.name}</div>
                      <div className="text-xs text-[#52525B]">
                        {(selectedFile.size / 1024).toFixed(1)} KB · Ready for in-memory JS OCR
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="text-xs text-[#EF4444] font-semibold hover:underline"
                    >
                      Remove and choose another file
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-[#E4E4E7] text-[#4778F5] flex items-center justify-center mx-auto shadow-sm">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#171717]">
                        Drop your syllabus file or screenshot, or{' '}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[#4778F5] underline hover:text-[#3360D4]"
                        >
                          browse file
                        </button>
                      </div>
                      <div className="text-xs text-[#52525B] mt-1">
                        Accepts PDF, DOCX, TXT, MD, or Images (PNG, JPG, WEBP) · Max 10MB
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#4778F5] font-medium">
                      <ScanText className="w-3.5 h-3.5" />
                      <span>Tesseract.js OCR &amp; PDF text parser run in memory. Raw file is never sent to AI</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Optional Guidance / Problem Statement Textarea */}
              <div>
                <label
                  htmlFor="syllabus-manual-notes"
                  className="block text-xs font-semibold text-[#171717] mb-1.5"
                >
                  Syllabus Requirements or Notes (Optional if file uploaded)
                </label>
                <textarea
                  id="syllabus-manual-notes"
                  rows={3}
                  value={manualNotes}
                  onChange={(e) => setManualNotes(e.target.value)}
                  placeholder="e.g. Need a final year Python + React web portal with PPT, report, and documentation under the ₹999 student offer, OR a PyTorch CNN model with accuracy plots and 10 viva questions."
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E4E4E7] text-xs text-[#171717] bg-white transition-all focus-visible:outline-none focus-visible:border-[#4778F5]"
                />
              </div>

              {/* Privacy & Pipeline Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] text-xs text-[#52525B]">
                  <strong className="text-[#171717] block mb-0.5">1. Server-Side JS OCR</strong>
                  Reads PDFs, DOCX, and syllabus screenshots in memory using JS libraries with zero disk storage.
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] text-xs text-[#52525B]">
                  <strong className="text-[#171717] block mb-0.5">2. Groq Fastest Model</strong>
                  Only extracted text is sent to Groq (<span className="font-mono text-[11px]">gpt-oss-20b</span>) for instant JSON pricing.
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] text-xs text-[#52525B]">
                  <strong className="text-[#171717] block mb-0.5">3. Bundle or Custom Quote</strong>
                  Matches you to the ₹999 First 25 Students Bundle or Custom Variable Rates with full editability.
                </div>
              </div>
            </div>
          ) : (
            /* Results & Customization View */
            <div className="space-y-6">
              {/* AI Analysis Summary Banner */}
              <div className="p-5 rounded-3xl bg-gradient-to-br from-blue-50/80 to-[#F5F5F7] border border-blue-200/70 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2 flex-wrap text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4778F5] text-white text-[10px] font-bold uppercase tracking-wider">
                        <Zap className="w-3 h-3" />
                        <span>{formatModelBadge(modelUsed)}</span>
                      </span>
                      <span className="text-[#3F3F46]">
                        · {formatOcrMethodLabel(ocrMethod)}
                        {extractedChars > 0 ? ` (${extractedChars.toLocaleString()} chars)` : ''}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-[#171717]">
                      {aiPlan.projectTitle}
                    </h4>
                    <span className="text-xs font-semibold text-[#4778F5]">
                      Domain: {aiPlan.domain || PROJECT_TYPES[customProjectType]?.name}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAiPlan(null)}
                    className="text-xs text-[#52525B] hover:text-[#171717] underline shrink-0"
                  >
                    Analyze another doc
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed">{aiPlan.summary}</p>

                {aiPlan.pricingRationale && (
                  <div className="p-3 rounded-xl bg-white border border-blue-200/80 text-xs text-[#171717] flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold">Pricing Match: </strong>
                      <span className="text-[#52525B]">{aiPlan.pricingRationale}</span>
                    </div>
                  </div>
                )}

                {fallbackNotice && (
                  <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-200/90 text-[11px] text-amber-900 flex items-center gap-2">
                    <Info className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{fallbackNotice}</span>
                  </div>
                )}

                {/* Detected Features */}
                {aiPlan.keyFeaturesIdentified && aiPlan.keyFeaturesIdentified.length > 0 && (
                  <div>
                    <span className="text-[11px] font-semibold text-[#171717] block mb-1.5">
                      Key Syllabus Modules Detected:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {aiPlan.keyFeaturesIdentified.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-[11px] font-medium text-[#171717]"
                        >
                          ✓ {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Viva Defense Topics */}
                {aiPlan.vivaFocusAreas && aiPlan.vivaFocusAreas.length > 0 && (
                  <div className="pt-2 border-t border-blue-200/60">
                    <span className="text-[11px] font-semibold text-[#171717] block mb-1">
                      Expected Viva Voce Defense Topics:
                    </span>
                    <div className="text-[11px] text-[#52525B] space-y-0.5">
                      {aiPlan.vivaFocusAreas.map((topic, idx) => (
                        <div key={idx}>• {topic}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Cart Customization Workbench */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E4E4E7]">
                  <div>
                    <h5 className="text-sm font-bold text-[#171717]">
                      Customizable Project Cart &amp; Pricing Tier
                    </h5>
                    <p className="text-xs text-[#52525B]">
                      Switch between the ₹999 Student Bundle or Custom Variable Rates before applying to checkout.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#4778F5] tabular-nums">
                    Live Total: {formatINR(currentEstimate.totalINR)}
                  </span>
                </div>

                {/* Base Category & Complexity Tiers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7]">
                  <div>
                    <label
                      htmlFor="ai-modal-package-select"
                      className="block text-xs font-semibold text-[#171717] mb-1"
                    >
                      Pricing Structure / Base Package
                    </label>
                    <select
                      id="ai-modal-package-select"
                      value={customProjectType}
                      onChange={(e) => setCustomProjectType(e.target.value as ProjectTypeId)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E4E4E7] text-xs text-[#171717] bg-white"
                    >
                      {Object.values(PROJECT_TYPES).map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name} ({formatINR(type.basePrice)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-modal-complexity-select"
                      className="block text-xs font-semibold text-[#171717] mb-1"
                    >
                      Complexity Tier {isBundleActive ? '(Fixed in ₹999 Bundle)' : ''}
                    </label>
                    <select
                      id="ai-modal-complexity-select"
                      value={customComplexity}
                      disabled={isBundleActive}
                      onChange={(e) => setCustomComplexity(e.target.value as ComplexityLevel)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E4E4E7] text-xs text-[#171717] bg-white disabled:opacity-60"
                    >
                      {Object.entries(COMPLEXITY_CONFIG).map(([lvl, meta]) => (
                        <option key={lvl} value={lvl}>
                          {meta.label} ({meta.price > 0 ? `+${formatINR(meta.price)}` : 'Included'})
                        </option>
                      ))}
                    </select>
                    {aiPlan.complexityReason && (
                      <span className="text-[10px] text-[#52525B] mt-1 block">
                        AI rationale: {aiPlan.complexityReason}
                      </span>
                    )}
                  </div>
                </div>

                {/* Micro Add-Ons List */}
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#171717] mb-2">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#4778F5]" />
                      <span>Micro Add-Ons (₹10-₹99)</span>
                    </span>
                    <span className="text-[#71717A] font-normal text-[11px] tabular-nums">
                      {Object.values(customMicroAddOns).reduce((a, b) => a + b, 0)} selected
                    </span>
                  </div>

                  <div className="space-y-2">
                    {MICRO_ADD_ON_OPTIONS.map((addon) => {
                      const qty = customMicroAddOns[addon.id] || 0;
                      const rationale = customItemRationales[addon.id];

                      return (
                        <div
                          key={addon.id}
                          className={`p-3 rounded-2xl border transition-all ${
                            qty > 0
                              ? 'bg-blue-50/40 border-[#4778F5]/40'
                              : 'bg-white border-[#E4E4E7] opacity-80'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-bold text-[#171717]">{addon.name}</span>
                                <span className="text-xs font-semibold text-[#4778F5] tabular-nums">
                                  {formatINR(addon.price)}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#52525B]">{addon.scopeLimit}</div>
                              {rationale && (
                                <div className="text-[10px] text-blue-700 bg-blue-100/60 rounded px-1.5 py-0.5 inline-block mt-1">
                                  <strong>Why in plan:</strong> {rationale}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                aria-label={`Decrease ${addon.name}`}
                                onClick={() => handleUpdateMicroQty(addon.id, -1)}
                                disabled={qty === 0}
                                className="w-7 h-7 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#F5F5F7] flex items-center justify-center text-[#171717] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-bold text-[#171717] tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase ${addon.name}`}
                                onClick={() => handleUpdateMicroQty(addon.id, 1)}
                                className="w-7 h-7 rounded-lg border border-[#E4E4E7] bg-white hover:bg-[#F5F5F7] flex items-center justify-center text-[#171717] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Substantial Academic Deliverables */}
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[#171717] mb-2">
                    <span className="flex items-center gap-1.5">
                      <FileCheck className="w-3.5 h-3.5 text-[#4778F5]" />
                      <span>Academic Project Deliverables</span>
                    </span>
                    {isBundleActive && (
                      <span className="text-[11px] text-[#16A34A] font-semibold">
                        PPT &amp; Report already free inside ₹999 Bundle
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {LARGER_ADD_ON_OPTIONS.map((larger) => {
                      const includedByBundle =
                        isBundleActive && (larger.id === 'larger_ppt' || larger.id === 'larger_report');
                      const isChecked = includedByBundle || customLargerAddOns.includes(larger.id);
                      const rationale = customItemRationales[larger.id];

                      return (
                        <button
                          key={larger.id}
                          type="button"
                          disabled={includedByBundle}
                          onClick={() => handleToggleLargerAddOn(larger.id)}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            isChecked
                              ? 'bg-blue-50/40 border-[#4778F5]'
                              : 'bg-white border-[#E4E4E7] opacity-85 hover:border-gray-400'
                          } disabled:cursor-default`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#171717]">{larger.name}</div>
                              <div className="text-[10px] text-[#52525B]">{larger.scopeLimit}</div>
                              {rationale && !includedByBundle && (
                                <div className="text-[10px] text-blue-700 mt-1 line-clamp-1">
                                  {rationale}
                                </div>
                              )}
                            </div>
                            <span
                              className={`text-xs font-bold shrink-0 tabular-nums ${
                                includedByBundle ? 'text-[#16A34A]' : 'text-[#4778F5]'
                              }`}
                            >
                              {includedByBundle
                                ? 'Included ₹0'
                                : larger.isStartingFrom
                                ? `from ${formatINR(larger.price)}`
                                : formatINR(larger.price)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Timeline Selector */}
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E4E4E7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#4778F5]" />
                    <div>
                      <span className="font-semibold text-[#171717]">Turnaround Speed:</span>
                      <span className="text-[#52525B] block text-[11px]">
                        {aiPlan.timelineExplanation || DELIVERY_OPTIONS[customDeliverySpeed]?.timeline}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(['standard', 'urgent', 'express'] as DeliverySpeed[]).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setCustomDeliverySpeed(spd)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                          customDeliverySpeed === spd
                            ? 'bg-[#171717] text-white'
                            : 'bg-white border border-[#E4E4E7] text-[#52525B] hover:text-[#171717]'
                        }`}
                      >
                        {spd.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-5 sm:p-6 border-t border-[#E4E4E7] bg-[#F5F5F7] flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          {!aiPlan ? (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#52525B] text-center sm:text-left">
                Server-side JS OCR runs strictly in memory. Raw files are discarded immediately; only extracted text goes to Groq.
              </div>

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#171717] hover:bg-[#4778F5] text-white text-xs font-semibold transition-all shadow-md disabled:opacity-50 whitespace-nowrap"
              >
                {isAnalyzing ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{analysisStep || 'Running Server OCR & Groq AI...'}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Run Server OCR &amp; Groq Pricing</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-[#52525B]">Customized Cart Total:</span>
                <span className="text-xl sm:text-2xl font-black text-[#4778F5] tabular-nums">
                  {formatINR(currentEstimate.totalINR)}
                </span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold hover:bg-[#16A34A]/20 transition-all whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Discuss</span>
                </a>

                <button
                  type="button"
                  onClick={handleApplyToCheckout}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#171717] hover:bg-[#4778F5] text-white text-xs font-semibold transition-all shadow-md whitespace-nowrap"
                >
                  <span>Apply to Cart &amp; Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
