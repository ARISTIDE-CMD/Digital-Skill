'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { FAQ_ITEMS } from '@/data/content';

interface ContactSubmission {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'digital_skill_contacts';

export function ContactPage() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('cohorte-2027');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const record: ContactSubmission = {
      id: `${Date.now()}`,
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: ContactSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }

    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contact@digitalskill.tech');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSelectChannel = (presetSubject: string) => {
    setSubject(presetSubject);
    setSubmitted(false);
    const section = document.getElementById('formulaire-contact');
    section?.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('contact-nom');
    if (nameInput instanceof HTMLInputElement) {
      nameInput.focus({ preventScroll: true });
    }
  };

  return (
    <main className="flex-1">
      {/* 1. EN-TÊTE CONTACT */}
      <section className="relative overflow-hidden pt-12 pb-12 md:pt-16 md:pb-14 px-4 md:px-8">
        <div
          className="absolute top-0 right-0 w-72 h-72 ds-pixel-grid opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto flex flex-col gap-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant w-fit">
            <span className="font-label text-label-sm">Réponse sous 24h • Cohortes 2027</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
            Échangeons sur votre projet de{' '}
            <span className="text-light-secondary">soutenance</span>
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Une question sur le mentorat de 12 semaines, les modalités de cohorte ou le diagnostic
            initial ? Contactez directement l&apos;équipe pédagogique Digital Skill.
          </p>
        </div>
      </section>

      {/* 2. FORMULAIRE & CARTE DE CONTACT VERRE DÉPOLI */}
      <section id="formulaire-contact" className="pb-16 md:pb-20 px-4 md:px-8 scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Colonne gauche : Formulaire */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-md bg-light-surface-elevated border border-light-outline-variant shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Envoyer un message
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Indiquez votre filière et votre idée de sujet pour recevoir un premier retour.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-md bg-light-primary-container text-light-on-primary-container flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-light-primary">
                      Message envoyé !
                    </span>
                    <span className="font-body text-body-sm text-light-on-primary-container">
                      Merci {name || 'pour votre message'}. Un mentor Digital Skill vous répondra
                      sous 24h.
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-emeraude-profond transition-colors w-fit cursor-pointer"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-nom"
                      className="font-label text-label-lg text-light-on-surface"
                    >
                      Nom complet
                    </label>
                    <input
                      id="contact-nom"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Moussa Diallo"
                      className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-whatsapp"
                      className="font-label text-label-lg text-light-on-surface"
                    >
                      Téléphone / WhatsApp
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-label-lg text-light-on-surface"
                    >
                      Adresse email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="etudiant@ecole.edu"
                      className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-objet"
                      className="font-label text-label-lg text-light-on-surface"
                    >
                      Objet
                    </label>
                    <select
                      id="contact-objet"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                    >
                      <option value="cohorte-2027">Candidature Cohorte Janvier 2027</option>
                      <option value="diagnostic">Planifier un diagnostic initial (30 min)</option>
                      <option value="formations">Renseignement sur les ateliers</option>
                      <option value="partenariat">Partenariat établissement / BTS</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Votre message ou idée de MVP
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez brièvement votre sujet de soutenance ou vos objectifs techniques..."
                    className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-accent text-light-on-accent font-label text-label-lg hover:bg-cyan-eclat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-95 transition-all duration-150 shadow-sm cursor-pointer"
                  >
                    <span>Envoyer le message</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Colonne droite : Canaux directs + Horaires */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="ds-glass rounded-md p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                  Canaux directs
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Joindre un mentor rapidement
                </h2>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectChannel('cohorte-2027')}
                  className="p-4 rounded-md bg-light-surface-elevated border border-light-outline-variant hover:border-turquoise-menthe flex items-center justify-between gap-4 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary-container text-light-secondary shrink-0">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface">
                        WhatsApp Mentorat
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Échanges directs &amp; inscriptions
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-secondary shrink-0"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectChannel('formations')}
                  className="p-4 rounded-md bg-light-surface-elevated border border-light-outline-variant hover:border-turquoise-menthe flex items-center justify-between gap-4 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary-container text-light-secondary shrink-0">
                      <Globe className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface">
                        Page Facebook Digital Skill
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Actualités &amp; dates de rentrée
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-secondary shrink-0"
                    aria-hidden="true"
                  />
                </button>

                <div className="p-4 rounded-md bg-light-surface-elevated border border-light-outline-variant flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary-container text-light-secondary shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface">
                        Email pédagogique
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        contact@digitalskill.tech
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-variant hover:bg-light-primary-container text-light-primary font-label text-label-sm transition-colors shrink-0 cursor-pointer"
                    aria-label="Copier l'adresse email"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-light-secondary" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>

            <article className="p-6 rounded-md bg-dark-surface text-dark-on-surface border border-dark-outline-variant flex flex-col gap-4">
              <span className="px-3 py-1 rounded-full bg-dark-surface-container text-dark-primary font-label text-label-sm w-fit">
                Permanences &amp; Séances
              </span>
              <h3 className="font-title text-title-lg text-dark-on-surface">
                Horaires de la cohorte
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Mercredi (14h–17h) et Samedi (09h–12h) en présentiel ou hybride, avec un point
                individuel de 15 minutes chaque vendredi.
              </p>
              <div className="pt-2 border-t border-dark-outline-variant flex items-center justify-between gap-4">
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Effectif max par mentor
                </span>
                <span className="font-label text-label-lg text-dark-primary tabular-nums whitespace-nowrap">
                  10–15 étudiants
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. QUESTIONS FRÉQUENTES */}
      <section className="bg-light-surface-variant py-16 px-4 md:px-8 border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Questions fréquentes
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Avant de candidater
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {FAQ_ITEMS.map((faq) => (
              <article
                key={faq.question}
                className="h-full p-6 rounded-md bg-light-surface-elevated border border-light-outline-variant flex flex-col gap-2"
              >
                <h3 className="font-title text-title-md text-light-on-surface">{faq.question}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
