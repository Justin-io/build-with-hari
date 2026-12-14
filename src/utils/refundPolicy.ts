/**
 * Core engineering positioning ("Why Choose Hari") and
 * 100% Satisfaction Refund Guarantee Terms & Conditions (Fair-Use & Anti-Abuse Policy).
 */

export interface WhyHariPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export const WHY_HARI_PILLARS: WhyHariPillar[] = [
  {
    id: 'no-ai-slop',
    title: 'Zero AI Slop. Real Engineering.',
    subtitle: 'Hand-architected & verified',
    description:
      'No hallucinated boilerplate or broken prompt-generated spaghetti. Every route, schema, and module is engineered cleanly and tested locally so it never crashes during your demo.',
  },
  {
    id: 'resume-worthy',
    title: 'Resume-Ready Precision Projects',
    subtitle: 'Built to impress recruiters & faculty',
    description:
      'Production-grade folder structure, strict typing, clean Git organization, and real architectural patterns you can confidently showcase on your resume, GitHub, and technical interviews.',
  },
  {
    id: 'code-by-code-docs',
    title: 'Code-by-Code & Function-by-Function Docs',
    subtitle: 'Complete clarity on every module',
    description:
      'Every project ships with clear file-by-file and function-by-function documentation explaining inputs, outputs, state flow, and design decisions, with no confusing black-box code.',
  },
  {
    id: 'viva-defence',
    title: 'Dedicated Viva Defence Document',
    subtitle: 'Walk into evaluation prepared',
    description:
      'A tailored Viva Defence guide covering likely examiner questions, model technical answers, architecture diagrams, algorithm trade-offs, and edge-case explanations specific to your build.',
  },
  {
    id: 'professional-ppt',
    title: 'Well-Designed, Professional PPT',
    subtitle: 'Structured for academic evaluation',
    description:
      'Clean, sharp presentation slides designed with clear visual hierarchy covering problem statement, system architecture, methodology, live results, and future scope, never generic templates.',
  },
  {
    id: 'one-on-one-handover',
    title: '1-on-1 Live Handover Session',
    subtitle: 'Direct personal walkthrough with Hari',
    description:
      'You focus on studying and exams while Hari handles the heavy engineering, then walks you through the project 1-on-1 during handover, verifying local setup on your laptop and answering every question.',
  },
];

export interface PolicyRule {
  code: string;
  title: string;
  detail: string;
}

export const REFUND_ELIGIBLE_CONDITIONS: PolicyRule[] = [
  {
    code: 'ELG-01',
    title: 'Verified Non-Delivery Past Confirmed Deadline',
    detail:
      'If BUILD WITH HARI fails to deliver the agreed working live demonstration within the mutually confirmed schedule without prior written extension approval from the student.',
  },
  {
    code: 'ELG-02',
    title: 'Unresolved Core Scope Failure During Demo Review',
    detail:
      'If a core functional requirement explicitly listed in the locked pre-kickoff scope fails to work during live demo review and Hari cannot resolve it within 48 hours across two revision cycles.',
  },
  {
    code: 'ELG-03',
    title: 'Non-Runnable Local Setup Failure',
    detail:
      'If the project fails to run on a standard compatible machine following the included setup instructions during the 1-on-1 handover check and remote troubleshooting cannot make it functional.',
  },
  {
    code: 'ELG-04',
    title: 'Pre-Kickoff Cancellation',
    detail:
      'If you cancel your booking in writing via WhatsApp (+91 75102 55646) or email before architectural design and coding have commenced.',
  },
];

export const REFUND_NON_ELIGIBLE_ANTI_ABUSE_CONDITIONS: PolicyRule[] = [
  {
    code: 'TNC-01',
    title: 'No Refunds After Final Source Code or Deliverable Handover',
    detail:
      'Source code repositories, ZIP archives, PPT decks, project reports, and Viva Defence documents are irreversible digital intellectual property. All quality checks happen during the Live Demo Review prior to final transfer. Once final files or repository access are handed over, the order is permanently non-refundable.',
  },
  {
    code: 'TNC-02',
    title: 'Mandatory Revision Window Before Any Refund Claim',
    detail:
      'Broad or unsubstantiated "not satisfied" claims without actionable technical feedback are invalid. You must submit specific, reproducible issues (error screenshots or scope mismatches) and grant Hari up to 2 structured revision cycles to rectify them before a refund can be considered.',
  },
  {
    code: 'TNC-03',
    title: 'Strict 24-Hour Live Demo Inspection Window',
    detail:
      'Any dissatisfaction with the live working demonstration must be raised clearly in writing within 24 hours of the demo session and strictly before approving final file handover. Delayed claims raised days later, or after college submission, are automatically void.',
  },
  {
    code: 'TNC-04',
    title: 'No Refunds for Change of Mind or Faculty Topic Switches',
    detail:
      'Refunds do not apply if you change your mind after work has started, decide not to submit the project, switch teammates, or if your college guide changes the approved topic/tech stack after scope lock.',
  },
  {
    code: 'TNC-05',
    title: 'No Refunds for Unagreed Scope Creep or Subjective Taste',
    detail:
      'Dissatisfaction over features, integrations, datasets, or UI styles that were never included in the agreed pre-kickoff scope document does not qualify for a refund. Extra features outside the agreed scope can be added via transparent variable rates.',
  },
  {
    code: 'TNC-06',
    title: 'No Refunds Tied to Institutional Grades or Viva Attendance',
    detail:
      'BUILD WITH HARI delivers verified software, documentation, PPTs, Viva Defence guides, and a 1-on-1 handover session, not guaranteed university marks. Refunds cannot be claimed for college grading subjectivity or if the student skips the 1-on-1 walkthrough and fails to prepare.',
  },
  {
    code: 'TNC-07',
    title: 'Zero Tolerance for Code Extraction, Cloning, or Bad-Faith Disputes',
    detail:
      'If repository access logs, screen-capture evidence, or communication records show the student copied, downloaded, or submitted any portion of the project, slides, or documentation before filing a dissatisfaction claim, the refund request is immediately disqualified.',
  },
  {
    code: 'TNC-08',
    title: 'Third-Party APIs, Paid Datasets & Rush Surcharges',
    detail:
      'Any third-party API credits, cloud hosting subscriptions, paid datasets, or Urgent/Express priority scheduling surcharges already allocated to fast-track your slot are non-refundable once work has begun.',
  },
];

export const REFUND_PROCESS_STEPS = [
  'Raise a written notice on WhatsApp (+91 75102 55646) or harinandhan972@gmail.com with your Reference ID (e.g. BWH-2026-XXXX) within 24 hours of the live demonstration and BEFORE final file handover.',
  'Attach concrete technical proof comparing the locked pre-kickoff scope against the specific defect or missing functionality.',
  'Allow up to 2 targeted revision cycles (within 48 hours) for Hari to resolve any verified defect.',
  'If a verified core-scope defect remains unresolved after revision, a 100% refund of the project fee is processed to your original UPI / bank account within 3-5 business days, and all pre-release demo access is revoked.',
];
