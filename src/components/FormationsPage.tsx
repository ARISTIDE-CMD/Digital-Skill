'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FORMATION_FILTERS, FORMATIONS, type FormationCategory } from '@/data/content';
import { useSiteModal } from './SiteShell';

export function FormationsPage() {
  const { openModal } = useSiteModal();
  const [selectedCategory, setSelectedCategory] = useState<FormationCategory>('all');

  const visibleFormations =
    selectedCategory === 'all'
      ? FORMATIONS
      : FORMATIONS.filter((formation) => formation.category === selectedCategory);

  return (
    <main className="flex-1">
      {/* 1. EN-TÊTE FORMATIONS */}
      <section className="relative overflow-hidden pt-12 pb-12 md:pt-16 md:pb-16 px-4 md:px-8">
        <div
          className="absolute top-0 right-0 w-72 h-72 ds-pixel-grid opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant w-fit">
            <span className="font-label text-label-sm">
              Apprendre • Comprendre • Construire
            </span>
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-8 font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Nos formations pratiques en{' '}
              <span className="text-light-secondary">Génie Logiciel</span>
            </h1>
            <p className="lg:col-span-4 font-body text-body-lg text-light-on-surface-variant text-pretty">
              Des parcours ciblés selon la règle 20/60/20 pour bâtir un MVP fonctionnel, déployé
              et compris à 100 %.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les formations"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-light-secondary-container border border-light-outline-variant w-fit mt-2"
          >
            {FORMATION_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`px-5 py-2 rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. CATALOGUE DES FORMATIONS */}
      <section className="pb-16 md:pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleFormations.map((formation) => {
            if (formation.featured) {
              return (
                <article
                  key={formation.id}
                  className="h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-light-primary text-light-on-primary shadow-md"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/30 font-label text-label-sm">
                        {formation.kicker}
                      </span>
                      <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                        {formation.duration}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-dark-on-surface text-balance">
                      {formation.title}
                    </h2>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {formation.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {formation.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-dark-surface-container text-dark-on-surface-container font-label text-label-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openModal({ mode: 'formation', formation: formation.modalValue })
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-cyan-eclat transition-colors cursor-pointer"
                  >
                    <span>{formation.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            }

            return (
              <article
                key={formation.id}
                className="h-full flex flex-col justify-between gap-6 p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant shadow-sm"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                      {formation.kicker}
                    </span>
                    <span className="font-label text-label-sm text-light-secondary tabular-nums">
                      {formation.duration}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                    {formation.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {formation.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {formation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openModal({ mode: 'formation', formation: formation.modalValue })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span>{formation.ctaLabel}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. BLOC SOMBRE — GARANTIES PÉDAGOGIQUES */}
      <section className="py-12 md:py-16 px-4 md:px-8 bg-light-surface-variant border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto rounded-lg bg-dark-surface text-dark-on-surface p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-sm text-dark-primary uppercase tracking-wider">
              Suivi pédagogique intégré
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
              Chaque formation inclut le <span className="text-dark-primary">Kanban GitHub</span>{' '}
              et l&apos;audit oral
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
              Toute tâche bloquée plus de 48h déclenche une intervention ciblée du mentor. Aucun
              étudiant ne reste isolé devant son code.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() =>
                openModal({
                  mode: 'formation',
                  formation: 'Programme complet Digital Skill 2027',
                })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-cyan-eclat transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Demander le programme</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
