import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROGRAMMES } from '../data/instituteData';

interface UnifiedEnquiryFormProps {
  preselectedSlug?: string;
  idPrefix?: string;
  onSuccessDone?: () => void;
  doneLabel?: string;
}

export function UnifiedEnquiryForm({
  preselectedSlug = '',
  idPrefix = 'enquiry',
  onSuccessDone,
  doneLabel = 'Send Another Enquiry',
}: UnifiedEnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [courseSlug, setCourseSlug] = useState(preselectedSlug);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedSlug) {
      setCourseSlug(preselectedSlug);
    }
  }, [preselectedSlug]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!courseSlug) {
      setErrorMsg('Please select a course.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setErrorMsg('Please enter a short message or question.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const selectedCourse = PROGRAMMES.find((p) => p.slug === courseSlug);

  if (submitted) {
    return (
      <div className="py-6">
        <div className="inline-flex items-center gap-2 text-[#A3E635] font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" />
          <span>Enquiry Submitted</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-white">
          Thank you, {fullName}.
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-md">
          Our Calicut learning advisor will connect with you at{' '}
          <span className="font-mono text-xs text-white">+91 {phone}</span> regarding{' '}
          <strong className="text-white">{selectedCourse?.title}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName('');
            setCourseSlug(preselectedSlug);
            setPhone('');
            setEmail('');
            setMessage('');
            if (onSuccessDone) onSuccessDone();
          }}
          className="mt-6 px-5 py-2.5 text-xs font-bold text-[#0B2A4A] bg-[#76BD43] hover:bg-[#65AC34] rounded-full transition-colors cursor-pointer"
        >
          {doneLabel}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-full-name`}
            className="block text-xs font-medium text-slate-200 mb-1.5"
          >
            Full name <span className="text-[#A3E635]">*</span>
          </label>
          <input
            id={`${idPrefix}-full-name`}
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
            htmlFor={`${idPrefix}-course`}
            className="block text-xs font-medium text-slate-200 mb-1.5"
          >
            Course <span className="text-[#A3E635]">*</span>
          </label>
          <select
            id={`${idPrefix}-course`}
            value={courseSlug}
            onChange={(e) => setCourseSlug(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
            required
          >
            <option value="" disabled>
              Select course
            </option>
            {PROGRAMMES.map((prog) => (
              <option key={prog.slug} value={prog.slug}>
                {prog.shortTitle} ({prog.partnerName})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-medium text-slate-200 mb-1.5"
          >
            Phone number <span className="text-[#A3E635]">*</span>
          </label>
          <div className="flex bg-white rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#76BD43]">
            <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-700 bg-slate-100 border-r border-slate-200 shrink-0 tabular-nums">
              +91
            </span>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full px-3 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-medium text-slate-200 mb-1.5"
          >
            Mail id <span className="text-[#A3E635]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter mail id"
            className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
            required
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs font-medium text-slate-200 mb-1.5"
        >
          Message <span className="text-[#A3E635]">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message"
          className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 placeholder:text-slate-400 rounded-xl resize-y focus:outline-none focus:ring-2 focus:ring-[#76BD43]"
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
        Enquire now
      </button>
    </form>
  );
}
