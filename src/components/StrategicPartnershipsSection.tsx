import { PARTNERS, type PartnerInfo } from '../data/instituteData';
import { PartnerLogoMark } from './PartnerLogoMark';

interface StrategicPartnershipsSectionProps {
  onReadMorePartner: (partner: PartnerInfo) => void;
}

export function StrategicPartnershipsSection({
  onReadMorePartner,
}: StrategicPartnershipsSectionProps) {
  return (
    <section
      id="strategic-partnerships"
      className="bg-[#5AA5D8] py-14 lg:py-16"
      aria-labelledby="strategic-partnerships-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          id="strategic-partnerships-heading"
          className="text-center font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1E33]"
        >
          Strategic Partnerships
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PARTNERS.map((partner) => (
            <button
              key={partner.id}
              type="button"
              onClick={() => onReadMorePartner(partner)}
              className="text-left bg-white rounded-2xl p-6 shadow-[0_12px_32px_rgba(11,30,51,0.12)] hover:-translate-y-1 transition-transform duration-200 flex flex-col justify-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2A4A]"
            >
              <div className="h-24 w-full flex items-center justify-center mb-5">
                <PartnerLogoMark partnerId={partner.id} />
              </div>

              <h3 className="w-full text-center font-display text-lg font-bold text-[#0B1E33]">
                {partner.name}
              </h3>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {partner.roleSummary}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
