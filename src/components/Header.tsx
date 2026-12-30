import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/instituteData';

interface HeaderProps {
  currentView: 'home' | 'directory' | 'detail';
  onNavigateHome: (sectionId?: string) => void;
  onOpenDirectory: () => void;
  onOpenEnquiry: () => void;
}

export function Header({
  currentView,
  onNavigateHome,
  onOpenDirectory,
  onOpenEnquiry,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <>
      {/* Slim Non-Sticky Top Location & Admissions Utility Strip */}
      <div className="hidden sm:block bg-[#0B2A4A] text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#76BD43]" aria-hidden="true" />
              <span>WTC Learning Park | Hilite City | Calicut</span>
            </span>
            <span className="text-slate-500" aria-hidden="true">|</span>
            <span className="font-semibold text-[#A3E635]">Admissions 2027</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+917377558855"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#76BD43]" aria-hidden="true" />
              <span>+91 73775 58855</span>
            </a>
            <span className="text-slate-500" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky 3-Zone Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Official Yenepoya Brand Mark */}
          <button
            type="button"
            onClick={() => handleNav()}
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB] rounded-md cursor-pointer"
            aria-label="Yenepoya Institute of Emerging Technologies and Management Home"
          >
            <img
              src={MEDIA_ASSETS.logo}
              alt="Yenepoya Institute of Emerging Technologies & Management"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700"
            aria-label="Primary Navigation"
          >
            <button
              type="button"
              onClick={() => handleNav()}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#0B2A4A] border-[#5CA618] font-semibold'
                  : 'border-transparent hover:text-[#0B2A4A] hover:border-[#5CA618]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="py-1 border-b-2 border-transparent hover:text-[#0B2A4A] hover:border-[#5CA618] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDirectory();
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentView !== 'home'
                  ? 'text-[#0B2A4A] border-[#5CA618] font-semibold'
                  : 'border-transparent hover:text-[#0B2A4A] hover:border-[#5CA618]'
              }`}
            >
              Programmes
            </button>
            <button
              type="button"
              onClick={() => handleNav('partners')}
              className="py-1 border-b-2 border-transparent hover:text-[#0B2A4A] hover:border-[#5CA618] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Industry Partners
            </button>
            <button
              type="button"
              onClick={() => handleNav('campus')}
              className="py-1 border-b-2 border-transparent hover:text-[#0B2A4A] hover:border-[#5CA618] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Campus Life
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5">
            <button
              type="button"
              onClick={() => handleNav()}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDirectory();
              }}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              Programmes
            </button>
            <button
              type="button"
              onClick={() => handleNav('partners')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              Industry Partners
            </button>
            <button
              type="button"
              onClick={() => handleNav('campus')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              Campus Life
            </button>
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
