export type PageId = 'accueil' | 'formations' | 'contact';

export interface WeekModule {
  week: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProgramPhase {
  id: 'm1' | 'm2' | 'm3' | 'm4';
  label: string;
  weeks?: WeekModule[];
  milestone?: string;
  phaseTag?: string;
  spotlight?: {
    eyebrow: string;
    title: string;
    description: string;
    badge: string;
  };
}

export interface MethodStep {
  ratio: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface ToolboxItem {
  id: 'school' | 'ai' | 'cloud' | 'payments';
  title: string;
  description: string;
}

export interface JuryCriterion {
  label: string;
  weight: string;
}

export type FormationCategory = 'all' | 'mentorat' | 'stacks' | 'ia-cloud';

export interface FormationItem {
  id: string;
  category: Exclude<FormationCategory, 'all'>;
  kicker: string;
  duration: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  modalValue: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const METHOD_STEPS: MethodStep[] = [
  {
    ratio: '20 % • 35 min',
    title: 'Apport ciblé',
    description:
      "Capsule technique ciblée : démonstration d'un concept clé, d'un outil ou d'une technique de prompting structuré.",
  },
  {
    ratio: '60 % • 1h50',
    title: 'Production accompagnée',
    description:
      "Atelier pratique sur le projet réel de l'étudiant : pair-programming, résolution de blocages et intégration.",
    featured: true,
  },
  {
    ratio: '20 % • 35 min',
    title: 'Contrôle & Documentation',
    description:
      'Revue de commits Git, audit oral éclair (5 min/étudiant) et mise à jour du journal de bord technique.',
  },
];

export const PILLARS: string[] = [
  '1. Projet MVP de soutenance',
  '2. Architecture MVC & API REST',
  '3. IA encadrée (Antigravity / Gemini)',
  '4. Écosystème Cloud gratuit',
  '5. Mémoire & Jury blanc',
];

export const PROGRAM_PHASES: ProgramPhase[] = [
  {
    id: 'm1',
    label: 'Mois 1 • Janvier',
    weeks: [
      {
        week: 'SEMAINE 01',
        title: 'Diagnostic & Cadrage IA',
        description:
          "Test pratique 30 min, activation GitHub Student Pack, installation d'Antigravity et audit du sujet.",
        deliverable: 'Cahier MVP + Kanban',
      },
      {
        week: 'SEMAINE 02',
        title: 'Modélisation & Maquettes',
        description:
          'MCD/MLD sur dbdiagram.io, diagrammes UML via Mermaid + IA et wireframes des 5 écrans clés.',
        deliverable: 'Script SQL + 3 UML',
      },
      {
        week: 'SEMAINE 03',
        title: 'Git & Connexion Cloud',
        description:
          'Commits atomiques, protection .env, initialisation du projet et connexion Supabase ou Firebase.',
        deliverable: 'BD Cloud + Journal S3',
      },
      {
        week: 'SEMAINE 04',
        title: 'Sprint 0 : Auth & CRUD',
        description:
          "Routage, composants, système d'authentification complet, 1er module CRUD et 1er audit oral.",
        deliverable: 'Audit Oral S4 validé',
      },
    ],
    milestone:
      'Jalon 1 (31 janv. 2027) : Projet cadré, base de données en ligne & socle Auth/CRUD livré',
    phaseTag: 'Phase 1 / 4',
  },
  {
    id: 'm2',
    label: 'Mois 2 • Février',
    weeks: [
      {
        week: 'SEMAINE 05',
        title: 'Sprint 1 : Cœur Métier',
        description:
          'Implémentation des 2 fonctionnalités principales à forte valeur ajoutée et validation client/serveur.',
        deliverable: '50 % cœur métier',
      },
      {
        week: 'SEMAINE 06',
        title: 'APIs REST & Sandbox',
        description:
          'Tests sur Hoppscotch et intégration paiement Sandbox (NotchPay, CinetPay, Stripe) ou emails/PDF.',
        deliverable: 'Intégration active',
      },
      {
        week: 'SEMAINE 07',
        title: 'Rôles & Sécurité RLS',
        description:
          'Permissions Admin/Gestionnaire/Utilisateur, tableau de bord statistique et protection des routes.',
        deliverable: '85 % app codée',
      },
      {
        week: 'SEMAINE 08',
        title: 'Crash-Test MVP',
        description:
          'Démo de 10 min devant la promotion, audit de code à chaud et arbitrage du périmètre final.',
        deliverable: 'MVP validé',
      },
    ],
    milestone:
      'Jalon 2 (28 févr. 2027) : MVP complet, sécurisé & démontrable devant la promotion',
    phaseTag: 'Phase 2 / 4',
  },
  {
    id: 'm3',
    label: 'Mois 3 • Mars',
    weeks: [
      {
        week: 'SEMAINE 09',
        title: 'Déploiement & CI/CD',
        description:
          'Build de production sur Vercel/Netlify & Render/Koyeb, domaine étudiant .me/.tech en HTTPS.',
        deliverable: 'Lien HTTPS actif',
      },
      {
        week: 'SEMAINE 10',
        title: 'Tests & Plan Offline',
        description:
          'Chasse aux bugs croisée, peuplement de données réalistes, version localhost et vidéo HD de secours.',
        deliverable: 'Code Freeze + Vidéo',
      },
      {
        week: 'SEMAINE 11',
        title: 'Rapport Technique',
        description:
          'Assemblage des 8 entrées du journal de bord, intégration des diagrammes et relecture humaine.',
        deliverable: 'Mémoire prêt',
      },
      {
        week: 'SEMAINE 12',
        title: 'Soutenances Blanches',
        description:
          '10–12 slides percutants, simulation 15 min démo + 15 min questions pièges et débriefing.',
        deliverable: 'Jury blanc validé',
      },
    ],
    milestone:
      'Jalon 3 (31 mars 2027) : Application en ligne, rapport imprimable & jury blanc validé',
    phaseTag: 'Phase 3 / 4',
  },
  {
    id: 'm4',
    label: 'Avril • Jury',
    spotlight: {
      eyebrow: 'AVRIL 2027 • ACCOMPAGNEMENT FINAL',
      title: 'Jalon 4 : Soutenance officielle réussie',
      description:
        "Ajustements mineurs post-jury blanc, vérification des serveurs avant le jour J (mise en veille Render), répétitions ciblées et assistance jusqu'au passage officiel.",
      badge: '100 % prêt pour le jury',
    },
  },
];

export const TOOLBOX_ITEMS: ToolboxItem[] = [
  {
    id: 'school',
    title: 'Offres Étudiantes',
    description:
      'GitHub Student Developer Pack, Azure for Students (100 $), JetBrains, Figma & Canva Éducation.',
  },
  {
    id: 'ai',
    title: 'IA & IDE Modernes',
    description:
      'Google Antigravity, Gemini et VS Code pour générer, tester et déboguer sous contrôle humain.',
  },
  {
    id: 'cloud',
    title: 'Cloud & BaaS',
    description:
      'Déploiement continu sur Vercel, Netlify, Render ou Koyeb avec base PostgreSQL Supabase.',
  },
  {
    id: 'payments',
    title: 'Paiement Sandbox',
    description:
      'Intégration réaliste Mobile Money (OM/MoMo) et cartes via NotchPay, CinetPay ou Stripe.',
  },
];

export const JURY_CRITERIA: JuryCriterion[] = [
  { label: 'Fonctionnalités réalisées (MVP)', weight: '25 %' },
  { label: 'Maîtrise du code & architecture', weight: '20 %' },
  { label: 'Analyse & conception (UML / BD)', weight: '15 %' },
  { label: 'Tests, fiabilité & déploiement', weight: '15 %' },
  { label: 'Rapport & soutenance orale', weight: '15 %' },
  { label: 'Compréhension & cadrage', weight: '10 %' },
];

export const FORMATION_FILTERS: { id: FormationCategory; label: string }[] = [
  { id: 'all', label: 'Toutes (6)' },
  { id: 'mentorat', label: 'Mentorat Soutenance' },
  { id: 'stacks', label: 'Stacks Web & API' },
  { id: 'ia-cloud', label: 'IA & Cloud' },
];

export const FORMATIONS: FormationItem[] = [
  {
    id: 'mentorat-soutenance',
    category: 'mentorat',
    kicker: 'PARCOURS PHARE',
    duration: '12 semaines',
    title: 'Mentorat Soutenance Génie Logiciel 2027',
    description:
      'Accompagnement de bout en bout pour étudiants de 2e année : cadrage MVP, développement, rapport et jury blanc.',
    tags: ['6h / semaine', 'Audit oral 5 min', '4 Jalons'],
    ctaLabel: 'Choisir ce parcours',
    modalValue: 'Mentorat Soutenance 2027 (12 sem.)',
    featured: true,
  },
  {
    id: 'frontend-react',
    category: 'stacks',
    kicker: 'FRONTEND',
    duration: '4 semaines',
    title: 'Interfaces Modernes : React, Next.js & Tailwind',
    description:
      "Routage, composants UI prêts à l'emploi (Shadcn, Flowbite), formulaires validés et tableaux de bord responsives.",
    tags: ['React / Next.js', 'Tailwind CSS'],
    ctaLabel: "S'inscrire à l'atelier",
    modalValue: 'Interfaces Modernes : React & Next.js',
  },
  {
    id: 'backend-supabase',
    category: 'stacks',
    kicker: 'BACKEND & DATA',
    duration: '4 semaines',
    title: 'APIs REST, SQL & Sécurité Supabase',
    description:
      'Modélisation MCD/MLD sur dbdiagram.io, CRUD sécurisés (Node, Laravel ou Django), règles RLS et tests Hoppscotch.',
    tags: ['Supabase / PostgreSQL', 'Hoppscotch'],
    ctaLabel: "S'inscrire à l'atelier",
    modalValue: 'APIs REST, SQL & Sécurité Supabase',
  },
  {
    id: 'ia-encadree',
    category: 'ia-cloud',
    kicker: 'IA ENCADRÉE',
    duration: '2 semaines',
    title: 'Google Antigravity & Gemini pour Développeurs',
    description:
      'Cycle obligatoire : prompt structuré, génération contrôlée, diagrammes Mermaid, débogage et lecture critique.',
    tags: ['Antigravity', 'Mermaid.live'],
    ctaLabel: "S'inscrire à l'atelier",
    modalValue: 'IA Encadrée : Google Antigravity & Gemini',
  },
  {
    id: 'paiements-sandbox',
    category: 'stacks',
    kicker: 'INTÉGRATIONS',
    duration: '2 semaines',
    title: 'Paiements Mobile Money & Services Tiers',
    description:
      "Intégration en mode Sandbox (NotchPay, CinetPay, Flutterwave, Stripe), envoi d'emails (Resend/Brevo) et QR Codes.",
    tags: ['NotchPay / CinetPay', 'Webhooks'],
    ctaLabel: "S'inscrire à l'atelier",
    modalValue: 'Paiements Mobile Money & Services Tiers',
  },
  {
    id: 'deploiement-cloud',
    category: 'ia-cloud',
    kicker: 'CLOUD & DEVOPS',
    duration: '2 semaines',
    title: 'Déploiement HTTPS, Git & Plan Offline',
    description:
      'CI/CD GitHub sur Vercel/Render/Koyeb, domaine étudiant gratuit (.me/.tech), protection .env et vidéo de secours.',
    tags: ['Vercel / Render', 'GitHub Pack'],
    ctaLabel: "S'inscrire à l'atelier",
    modalValue: 'Déploiement HTTPS, Git & Plan Offline',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quel niveau faut-il pour rejoindre la cohorte ?',
    answer:
      "Le programme s'adresse aux étudiants de 2e année en Génie Logiciel. Un test de positionnement (30 min) en Semaine 1 permet de cibler vos lacunes en HTML/JS/SQL/Git.",
  },
  {
    question: "L'usage de l'IA est-il autorisé pour le projet ?",
    answer:
      'Oui, dès la semaine 1 avec Google Antigravity et Gemini, mais sous contrôle strict : un audit oral hebdomadaire de 3 à 5 min vérifie que vous comprenez 100 % du code.',
  },
  {
    question: 'Les outils cloud recommandés sont-ils payants ?',
    answer:
      'Non. Nous activons ensemble les offres étudiantes gratuites : GitHub Student Pack, Azure (100 $), Vercel, Render, Supabase et les agrégateurs en mode Sandbox.',
  },
  {
    question: 'Quelles sont les modalités tarifaires ?',
    answer:
      "Vous pouvez opter pour un tarif mensuel ou un forfait 3 mois (Janvier – Mars 2027) incluant l'accès Antigravity et l'accompagnement jusqu'à la soutenance d'avril.",
  },
];
