import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { FormationsPage } from './components/FormationsPage';
import { ContactPage } from './components/ContactPage';
import { CandidatureModal } from './components/CandidatureModal';
import type { PageId } from './data/content';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('accueil');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalFormation, setModalFormation] = useState<string | undefined>(undefined);
  const [modalMode, setModalMode] = useState<'cohorte' | 'formation'>('cohorte');

  useEffect(() => {
    const titles: Record<PageId, string> = {
      accueil: 'DIGITAL SKILL — Mentorat Génie Logiciel 2027',
      formations: 'DIGITAL SKILL — Formations',
      contact: 'DIGITAL SKILL — Contact',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  const handleNavigate = (page: PageId, sectionId?: string) => {
    const changingPage = page !== currentPage;
    setCurrentPage(page);

    if (sectionId) {
      const scroll = () => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };
      if (changingPage) {
        requestAnimationFrame(() => requestAnimationFrame(scroll));
      } else {
        scroll();
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenModal = (formation?: string) => {
    if (formation && currentPage === 'formations') {
      setModalMode('formation');
      setModalFormation(formation);
    } else if (formation && currentPage !== 'accueil') {
      setModalMode('formation');
      setModalFormation(formation);
    } else {
      setModalMode('cohorte');
      setModalFormation(formation);
    }
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenModal={handleOpenModal}
      />

      {currentPage === 'accueil' && <HomePage onOpenModal={handleOpenModal} />}
      {currentPage === 'formations' && <FormationsPage onOpenModal={handleOpenModal} />}
      {currentPage === 'contact' && <ContactPage />}

      <Footer onNavigate={handleNavigate} />

      <CandidatureModal
        open={modalOpen}
        initialFormation={modalFormation}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
