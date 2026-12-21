import { ArrowRight } from 'lucide-react';

interface AdmissionJourneyAndCtaSectionProps {
  onTalkToAdvisor: () => void;
  onExploreProgrammes: () => void;
}

export function AdmissionJourneyAndCtaSection({
  onTalkToAdvisor,
  onExploreProgrammes,
}: AdmissionJourneyAndCtaSectionProps) {
  const steps = [
    {
      num: '1',
      title: 'Explore programmes',
      description: 'Discover the available programme categories.',
      color: 'bg-[#6AB023]',
    },
    {
      num: '2',
      title: 'Submit an enquiry',
      description: 'Share your details and area of interest.',
      color: 'bg-[#0099DB]',
    },
    {
      num: '3',
      title: 'Speak with an advisor',
      description: 'Get guidance on programmes and the admission process.',
      color: 'bg-[#6AB023]',
    },
    {
      num: '4',
      title: 'Begin your admission',
      description: 'Complete the next steps to secure your seat.',
      color: 'bg-[#0099DB]',
    },
  ];

  return (
    <section id="journey" className="bg-white pt-10 pb-14 lg:pt-12 lg:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
            style={{ textWrap: 'balance' }}
          >
            Your admission journey, made simple
          </h2>
        </div>

        {/* 4-Step Horizontal Journey Strip */}
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step) => (
            <div key={step.num} className="flex items-start gap-3.5">
              <div
                className={`w-8 h-8 rounded-full ${step.color} text-white font-display text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums`}
              >
                {step.num}
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#0B2A4A]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Gradient CTA Banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#0099DB] via-[#00A8E8] to-[#6AB023] px-6 py-7 sm:px-10 sm:py-8 text-white shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Ready to take the next step?
          </h2>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onTalkToAdvisor}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2A4A] bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Talk to an Admissions Advisor</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreProgrammes}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Programmes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
