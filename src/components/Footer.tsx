import type { PageId } from '../data/content';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-dark-surface text-dark-on-surface py-12 px-4 md:px-8 border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'accueil')}
            className="font-title text-title-lg text-dark-on-surface text-left hover:text-dark-primary transition-colors cursor-pointer w-fit"
          >
            DIGITAL SKILL
          </button>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Apprendre • Comprendre • Construire — Mentorat Génie Logiciel 2027
          </span>
        </div>

        <nav aria-label="Navigation de pied de page" className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'methode')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Méthode 20/60/20
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'programme')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Programme
          </button>
          <button
            type="button"
            onClick={() => onNavigate('formations')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Formations
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'outils')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Boîte à outils
          </button>
          <button
            type="button"
            onClick={() => onNavigate('accueil', 'cohortes')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Cohortes 2027
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
