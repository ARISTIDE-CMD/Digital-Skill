import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { PageId } from '../data/content';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
  onOpenModal: (formation?: string) => void;
}

export function Navbar({ currentPage, onNavigate, onOpenModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageId, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 px-4 md:px-8 pt-4">
      <nav
        aria-label="Navigation principale"
        className="max-w-7xl mx-auto ds-glass rounded-full px-3 sm:px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-3 sm:gap-6"
      >
        <button
          type="button"
          onClick={() => handleLinkClick('accueil', 'accueil')}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full cursor-pointer"
        >
          <BrandMark />
          <span className="flex flex-col min-w-0">
            <span className="font-title text-title-md text-light-primary tracking-tight leading-none whitespace-nowrap">
              DIGITAL SKILL
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-secondary leading-none mt-1 whitespace-nowrap">
              Mentorat Génie Logiciel
            </span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'methode')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            Méthode
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'programme')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            Programme 12 sem.
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('formations')}
            className={`font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm ${
              currentPage === 'formations'
                ? 'text-light-primary underline underline-offset-8 decoration-2 decoration-turquoise-menthe'
                : 'text-light-on-surface-variant hover:text-light-secondary'
            }`}
          >
            Formations
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'cohortes')}
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
          >
            Cohortes
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm ${
              currentPage === 'contact'
                ? 'text-light-primary underline underline-offset-8 decoration-2 decoration-turquoise-menthe'
                : 'text-light-on-surface-variant hover:text-light-secondary'
            }`}
          >
            Contact
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              currentPage === 'contact'
                ? handleLinkClick('contact', 'formulaire-contact')
                : onOpenModal()
            }
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-light-accent text-light-on-accent font-label text-label-lg hover:bg-cyan-eclat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-95 transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Candidater</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-elevated border border-light-outline-variant text-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 ds-glass rounded-lg p-3 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'methode')}
            className="w-full text-left px-4 py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Méthode 20/60/20
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'programme')}
            className="w-full text-left px-4 py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Programme 12 semaines
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('formations')}
            className={`w-full text-left px-4 py-3 rounded-md font-label text-label-lg transition-colors cursor-pointer ${
              currentPage === 'formations'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-primary-container'
            }`}
          >
            Formations
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'outils')}
            className="w-full text-left px-4 py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Boîte à outils
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('accueil', 'cohortes')}
            className="w-full text-left px-4 py-3 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Cohortes 2027
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`w-full text-left px-4 py-3 rounded-md font-label text-label-lg transition-colors cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-primary-container'
            }`}
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
