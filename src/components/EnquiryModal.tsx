import { useEffect } from 'react';
import { X } from 'lucide-react';
import { UnifiedEnquiryForm } from './UnifiedEnquiryForm';

interface EnquiryModalProps {
  isOpen: boolean;
  preselectedSlug?: string;
  onClose: () => void;
}

export function EnquiryModal({ isOpen, preselectedSlug = '', onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2A4A]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-xl bg-[#0B2A4A] text-white rounded-3xl shadow-2xl border border-white/15 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close enquiry modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pr-8">
          <p className="text-xs font-semibold text-[#7DD3FC] uppercase tracking-wider">
            Admissions 2027 · Calicut
          </p>
          <h2
            id="enquiry-modal-title"
            className="mt-1.5 font-display text-2xl font-bold text-white"
          >
            Reach Out To Our Learning Advisors
          </h2>
          <p className="mt-1.5 text-sm text-slate-300">
            Share your details to choose the right programme and get fee details.
          </p>
        </div>

        <UnifiedEnquiryForm
          preselectedSlug={preselectedSlug}
          idPrefix="modal-enquiry"
          onSuccessDone={onClose}
          doneLabel="Done"
        />
      </div>
    </div>
  );
}
