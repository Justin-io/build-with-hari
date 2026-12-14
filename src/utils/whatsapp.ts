import {
  ProjectConfig,
  EstimateResult,
  PROJECT_TYPES,
  COMPLEXITY_CONFIG,
  MICRO_ADD_ON_OPTIONS,
  LARGER_ADD_ON_OPTIONS,
  DELIVERY_OPTIONS,
  formatINR,
} from './pricing';

export const STUDIO_WHATSAPP_NUMBER = '917510255646';
export const STUDIO_WHATSAPP_DISPLAY = '+91 75102 55646';

export interface ClaimBundleFormData {
  fullName: string;
  contactMethod: string;
  college?: string;
  department?: string;
  trackLabel: string;
  projectTitle: string;
  academicContext: string;
  deadline: string;
  techStack?: string;
  detailedRequirements: string;
  deliverySpeedLabel: string;
  totalINR: number;
  referenceId?: string;
}

export interface CustomEnquiryWhatsAppData {
  fullName: string;
  contactMethod: string;
  college?: string;
  department?: string;
  projectTitle: string;
  academicContext: string;
  deadline: string;
  techStack?: string;
  detailedRequirements: string;
  referenceId?: string;
  attachedConfig?: ProjectConfig | null;
  estimateResult?: EstimateResult | null;
}

