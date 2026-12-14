export type AppRoute =
  | '/'
  | '/claim-999'
  | '/custom-pricing'
  | '/checkout'
  | '/work'
  | '/about'
  | '/refund-policy';

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/claim-999',
  '/custom-pricing',
  '/checkout',
  '/work',
  '/about',
  '/refund-policy',
]);

export function parseRoute(pathname: string, hash = ''): AppRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(cleanPath as AppRoute)) {
    return cleanPath as AppRoute;
  }

  // Backward-compatible hash redirects for legacy anchor links
  const lowerHash = (hash || '').toLowerCase();
  if (lowerHash === '#student-offer') return '/claim-999';
  if (lowerHash === '#custom-pricing' || lowerHash === '#pricing') return '/custom-pricing';
  if (lowerHash === '#custom-request') return '/checkout';
  if (lowerHash === '#work' || lowerHash === '#services') return '/work';
  if (lowerHash === '#refund' || lowerHash === '#refund-policy') return '/refund-policy';
  if (lowerHash === '#about' || lowerHash === '#process' || lowerHash === '#academic-integrity') {
    return '/about';
  }

  return '/';
}

export function getRouteMeta(route: AppRoute): { title: string; label: string } {
  switch (route) {
    case '/claim-999':
      return {
        label: '₹999 Student Offer',
        title: 'Claim ₹999 Student Project Bundle | Build With Hari',
      };
    case '/custom-pricing':
      return {
        label: 'Custom Pricing',
        title: 'Custom Project Build & Variable-Rate Calculator | Build With Hari',
      };
    case '/checkout':
      return {
        label: 'Checkout',
        title: 'Project Cart & Requirements Checkout | Build With Hari',
      };
    case '/work':
      return {
        label: 'Work & Services',
        title: 'Selected Work & Engineering Services | Build With Hari',
      };
    case '/about':
      return {
        label: 'About & Process',
        title: 'About Hari Nandan K., Engineering Standards & FAQs | Build With Hari',
      };
    case '/refund-policy':
      return {
        label: '100% Refund Policy',
        title: '100% Satisfaction Refund Guarantee & Terms | Build With Hari',
      };
    default:
      return {
        label: 'Home',
        title: 'Build With Hari : Student Project Offer | ₹999 Complete Bundle & Custom Software',
      };
  }
}
