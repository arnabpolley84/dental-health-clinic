import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CLINIC_INFO, NAV_LINKS} from '../data/clinicData';
import {TypedText} from './TypedText';

interface NavbarProps {
  onBookAppointment: () => void;
}

export function Navbar({onBookAppointment}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-2.5 text-slate-900 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 rounded-sm"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-7 h-7 text-teal-700 shrink-0"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="#F0FDFA" />
            <path
              d="M11.2 9.5C8.8 9.5 7.2 11.7 7.5 14.6C7.8 17.3 9.3 20 10.4 23.6C10.8 25 11.9 25.4 12.7 24.1L14.3 21.1C15 19.8 17 19.8 17.7 21.1L19.3 24.1C20.1 25.4 21.2 25 21.6 23.6C22.7 20 24.2 17.3 24.5 14.6C24.8 11.7 23.2 9.5 20.8 9.5C18.9 9.5 17.6 10.6 16 10.6C14.4 10.6 13.1 9.5 11.2 9.5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0">
            <TypedText text={CLINIC_INFO.name} immediate inline speed={20} />
          </span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="whitespace-nowrap shrink-0 py-1 text-slate-700 hover:text-teal-800 border-b-2 border-transparent hover:border-teal-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
            >
              <TypedText text={item.label} immediate inline delay={idx * 45} speed={18} />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Responsive Hamburger Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookAppointment();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <TypedText text="Book Appointment" immediate inline delay={220} speed={18} />
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-teal-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Tablet & Mobile Menu */}
      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-4 shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="mb-3 pb-3 border-b border-slate-100 flex items-center justify-between">
            <span className="font-bengali text-sm font-medium text-teal-800 whitespace-nowrap">
              <TypedText text={CLINIC_INFO.bengaliName} immediate inline />
            </span>
            <span className="text-xs text-slate-500 whitespace-nowrap">
              <TypedText text={`Opens ${CLINIC_INFO.openingTime}`} immediate inline />
            </span>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-800 transition-colors whitespace-nowrap"
              >
                <TypedText text={item.label} immediate inline speed={14} />
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookAppointment();
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <TypedText text="Book Appointment" immediate inline speed={16} />
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
