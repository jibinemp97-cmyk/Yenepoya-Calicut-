import { useState } from 'react';
import { ArrowRight, ChevronDown, Download, Play } from 'lucide-react';
import type { Programme } from '../../data/instituteData';
import type { ProgrammeRichDetail } from '../../data/programmeDetailsData';
import type { ActiveMediaPreview } from '../ProgrammeMediaModal';

interface CareerAndPeopleSectionsProps {
  programme: Programme;
  detail: ProgrammeRichDetail;
  onOpenMedia: (media: ActiveMediaPreview) => void;
  onRequestBrochureOrGuidance: () => void;
  onOpenBrochureDownload: () => void;
}

export function CareerAndPeopleSections({
  programme,
  detail,
  onOpenMedia,
  onRequestBrochureOrGuidance,
  onOpenBrochureDownload,
}: CareerAndPeopleSectionsProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 04. Placements & Career Opportunities */}
      <section
        id="placements-careers"
        className="scroll-mt-28 py-14 lg:py-20 bg-[#0B2A4A] text-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#7DD3FC]">
              04 · Placements &amp; Career Opportunities
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Career Readiness, Job Roles &amp; Hiring Pathways
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              {detail.placements.overview}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Target Roles & Career Pathways */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-bold text-white">
                Job Roles &amp; Career Pathways
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {detail.placements.careerPathways.map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl bg-white/8 border border-white/15 p-5"
                  >
                    <h4 className="font-display text-base font-bold text-white">{item.role}</h4>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{item.focus}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <h3 className="font-display text-base font-bold text-white">
                  Potential Recruiting Sectors &amp; Hiring Partners
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Representative employer categories targeted by our placement cell and partner networks:
                </p>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm font-medium text-slate-100">
                  {detail.placements.recruitingPartners.map((company) => (
                    <div key={company} className="py-2 border-b border-white/15">
                      {company}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Placement Assistance & Transparency Notes */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white text-[#0B2A4A] p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Placement Assistance &amp; Career Support
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-700 leading-relaxed">
                  {detail.placements.supportServices.map((service) => (
                    <li key={service} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#5CA618] shrink-0" aria-hidden="true" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200 space-y-3 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <strong className="font-semibold text-[#0B2A4A]">Records &amp; Outcomes:</strong>{' '}
                    {detail.placements.recordsNote}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#0B2A4A]">Commitment Note:</strong>{' '}
                    {detail.placements.commitmentNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Faculty & Academic Team */}
      <section
        id="faculty-team"
        className="scroll-mt-28 py-14 lg:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0099DB]">05 · Faculty &amp; Academic Team</p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              Academic Leaders &amp; Visiting Industry Experts
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Learn from Yenepoya faculty alongside practicing auditors, architects, and AI engineers from our specialist partners.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {detail.faculty.map((person) => (
              <article key={person.name} className="flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={person.imageSrc}
                    alt={person.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 flex flex-col flex-1">
                  <p className="text-xs font-semibold text-[#0099DB]">{person.type}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B2A4A]">
                    {person.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-700">{person.role}</p>

                  <p className="mt-2 text-xs text-slate-500">
                    {person.qualifications} · {person.experience}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                    {person.background}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenMedia({
                        kind: 'video',
                        title: person.introVideoTitle,
                        subtitle: `${person.type} · Introduction Video`,
                        presenter: `${person.name} (${person.role})`,
                        duration: person.introVideoDuration,
                        summary: person.background,
                        imageSrc: person.imageSrc,
                        imageAlt: person.imageAlt,
                      })
                    }
                    className="mt-4 self-start inline-flex items-center gap-2 text-xs font-semibold text-[#0B2A4A] hover:text-[#5CA618] transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center">
                      <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span>Faculty Intro ({person.introVideoDuration})</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Marketing & Promotional Materials */}
      <section
        id="resources-media"
        className="scroll-mt-28 py-14 lg:py-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0099DB]">
              06 · Brochures, Media &amp; Highlights
            </p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              Programme Materials, Campus Media &amp; Learner Voices
            </h2>
          </div>

          {/* Approved Programme Highlights Strip */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl border border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {detail.marketing.approvedHighlights.map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6">
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0B2A4A] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-500">{stat.note}</p>
              </div>
            ))}
          </div>

          {/* Course Brochures & Presentations */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {detail.marketing.brochures.map((brochure) => (
              <div
                key={brochure.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0099DB]">{brochure.format}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0B2A4A]">
                    {brochure.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {brochure.description}
                  </p>
                </div>

                {brochure.actionType === 'download' ? (
                  <button
                    type="button"
                    onClick={onOpenBrochureDownload}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Full Brochure</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestBrochureOrGuidance}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request PDF</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* High-Res Photos & Training Session Videos */}
          <div className="mt-12">
            <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
              Training Sessions, Workshops &amp; Campus Gallery
            </h3>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
              {detail.marketing.mediaGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onOpenMedia({
                      kind: item.kind,
                      title: item.title,
                      subtitle: item.subtitle,
                      duration: item.duration,
                      imageSrc: item.imageSrc,
                      imageAlt: item.imageAlt,
                      agenda: item.agenda,
                    })
                  }
                  className="group text-left overflow-hidden rounded-2xl border border-slate-200 bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    {item.kind === 'video' && (
                      <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                        <span className="w-11 h-11 rounded-full bg-white/95 text-[#0B2A4A] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                          <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      {item.kind === 'video'
                        ? `Video Preview${item.duration ? ` · ${item.duration}` : ''}`
                        : 'Campus Photo'}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#0B2A4A] leading-snug">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Student Testimonials */}
          <div className="mt-12 pt-10 border-t border-slate-200">
            <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
              Student Testimonials &amp; Success Stories
            </h3>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              {detail.marketing.testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-slate-100">
                    <p className="font-display text-sm font-bold text-[#0B2A4A]">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.role} · {item.cohortNote}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. Additional Information */}
      <section
        id="additional-info"
        className="scroll-mt-28 py-14 lg:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0099DB]">07 · Additional Information</p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              Student Support, Key Differentiators &amp; Programme FAQs
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            <div className="lg:col-span-6">
              <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                Student Support, Mentoring &amp; Career Guidance
              </h3>
              <div className="mt-4 divide-y divide-slate-200">
                {detail.additional.studentSupport.map((item) => (
                  <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-display text-sm font-bold text-[#0B2A4A]">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                What Sets {programme.shortTitle} Apart
              </h3>
              <ul className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                {detail.additional.differentiators.map((usp, idx) => (
                  <li key={usp} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#5CA618] mt-1 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{usp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Programme FAQs matching homepage soft ice-blue accordion style */}
          <div className="mt-12">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B2A4A] text-center">
              Frequently Asked Questions — {programme.shortTitle}
            </h3>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              {detail.additional.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl transition-colors border ${
                      isOpen
                        ? 'bg-[#E2F0FC] border-[#9CC9F0] shadow-sm'
                        : 'bg-[#E9F3FC] hover:bg-[#DFEEFB] border-[#D5E7F8] shadow-xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB] rounded-2xl"
                    >
                      <span className="font-display text-sm sm:text-base font-medium text-[#0B2A4A] leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'border-[#0B2A4A] bg-[#0B2A4A] text-white'
                            : 'border-[#0B2A4A]/50 text-[#0B2A4A]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm text-slate-700 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
