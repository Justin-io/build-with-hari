import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AppRoute } from '../utils/router';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: Array<{ label: string; route: AppRoute }> = [
    { label: 'Home', route: '/' },
    { label: '₹999 Offer', route: '/claim-999' },
    { label: 'Custom Pricing', route: '/custom-pricing' },
    { label: 'Work', route: '/work' },
    { label: 'About', route: '/about' },
  ];

  const handleLinkClick = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled || currentRoute !== '/'
          ? 'bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E4E4E7]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="text-base font-bold tracking-tight text-[#171717] hover:text-[#4778F5] transition-colors whitespace-nowrap shrink-0"
        >
          BUILD WITH HARI
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.route)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-[#4778F5] ${
                  isActive
                    ? 'text-[#171717] font-semibold border-b-2 border-[#4778F5]'
                    : 'text-[#52525B] hover:text-[#171717]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/claim-999')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#4778F5] hover:bg-[#3360D4] rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4778F5]"
          >
            <span>Claim ₹999 Bundle</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 text-[#171717] hover:text-[#4778F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4778F5] rounded-lg"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-[#E4E4E7] px-6 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  className={`py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#F5F5F7] text-[#171717] font-semibold'
                      : 'text-[#52525B] hover:text-[#171717]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#E4E4E7]">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigate('/claim-999');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#4778F5] hover:bg-[#3360D4] rounded-xl transition-colors"
              >
                <span>Claim ₹999 Bundle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
