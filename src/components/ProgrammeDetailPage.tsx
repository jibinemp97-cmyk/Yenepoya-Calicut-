import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PARTNERS, PROGRAMMES, type Programme } from '../data/instituteData';

interface ProgrammeDetailPageProps {
  programme: Programme;
  onBackHome: () => void;
  onBackToDirectory: () => void;
  onOpenProgramme: (slug: string) => void;
  onApplyForProgramme: (slug: string) => void;
}

export function ProgrammeDetailPage({
  programme,
  onBackHome,
  onBackToDirectory,
  onOpenProgramme,
  onApplyForProgramme,
}: ProgrammeDetailPageProps) {
  const partner = PARTNERS.find((p) => p.id === programme.partnerId);
  const siblingProgrammes = PROGRAMMES.filter(
    (item) => item.directionId === programme.directionId && item.slug !== programme.slug
  );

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

      {/* Course Header & Overview */}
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

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onApplyForProgramme(programme.slug)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire / Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-slate-500">
                  Delivered at Calicut Campus with {programme.partnerName}
                </span>
              </div>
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

      {/* Curriculum Focus & Partner Details */}
      <section className="py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2A4A]">
              Core Curriculum Focus
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {programme.focusAreas.map((area, idx) => (
                <div
                  key={area}
                  className="p-5 border border-slate-200 rounded-xl bg-white"
                >
                  <span className="font-mono text-xs font-semibold text-[#5CA618]">
                    0{idx + 1}.
                  </span>
                  <p className="mt-2 text-sm font-medium text-[#0B2A4A] leading-snug">
                    {area}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                Target Career Roles
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Graduates from this track are prepared for roles such as:
              </p>
              <p className="mt-3 text-sm font-medium text-[#0B2A4A]">
                {programme.careerRoles.join('  ·  ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            {partner && (
              <div className="bg-[#0B2A4A] text-white rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#7DD3FC]">
                  Specialist Learning Partner
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  {partner.name}
                </h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {partner.roleSummary}
                </p>
                <ul className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-sm text-slate-200">
                  {partner.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#76BD43] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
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
    </main>
  );
}
