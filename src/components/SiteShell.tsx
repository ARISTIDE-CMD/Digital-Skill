'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CandidatureModal } from './CandidatureModal';

interface SiteModalContextValue {
  openModal: (options?: { mode?: 'cohorte' | 'formation'; formation?: string }) => void;
}

const SiteModalContext = createContext<SiteModalContextValue | null>(null);

export function useSiteModal() {
  const ctx = useContext(SiteModalContext);
  if (!ctx) {
    throw new Error('useSiteModal must be used inside SiteShell');
  }
  return ctx;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'cohorte' | 'formation'>('cohorte');
  const [modalFormation, setModalFormation] = useState<string | undefined>(undefined);

  const openModal = (options?: { mode?: 'cohorte' | 'formation'; formation?: string }) => {
    setModalMode(options?.mode ?? 'cohorte');
    setModalFormation(options?.formation);
    setModalOpen(true);
  };

  return (
    <SiteModalContext.Provider value={{ openModal }}>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
        <Navbar onOpenModal={openModal} />
        {children}
        <Footer />
        <CandidatureModal
          open={modalOpen}
          initialFormation={modalFormation}
          mode={modalMode}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </SiteModalContext.Provider>
  );
}
