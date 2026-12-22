import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { PARTNERS, PROGRAMMES, type Programme } from '../data/instituteData';
import {
  downloadProgrammeFactSheet,
  getProgrammeRichDetail,
} from '../data/programmeDetailsData';
import { CareerAndPeopleSections } from './detail/CareerAndPeopleSections';
import { CourseInfoSections } from './detail/CourseInfoSections';
import { ProgrammeMediaModal, type ActiveMediaPreview } from './ProgrammeMediaModal';

interface ProgrammeDetailPageProps {
  programme: Programme;
  onBackHome: () => void;
  onBackToDirectory: () => void;
  onOpenProgramme: (slug: string) => void;
  onApplyForProgramme: (slug: string) => void;
}

const SECTION_NAV_ITEMS = [
  { id: 'course-information', label: '01 Course Info' },
  { id: 'industry-collaborations', label: '02 Collaborations' },
  { id: 'internships-exposure', label: '03 Internships' },
  { id: 'placements-careers', label: '04 Placements' },
  { id: 'faculty-team', label: '05 Faculty' },
  { id: 'resources-media', label: '06 Media & Brochures' },
  { id: 'additional-info', label: '07 Support & FAQs' },
];

export function ProgrammeDetailPage({
  programme,
  onBackHome,
  onBackToDirectory,
  onOpenProgramme,
  onApplyForProgramme,
}: ProgrammeDetailPageProps) {
  const [activeSection, setActiveSection] = useState<string>(SECTION_NAV_ITEMS[0].id);
  const [activeMedia, setActiveMedia] = useState<ActiveMediaPreview | null>(null);

  const partner = PARTNERS.find((p) => p.id === programme.partnerId);
  const detail = getProgrammeRichDetail(programme);
  const siblingProgrammes = PROGRAMMES.filter(
    (item) => item.directionId === programme.directionId && item.slug !== programme.slug
  );

  useEffect(() => {
    setActiveSection(SECTION_NAV_ITEMS[0].id);
    setActiveMedia(null);
  }, [programme.slug]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    SECTION_NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [programme.slug]);

  const jumpToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="bg-white min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm font-semibold">
            <button
              type="button"
              onClick={onBackToDirectory}
              className="inline-flex items-center gap-1.5 text-[#0B2A4A] hover:text-[#5CA618] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Programmes</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackHome}
              className="text-slate-600 hover:text-[#0B2A4A] transition-colors cursor-pointer"
            >
              Homepage
            </button>
          </div>

          <p className="text-xs font-medium text-slate-500">
            {programme.directionLabel}
          </p>
        </div>
      </div>

      {/* Course Header & Specifications */}
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#0099DB]">
                <span>{programme.directionLabel}</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                <span>{programme.credentialType}</span>
              </p>

              <h1
                className="mt-3 font-display font-bold tracking-tight text-[#0B2A4A] leading-tight"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance' }}
              >
                {programme.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {programme.detailOverview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onApplyForProgramme(programme.slug)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire / Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => downloadProgrammeFactSheet(programme, detail)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0B2A4A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Fact Sheet</span>
                </button>
              </div>

              <p className="mt-4 text-xs font-medium text-slate-500">
                Delivered at Calicut Campus with {programme.partnerName}
              </p>
            </div>

            {/* Key Programme Facts & Fee Schedule */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
                <h2 className="font-display text-base font-bold text-[#0B2A4A] pb-3 border-b border-slate-200">
                  Programme Specifications
                </h2>
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Academic Home</dt>
                    <dd className="font-semibold text-[#0B2A4A] text-right">Yenepoya Calicut</dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Learning Partner</dt>
                    <dd className="font-semibold text-[#0B2A4A] text-right">{programme.partnerName}</dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-mono font-medium text-[#0B2A4A] text-right">{programme.duration}</dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Approved Intake</dt>
                    <dd className="font-mono font-medium text-[#0B2A4A] tabular-nums text-right">
                      {programme.intake} Seats
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Programme Fee</dt>
                    <dd className="font-mono font-semibold text-[#0B2A4A] tabular-nums text-right">
                      {programme.tuitionFee}
                    </dd>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Registration Fee</dt>
                    <dd className="font-mono font-medium text-[#0B2A4A] tabular-nums text-right">
                      {programme.registrationFee}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-500">
                  Eligibility: {programme.eligibility}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Navigation Rail */}
      <nav
        aria-label="Programme sections"
        className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-6 h-11">
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToSection(item.id)}
                  className={`relative h-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0B2A4A]'
                      : 'text-slate-500 hover:text-[#0B2A4A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5CA618]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Sections 01–03 */}
      <CourseInfoSections
        programme={programme}
        detail={detail}
        partner={partner}
        onOpenMedia={setActiveMedia}
      />

      {/* Sections 04–07 */}
      <CareerAndPeopleSections
        programme={programme}
        detail={detail}
        onOpenMedia={setActiveMedia}
        onRequestBrochureOrGuidance={() => onApplyForProgramme(programme.slug)}
      />

      {/* Bottom Enquiry CTA Strip */}
      <section className="bg-gradient-to-r from-[#0B2A4A] via-[#0E4A73] to-[#3B7D12] py-12 lg:py-14 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Ready to Explore {programme.shortTitle}?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/85">
              Speak with our Calicut admissions advisor for fee installments, syllabus PDFs, and 2027 seat availability.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onApplyForProgramme(programme.slug)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2A4A] bg-white hover:bg-slate-100 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Enquire / Apply Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Related Programmes */}
      {siblingProgrammes.length > 0 && (
        <section className="bg-slate-50 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display text-lg font-bold text-[#0B2A4A]">
              Related Programmes in {programme.directionLabel}
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {siblingProgrammes.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onOpenProgramme(item.slug)}
                  className="text-left bg-white border border-slate-200 hover:border-[#0099DB] rounded-xl p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                >
                  <div>
                    <p className="text-xs text-slate-500">Partner: {item.partnerName}</p>
                    <p className="mt-1 font-display text-base font-semibold text-[#0B2A4A] group-hover:text-[#0099DB] transition-colors">
                      {item.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0099DB] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Video & Photo Lightbox Modal */}
      <ProgrammeMediaModal
        media={activeMedia}
        onClose={() => setActiveMedia(null)}
        onRequestWalkthrough={() => onApplyForProgramme(programme.slug)}
      />
    </main>
  );
}
