import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_WHATSAPP_NUMBER,
  buildClaimBundleWhatsAppMessage,
  buildClaimBundleWhatsAppUrl,
  buildCustomOrderWhatsAppUrl,
} from './whatsapp';
import { parseRoute, getRouteMeta } from './router';
import { calculateEstimate, ProjectConfig, STUDENT_BUNDLE_OFFER, PROJECT_TYPES, DELIVERY_OPTIONS } from './pricing';
import { WHY_HARI_PILLARS, REFUND_ELIGIBLE_CONDITIONS, REFUND_NON_ELIGIBLE_ANTI_ABUSE_CONDITIONS, REFUND_PROCESS_STEPS } from './refundPolicy';
import { FOUNDER_IDENTITY, HEADLINE_METRICS_2026, ACHIEVEMENT_CATEGORIES } from './founderProfile';
import { SEO_DATA } from './seoConfig';

describe('WhatsApp dynamic chat redirection builder', () => {
  it('uses studio WhatsApp number 917510255646', () => {
    assert.equal(STUDIO_WHATSAPP_NUMBER, '917510255646');
  });

  it('builds a dynamic ₹999 bundle WhatsApp URL containing all student form fields', () => {
    const url = buildClaimBundleWhatsAppUrl({
      fullName: 'Meera Krishnan',
      contactMethod: '+91 9847011223',
      college: 'KTU Engineering College',
      department: 'B.Tech CSE',
      trackLabel: 'Web Application (React / HTML / Flask)',
      projectTitle: 'Campus Placement Analytics Portal',
      academicContext: 'Final Year Capstone Project',
      deadline: '30 April 2026',
      techStack: 'React, Flask, SQLite',
      detailedRequirements: 'Need admin dashboard, student resume upload, placement stats charts, PPT and IEEE report.',
      deliverySpeedLabel: 'Standard Delivery (5-7 business days)',
      totalINR: 999,
      referenceId: 'BWH-2026-1042',
    });

    assert.ok(url.startsWith('https://wa.me/917510255646?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);

    assert.ok(decoded.includes('BWH-2026-1042'));
    assert.ok(decoded.includes('₹999'));
    assert.ok(decoded.includes('Meera Krishnan'));
    assert.ok(decoded.includes('+91 9847011223'));
    assert.ok(decoded.includes('KTU Engineering College'));
    assert.ok(decoded.includes('B.Tech CSE'));
    assert.ok(decoded.includes('Campus Placement Analytics Portal'));
    assert.ok(decoded.includes('30 April 2026'));
    assert.ok(decoded.includes('React, Flask, SQLite'));
    assert.ok(decoded.includes('admin dashboard, student resume upload'));
  });

  it('omits optional fields cleanly when not provided in ₹999 claim message', () => {
    const msg = buildClaimBundleWhatsAppMessage({
      fullName: 'Arjun',
      contactMethod: '9876543210',
      trackLabel: 'Python & Automation',
      projectTitle: 'Automated Invoice Parser',
      academicContext: 'Mini Project',
      deadline: 'Next Monday',
      detailedRequirements: 'Python script to parse PDF invoices into structured Excel files.',
      deliverySpeedLabel: 'Standard Delivery',
      totalINR: 999,
    });

    assert.ok(!msg.includes('College:'));
    assert.ok(!msg.includes('Branch / Dept:'));
    assert.ok(msg.includes('Automated Invoice Parser'));
  });

  it('builds a dynamic custom project WhatsApp URL with itemized pricing targeting 917510255646', () => {
    const cfg: ProjectConfig = {
      projectType: 'web_app',
      complexity: 'intermediate',
      webPagesCount: 3,
      selectedScopeFeatures: ['auth_scope'],
      microAddOns: { micro_viva_5: 2 },
      selectedLargerAddOns: ['larger_ppt'],
      deliverySpeed: 'standard',
    };
    const estimate = calculateEstimate(cfg);

    const url = buildCustomOrderWhatsAppUrl({
      fullName: 'Devika S',
      contactMethod: 'devika@example.com',
      projectTitle: 'Smart Library Portal',
      academicContext: 'Final Year Capstone Project',
      deadline: '15 May',
      detailedRequirements: 'Full stack library tracker with login and book borrow alerts.',
      referenceId: 'BWH-2026-8891',
      attachedConfig: cfg,
      estimateResult: estimate,
    });

    assert.ok(url.startsWith('https://wa.me/917510255646?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('BWH-2026-8891'));
    assert.ok(decoded.includes('Devika S'));
    assert.ok(decoded.includes('Web & Applications (Intermediate)'));
    assert.ok(decoded.includes('2x Five additional viva questions'));
    assert.ok(decoded.includes('PPT up to 8-10 slides'));
  });
});

describe('Dedicated multi-page URL router', () => {
  it('parses all dedicated page paths and trailing slashes', () => {
    assert.equal(parseRoute('/'), '/');
    assert.equal(parseRoute('/claim-999'), '/claim-999');
    assert.equal(parseRoute('/claim-999/'), '/claim-999');
    assert.equal(parseRoute('/custom-pricing'), '/custom-pricing');
    assert.equal(parseRoute('/checkout'), '/checkout');
    assert.equal(parseRoute('/work'), '/work');
    assert.equal(parseRoute('/about'), '/about');
    assert.equal(parseRoute('/refund-policy'), '/refund-policy');
    assert.equal(parseRoute('/refund-policy/'), '/refund-policy');
  });

  it('redirects legacy hash links cleanly to dedicated pages', () => {
    assert.equal(parseRoute('/unknown', '#student-offer'), '/claim-999');
    assert.equal(parseRoute('/unknown', '#pricing'), '/custom-pricing');
    assert.equal(parseRoute('/unknown', '#custom-request'), '/checkout');
    assert.equal(parseRoute('/unknown', '#work'), '/work');
    assert.equal(parseRoute('/unknown', '#about'), '/about');
    assert.equal(parseRoute('/unknown', '#refund-policy'), '/refund-policy');
    assert.equal(parseRoute('/non-existent-path'), '/');
  });

  it('returns distinct page titles for every route', () => {
    const routes = [
      '/',
      '/claim-999',
      '/custom-pricing',
      '/checkout',
      '/work',
      '/about',
      '/refund-policy',
    ] as const;
    const titles = new Set(routes.map((r) => getRouteMeta(r).title));
    assert.equal(titles.size, routes.length);
  });

  it('contains zero em dashes or en dashes across core copy modules', () => {
    const serialized = JSON.stringify({
      STUDENT_BUNDLE_OFFER,
      PROJECT_TYPES,
      DELIVERY_OPTIONS,
      WHY_HARI_PILLARS,
      REFUND_ELIGIBLE_CONDITIONS,
      REFUND_NON_ELIGIBLE_ANTI_ABUSE_CONDITIONS,
      REFUND_PROCESS_STEPS,
      FOUNDER_IDENTITY,
      HEADLINE_METRICS_2026,
      ACHIEVEMENT_CATEGORIES,
      SEO_DATA,
      titles: ['/', '/claim-999', '/custom-pricing', '/checkout', '/work', '/about', '/refund-policy'].map(
        (r) => getRouteMeta(r as Parameters<typeof getRouteMeta>[0]).title
      ),
    });
    assert.equal(serialized.includes('\u2014'), false, 'Found em dash in app copy');
    assert.equal(serialized.includes('\u2013'), false, 'Found en dash in app copy');
  });

  it('registers all 32 founder achievements across 7 categories with 2022-2025 separated', () => {
    assert.equal(HEADLINE_METRICS_2026.length, 4);
    assert.equal(ACHIEVEMENT_CATEGORIES.length, 7);
    const totalItems = ACHIEVEMENT_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);
    assert.equal(totalItems, 32);
    const earlier = ACHIEVEMENT_CATEGORIES.find((c) => c.id === 'earlier');
    assert.ok(earlier);
    assert.equal(earlier.items.length, 6);
  });
});
