'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface CandidatureModalProps {
  open: boolean;
  initialFormation?: string;
  mode: 'cohorte' | 'formation';
  onClose: () => void;
}

interface CandidatureRecord {
  id: string;
  studentName: string;
  topicOrFormation: string;
  plan?: string;
  mode: 'cohorte' | 'formation';
  createdAt: string;
}

const STORAGE_KEY = 'digital_skill_candidatures';

export function CandidatureModal({
  open,
  initialFormation,
  mode,
  onClose,
}: CandidatureModalProps) {
  const [studentName, setStudentName] = useState('');
  const [topicOrFormation, setTopicOrFormation] = useState('');
  const [plan, setPlan] = useState('forfait-3-mois');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      if (mode === 'formation') {
        setTopicOrFormation(initialFormation || 'Mentorat Soutenance 2027 (12 sem.)');
      } else {
        setTopicOrFormation('');
      }
    }
  }, [open, initialFormation, mode]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const record: CandidatureRecord = {
      id: `${Date.now()}`,
      studentName: studentName.trim(),
      topicOrFormation: topicOrFormation.trim(),
      plan: mode === 'cohorte' ? plan : undefined,
      mode,
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: CandidatureRecord[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...list]));
    } catch {
      // Ignore storage errors gracefully
    }

    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vert-emeraude-fonce/60 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-lg bg-light-surface-elevated border border-light-outline-variant p-6 md:p-8 shadow-xl flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="modal-title" className="font-headline text-headline-md text-light-on-surface">
              {mode === 'formation' ? 'Inscription • Formations' : 'Candidater • Cohorte 2027'}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              10 à 15 places par mentor — réponse sous 24h.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-variant text-light-primary hover:bg-light-primary-container transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-md bg-light-primary-container text-light-on-primary-container flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-body text-body-sm">
                {mode === 'formation'
                  ? 'Demande enregistrée ! Un mentor vous contactera pour planifier votre session.'
                  : 'Candidature enregistrée ! Un mentor vous contactera pour le diagnostic initial.'}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-emeraude-profond transition-colors cursor-pointer"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nom-etudiant"
                className="font-label text-label-lg text-light-on-surface"
              >
                Nom complet
              </label>
              <input
                id="nom-etudiant"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ex. Aïcha Ndiaye"
                className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sujet-ou-formation"
                className="font-label text-label-lg text-light-on-surface"
              >
                {mode === 'formation' ? 'Formation souhaitée' : 'Sujet ou idée de soutenance'}
              </label>
              <input
                id="sujet-ou-formation"
                type="text"
                required
                value={topicOrFormation}
                onChange={(e) => setTopicOrFormation(e.target.value)}
                placeholder={
                  mode === 'formation'
                    ? 'Mentorat Soutenance 2027 (12 sem.)'
                    : 'Ex. Plateforme de prise de rendez-vous médicaux'
                }
                className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
              />
            </div>

            {mode === 'cohorte' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="formule" className="font-label text-label-lg text-light-on-surface">
                  Formule souhaitée
                </label>
                <select
                  id="formule"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface focus:outline-none focus:border-turquoise-menthe focus:ring-2 focus:ring-turquoise-menthe/30"
                >
                  <option value="forfait-3-mois">Forfait 3 mois (Janvier – Mars 2027)</option>
                  <option value="mensuel">Tarif mensuel</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-accent text-light-on-accent font-label text-label-lg hover:bg-cyan-eclat transition-colors cursor-pointer"
            >
              <span>
                {mode === 'formation' ? 'Confirmer ma demande' : 'Envoyer ma candidature'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
