import { ArrowRight, Info, Target } from 'lucide-react';
import { PARTNERS } from '../data/instituteData';

interface PartnershipDiagramSectionProps {
  onSelectPartner: (partnerId: string) => void;
}

export function PartnershipDiagramSection({ onSelectPartner }: PartnershipDiagramSectionProps) {
  return (
    <section id="partners" className="bg-white py-8 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-b from-[#EAF5FC] via-[#F2F9FB] to-[#F2FAEC] border border-slate-200/80 px-6 py-10 sm:px-10 sm:py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              A strong institution. Specialist learning partners.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Yenepoya (Deemed to be University) is the institute and academic home for these programmes. We collaborate with specialist programme partners who bring domain expertise, industry-relevant content and practical learning support for specific courses.
            </p>
          </div>

          {/* 3-Stage Institutional Flow Diagram */}
          <div className="mt-9 flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4">
            {/* Stage 1: Yenepoya Institute */}
            <div className="w-full lg:w-auto min-w-[200px] bg-[#E8F5DF] border border-[#CDE6BA] rounded-2xl px-5 py-4 flex items-center justify-center gap-3 shadow-xs">
              {/* Crisp Stylized Yenepoya Y Mark */}
              <svg
                viewBox="0 0 36 36"
                className="w-9 h-9 shrink-0"
                aria-hidden="true"
              >
                <path d="M4 5 L12 5 L18 24 L11 29 Z" fill="#00A8E8" />
                <path d="M18 17 L26 17 L21 33 L13 33 Z" fill="#76BD43" />
                <rect x="22" y="9" width="7" height="4.5" rx="1" fill="#76BD43" transform="skewX(-16)" />
                <rect x="25" y="3" width="6" height="4" rx="1" fill="#76BD43" transform="skewX(-16)" />
              </svg>
              <div className="text-left">
                <div className="font-display text-sm sm:text-base font-bold text-[#0B2A4A] leading-tight">
                  Yenepoya
                </div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0B2A4A] leading-tight">
                  Institute
                </div>
              </div>
            </div>

            <ArrowRight
              className="w-5 h-5 text-slate-400 rotate-90 lg:rotate-0 shrink-0"
              aria-hidden="true"
            />

            {/* Stage 2: Specialist Programme Partners */}
            <div className="w-full lg:w-auto bg-[#DCF0FB] border border-[#BAE0F5] rounded-2xl px-5 py-4 shadow-xs">
              <p className="text-center text-xs font-bold text-[#0B2A4A] mb-3">
                Specialist Programme Partners
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PARTNERS.map((partner) => (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => onSelectPartner(partner.id)}
                    className="px-3.5 py-2 bg-white hover:bg-[#0B2A4A] text-[#0B2A4A] hover:text-white border border-slate-200 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
                  >
                    {partner.name}
                  </button>
                ))}
              </div>
            </div>

            <ArrowRight
              className="w-5 h-5 text-slate-400 rotate-90 lg:rotate-0 shrink-0"
              aria-hidden="true"
            />

            {/* Stage 3: Career-Focused Learning */}
            <div className="w-full lg:w-auto min-w-[200px] bg-[#E8F5DF] border border-[#CDE6BA] rounded-2xl px-5 py-4 flex items-center justify-center gap-3 shadow-xs">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-[#5CA618]" aria-hidden="true" />
              </div>
              <div className="text-left">
                <div className="font-display text-sm sm:text-base font-bold text-[#0B2A4A] leading-tight">
                  Career-focused
                </div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0B2A4A] leading-tight">
                  Learning
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-slate-600">
            <Info className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <span>
              Programme partners vary by course. Detailed partner and programme information is available on each programme page.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
