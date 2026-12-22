import { useState } from 'react';
import { Play } from 'lucide-react';
import type { PartnerInfo, Programme } from '../../data/instituteData';
import type { ProgrammeRichDetail } from '../../data/programmeDetailsData';
import { PartnerLogoMark } from '../PartnerLogoMark';
import type { ActiveMediaPreview } from '../ProgrammeMediaModal';

interface CourseInfoSectionsProps {
  programme: Programme;
  detail: ProgrammeRichDetail;
  partner: PartnerInfo | undefined;
  onOpenMedia: (media: ActiveMediaPreview) => void;
}

export function CourseInfoSections({
  programme,
  detail,
  partner,
  onOpenMedia,
}: CourseInfoSectionsProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activeModule = detail.syllabusModules[activePhaseIndex] ?? detail.syllabusModules[0];

  return (
    <>
      {/* 01. Course Information */}
      <section
        id="course-information"
        className="scroll-mt-28 py-14 lg:py-20 border-b border-slate-200 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0099DB]">01 · Course Information</p>
            <h2
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              Complete Overview, Syllabus &amp; Learning Structure
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {programme.detailOverview}
            </p>
          </div>

          {/* Objectives & Key Learning Facts Split */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                Course Objectives &amp; Key Learning Outcomes
              </h3>
              <ul className="mt-4 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                {detail.objectives.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-b-0">
                    <span className="font-mono text-xs font-semibold text-[#5CA618] mt-1 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Eligibility & Admission Requirements */}
              <div className="mt-10 pt-8 border-t border-slate-200">
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Eligibility Criteria &amp; Admission Requirements
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {detail.admissionRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#0099DB] shrink-0" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Course Intro Video Card + Quick Learning Specs */}
            <div className="lg:col-span-5 space-y-6">
              <button
                type="button"
                onClick={() =>
                  onOpenMedia({
                    kind: 'video',
                    title: detail.introVideo.title,
                    subtitle: 'Course Introduction Video',
                    presenter: detail.introVideo.presenter,
                    duration: detail.introVideo.duration,
                    summary: detail.introVideo.summary,
                    imageSrc: detail.introVideo.posterSrc,
                    imageAlt: `${programme.title} introduction video preview`,
                    agenda: detail.introVideo.agenda,
                  })
                }
                className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB]"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-900">
                  <img
                    src={detail.introVideo.posterSrc}
                    alt={`Preview frame for ${detail.introVideo.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex flex-col justify-between p-4 sm:p-5">
                    <span className="self-start text-xs font-semibold text-white/90">
                      Course Intro · {detail.introVideo.duration}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-full bg-[#5CA618] group-hover:bg-[#4D8E12] text-white flex items-center justify-center shrink-0 transition-colors">
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm sm:text-base font-bold text-white leading-snug line-clamp-2">
                          Watch Programme Walkthrough
                        </p>
                        <p className="text-xs text-slate-200 truncate">
                          {detail.introVideo.presenter}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200">
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="pb-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-mono font-medium text-[#0B2A4A] text-right">{programme.duration}</dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Learning Hours</dt>
                    <dd className="font-mono font-medium text-[#0B2A4A] tabular-nums text-right">
                      {detail.learningHours}
                    </dd>
                  </div>
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-slate-500">Delivery Mode</dt>
                    <dd className="font-medium text-[#0B2A4A] text-right">{detail.deliveryMode}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-slate-500">Awarding Authority</dt>
                    <dd className="mt-1 font-medium text-[#0B2A4A] leading-snug">
                      {detail.awardingAuthority}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Interactive Detailed Syllabus & Module Breakdown */}
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B2A4A]">
                  Detailed Syllabus &amp; Module Breakdown
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Select a phase to inspect learning modules and core topics.
                </p>
              </div>

              <div
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
                role="tablist"
                aria-label="Syllabus phases"
              >
                {detail.syllabusModules.map((mod, idx) => (
                  <button
                    key={mod.phase}
                    type="button"
                    role="tab"
                    aria-selected={activePhaseIndex === idx}
                    onClick={() => setActivePhaseIndex(idx)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePhaseIndex === idx
                        ? 'bg-white text-[#0B2A4A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2A4A]'
                    }`}
                  >
                    {mod.phase}
                  </button>
                ))}
              </div>
            </div>

            {activeModule && (
              <div className="mt-6 rounded-2xl bg-[#F4F9FD] border border-[#D5E7F8] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#D5E7F8]">
                  <h4 className="font-display text-lg font-bold text-[#0B2A4A]">
                    {activeModule.phase}: {activeModule.title}
                  </h4>
                  <span className="font-mono text-xs font-semibold text-[#0099DB] tabular-nums">
                    {activeModule.hours}
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-700">
                  {activeModule.topics.map((topic, idx) => (
                    <li key={topic} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#5CA618] mt-0.5 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Practical Sessions, Software/Tools, Assessment & Certification */}
          <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-10">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Practical Sessions, Projects &amp; Hands-On Training
                </h3>
                <div className="mt-4 divide-y divide-slate-200">
                  {detail.practicalTraining.map((item) => (
                    <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-display text-sm font-bold text-[#0B2A4A]">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Software, Tools &amp; Technologies Covered
                </h3>
                <p className="mt-3 text-sm font-medium text-[#0B2A4A] leading-7">
                  {detail.toolsAndSoftware.join('  ·  ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-10">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Assessment Methods &amp; Examination Structure
                </h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-300 text-xs font-semibold text-slate-500">
                        <th className="py-2.5 pr-4">Component</th>
                        <th className="py-2.5 pr-4">Weight</th>
                        <th className="py-2.5">Evaluation Format</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {detail.assessmentStructure.map((row) => (
                        <tr key={row.component}>
                          <td className="py-3 pr-4 font-medium text-[#0B2A4A]">{row.component}</td>
                          <td className="py-3 pr-4 font-mono font-semibold text-[#5CA618] tabular-nums whitespace-nowrap">
                            {row.weight}
                          </td>
                          <td className="py-3 text-slate-600">{row.format}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">{detail.examNote}</p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Certification Details &amp; Awarding Authority
                </h3>
                <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">
                  {detail.certificationDetails}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Industry Collaborations & Partnerships */}
      <section
        id="industry-collaborations"
        className="scroll-mt-28 py-14 lg:py-20 bg-[#F4F9FD] border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#0099DB]">
                02 · Industry Collaborations &amp; Partnerships
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
                style={{ textWrap: 'balance' }}
              >
                Specialist Partners Behind This Programme
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {detail.collaborations.overview}
              </p>

              {partner && (
                <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-6">
                  <PartnerLogoMark partnerId={partner.id} compact />
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {partner.roleSummary}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                    {partner.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#5CA618] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2A4A]">
                  Technology Partners &amp; Certification Alignment
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {detail.collaborations.techAndCertBodies.map((body) => (
                    <div key={body.name} className="bg-white rounded-xl border border-slate-200 p-5">
                      <p className="text-xs font-semibold text-[#0099DB]">{body.category}</p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#0B2A4A]">
                        {body.name}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {body.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#D5E7F8]">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                    How These Collaborations Benefit Students
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {detail.collaborations.studentBenefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#0099DB] shrink-0" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                    Industry Projects, Workshops &amp; Expert Sessions
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {detail.collaborations.workshopsAndSessions.map((ws) => (
                      <li key={ws} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#5CA618] shrink-0" aria-hidden="true" />
                        <span>{ws}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Internships & Practical Exposure */}
      <section
        id="internships-exposure"
        className="scroll-mt-28 py-14 lg:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#0099DB]">
                03 · Internships &amp; Practical Exposure
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
                style={{ textWrap: 'balance' }}
              >
                Workplace Internships &amp; Live Industry Assignments
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {detail.internships.overview}
              </p>
            </div>

            <div className="text-left lg:text-right shrink-0">
              <p className="text-xs text-slate-500">Internship Status</p>
              <p className="mt-1 font-display text-sm font-bold text-[#0B2A4A]">
                {detail.internships.statusLabel}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                Duration &amp; Structure
              </h3>
              <p className="mt-2 font-mono text-sm font-semibold text-[#5CA618]">
                {detail.internships.duration}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {detail.internships.structure}
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                Host Organisation Ecosystem
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {detail.internships.hostOrganisations.map((org) => (
                  <li key={org} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#0099DB] shrink-0" aria-hidden="true" />
                    <span>{org}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                Live Projects &amp; Assignments
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {detail.internships.liveProjects.map((proj) => (
                  <li key={proj} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-sm bg-[#5CA618] shrink-0" aria-hidden="true" />
                    <span>{proj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 pt-5 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
            <strong className="font-semibold text-slate-700">Transparency note:</strong>{' '}
            {detail.internships.statusNote}
          </p>
        </div>
      </section>
    </>
  );
}
