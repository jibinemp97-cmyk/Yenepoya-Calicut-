import { Mail } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/instituteData';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenDirectory: () => void;
  onOpenEnquiry: () => void;
}

export function Footer({ onNavigateHome, onOpenDirectory, onOpenEnquiry }: FooterProps) {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-200">
          {/* Logo Column */}
          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="inline-flex items-center focus:outline-none cursor-pointer"
              aria-label="Yenepoya Calicut Home"
            >
              <img
                src={MEDIA_ASSETS.logo}
                alt="Yenepoya Institute of Emerging Technologies & Management"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain"
              />
            </button>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold text-[#0B2A4A] uppercase tracking-wider mb-3">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <button
                type="button"
                onClick={() => onNavigateHome()}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('about')}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={onOpenDirectory}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                Programmes
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('partners')}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                Industry Partners
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome('campus')}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                Campus Life
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="text-left text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Get in Touch */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold text-[#0B2A4A] uppercase tracking-wider mb-3">
              Get in Touch
            </h3>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="flex items-start gap-2.5 text-left text-sm text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#0B2A4A] mt-0.5 shrink-0" aria-hidden="true" />
              <span>Have a question or need guidance? Get in touch with our admissions team.</span>
            </button>
          </div>

          {/* Calicut Campus Address & Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-bold text-[#0B2A4A] uppercase tracking-wider mb-3">
              Campus
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              WTC Learning Park | Hilite City | Calicut
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Admissions 2027 Desk
            </p>
            <a
              href="tel:+917377558855"
              className="mt-2 inline-block text-xs font-semibold text-[#0B2A4A] hover:text-[#0099DB] tabular-nums transition-colors"
            >
              +91 73775 58855
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © 2027 Yenepoya Institute of Emerging Technologies &amp; Management, Calicut.
          </p>
          <p>Detailed course pages and fee schedules are available inside Programmes.</p>
        </div>
      </div>
    </footer>
  );
}
