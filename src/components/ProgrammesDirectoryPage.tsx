import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  DIRECTIONS,
  PARTNERS,
  PROGRAMMES,
  type DirectionId,
} from '../data/instituteData';

interface ProgrammesDirectoryPageProps {
  selectedDirection: 'all' | DirectionId;
  selectedPartner: 'all' | string;
  onSelectDirection: (dir: 'all' | DirectionId) => void;
  onSelectPartner: (partnerId: 'all' | string) => void;
  onOpenProgramme: (slug: string) => void;
  onBackHome: () => void;
}

export function ProgrammesDirectoryPage({
  selectedDirection,
  selectedPartner,
  onSelectDirection,
  onSelectPartner,
  onOpenProgramme,
  onBackHome,
}: ProgrammesDirectoryPageProps) {
  const filteredProgrammes = PROGRAMMES.filter((prog) => {
    const matchesDir =
      selectedDirection === 'all' || prog.directionId === selectedDirection;
    const matchesPartner =
      selectedPartner === 'all' || prog.partnerId === selectedPartner;
    return matchesDir && matchesPartner;
  });

  return (
    <main className="bg-white min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2A4A] hover:text-[#5CA618] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </button>

          <p className="text-xs font-medium text-slate-500">
            Calicut Campus · 2027 Programmes Directory
          </p>
        </div>
      </div>

      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2A4A]"
              style={{ textWrap: 'balance' }}
            >
              Programmes &amp; Partner Pathways
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Browse all nine programmes offered at Yenepoya Calicut across our four specialist partners. Select any programme to view full curriculum focus, fee structure, and seat intake.
            </p>
          </div>

          {/* Direction Filter Controls */}
          <div className="mt-8 flex flex-col gap-4 pb-8 border-b border-slate-200">
            <div>
              <span className="block text-xs font-semibold text-slate-500 mb-2">
                Filter by Direction
              </span>
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => onSelectDirection('all')}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedDirection === 'all'
                      ? 'bg-white text-[#0B2A4A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B2A4A]'
                  }`}
                >
                  All Directions
                </button>
                {DIRECTIONS.map((dir) => (
                  <button
                    key={dir.id}
                    type="button"
                    onClick={() => onSelectDirection(dir.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      selectedDirection === dir.id
                        ? 'bg-white text-[#0B2A4A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2A4A]'
                    }`}
                  >
                    {dir.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-500 mb-2">
                Filter by Training Partner
              </span>
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => onSelectPartner('all')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedPartner === 'all'
                      ? 'bg-white text-[#0B2A4A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B2A4A]'
                  }`}
                >
                  All Partners
                </button>
                {PARTNERS.map((partner) => (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => onSelectPartner(partner.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      selectedPartner === partner.id
                        ? 'bg-white text-[#0B2A4A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0B2A4A]'
                    }`}
                  >
                    {partner.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Programmes Grid */}
          {filteredProgrammes.length === 0 ? (
            <div className="mt-10 p-10 text-center bg-slate-50 border border-slate-200 rounded-2xl">
              <p className="text-sm font-medium text-slate-700">
                No programmes match the selected combination of direction and partner.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectDirection('all');
                  onSelectPartner('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#5CA618] hover:bg-[#4D8E12] rounded-lg transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProgrammes.map((programme) => (
                <div
                  key={programme.slug}
                  className="bg-white border border-slate-200 hover:border-[#0099DB] rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-xs"
                >
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      <span>{programme.directionLabel}</span>
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                      <span>{programme.credentialType}</span>
                    </div>

                    <h2 className="mt-2.5 font-display text-lg font-bold text-[#0B2A4A] tracking-tight">
                      {programme.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {programme.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-600">
                      Partner: <strong className="font-semibold text-[#0B2A4A]">{programme.partnerName}</strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => onOpenProgramme(programme.slug)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5CA618] hover:text-[#0B2A4A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
