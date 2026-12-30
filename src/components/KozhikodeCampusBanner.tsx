import { ArrowRight, MapPin } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/instituteData';

interface KozhikodeCampusBannerProps {
  onDiscoverInstitute: () => void;
}

export function KozhikodeCampusBanner({ onDiscoverInstitute }: KozhikodeCampusBannerProps) {
  return (
    <section id="campus" className="bg-white py-8 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 6 Cols: Kozhikode Campus Students Photo */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[300px]">
            <img
              src={MEDIA_ASSETS.campusKozhikode}
              alt="Students walking across the palm-lined Calicut campus"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-white"
              aria-hidden="true"
            />
          </div>

          {/* Right 6 Cols: Campus Story & CTA */}
          <div className="lg:col-span-6 relative p-7 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
            {/* Subtle Bottom-Right Brand Swooshes echoing concept */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 120"
              className="absolute right-0 bottom-0 w-40 h-28 opacity-25 pointer-events-none"
            >
              <path d="M180 120 L60 120 C110 105 140 65 180 20 Z" fill="#00A8E8" />
              <path d="M180 120 L100 120 C135 90 155 60 180 55 Z" fill="#76BD43" />
            </svg>

            <div className="relative max-w-md">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Learn in Calicut. Build a Career Anywhere.
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Be part of a focused learning environment in Calicut, with industry-relevant programmes, expert guidance and a vibrant student community.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B2A4A]">
                <MapPin className="w-4 h-4 text-[#5CA618] shrink-0" aria-hidden="true" />
                <span>WTC Learning Park | Hilite City | Calicut</span>
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onDiscoverInstitute}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
                >
                  <span>Discover the Institute</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
