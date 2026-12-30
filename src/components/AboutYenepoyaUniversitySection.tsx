import type { ReactNode } from 'react';

interface AccreditationItem {
  id: string;
  title: string;
  description: string;
  logo: ReactNode;
}

const ROW_ONE_ACCREDITATIONS: AccreditationItem[] = [
  {
    id: 'naac',
    title: 'A+ GRADE',
    description: 'National Assessment and Accreditation Council 2020.',
    logo: (
      <svg viewBox="0 0 88 88" className="w-16 h-16" aria-hidden="true">
        <circle cx="44" cy="44" r="37" fill="#FFFFFF" stroke="#C82026" strokeWidth="3" />
        <circle cx="44" cy="44" r="26" fill="none" stroke="#C82026" strokeWidth="1.2" />
        <path
          d="M44 21 L52 34 L50 56 L42 64 L36 52 L34 38 Z"
          fill="#C82026"
          opacity="0.92"
        />
        <polygon points="44,35 55,41 44,47 33,41" fill="#111827" />
        <text
          x="44"
          y="61"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          NAAC
        </text>
        <text
          x="44"
          y="15"
          textAnchor="middle"
          fill="#C82026"
          fontSize="5.2"
          fontWeight="700"
          letterSpacing="0.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ACCREDITATION
        </text>
        <rect x="16" y="70" width="56" height="9" rx="2" fill="#FFFFFF" stroke="#C82026" strokeWidth="1" />
        <text
          x="44"
          y="76.5"
          textAnchor="middle"
          fill="#C82026"
          fontSize="4.6"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EXCELLENCE · CREDIBILITY
        </text>
      </svg>
    ),
  },
  {
    id: 'nirf',
    title: 'RANKED 97',
    description: 'University has been ranked 97 among the top 100 universities in the country.',
    logo: (
      <div className="flex items-center gap-2.5" aria-hidden="true">
        <div className="flex flex-col items-center leading-none">
          <span className="font-display font-extrabold text-[34px] tracking-tighter text-[#000F9F] leading-none">
            n<span className="text-[#000F9F]">i</span>rf
          </span>
          <svg viewBox="0 0 80 12" className="w-16 h-2.5 mt-0.5">
            <path d="M2 8 Q20 2 40 8 Q60 2 78 8" fill="none" stroke="#C2185B" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-left text-[8.5px] font-bold leading-[1.18] tracking-tight text-[#000F9F] uppercase">
          <div>National</div>
          <div>Institutional</div>
          <div>Ranking</div>
          <div>Framework</div>
        </div>
      </div>
    ),
  },
  {
    id: 'ariia',
    title: 'BAND A',
    description: 'Ranked in ARIIA under Self-finance/Private Institutions category.',
    logo: (
      <div className="flex items-center gap-2" aria-hidden="true">
        <svg viewBox="0 0 36 38" className="w-8 h-9 shrink-0">
          <path d="M4 34 C12 24 18 12 24 4 C22 18 20 25 28 31 C19 32 11 33 4 34 Z" fill="#C9A243" />
          <path d="M10 30 C16 22 20 15 24 8 C23 19 22 24 27 28" fill="none" stroke="#9A7826" strokeWidth="1.2" />
        </svg>
        <div className="text-left leading-tight">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-lg font-bold tracking-wide text-[#9A7826]">ARIIA</span>
            <span className="block w-14 h-px bg-[#9A7826]/70 mb-1" />
          </div>
          <div className="text-[7px] font-bold tracking-wider uppercase text-slate-700 leading-[1.25]">
            Atal Ranking of Institutions
            <br />
            on Innovation Achievements
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'the',
    title: '301 TO 400',
    description:
      'Yenepoya (Deemed to be University) lists in 301 to 400 band on “Times Higher Education” (THE) global Impact ranking.',
    logo: (
      <div className="flex items-stretch gap-1" aria-hidden="true">
        <div className="font-display font-black text-[38px] leading-[0.86] tracking-tighter flex items-center">
          <span className="text-[#E31837]">T</span>
          <span className="text-[#B41E8E]">H</span>
          <span className="text-[#006CB7]">E</span>
        </div>
        <div className="flex flex-col justify-between text-[8px] font-bold tracking-wider uppercase text-white leading-none">
          <span className="bg-[#E31837] px-1.5 py-0.5 pr-4">World</span>
          <span className="bg-[#B41E8E] px-1.5 py-0.5 pr-2">University</span>
          <span className="bg-[#006CB7] px-1.5 py-0.5 pr-1">Rankings</span>
        </div>
      </div>
    ),
  },
];

const ROW_TWO_ACCREDITATIONS: AccreditationItem[] = [
  {
    id: 'ksurf',
    title: 'KSURF',
    description:
      'ICARE RATINGS has rated as a three-star institution with a Score of 585 out of 1000 in the category of YOUNG University.',
    logo: (
      <div
        className="flex items-center gap-2.5 bg-[#28333D] rounded-md px-3 py-2 border border-slate-700"
        aria-hidden="true"
      >
        <div className="w-10 h-10 rounded-full bg-white ring-2 ring-[#D9B44A] flex items-center justify-center shrink-0">
          <div className="w-7 h-7 rounded-full border border-slate-400" />
        </div>
        <div className="text-left leading-none">
          <div className="text-[7.5px] font-semibold tracking-wider text-[#E6C665] uppercase">
            ICARE Ratings
          </div>
          <div className="mt-0.5 font-display text-lg font-extrabold tracking-wide text-white">
            KSURF
          </div>
          <div className="mt-0.5 bg-[#D9B44A] text-[#1E293B] text-[5.5px] font-bold px-1 py-0.5 uppercase tracking-tight">
            KSHEC · Govt. of Karnataka
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'nabh',
    title: 'NABH',
    description:
      'NABH has been assessed and found to comply with NABH Accreditation Standards for Hospitals.',
    logo: (
      <svg viewBox="0 0 88 88" className="w-16 h-16" aria-hidden="true">
        <circle cx="44" cy="44" r="37" fill="#D9531E" />
        <circle cx="44" cy="44" r="24" fill="#FFFFFF" />
        <path
          d="M44 26 A16 16 0 1 0 58 52 L53 47 A9 9 0 1 1 44 33 Z"
          fill="#1B85C4"
        />
        <polygon points="44,36 53,55 35,55" fill="#D9531E" />
        <text
          x="44"
          y="65"
          textAnchor="middle"
          fill="#1B85C4"
          fontSize="10"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          NABH
        </text>
        <text
          x="44"
          y="75"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="4.8"
          fontWeight="700"
          letterSpacing="0.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ACCREDITED
        </text>
      </svg>
    ),
  },
  {
    id: 'nabl',
    title: 'NABL',
    description:
      'Accredited by the National Accreditation Board for Testing and Calibration Laboratories.',
    logo: (
      <div className="flex flex-col items-center" aria-hidden="true">
        <svg viewBox="0 0 84 72" className="w-16 h-14">
          <circle cx="42" cy="34" r="28" fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" />
          <circle cx="42" cy="34" r="20" fill="#111827" />
          <polygon points="42,20 46,30 56,30 48,36 51,46 42,40 33,46 36,36 28,30 38,30" fill="#FFFFFF" />
          <path d="M26 60 L42 54 L58 60 L64 68 L20 68 Z" fill="#FFFFFF" stroke="#111827" strokeWidth="1.2" />
        </svg>
        <span className="mt-0.5 text-[7px] font-extrabold tracking-widest text-slate-900 uppercase">
          NABL Accredited
        </span>
      </div>
    ),
  },
];

function AccreditationCard({ item }: { item: AccreditationItem }) {
  return (
    <div className="px-6 py-7 flex flex-col items-start h-full">
      <div className="h-18 w-full flex items-center justify-center sm:justify-start">
        {item.logo}
      </div>
      <h4 className="mt-5 font-display text-lg font-extrabold tracking-tight text-[#0B2A4A]">
        {item.title}
      </h4>
      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}

export function AboutYenepoyaUniversitySection() {
  return (
    <section
      id="about-university"
      className="bg-[#F4F9FD] border-y border-slate-200/80 py-14 lg:py-20"
      aria-labelledby="about-university-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Institutional Overview */}
        <div className="max-w-3xl mx-auto text-center">
          <h2
            id="about-university-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            About Yenepoya (Deemed to be University)
          </h2>

          <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              Built on a higher-education legacy dating back to 1992 and recognized as a Deemed-to-be-University under Section 3 of the UGC Act, 1956 in 2008, Yenepoya (Deemed to be University) is headquartered in Mangaluru, Karnataka, with its main off-campus in Bengaluru.
            </p>
            <p>
              With multidisciplinary constituent institutions across healthcare, science, engineering, commerce, and management, the university brings established academic governance and student-focused standards to its industry-partnered programmes in Calicut, Kerala.
            </p>
          </div>
        </div>

        {/* Rankings & Accreditations */}
        <div className="mt-12 pt-12 border-t border-slate-200">
          <h3 className="text-center font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B2A4A] uppercase">
            Rankings &amp; Accreditations
          </h3>

          {/* Row 1: 4 items with vertical hairline dividers */}
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
              {ROW_ONE_ACCREDITATIONS.map((item) => (
                <AccreditationCard key={item.id} item={item} />
              ))}
            </div>

            {/* Row 2: 3 items with vertical hairline dividers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {ROW_TWO_ACCREDITATIONS.map((item) => (
                <AccreditationCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
