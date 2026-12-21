import { GraduationCap, Sprout, Users } from 'lucide-react';

export function ValuePropositionSection() {
  const cards = [
    {
      title: 'Learn with purpose',
      description: 'Practical, career-relevant learning',
      icon: GraduationCap,
      tint: 'bg-[#EEF8E8]',
      iconColor: 'text-[#5CA618]',
    },
    {
      title: 'Learn from specialists',
      description: 'Programme expertise from industry partners',
      icon: Users,
      tint: 'bg-[#E6F5FD]',
      iconColor: 'text-[#0099DB]',
    },
    {
      title: 'Grow with confidence',
      description: 'A supportive learning environment backed by Yenepoya',
      icon: Sprout,
      tint: 'bg-[#EEF8E8]',
      iconColor: 'text-[#5CA618]',
    },
  ];

  return (
    <section id="about" className="bg-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B2A4A]"
            style={{ textWrap: 'balance' }}
          >
            Education that connects ambition with opportunity
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Yenepoya brings together academic guidance and specialist industry partners to offer future-ready programmes that build relevant skills, real-world exposure and long-term career opportunities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`${card.tint} rounded-2xl p-6 flex items-start gap-4 border border-slate-200/50`}
              >
                <div className="w-11 h-11 rounded-xl bg-white/90 flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className={`w-6 h-6 ${card.iconColor}`} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2A4A]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
