interface PartnerLogoMarkProps {
  partnerId: string;
  compact?: boolean;
}

export function PartnerLogoMark({ partnerId, compact = false }: PartnerLogoMarkProps) {
  switch (partnerId) {
    case 'acca-team':
      return (
        <div
          className={`flex ${compact ? 'flex-row items-center gap-3' : 'flex-col items-center justify-center gap-2'}`}
          aria-hidden="true"
        >
          <div
            className={`${compact ? 'w-12 h-12 rounded-lg' : 'w-16 h-16 rounded-lg'} bg-[#D71920] flex items-center justify-center shadow-xs shrink-0`}
          >
            <span className={`font-display font-extrabold text-white ${compact ? 'text-sm' : 'text-lg'} tracking-tight`}>
              ACCA
            </span>
          </div>
          <div className={compact ? 'text-left' : 'text-center'}>
            {compact && (
              <div className="font-display text-base font-bold text-[#0B2A4A] leading-tight">
                ACCA Team
              </div>
            )}
            <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
              Global Finance
            </span>
          </div>
        </div>
      );

    case 'ica':
      return (
        <div
          className={`flex ${compact ? 'flex-row items-center gap-3' : 'flex-col items-center justify-center gap-2'}`}
          aria-hidden="true"
        >
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className={compact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 shrink-0'}>
              <rect x="2" y="2" width="36" height="36" rx="8" fill="#0B2A4A" />
              <path d="M11 27 V13 H14.5 V27 H11 Z" fill="#FFFFFF" />
              <path
                d="M25.5 24.2 C23.9 25.7 21.3 25.5 20.1 23.8 C18.9 22.1 19.1 18.2 20.6 16.5 C21.9 15 24.3 14.9 25.7 16.1 L27.6 13.9 C25.1 11.7 20.8 11.9 18.3 14.7 C15.7 17.6 15.6 22.6 18 25.6 C20.4 28.5 24.9 28.8 27.6 26.3 Z"
                fill="#76BD43"
              />
            </svg>
            <span className={`font-display font-extrabold ${compact ? 'text-xl' : 'text-2xl'} tracking-tight text-[#0B2A4A]`}>
              ICA
            </span>
          </div>
          {!compact && (
            <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
              Accounting &amp; CMA
            </span>
          )}
        </div>
      );

    case 'netcraftz':
      return (
        <div
          className={`flex ${compact ? 'flex-row items-center gap-3' : 'flex-col items-center justify-center gap-2'}`}
          aria-hidden="true"
        >
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className={compact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 shrink-0'}>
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
            <span className={`font-display font-extrabold ${compact ? 'text-lg' : 'text-xl'} tracking-tight text-[#0B2A4A]`}>
              Netcraftz
            </span>
          </div>
          {!compact && (
            <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
              Cyber &amp; Data Labs
            </span>
          )}
        </div>
      );

    case 'futureedgex':
    default:
      return (
        <div
          className={`flex ${compact ? 'flex-row items-center gap-3' : 'flex-col items-center justify-center gap-2'}`}
          aria-hidden="true"
        >
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className={compact ? 'w-10 h-10 shrink-0' : 'w-11 h-11 shrink-0'}>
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
            <span className={`font-display font-extrabold ${compact ? 'text-base' : 'text-lg'} tracking-tight text-[#0B2A4A]`}>
              FutureEdge<span className="text-[#0099DB]">X</span>
            </span>
          </div>
          {!compact && (
            <span className="font-display text-xs font-bold tracking-widest uppercase text-slate-600">
              Applied AI &amp; Growth
            </span>
          )}
        </div>
      );
  }
}