export function buildWhatsAppChatUrl(message: string, phoneNumber = STUDIO_WHATSAPP_NUMBER): string {
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Dynamically formats all student form data for the ₹999 First 25 Students Bundle
 * into a structured WhatsApp chat message targeting +91 7510255646.
 */
export function buildClaimBundleWhatsAppMessage(data: ClaimBundleFormData): string {
  const lines: string[] = [
    '*BUILD WITH HARI: ₹999 STUDENT BUNDLE CLAIM*',
    '------------------------------------',
  ];

  if (data.referenceId) {
    lines.push(`*Reference ID:* ${data.referenceId}`);
  }

  lines.push(
    `*Package:* First 25 Students Complete Bundle (${formatINR(data.totalINR)})`,
    `*Includes:* Complete Project + PPT + Report + Documentation`,
    `*Selected Track:* ${data.trackLabel}`,
    `*Delivery Speed:* ${data.deliverySpeedLabel}`,
    '',
    '*Student Details*',
    `• Name: ${data.fullName.trim() || 'Not provided'}`,
    `• Contact: ${data.contactMethod.trim() || 'Not provided'}`
  );

  if (data.college?.trim()) {
    lines.push(`• College: ${data.college.trim()}`);
  }
  if (data.department?.trim()) {
    lines.push(`• Branch / Dept: ${data.department.trim()}`);
  }

  lines.push(
    '',
    '*Project Details*',
    `• Title / Topic: ${data.projectTitle.trim() || 'Not provided'}`,
    `• Academic Context: ${data.academicContext.trim() || 'Student Project'}`,
    `• Preferred Deadline: ${data.deadline.trim() || 'Flexible'}`
  );

  if (data.techStack?.trim()) {
    lines.push(`• Preferred Tech Stack: ${data.techStack.trim()}`);
  }

  lines.push(
    '',
    '*Requirements & Notes*',
    data.detailedRequirements.trim() || 'Please share next steps to confirm my ₹999 bundle slot.',
    '------------------------------------',
    'Hi Hari, I have submitted my details to claim the ₹999 First 25 Students Project Bundle. Please confirm my slot!'
  );

  return lines.join('\n');
}

export function buildClaimBundleWhatsAppUrl(data: ClaimBundleFormData): string {
  return buildWhatsAppChatUrl(buildClaimBundleWhatsAppMessage(data));
}

/**
 * Dynamically formats custom variable-rate cart + student requirements
 * into a WhatsApp chat message targeting +91 7510255646.
 */
export function buildCustomOrderWhatsAppMessage(data: CustomEnquiryWhatsAppData): string {
  const orderLines: string[] = [];

  if (data.attachedConfig && data.estimateResult) {
    const typeMeta = PROJECT_TYPES[data.attachedConfig.projectType];
    const activeMicroCount = Object.values(data.attachedConfig.microAddOns || {}).reduce(
      (a, b) => a + b,
      0
    );
    const activeLargerCount = (data.attachedConfig.selectedLargerAddOns || []).length;

    orderLines.push(
      `• Package: ${typeMeta?.name || 'Custom'} (${COMPLEXITY_CONFIG[data.attachedConfig.complexity]?.label})`,
      `• Base Rate: ${formatINR(data.estimateResult.basePrice)}`
    );

    if (data.estimateResult.complexityPrice > 0) {
      orderLines.push(`• Complexity: +${formatINR(data.estimateResult.complexityPrice)}`);
    }
    if (data.estimateResult.pagesPrice > 0) {
      orderLines.push(`• Extra Web Pages: +${formatINR(data.estimateResult.pagesPrice)}`);
    }
    if (data.estimateResult.scopeFeaturesPrice > 0) {
      orderLines.push(`• Feature Modules: +${formatINR(data.estimateResult.scopeFeaturesPrice)}`);
    }

    if (activeMicroCount > 0) {
      orderLines.push(`• Micro Add-Ons (${activeMicroCount}):`);
      Object.entries(data.attachedConfig.microAddOns || {}).forEach(([id, qty]) => {
        if (qty > 0) {
          const m = MICRO_ADD_ON_OPTIONS.find((opt) => opt.id === id);
          if (m) orderLines.push(`  - ${qty}x ${m.name} (${formatINR(qty * m.price)})`);
        }
      });
    }

    if (activeLargerCount > 0) {
      orderLines.push(`• Deliverables (${activeLargerCount}):`);
      data.attachedConfig.selectedLargerAddOns.forEach((id) => {
        const l = LARGER_ADD_ON_OPTIONS.find((opt) => opt.id === id);
        if (l) orderLines.push(`  - ${l.name} (${formatINR(l.price)})`);
      });
    }

    orderLines.push(
      `• Turnaround: ${DELIVERY_OPTIONS[data.attachedConfig.deliverySpeed]?.label}`,
      `• Estimated Total: ${formatINR(data.estimateResult.totalINR)}`
    );
  } else {
    orderLines.push('• Custom Scope Inquiry (Direct Quotation Requested)');
  }

  const lines: string[] = [
    '*BUILD WITH HARI: PROJECT REQUEST*',
    '------------------------------------',
  ];

  if (data.referenceId) {
    lines.push(`*Reference ID:* ${data.referenceId}`);
  }

  lines.push(
    '*Student Details*',
    `• Name: ${data.fullName.trim() || 'Student'}`,
    `• Contact: ${data.contactMethod.trim() || 'Via WhatsApp'}`
  );

  if (data.college?.trim()) lines.push(`• College: ${data.college.trim()}`);
  if (data.department?.trim()) lines.push(`• Department: ${data.department.trim()}`);

  lines.push(
    '',
    '*Project Details*',
    `• Title / Topic: ${data.projectTitle.trim() || 'New Project'}`,
    `• Academic Context: ${data.academicContext.trim() || 'Student Project'}`,
    `• Deadline: ${data.deadline.trim() || 'Flexible'}`
  );

  if (data.techStack?.trim()) lines.push(`• Tech Stack: ${data.techStack.trim()}`);

  lines.push(
    '',
    '*Cart & Pricing Breakdown*',
    ...orderLines,
    '',
    '*Detailed Requirements*',
    data.detailedRequirements.trim() || 'Please review my project scope and confirm timeline.',
    '------------------------------------',
    'Hi Hari, I submitted my project details on BUILD WITH HARI and would like to confirm scope and timeline.'
  );

  return lines.join('\n');
}

export function buildCustomOrderWhatsAppUrl(data: CustomEnquiryWhatsAppData): string {
  return buildWhatsAppChatUrl(buildCustomOrderWhatsAppMessage(data));
}

/**
 * Triggers a clean WhatsApp navigation via an ephemeral anchor click (avoiding window.open)
 * so external chat launches smoothly in a new tab without disrupting iframe containers.
 */
export function triggerWhatsAppRedirect(url: string): void {
  if (typeof document === 'undefined') return;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
