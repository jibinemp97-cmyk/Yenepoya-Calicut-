import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Download, ShieldCheck, X } from 'lucide-react';
import type { Programme } from '../data/instituteData';
import {
  downloadProgrammeFactSheet,
  type ProgrammeRichDetail,
} from '../data/programmeDetailsData';

interface BrochureDownloadModalProps {
  isOpen: boolean;
  programme: Programme;
  detail: ProgrammeRichDetail;
  onClose: () => void;
}

type ModalStep = 'details' | 'otp' | 'unlocked';

function createOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function BrochureDownloadModal({
  isOpen,
  programme,
  detail,
  onClose,
}: BrochureDownloadModalProps) {
  const [step, setStep] = useState<ModalStep>('details');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setStep('details');
    setErrorMsg('');
    setOtpInput('');
    setGeneratedOtp('');
    setResendSeconds(0);
  }, [isOpen, programme.slug]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(() => setResendSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  if (!isOpen) return null;

  const cleanPhoneDigits = phone.replace(/\D/g, '').slice(0, 10);

  const handleSendOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanPhoneDigits.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setErrorMsg('Please enter a valid mail ID.');
      return;
    }

    const code = createOtpCode();
    setGeneratedOtp(code);
    setOtpInput('');
    setErrorMsg('');
    setResendSeconds(30);
    setStep('otp');
  };

  const handleResendOtp = () => {
    if (resendSeconds > 0) return;
    const code = createOtpCode();
    setGeneratedOtp(code);
    setOtpInput('');
    setErrorMsg('');
    setResendSeconds(30);
  };

  const handleVerifyOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entered = otpInput.replace(/\D/g, '');
    if (entered.length !== 6) {
      setErrorMsg('Please enter the 6-digit verification code.');
      return;
    }
    if (entered !== generatedOtp) {
      setErrorMsg('Incorrect verification code. Please check and try again.');
      return;
    }

    setErrorMsg('');
    setStep('unlocked');
    downloadProgrammeFactSheet(programme, detail);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#0B2A4A] p-6 sm:p-8 shadow-[0_24px_60px_rgba(11,42,74,0.45)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close brochure download dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-full text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold text-[#7DD3FC]">
          Download Full Brochure · OTP Verification
        </p>
        <h2
          id="brochure-modal-title"
          className="mt-1 font-display text-2xl font-bold text-white leading-tight pr-8"
        >
          {programme.shortTitle}
        </h2>

        {step === 'details' && (
          <form onSubmit={handleSendOtp} noValidate className="mt-6 space-y-4">
            <p className="text-sm text-slate-200 leading-relaxed">
              Enter your details below to receive a 6-digit OTP on your phone number and unlock the full brochure download.
            </p>

            {/* Auto-detected Course */}
            <div>
              <label
                htmlFor="brochure-course"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Course (Auto-detected)
              </label>
              <input
                id="brochure-course"
                type="text"
                value={`${programme.title} (${programme.partnerName})`}
                readOnly
                className="w-full px-3.5 py-2.5 text-sm bg-white/10 text-white border border-white/20 rounded-xl cursor-default focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brochure-full-name"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Full name <span className="text-[#A3E635]">*</span>
              </label>
              <input
                id="brochure-full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter full name"
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="brochure-phone"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Phone number <span className="text-[#A3E635]">*</span>
              </label>
              <div className="flex bg-white rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#76BD43]">
                <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-700 bg-slate-100 border-r border-slate-200 shrink-0 tabular-nums">
                  +91
                </span>
                <input
                  id="brochure-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={cleanPhoneDigits}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit phone number"
                  className="w-full px-3 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="brochure-email"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Mail ID <span className="text-[#A3E635]">*</span>
              </label>
              <input
                id="brochure-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter mail ID"
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
                required
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium text-red-100 bg-red-900/60 border border-red-400/50 rounded-xl px-3.5 py-2"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 text-sm font-bold text-[#0B2A4A] bg-[#76BD43] hover:bg-[#65AC34] rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Send OTP
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} noValidate className="mt-6 space-y-4">
            <div className="rounded-xl bg-white/10 border border-white/15 p-4 text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#A3E635] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="leading-snug">
                    Enter the 6-digit OTP for{' '}
                    <span className="font-mono font-semibold text-white">
                      +91 {cleanPhoneDigits}
                    </span>
                    .
                  </p>
                  <p className="mt-2 text-xs text-slate-300">
                    Demo OTP preview:{' '}
                    <span className="font-mono font-bold tracking-widest text-[#A3E635]">
                      {generatedOtp}
                    </span>{' '}
                    (live SMS delivery requires connecting an SMS gateway such as MSG91 or Twilio).
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="brochure-otp"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                6-digit OTP <span className="text-[#A3E635]">*</span>
              </label>
              <input
                id="brochure-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                className="w-full px-4 py-3 text-center font-mono text-lg tracking-[0.35em] bg-white text-slate-900 placeholder:text-slate-400 placeholder:tracking-normal placeholder:text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
                required
                autoFocus
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300">
              <button
                type="button"
                onClick={() => {
                  setStep('details');
                  setErrorMsg('');
                }}
                className="hover:text-white underline underline-offset-2 cursor-pointer"
              >
                Change phone number
              </button>

              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendSeconds > 0}
                className={`font-semibold ${
                  resendSeconds > 0
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-[#A3E635] hover:text-white cursor-pointer'
                }`}
              >
                {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : 'Resend OTP'}
              </button>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium text-red-100 bg-red-900/60 border border-red-400/50 rounded-xl px-3.5 py-2"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 text-sm font-bold text-[#0B2A4A] bg-[#76BD43] hover:bg-[#65AC34] rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Verify &amp; Download Brochure
            </button>
          </form>
        )}

        {step === 'unlocked' && (
          <div className="mt-6 py-4 space-y-5">
            <div className="inline-flex items-center gap-2 text-[#A3E635] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Phone Verified · Download Started</span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">
              Thank you, <strong className="text-white">{fullName.trim()}</strong>. Your{' '}
              <strong className="text-white">{programme.title}</strong> brochure download has been unlocked and started automatically.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => downloadProgrammeFactSheet(programme, detail)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0B2A4A] bg-[#76BD43] hover:bg-[#65AC34] rounded-full transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Again</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
