import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'What programmes does Yenepoya Calicut offer?',
    answer:
      'Yenepoya Calicut offers nine industry-integrated programmes across Commerce & Accounting (B.Com + ACCA, B.Com + CMA, CAT), Technology & Data (Cyber Security, Data Analytics, IT Infrastructure Management), and Applied AI (Agent Engineering, AI Automation, AI Powered Growth & Digital Marketing).',
  },
  {
    question: 'Where can I check course duration, fees, and seat intake?',
    answer:
      'Click any of the nine programme cards in the directory above to open its dedicated course page. Each course page shows the approved seat intake, duration, programme fee, registration fee, eligibility, and core syllabus areas.',
  },
  {
    question: 'How do Yenepoya and the industry partners work together?',
    answer:
      'Yenepoya anchors academic governance, campus life, and institutional certification in Calicut, while specialist partners—ACCA Team, ICA, Netcraftz, and FutureEdgeX—deliver domain-specific training, software labs, and practitioner mentorship.',
  },
  {
    question: 'What about placements and career support?',
    answer:
      'Every programme is designed around verified industry roles. Yenepoya’s placement desk and each training partner support portfolio projects, mock interviews, global exam readiness, and employer hiring connects.',
  },
  {
    question: 'Are these programmes suitable for beginners after 10+2?',
    answer:
      'Yes. Undergraduate tracks such as B.Com + ACCA, B.Com + CMA, and CAT are structured for 10+2 students, while technical and AI diplomas guide learners step by step from fundamentals to real project execution.',
  },
  {
    question: 'How do I apply or reserve a seat for 2027?',
    answer:
      'Submit your details in the Learning Advisor enquiry form below or click Enquire Now in the header. Our Calicut admissions team will schedule a counselling session and walk you through seat registration.',
  },
  {
    question: 'What makes these programmes future-oriented?',
    answer:
      'Instead of static textbook syllabi, partner teams update practical modules continuously around current workflows—such as IFRS financial reporting, SOC threat monitoring, data center virtualization, and production AI agents.',
  },
  {
    question: 'Do students get hands-on labs and real project exposure?',
    answer:
      'Yes. Learners train inside dedicated computing and data center labs at the Calicut campus, building real dashboards, security audits, financial models, and automated AI workflows evaluated by practitioners.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="bg-white py-14 lg:py-20 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A4A] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Get All Your Questions
            <br />
            Answered Here
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 items-start">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`rounded-2xl transition-colors border ${
                  isOpen
                    ? 'bg-[#E2F0FC] border-[#9CC9F0] shadow-sm'
                    : 'bg-[#E9F3FC] hover:bg-[#DFEEFB] border-[#D5E7F8] shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099DB] rounded-2xl"
                >
                  <span className="font-display text-sm sm:text-base font-medium text-[#0B2A4A] leading-snug">
                    {item.question}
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
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
