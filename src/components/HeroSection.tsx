import { ArrowDown, BookOpen, Briefcase, Handshake, MapPin } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/instituteData';

interface HeroSectionProps {
  onExploreProgrammes: () => void;
  onGetGuidance: () => void;
}

export function HeroSection({ onExploreProgrammes, onGetGuidance }: HeroSectionProps) {
  const highlights = [
    { icon: BookOpen, label: 'Yenepoya legacy' },
    { icon: Handshake, label: 'Industry-connected learning' },
    { icon: Briefcase, label: 'Career-focused programmes' },
    { icon: MapPin, label: 'Learning in Calicut' },
  ];

  return (
    <section className="relative bg-white pb-10">
      {/* Main Photographic Hero Canvas */}
      <div className="relative overflow-hidden bg-white">
        {/* Full-Width Campus Photography Visible From Left Edge */}
        <div className="absolute inset-0">
          <img
            src={MEDIA_ASSETS.heroCampus}
            alt="Joyful Malayali students walking across the sunlit Yenepoya Calicut campus"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[85%_28%] lg:object-[50%_28%]"
          />
          {/* Smooth scrim over left text zone only (0% to 54%), leaving all 4 students on the right 100% vivid */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-white/35 lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.80)_28%,rgba(255,255,255,0.34)_44%,transparent_54%)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="max-w-md xl:max-w-lg">
            <p className="inline-block px-3 py-1 bg-[#E8F5DF] text-[#2F6107] text-xs font-bold tracking-wider uppercase rounded-md">
              Admission Open 2027
            </p>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-[#0B2A4A] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3.05rem)', textWrap: 'balance' }}
            >
              A Better Education.
              <br />
              A Better Placement.
              <br />
              A Bigger Future.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-800 leading-relaxed max-w-md font-medium">
              Industry-aligned programmes, expert learning partners and placement opportunities to help you build a successful career - with the trusted Yenepoya name, now in Calicut.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProgrammes}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
              >
                <span>Explore Programmes</span>
                <span
                  className="w-5 h-5 rounded-full border border-white/90 inline-flex items-center justify-center"
                  aria-hidden="true"
                >
                  <ArrowDown className="w-3 h-3" />
                </span>
              </button>

              <button
                type="button"
                onClick={onGetGuidance}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B2A4A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
              >
                Get Admission Guidance
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Column Institutional Trust Strip */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 -mt-10 z-10">
        <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(11,42,74,0.08)] border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="px-6 py-5 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EEF8E8] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#5CA618]" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-semibold text-[#0B2A4A] leading-snug">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
