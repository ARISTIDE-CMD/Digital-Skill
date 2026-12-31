import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-dark-surface text-dark-on-surface py-12 px-4 md:px-8 border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="font-title text-title-lg text-dark-on-surface text-left hover:text-dark-primary transition-colors w-fit"
          >
            DIGITAL SKILL
          </Link>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            Apprendre • Comprendre • Construire — Mentorat Génie Logiciel 2027
          </span>
        </div>

        <nav aria-label="Navigation de pied de page" className="flex flex-wrap items-center gap-6">
          <Link
            href="/#methode"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Méthode 20/60/20
          </Link>
          <Link
            href="/#programme"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Programme
          </Link>
          <Link
            href="/formations"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Formations
          </Link>
          <Link
            href="/#outils"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Boîte à outils
          </Link>
          <Link
            href="/#cohortes"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Cohortes 2027
          </Link>
          <Link
            href="/contact"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors whitespace-nowrap"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
