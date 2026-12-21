import { PARTNERS, type PartnerInfo } from '../data/instituteData';

interface StrategicPartnershipsSectionProps {
  onReadMorePartner: (partner: PartnerInfo) => void;
}

function PartnerLogoMark({ partnerId }: { partnerId: string }) {
  switch (partnerId) {
    case 'acca-team':
      return (
        <div className="flex flex-col items-center justify-center gap-2" aria-hidden="true">
          <div className="w-16 h-16 rounded-lg bg-[#D71920] flex items-center justify-center shadow-xs">
            <span className="font-display font-extrabold text-white text-lg tracking-tight">
              ACCA
            </span>
          </div>
          <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
            Global Finance
          </span>
        </div>
      );

    case 'ica':
      return (
        <div className="flex flex-col items-center justify-center gap-2" aria-hidden="true">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="w-11 h-11">
              <rect x="2" y="2" width="36" height="36" rx="8" fill="#0B2A4A" />
              <path d="M11 27 V13 H14.5 V27 H11 Z" fill="#FFFFFF" />
              <path
                d="M25.5 24.2 C23.9 25.7 21.3 25.5 20.1 23.8 C18.9 22.1 19.1 18.2 20.6 16.5 C21.9 15 24.3 14.9 25.7 16.1 L27.6 13.9 C25.1 11.7 20.8 11.9 18.3 14.7 C15.7 17.6 15.6 22.6 18 25.6 C20.4 28.5 24.9 28.8 27.6 26.3 Z"
                fill="#76BD43"
              />
            </svg>
            <span className="font-display font-extrabold text-2xl tracking-tight text-[#0B2A4A]">
              ICA
            </span>
          </div>
          <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
            Accounting &amp; CMA
          </span>
        </div>
      );

    case 'netcraftz':
      return (
        <div className="flex flex-col items-center justify-center gap-2" aria-hidden="true">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="w-11 h-11">
              <path
                d="M20 3 L34 9 V19 C34 27.8 28 34.4 20 37 C12 34.4 6 27.8 6 19 V9 L20 3 Z"
                fill="#0B2A4A"
              />
              <path
                d="M14 25 V15 L26 25 V15"
                stroke="#00A8E8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="font-display font-extrabold text-xl tracking-tight text-[#0B2A4A]">
              Netcraftz
            </span>
          </div>
          <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
            Cyber &amp; Data Labs
          </span>
        </div>
      );

    case 'futureedgex':
    default:
      return (
        <div className="flex flex-col items-center justify-center gap-2" aria-hidden="true">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="w-11 h-11">
              <rect x="2" y="2" width="36" height="36" rx="10" fill="#0F2942" />
              <path
                d="M11 26 L19 14 L24 20 L29 12"
                stroke="#76BD43"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="29" cy="12" r="2.5" fill="#00A8E8" />
            </svg>
            <span className="font-display font-extrabold text-lg tracking-tight text-[#0B2A4A]">
              FutureEdge<span className="text-[#0099DB]">X</span>
            </span>
          </div>
          <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
            Applied AI &amp; Growth
          </span>
        </div>
      );
  }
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
