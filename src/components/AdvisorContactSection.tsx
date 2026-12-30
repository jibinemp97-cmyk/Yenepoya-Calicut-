import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { UnifiedEnquiryForm } from './UnifiedEnquiryForm';

export function AdvisorContactSection() {
  return (
    <section id="advisor-contact" className="bg-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Heading + Direct Contact Channels */}
          <div className="lg:col-span-5">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A4A] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Reach Out To Our Learning Advisors To Choose The Right Program
            </h2>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:admissions@yenepoyacalicut.edu.in"
                className="flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#0B2A4A] hover:text-[#0099DB] transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-[#E8F5DF] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#4D8E12]" aria-hidden="true" />
                </span>
                <span>admissions@yenepoyacalicut.edu.in</span>
              </a>

              <a
                href="tel:+917377558855"
                className="flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#0B2A4A] hover:text-[#0099DB] transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-[#E6F5FD] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#0082C0]" aria-hidden="true" />
                </span>
                <span className="tabular-nums">+91 73775 58855</span>
              </a>

              <a
                href="https://wa.me/917377558855"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#0B2A4A] hover:text-[#4D8E12] transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-[#E8F5DF] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#4D8E12]" aria-hidden="true" />
                </span>
                <span className="tabular-nums">WhatsApp: +91 73775 58855</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#0B2A4A]">
                <span className="w-10 h-10 rounded-full bg-[#E6F5FD] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#0082C0]" aria-hidden="true" />
                </span>
                <span>WTC Learning Park | Hilite City | Calicut</span>
              </div>
            </div>
          </div>

          {/* Right Column: Shared Deep Navy Enquiry Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#0B2A4A] text-white rounded-3xl p-6 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(11,42,74,0.18)]">
              <UnifiedEnquiryForm idPrefix="advisor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
