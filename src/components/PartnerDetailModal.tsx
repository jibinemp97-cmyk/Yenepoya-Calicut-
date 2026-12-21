import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { PROGRAMMES, type PartnerInfo } from '../data/instituteData';

interface PartnerDetailModalProps {
  partner: PartnerInfo | null;
  onClose: () => void;
  onOpenProgramme: (slug: string) => void;
}

export function PartnerDetailModal({
  partner,
  onClose,
  onOpenProgramme,
}: PartnerDetailModalProps) {
  useEffect(() => {
    if (!partner) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [partner, onClose]);

  if (!partner) return null;

  const partnerProgrammes = PROGRAMMES.filter((p) =>
    partner.programmeSlugs.includes(p.slug)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2A4A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close partner details"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold text-[#0099DB] uppercase tracking-wider">
          Strategic Partner · {partner.domain}
        </p>
        <h2
          id="partner-modal-title"
          className="mt-1.5 font-display text-2xl font-bold text-[#0B2A4A]"
        >
          {partner.name}
        </h2>

        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {partner.roleSummary}
        </p>

        <div className="mt-5 pt-5 border-t border-slate-200">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2A4A]">
            What {partner.name} Delivers at Calicut
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
            {partner.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#5CA618] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-200">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2A4A] mb-3">
            Programmes With {partner.name}
          </h3>
          <div className="space-y-2">
            {partnerProgrammes.map((prog) => (
              <button
                key={prog.slug}
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProgramme(prog.slug);
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 hover:bg-[#EEF8E8] border border-slate-200 hover:border-[#5CA618] rounded-xl text-left transition-colors cursor-pointer group"
              >
                <div>
                  <div className="font-display text-sm font-bold text-[#0B2A4A]">
                    {prog.title}
                  </div>
                  <div className="text-xs text-slate-500">
                    {prog.credentialType}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#5CA618] shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
