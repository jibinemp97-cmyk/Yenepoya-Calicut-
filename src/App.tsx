import { useEffect, useState } from 'react';
import { AboutYenepoyaUniversitySection } from './components/AboutYenepoyaUniversitySection';
import { AdmissionJourneyAndCtaSection } from './components/AdmissionJourneyAndCtaSection';
import { AdvisorContactSection } from './components/AdvisorContactSection';
import { DirectionsGridSection } from './components/DirectionsGridSection';
import { EnquiryModal } from './components/EnquiryModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { KozhikodeCampusBanner } from './components/KozhikodeCampusBanner';
import { PartnerDetailModal } from './components/PartnerDetailModal';
import { PartnershipDiagramSection } from './components/PartnershipDiagramSection';
import { ProgrammeDetailPage } from './components/ProgrammeDetailPage';
import { ProgrammesDirectoryPage } from './components/ProgrammesDirectoryPage';
import { StrategicPartnershipsSection } from './components/StrategicPartnershipsSection';
import { ValuePropositionSection } from './components/ValuePropositionSection';
import { PROGRAMMES, type DirectionId, type PartnerInfo } from './data/instituteData';

type RouteState =
  | { view: 'home' }
  | { view: 'directory' }
  | { view: 'detail'; slug: string };

function parseHash(): RouteState {
  if (typeof window === 'undefined') return { view: 'home' };
  const hash = window.location.hash;
  const detailMatch = hash.match(/^#\/programmes\/([a-z0-9-]+)$/);
  if (detailMatch) {
    return { view: 'detail', slug: detailMatch[1] };
  }
  if (hash === '#/programmes') {
    return { view: 'directory' };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [selectedDirection, setSelectedDirection] = useState<'all' | DirectionId>('all');
  const [selectedPartner, setSelectedPartner] = useState<'all' | string>('all');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySlug, setEnquirySlug] = useState<string>('');
  const [activePartnerModal, setActivePartnerModal] = useState<PartnerInfo | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToSection = (sectionId: string) => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const navigateHome = (sectionId?: string) => {
    if (window.location.hash !== '' && window.location.hash !== '#/') {
      window.history.pushState(null, '', '#/');
    }
    setRoute({ view: 'home' });

    if (sectionId) {
      setTimeout(() => scrollToSection(sectionId), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openDirectory = (
    direction: 'all' | DirectionId = 'all',
    partner: 'all' | string = 'all'
  ) => {
    setSelectedDirection(direction);
    setSelectedPartner(partner);
    window.location.hash = '#/programmes';
    setRoute({ view: 'directory' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProgrammeDetail = (slug: string) => {
    window.location.hash = `#/programmes/${slug}`;
    setRoute({ view: 'detail', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openEnquiryModal = (preselectSlug = '') => {
    setEnquirySlug(preselectSlug);
    setEnquiryOpen(true);
  };

  const activeProgramme =
    route.view === 'detail'
      ? PROGRAMMES.find((prog) => prog.slug === route.slug) ?? null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentView={route.view}
        onNavigateHome={navigateHome}
        onOpenDirectory={() => openDirectory('all', 'all')}
        onOpenEnquiry={() => openEnquiryModal()}
      />

      {route.view === 'detail' && activeProgramme ? (
        <ProgrammeDetailPage
          programme={activeProgramme}
          onBackHome={() => navigateHome()}
          onBackToDirectory={() => openDirectory(activeProgramme.directionId, 'all')}
          onOpenProgramme={openProgrammeDetail}
          onApplyForProgramme={(slug) => openEnquiryModal(slug)}
        />
      ) : route.view === 'directory' ? (
        <ProgrammesDirectoryPage
          selectedDirection={selectedDirection}
          selectedPartner={selectedPartner}
          onSelectDirection={setSelectedDirection}
          onSelectPartner={setSelectedPartner}
          onOpenProgramme={openProgrammeDetail}
          onBackHome={() => navigateHome()}
        />
      ) : (
        <main className="flex-1">
          <HeroSection
            onExploreProgrammes={() => scrollToSection('directions')}
            onGetGuidance={() => openEnquiryModal()}
          />

          <ValuePropositionSection />

          <DirectionsGridSection
            onSelectProgramme={openProgrammeDetail}
          />

          <AboutYenepoyaUniversitySection />

          <PartnershipDiagramSection
            onSelectPartner={(partnerId) => openDirectory('all', partnerId)}
          />

          <StrategicPartnershipsSection
            onReadMorePartner={(partner) => setActivePartnerModal(partner)}
          />

          <KozhikodeCampusBanner
            onDiscoverInstitute={() => openEnquiryModal()}
          />

          <AdmissionJourneyAndCtaSection
            onTalkToAdvisor={() => openEnquiryModal()}
            onExploreProgrammes={() => openDirectory('all', 'all')}
          />

          <FaqSection />

          <AdvisorContactSection />
        </main>
      )}

      <Footer
        onNavigateHome={navigateHome}
        onOpenDirectory={() => openDirectory('all', 'all')}
        onOpenEnquiry={() => openEnquiryModal()}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        preselectedSlug={enquirySlug}
        onClose={() => setEnquiryOpen(false)}
      />

      <PartnerDetailModal
        partner={activePartnerModal}
        onClose={() => setActivePartnerModal(null)}
        onOpenProgramme={openProgrammeDetail}
      />
    </div>
  );
}
