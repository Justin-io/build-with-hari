/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SeoConfig {
  brandName: string;
  alternateBrandNames: string[];
  founderName: string;
  founderRole: string;
  tagline: string;
  description: string;
  metaTitle: string;
  ogTitle: string;
  ogDescription: string;
  ogImagePath: string;
  ogImageWidth: number;
  ogImageHeight: number;
  studentOffer: {
    priceINR: number;
    slotsLimit: number;
    headline: string;
    deliverables: string[];
  };
  email: string;
  location: {
    region: string;
    city: string;
    country: string;
    areaServed: string[];
  };
  profiles: {
    portfolio: string;
    github: string;
    linkedin: string;
  };
  verifiedRepositories: Array<{
    name: string;
    fullName: string;
    url: string;
    description: string;
    category: string;
    technologies: string[];
  }>;
  baseUrl: string;
}

export const SEO_DATA: SeoConfig = {
  brandName: 'BUILD WITH HARI',
  alternateBrandNames: [
    'BuildWithHari',
    'Build By Hari',
    'Build With Hari : Student Project Offer',
    'BuildWithHari Studio',
  ],
  founderName: 'Hari Nandan K.',
  founderRole: 'Independent Software Engineer & Founder',
  tagline: 'Your idea. Built properly.',
  description:
    'First 25 students get a complete project, PPT, report and documentation for ₹999, or configure custom Python, web, data science & AI builds with Hari Nandan K.',
  metaTitle: 'Build With Hari : Student Project Offer | ₹999 Complete Bundle & Custom Software',
  ogTitle: 'Build With Hari : Student Project Offer',
  ogDescription:
    'First 25 students get a complete project, PPT, report and documentation for just ₹999.',
  ogImagePath: '/assets/aistudio/file_00000000767482118d1987ce2face695_bf40fb63.png',
  ogImageWidth: 1448,
  ogImageHeight: 1086,
  studentOffer: {
    priceINR: 999,
    slotsLimit: 25,
    headline: 'First 25 Students: Complete Project Bundle for ₹999',
    deliverables: [
      'Complete Working Project',
      '8-10 Slide Project Presentation (PPT)',
      'Formatted Academic Project Report',
      'Full Technical Documentation & Setup Guide',
    ],
  },
  email: 'harinandhan972@gmail.com',
  location: {
    region: 'Kerala',
    city: 'Kozhikode',
    country: 'IN',
    areaServed: ['India', 'Kerala', 'United States', 'United Kingdom', 'Worldwide'],
  },
  profiles: {
    portfolio: 'https://justinalexia.vercel.app/',
    github: 'https://github.com/Justin-io',
    linkedin: 'https://www.linkedin.com/in/justinalexia/',
  },
  verifiedRepositories: [
    {
      name: 'V.O.I.D.E',
      fullName: 'Justin-io/V.O.I.D.E',
      url: 'https://github.com/Justin-io/V.O.I.D.E',
      description:
        'Autonomous Industrial Intelligence System for telemetry anomaly detection, equipment health monitoring, and Mahalanobis contextual analysis. Best AI/ML Solution at YUKTHI 2026.',
      category: 'Industrial AI & Machine Learning',
      technologies: ['Python', 'Multivariate Statistics', 'Mahalanobis Analysis', 'Flutter'],
    },
    {
      name: 'Autonomous AI Data Scientist',
      fullName: 'Justin-io/autonomous-ai-data-scientist',
      url: 'https://github.com/Justin-io/autonomous-ai-data-scientist',
      description:
        'Data science automation prototype with 21 orchestration states, 10+ analytical modules, 46 automated tests, SQL validation, hypothesis testing, and causal analysis.',
      category: 'Data Science & Machine Learning',
      technologies: ['Python', 'SQL Validation', 'Hypothesis Testing', 'Causal Analysis'],
    },
    {
      name: 'Six-Architecture RAG Evaluation Platform',
      fullName: 'Justin-io/rag-eval-platform',
      url: 'https://github.com/Justin-io/rag-eval-platform',
      description:
        'Comparative retrieval and answer-quality evaluation across Naive, Hybrid, Reranked, Query-Rewrite, GraphRAG, and Agentic RAG with grounding, latency, cost, and security analysis.',
      category: 'Artificial Intelligence & LLMs',
      technologies: ['Naive RAG', 'Hybrid RAG', 'GraphRAG', 'Agentic RAG'],
    },
  ],
  baseUrl: 'https://build-with-hari.vercel.app',
};

