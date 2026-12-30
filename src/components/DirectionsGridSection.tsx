import {
  BarChart3,
  Bot,
  Briefcase,
  Calculator,
  Cpu,
  LineChart,
  Megaphone,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { PROGRAMMES } from '../data/instituteData';

interface DirectionsGridSectionProps {
  onSelectProgramme: (slug: string) => void;
}

const PROGRAMME_ICONS: Record<string, typeof BarChart3> = {
  'bcom-acca': BarChart3,
  'bcom-cma': Briefcase,
  cat: Calculator,
  'cyber-security': ShieldCheck,
  'data-analytics': LineChart,
  'it-infrastructure-management': Server,
  'diploma-applied-ai-agent-engineering': Cpu,
  'diploma-ai-automation-business': Bot,
  'diploma-ai-powered-growth-marketing': Megaphone,
};

export function DirectionsGridSection({
  onSelectProgramme,
}: DirectionsGridSectionProps) {
  return (
    <section id="directions" className="bg-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
            style={{ textWrap: 'balance' }}
          >
            Find the Programme That Fits Your Future.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Career-focused programmes across commerce, technology, digital marketing and AI.
            <br className="hidden sm:block" />{' '}
            Find the programme that matches your interests and take the next step towards a successful future.
          </p>
        </div>

        {/* 3x3 Photographic Programme Cards */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMMES.map((programme, index) => {
            const Icon = PROGRAMME_ICONS[programme.slug] ?? BarChart3;
            const isGreen = index % 2 === 0;

            return (
              <button
                key={programme.slug}
                type="button"
                onClick={() => onSelectProgramme(programme.slug)}
                className="group relative rounded-2xl overflow-hidden text-left aspect-[4/3.6] bg-slate-200 shadow-sm hover:shadow-lg transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
              >
                <img
                  src={programme.imageSrc}
                  alt={programme.imageAlt}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />

                {/* Measured High-Contrast Green/Blue Scrim */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isGreen
                      ? 'from-[#265606]/95 via-[#4A8D14]/65 to-transparent'
                      : 'from-[#063E62]/95 via-[#007BB6]/65 to-transparent'
                  }`}
                  aria-hidden="true"
                />

                {/* Bottom-Right Corner Triangle Motif */}
                <div
                  className={`absolute bottom-0 right-0 w-8 h-8 opacity-95 ${
                    isGreen ? 'bg-[#76BD43]' : 'bg-[#00A8E8]'
                  }`}
                  style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
                  aria-hidden="true"
                />

                <div className="relative h-full p-5 sm:p-6 flex flex-col justify-end">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs mb-3.5">
                    <Icon
                      className={`w-5 h-5 ${isGreen ? 'text-[#5CA618]' : 'text-[#0099DB]'}`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug pr-4">
                    {programme.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/90 font-medium">
                    {programme.partnerName}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
