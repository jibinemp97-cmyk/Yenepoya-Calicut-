import { useEffect } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';

export interface ActiveMediaPreview {
  kind: 'video' | 'image';
  title: string;
  subtitle?: string;
  presenter?: string;
  duration?: string;
  summary?: string;
  imageSrc: string;
  imageAlt: string;
  agenda?: string[];
}

interface ProgrammeMediaModalProps {
  media: ActiveMediaPreview | null;
  onClose: () => void;
  onRequestWalkthrough: () => void;
}

export function ProgrammeMediaModal({
  media,
  onClose,
  onRequestWalkthrough,
}: ProgrammeMediaModalProps) {
  useEffect(() => {
    if (!media) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#0B2A4A] shadow-md flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Media Visual Stage */}
        <div className="relative aspect-[16/9] w-full bg-slate-900 shrink-0">
          <img
            src={media.imageSrc}
            alt={media.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
          {media.kind === 'video' && (
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-[#5CA618] text-white flex items-center justify-center shrink-0">
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-200">
                    Video Briefing Preview
                    {media.duration ? ` · ${media.duration}` : ''}
                  </p>
                  <p className="font-display text-sm sm:text-base font-semibold text-white">
                    Recorded campus walkthrough publishing ahead of the 2027 intake
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Details & Action */}
        <div className="p-6 overflow-y-auto">
          {media.subtitle && (
            <p className="text-xs font-semibold text-[#0099DB]">{media.subtitle}</p>
          )}
          <h3
            id="media-modal-title"
            className="mt-1 font-display text-xl font-bold text-[#0B2A4A] leading-snug"
          >
            {media.title}
          </h3>
          {media.presenter && (
            <p className="mt-1 text-xs font-medium text-slate-500">
              Presented by {media.presenter}
            </p>
          )}
          {media.summary && (
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{media.summary}</p>
          )}

          {media.agenda && media.agenda.length > 0 && (
            <div className="mt-5 pt-4 border-t border-slate-200">
              <p className="text-xs font-bold text-[#0B2A4A] mb-2.5">
                What This Walkthrough Covers
              </p>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {media.agenda.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#5CA618] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-[#0B2A4A] cursor-pointer"
            >
              Close
            </button>
            {media.kind === 'video' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestWalkthrough();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors cursor-pointer"
              >
                <span>Request Live Advisor Walkthrough</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
