import { useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  Bot,
  CloudCheck,
  CreditCard,
  Flag,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import {
  JURY_CRITERIA,
  METHOD_STEPS,
  PILLARS,
  PROGRAM_PHASES,
  TOOLBOX_ITEMS,
  type ProgramPhase,
  type ToolboxItem,
} from '../data/content';

interface HomePageProps {
  onOpenModal: (formation?: string) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_emerald_glass_1798673512785.jpg';
const ATELIER_IMAGE = '/src/assets/images/mentorat_atelier_1798673514105.jpg';

function ToolboxIcon({ id }: { id: ToolboxItem['id'] }) {
  switch (id) {
    case 'school':
      return <GraduationCap className="w-6 h-6 text-turquoise-menthe" aria-hidden="true" />;
    case 'ai':
      return <Bot className="w-6 h-6 text-turquoise-menthe" aria-hidden="true" />;
    case 'cloud':
      return <CloudCheck className="w-6 h-6 text-turquoise-menthe" aria-hidden="true" />;
    case 'payments':
      return <CreditCard className="w-6 h-6 text-turquoise-menthe" aria-hidden="true" />;
  }
}

export function HomePage({ onOpenModal }: HomePageProps) {
  const [activePhaseId, setActivePhaseId] = useState<ProgramPhase['id']>('m1');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [atelierImgFailed, setAtelierImgFailed] = useState(false);

  const activePhase =
    PROGRAM_PHASES.find((phase) => phase.id === activePhaseId) ?? PROGRAM_PHASES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = PROGRAM_PHASES[(index + 1) % PROGRAM_PHASES.length];
      setActivePhaseId(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        PROGRAM_PHASES[(index - 1 + PROGRAM_PHASES.length) % PROGRAM_PHASES.length];
      setActivePhaseId(prev.id);
    }
  };

  return (
    <main id="accueil" className="flex-1">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-24 px-4 md:px-8">
        <div
          className="absolute top-0 right-0 w-72 h-72 ds-pixel-grid opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant">
              <span className="font-label text-label-sm">
                Janvier – Avril 2027 • 2e année Génie Logiciel
              </span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Maîtrisez votre projet de soutenance{' '}
              <span className="text-light-secondary">2027</span> sans subir votre code.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              12 semaines d&apos;accompagnement intensif : cadrage d&apos;un MVP réaliste,
              accélération par l&apos;IA encadrée (Google Antigravity &amp; Gemini), déploiement
              cloud gratuit et préparation au jury.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('Mentorat Soutenance 2027 (12 sem.)')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-accent text-light-on-accent font-label text-label-lg hover:bg-cyan-eclat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-95 transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Rejoindre la cohorte</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#programme"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-surface-elevated text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explorer les 12 semaines</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-light-outline-variant w-full max-w-xl">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  12 sem.
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Janv. à Mars 2027
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  20/60/20
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Pédagogie pratique
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  10–15
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Étudiants / mentor
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-elevated shadow-lg">
              {heroImgFailed ? (
                <div className="w-full h-80 md:h-96 bg-gradient-to-br from-vert-brume via-blanc-glace-menthe to-light-surface flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <ShieldCheck className="w-12 h-12 text-light-secondary" aria-hidden="true" />
                  <span className="font-title text-title-md text-light-primary">
                    Architecture logicielle Digital Skill
                  </span>
                </div>
              ) : (
                <img
                  src={HERO_IMAGE}
                  alt="Illustration 3D verre dépoli et architecture logicielle Digital Skill"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-80 md:h-96 object-cover"
                />
              )}
            </div>

            <div className="ds-glass rounded-md p-4 mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6 lg:max-w-xs flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-accent shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-primary">
                  Règle d&apos;or anti-copier-coller
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Audit oral éclair de 3 min chaque semaine : 100 % du code compris.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MÉTHODE PÉDAGOGIQUE & 5 PILIERS */}
      <section
        id="methode"
        className="bg-light-surface-variant py-16 md:py-20 px-4 md:px-8 border-y border-light-outline-variant scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                Apprendre • Comprendre • Construire
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                La méthode <span className="text-light-secondary">20/60/20</span> : zéro théorie
                superflue
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-light-on-surface-variant text-pretty">
              Deux séances pratiques de 3 heures par semaine (6h/semaine) complétées par 15
              minutes de point individuel le vendredi pour débloquer chaque étudiant.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {METHOD_STEPS.map((step) => (
                <article
                  key={step.title}
                  className={
                    step.featured
                      ? 'p-6 rounded-md bg-light-primary text-light-on-primary flex flex-col sm:flex-row sm:items-start gap-4'
                      : 'p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant flex flex-col sm:flex-row sm:items-start gap-4'
                  }
                >
                  <span
                    className={
                      step.featured
                        ? 'px-3 py-1 rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/30 font-label text-label-sm tabular-nums shrink-0 w-fit'
                        : 'px-3 py-1 rounded-full bg-light-primary-container text-light-primary font-label text-label-sm tabular-nums shrink-0 w-fit'
                    }
                  >
                    {step.ratio}
                  </span>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h3
                      className={`font-title text-title-lg ${
                        step.featured ? 'text-dark-on-surface' : 'text-light-on-surface'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`font-body text-body-md text-pretty ${
                        step.featured
                          ? 'text-dark-on-surface-variant'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-6 p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant">
              <div className="rounded-default overflow-hidden">
                {atelierImgFailed ? (
                  <div className="w-full h-60 bg-gradient-to-br from-dark-surface to-dark-surface-container flex flex-col items-center justify-center gap-2 p-6 text-center text-dark-on-surface">
                    <GraduationCap className="w-10 h-10 text-dark-primary" aria-hidden="true" />
                    <span className="font-title text-title-md">
                      Atelier de pair-programming Digital Skill
                    </span>
                  </div>
                ) : (
                  <img
                    src={ATELIER_IMAGE}
                    alt="Séance de pair-programming Digital Skill avec mentor"
                    referrerPolicy="no-referrer"
                    onError={() => setAtelierImgFailed(true)}
                    className="w-full h-60 object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Les 5 piliers du dispositif
                </h3>
                <div className="flex flex-wrap gap-2">
                  {PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="px-3 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMME DÉTAILLÉ SEMAINE PAR SEMAINE */}
      <section id="programme" className="py-16 md:py-20 px-4 md:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                Architecture globale &amp; jalons
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Un parcours balisé jusqu&apos;en{' '}
                <span className="text-light-secondary">Avril</span>
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Chaque mois se conclut par un jalon obligatoire vérifié par le mentor avant de passer
              à l&apos;étape suivante.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            <div
              role="tablist"
              aria-label="Phases du programme 2027"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-light-secondary-container border border-light-outline-variant w-fit"
            >
              {PROGRAM_PHASES.map((phase, idx) => {
                const selected = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    id={`tab-${phase.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${phase.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActivePhaseId(phase.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`px-5 py-2.5 rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      selected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {phase.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activePhase.id}`}
              aria-labelledby={`tab-${activePhase.id}`}
              tabIndex={0}
              className="flex flex-col gap-6"
            >
              {activePhase.weeks ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                    {activePhase.weeks.map((week) => (
                      <article
                        key={week.week}
                        className="h-full flex flex-col justify-between gap-4 p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant shadow-sm"
                      >
                        <div className="flex flex-col gap-3">
                          <span className="font-label text-label-sm text-light-secondary tabular-nums">
                            {week.week}
                          </span>
                          <h3 className="font-title text-title-lg text-light-on-surface">
                            {week.title}
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {week.description}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm w-fit">
                          {week.deliverable}
                        </span>
                      </article>
                    ))}
                  </div>

                  {activePhase.milestone && (
                    <div className="p-5 rounded-md bg-light-primary text-light-on-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Flag className="w-6 h-6 text-dark-primary shrink-0" aria-hidden="true" />
                        <span className="font-title text-title-md text-dark-on-surface">
                          {activePhase.milestone}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm w-fit shrink-0 tabular-nums">
                        {activePhase.phaseTag}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                activePhase.spotlight && (
                  <div className="p-8 rounded-md bg-light-surface-elevated border border-light-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex flex-col gap-3 max-w-2xl">
                      <span className="font-label text-label-sm text-light-secondary">
                        {activePhase.spotlight.eyebrow}
                      </span>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {activePhase.spotlight.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {activePhase.spotlight.description}
                      </p>
                    </div>
                    <span className="px-4 py-2 rounded-full bg-light-accent text-light-on-accent font-label text-label-sm shrink-0">
                      {activePhase.spotlight.badge}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOÎTE À OUTILS & STACKS GRATUITES */}
      <section
        id="outils"
        className="bg-light-surface-variant py-16 md:py-20 px-4 md:px-8 border-y border-light-outline-variant scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Écosystème professionnel gratuit
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              L&apos;arsenal complet activé dès la{' '}
              <span className="text-light-secondary">Semaine 1</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {TOOLBOX_ITEMS.map((item) => (
              <article
                key={item.id}
                className="h-full p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant flex flex-col gap-4"
              >
                <ToolboxIcon id={item.id} />
                <h3 className="font-title text-title-lg text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BLOC IMMERSIF SOMBRE — COHORTES & GRILLE JURY */}
      <section id="cohortes" className="py-16 md:py-20 px-4 md:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto rounded-lg bg-dark-surface text-dark-on-surface p-8 md:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="px-3 py-1 rounded-full bg-dark-surface-container text-dark-primary border border-dark-outline-variant font-label text-label-sm w-fit">
                Spécial Rentrée • Places limitées
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
                Cohorte Janvier <span className="text-dark-primary">2027</span> : 10 à 15
                étudiants par mentor
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                Un effectif volontairement restreint pour garantir les audits oraux individuels
                chaque semaine et un suivi jusqu&apos;au passage officiel devant le jury.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm text-dark-primary">
                    RYTHME HEBDOMADAIRE
                  </span>
                  <span className="font-title text-title-md text-dark-on-surface text-balance">
                    Mercredi 14h–17h &amp; Samedi 09h–12h
                  </span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    + 15 min de point individuel le vendredi
                  </span>
                </div>
                <div className="p-4 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm text-dark-primary">
                    STACKS AUTORISÉES
                  </span>
                  <span className="font-title text-title-md text-dark-on-surface">
                    React/Next.js, Laravel, Node, Django
                  </span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    + Supabase / Firebase &amp; GitHub Projects
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('Mentorat Soutenance 2027 (12 sem.)')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-cyan-eclat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary active:scale-95 transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Réserver ma place en cohorte</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <article className="flex flex-col gap-5 p-6 rounded-md bg-dark-surface-container text-dark-on-surface-container border border-dark-outline-variant">
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-dark-on-surface">
                    Grille d&apos;évaluation Jury
                  </h3>
                  <p className="font-body text-body-sm text-dark-primary">
                    Critères validés avant la soutenance officielle
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {JURY_CRITERIA.map((criterion, idx) => (
                    <div
                      key={criterion.label}
                      className={`flex items-center justify-between gap-4 ${
                        idx < JURY_CRITERIA.length - 1
                          ? 'border-b border-dark-outline-variant pb-2'
                          : ''
                      }`}
                    >
                      <span className="font-body text-body-sm text-dark-on-surface-variant">
                        {criterion.label}
                      </span>
                      <span className="font-label text-label-lg text-dark-primary tabular-nums shrink-0 whitespace-nowrap">
                        {criterion.weight}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    Tarif mensuel ou forfait 3 mois (accès Antigravity &amp; suivi inclus).
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