/**
 * Resolves the canonical URL using environment or fallback
 */
export function getCanonicalUrl(path = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (typeof window !== 'undefined' && window.location.origin) {
    return `${window.location.origin}${cleanPath === '/' ? '' : cleanPath}`;
  }
  return `${SEO_DATA.baseUrl}${cleanPath === '/' ? '' : cleanPath}`;
}

/**
 * Generates the unified Schema.org JSON-LD graph uniting Brand, Founder, ₹999 Student Offer,
 * Interactive Pricing WebApplication, Services, HowTo, Breadcrumbs, and FAQs.
 */
export function generateSchemaGraph(baseUrl = SEO_DATA.baseUrl): Record<string, unknown> {
  const orgId = `${baseUrl}/#organization`;
  const personId = `${baseUrl}/#hari`;
  const websiteId = `${baseUrl}/#website`;
  const offerId = `${baseUrl}/#offer-student-bundle-999`;
  const ogImageUrl = `${baseUrl}${SEO_DATA.ogImagePath}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: baseUrl,
        name: SEO_DATA.brandName,
        alternateName: SEO_DATA.alternateBrandNames,
        description: SEO_DATA.description,
        publisher: { '@id': orgId },
        inLanguage: 'en-IN',
      },
      {
        '@type': ['ProfessionalService', 'Organization'],
        '@id': orgId,
        name: SEO_DATA.brandName,
        alternateName: SEO_DATA.alternateBrandNames,
        url: baseUrl,
        logo: `${baseUrl}/favicon.svg`,
        image: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: SEO_DATA.ogImageWidth,
          height: SEO_DATA.ogImageHeight,
        },
        description: SEO_DATA.description,
        founder: { '@id': personId },
        email: SEO_DATA.email,
        priceRange: '₹10 - ₹4,999+',
        address: {
          '@type': 'PostalAddress',
          addressRegion: SEO_DATA.location.region,
          addressLocality: SEO_DATA.location.city,
          addressCountry: SEO_DATA.location.country,
        },
        areaServed: SEO_DATA.location.areaServed.map((area) => ({
          '@type': 'AdministrativeArea',
          name: area,
        })),
        knowsAbout: [
          'Student Engineering Projects',
          'Full-Stack Web Development',
          'Python Automation',
          'Exploratory Data Analysis',
          'Machine Learning Systems',
          'Retrieval-Augmented Generation',
          'Academic Code Architecture',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'BUILD WITH HARI Student Bundle & Custom Variable-Rate Catalog',
          itemListElement: [
            { '@id': offerId },
            { '@id': `${baseUrl}/#service-web` },
            { '@id': `${baseUrl}/#service-python` },
            { '@id': `${baseUrl}/#service-datascience` },
            { '@id': `${baseUrl}/#service-ai` },
          ],
        },
        sameAs: [
          SEO_DATA.profiles.portfolio,
          SEO_DATA.profiles.github,
          SEO_DATA.profiles.linkedin,
        ],
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SEO_DATA.founderName,
        jobTitle: SEO_DATA.founderRole,
        worksFor: { '@id': orgId },
        url: SEO_DATA.profiles.portfolio,
        sameAs: [
          SEO_DATA.profiles.portfolio,
          SEO_DATA.profiles.github,
          SEO_DATA.profiles.linkedin,
        ],
        knowsAbout: [
          'Software Engineering',
          'React & TypeScript',
          'Python Development',
          'Data Science',
          'Machine Learning & AI',
        ],
      },
      {
        '@type': 'Product',
        '@id': offerId,
        name: `${SEO_DATA.ogTitle}: Complete Project Bundle (First ${SEO_DATA.studentOffer.slotsLimit} Students)`,
        description: SEO_DATA.ogDescription,
        image: ogImageUrl,
        brand: { '@id': orgId },
        category: 'Student Software Development Bundle',
        offers: {
          '@type': 'Offer',
          url: `${baseUrl}/#student-offer`,
          price: String(SEO_DATA.studentOffer.priceINR),
          priceCurrency: 'INR',
          availability: 'https://schema.org/LimitedAvailability',
          eligibleQuantity: {
            '@type': 'QuantitativeValue',
            value: SEO_DATA.studentOffer.slotsLimit,
            unitText: 'students',
          },
          seller: { '@id': orgId },
          description: SEO_DATA.ogDescription,
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${baseUrl}/#app-estimator`,
        name: 'BUILD WITH HARI Variable-Rate Calculator & Groq OCR Syllabus Estimator',
        url: `${baseUrl}/#custom-pricing`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        provider: { '@id': orgId },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#service-web`,
        name: 'Web & Applications Development',
        serviceType: 'Custom Web Application Development',
        provider: { '@id': orgId },
        description:
          'Responsive React and TypeScript applications, admin dashboards, student portals, and full-stack projects.',
        offers: {
          '@type': 'Offer',
          price: '699',
          priceCurrency: 'INR',
          description: 'Starting base scope for student web applications with clean source code.',
        },
      },
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#service-python`,
        name: 'Python & Automation Engineering',
        serviceType: 'Python Scripting and Data Pipelines',
        provider: { '@id': orgId },
        description:
          'Custom automation utilities, web scrapers, data format converters, and modular command-line applications.',
        offers: {
          '@type': 'Offer',
          price: '599',
          priceCurrency: 'INR',
          description: 'Starting base price for Python utilities and automation scripts.',
        },
      },
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#service-datascience`,
        name: 'Data Science & Statistical Analytics',
        serviceType: 'Data Analysis and Visual Insights',
        provider: { '@id': orgId },
        description:
          'Exploratory data analysis (EDA), hypothesis testing, dataset cleaning, and publication-ready charts in Jupyter notebooks.',
        offers: {
          '@type': 'Offer',
          price: '999',
          priceCurrency: 'INR',
          description: 'Starting base price for structured data science notebooks and charts.',
        },
      },
      {
        '@type': 'Service',
        '@id': `${baseUrl}/#service-ai`,
        name: 'AI & Intelligent Systems Development',
        serviceType: 'Machine Learning and RAG Architecture',
        provider: { '@id': orgId },
        description:
          'Custom machine learning models, benchmark evaluation, classification pipelines, and vector RAG applications.',
        offers: {
          '@type': 'Offer',
          price: '1299',
          priceCurrency: 'INR',
          description: 'Starting base price for machine learning and AI system implementations.',
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${baseUrl}/#how-it-works`,
        name: 'How to Build Your Student Project with BUILD WITH HARI',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Select ₹999 Student Bundle or Custom Variable Build',
            text: 'Claim a ₹999 First 25 Students bundle slot, configure custom variable rates, or upload your syllabus for server-side OCR + Groq AI scoping.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Direct 1-on-1 Scope Confirmation',
            text: 'Hari Nandan K. reviews your college rubric and confirms deliverables and timeline.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Build, Verify & Refine',
            text: 'Clean modular engineering with screen-recorded walkthroughs and revision checks.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Complete Delivery & Viva Readiness',
            text: 'Receive complete source code, PPT slides, formatted report, documentation, and local setup instructions.',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${baseUrl}/#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: '₹999 Student Offer', item: `${baseUrl}/#student-offer` },
          { '@type': 'ListItem', position: 3, name: 'Custom Pricing', item: `${baseUrl}/#custom-pricing` },
          { '@type': 'ListItem', position: 4, name: 'Selected Work', item: `${baseUrl}/#work` },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is included in the ₹999 First 25 Students Project Offer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The first 25 students get a complete working software project, an 8-10 slide PPT presentation, a formatted academic project report, and full technical documentation with setup steps for a flat ₹999.',
            },
          },
          {
            '@type': 'Question',
            name: 'When should I choose the Custom Project Build with Variable Rates?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Choose the Custom Project Build when your syllabus needs advanced multi-service architecture, deep learning or RAG systems, multi-page web portals with auth/database schemas, express turnaround, or individual micro add-ons starting from ₹10.',
            },
          },
          {
            '@type': 'Question',
            name: 'Who actually writes the code for my project?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Hari Nandan K. personally develops every agreed project. There are no outsourced freelancers, third-party contractors, or unverified copy-pastes. You communicate directly 1-on-1 with the software engineer.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I get the full source code and rights?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, 100%. You receive the complete repository with all code files, assets, and configurations. You are free to run, modify, fork, or present the code for your academic submission.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does BUILD WITH HARI handle academic integrity?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'BUILD WITH HARI operates as an authentic engineering studio providing custom development, mentoring, and code tutoring. Students are provided with fully transparent code and documentation to ensure deep understanding, rather than exam evasion or ghostwriting.',
            },
          },
        ],
      },
    ],
  };
}
