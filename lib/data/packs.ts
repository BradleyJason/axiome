export interface PackOption {
  label: string;
  price: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  who: "client" | "axiome" | "both";
}

export interface PackInclusion {
  category: string;
  items: string[];
}

export interface NotIncluded {
  label: string;
  redirect?: string;
  redirectLabel?: string;
}

export interface Pack {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  duration: string;
  durationDays: string;
  forWho: string;
  objective: string;
  highlight: boolean;
  popularLabel?: string;
  accentColor: string;
  accentSoft: string;
  keyFeatures: string[];
  inclusions: PackInclusion[];
  notIncluded: NotIncluded[];
  options: PackOption[];
  process: ProcessStep[];
  guaranteeDays: number;
  maintenanceReco: string;
}

export const PACKS: Pack[] = [
  {
    slug: "flash",
    name: "Pack Flash",
    tagline: "Indépendants et auto-entrepreneurs",
    description:
      "Un site one-page professionnel pour les indépendants et artisans qui veulent une présence en ligne rapide, soignée et efficace.",
    price: 990,
    duration: "1 semaine",
    durationDays: "5 jours ouvrés",
    forWho: "Indépendants, artisans, auto-entrepreneurs",
    objective: "Être visible et crédible en ligne rapidement",
    highlight: false,
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
    keyFeatures: [
      "Site one-page responsive livré en 5 jours",
      "Formulaire contact connecté à votre email",
      "SEO de base et score Lighthouse supérieur à 90",
    ],
    inclusions: [
      {
        category: "Site one-page complet",
        items: [
          "Section Hero avec votre proposition de valeur et CTA",
          "Section Services : 3 à 5 services avec icônes et descriptions",
          "Section À propos : votre parcours et votre zone d'intervention",
          "Section Témoignages : 2 à 4 avis clients",
          "Formulaire de contact connecté à votre email (Resend)",
          "Lien WhatsApp cliquable, numéro et adresse",
          "Bannière cookies conforme RGPD",
          "Page Mentions Légales personnalisées",
          "Page Politique de Confidentialité",
        ],
      },
      {
        category: "Performance et référencement",
        items: [
          "Score Lighthouse supérieur à 90 mobile et desktop",
          "Titres et descriptions optimisés pour Google",
          "Open Graph pour un partage soigné sur les réseaux",
          "Sitemap XML généré automatiquement",
          "Données structurées Schema.org",
          "Configuration Google Search Console incluse",
        ],
      },
      {
        category: "Hébergement et livraison",
        items: [
          "Hébergement sur infrastructure mondiale (CDN mondial)",
          "Certificat SSL automatique et renouvelé",
          "Surveillance disponibilité 24h/7j (UptimeRobot)",
          "Connexion à votre nom de domaine",
          "Code source livré sur GitHub",
        ],
      },
    ],
    notIncluded: [
      {
        label: "Pages supplémentaires (au-delà du one-page)",
        redirect: "#options",
        redirectLabel: "Option disponible",
      },
      {
        label: "CMS pour modifier vos contenus en autonomie",
        redirect: "/offres/vitrine",
        redirectLabel: "Pack Vitrine",
      },
      {
        label: "Blog ou actualités",
        redirect: "/offres/vitrine",
        redirectLabel: "Pack Vitrine",
      },
      {
        label: "Chatbot IA ou automatisation",
        redirect: "/offres/ia-tech",
        redirectLabel: "Pack IA Tech",
      },
      {
        label: "Espace membre ou paiement en ligne",
        redirect: "/offres/ia-tech",
        redirectLabel: "Pack IA Tech",
      },
    ],
    options: [
      { label: "Page supplémentaire (max 3)", price: "+80€ HT / page" },
      { label: "Rédaction complète des textes", price: "+150€ HT" },
      { label: "Sélection de photos libres de droits", price: "+80€ HT" },
      { label: "Création d'un logo simple", price: "+80€ HT" },
      { label: "Achat et configuration du nom de domaine", price: "+15€ HT / an" },
    ],
    process: [
      {
        step: "J0",
        title: "Réception de vos contenus",
        description:
          "Questionnaire Tally rempli, photos, logo. Le délai démarre à la réception complète de vos éléments.",
        who: "client",
      },
      {
        step: "J1",
        title: "Direction visuelle",
        description:
          "Configuration du projet et création de la direction visuelle adaptée à votre activité.",
        who: "axiome",
      },
      {
        step: "J2",
        title: "Production",
        description: "Intégration de vos contenus, textes et photos dans les sections.",
        who: "axiome",
      },
      {
        step: "J3",
        title: "SEO et responsive",
        description:
          "Optimisations SEO, adaptation mobile parfaite, intégration des mentions légales.",
        who: "axiome",
      },
      {
        step: "J4",
        title: "Tests qualité",
        description: "Audit de performance, compatibilité navigateurs, corrections.",
        who: "axiome",
      },
      {
        step: "J5",
        title: "Mise en ligne et livraison",
        description: "Déploiement sur votre domaine, formation à la prise en main.",
        who: "axiome",
      },
    ],
    guaranteeDays: 15,
    maintenanceReco:
      "La Maintenance Sérénité Essentielle à 49€/mois est idéale après un Pack Flash.",
  },
  {
    slug: "vitrine",
    name: "Pack Vitrine",
    tagline: "TPE, artisans établis et professionnels libéraux",
    description:
      "Un site web complet, personnalisé et optimisé pour les TPE et professionnels qui veulent une vraie présence digitale premium.",
    price: 1690,
    duration: "2 semaines",
    durationDays: "10 jours ouvrés",
    forWho: "TPE, artisans établis, commerçants, professions libérales",
    objective: "Convertir les visiteurs en clients qualifiés",
    highlight: true,
    popularLabel: "Le plus populaire",
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.08)",
    keyFeatures: [
      "Direction artistique personnalisée parmi 5 archétypes",
      "Site 4 à 6 pages avec animations Framer Motion",
      "SEO complet Schema.org et Google Business Profile",
    ],
    inclusions: [
      {
        category: "Direction artistique personnalisée",
        items: [
          "Choix d'un archétype visuel parmi 5 documentés",
          "Palette de couleurs sur mesure (3 palettes par archétype)",
          "Typographies sélectionnées pour votre univers",
          "2 à 3 signatures créatives candidates présentées",
          "Appel de validation direction artistique (30 min)",
        ],
      },
      {
        category: "Site complet 4 à 6 pages",
        items: [
          "Page d'accueil : accroche, valeur, preuves, CTA",
          "Page À propos : histoire, valeurs, équipe",
          "Page Services ou Offres : présentation détaillée",
          "Page Réalisations ou Portfolio",
          "Page Contact : formulaire riche, carte, canaux multiples",
          "Page secondaire au choix (FAQ, Tarifs, Blog, Équipe...)",
        ],
      },
      {
        category: "Animations et interactions",
        items: [
          "Transitions fluides entre sections",
          "Micro-animations au survol et au défilement",
          "Chargement de page orchestré avec stagger",
          "Respect automatique de prefers-reduced-motion",
        ],
      },
      {
        category: "SEO complet",
        items: [
          "Structure HTML sémantique optimisée",
          "Métadonnées complètes sur toutes les pages",
          "Open Graph et Twitter Cards",
          "Sitemap XML automatique et robots.txt configuré",
          "Données structurées Schema.org (LocalBusiness, Service)",
          "Configuration Google Search Console et Google Business Profile",
        ],
      },
      {
        category: "Formulaires et contacts",
        items: [
          "Formulaire avancé avec validation en temps réel",
          "Champs adaptés à votre activité",
          "Envoi email automatique (Resend)",
          "Confirmation automatique au visiteur",
          "Intégration Google Maps",
        ],
      },
      {
        category: "Technique et livraison",
        items: [
          "Score Lighthouse supérieur à 90 mobile et desktop",
          "Accessibilité niveau AA (WCAG 2.1)",
          "Hébergement sur infrastructure mondiale",
          "Certificat SSL automatique",
          "Surveillance UptimeRobot, Sentry et PostHog",
          "Code source livré sur GitHub",
          "Vidéo Loom de livraison",
        ],
      },
    ],
    notIncluded: [
      {
        label: "Rédaction complète des textes",
        redirect: "#options",
        redirectLabel: "Option +250€",
      },
      {
        label: "Création de logo",
        redirect: "#options",
        redirectLabel: "Option disponible",
      },
      { label: "Photographie professionnelle" },
      {
        label: "CMS Sanity (modification autonome des contenus)",
        redirect: "#options",
        redirectLabel: "Option +450€",
      },
      {
        label: "Chatbot IA ou espace client",
        redirect: "/offres/ia-tech",
        redirectLabel: "Pack IA Tech",
      },
      {
        label: "E-commerce avec paiement en ligne",
        redirect: "/offres/ia-tech",
        redirectLabel: "Pack IA Tech",
      },
    ],
    options: [
      { label: "Page supplémentaire (au-delà de 6)", price: "+120€ HT / page" },
      { label: "CMS Sanity (modification en autonomie)", price: "+450€ HT" },
      { label: "Rédaction complète des textes", price: "+250€ HT" },
      { label: "Création de logo (avec Claude + Looka)", price: "+150€ HT" },
      { label: "Création de logo (avec designer externe)", price: "+400€ HT" },
      { label: "Sélection de photos libres de droits", price: "+150€ HT" },
      { label: "Intégration prise de RDV (Calendly)", price: "+80€ HT" },
      { label: "Module newsletter (Brevo)", price: "+100€ HT" },
    ],
    process: [
      {
        step: "1",
        title: "Brief approfondi",
        description:
          "35 questions en ligne (~30 min). Plus vous êtes précis, plus votre site vous ressemblera.",
        who: "client",
      },
      {
        step: "2",
        title: "Analyse et direction artistique",
        description:
          "Choix d'archétype, palette, typographies, 2 à 3 signatures créatives candidates. Présentation sous 3 jours.",
        who: "axiome",
      },
      {
        step: "3",
        title: "Validation direction",
        description:
          "Appel de 30 min pour valider la direction ou ajuster. Rien n'est gravé dans le marbre.",
        who: "both",
      },
      {
        step: "4",
        title: "Production",
        description:
          "Développement section par section avec previews régulières. Pas de mauvaise surprise à la livraison.",
        who: "axiome",
      },
      {
        step: "5",
        title: "Tests, optimisations, livraison",
        description:
          "Audit complet (responsive, accessibilité, performance), connexion au domaine, mise en production, formation.",
        who: "axiome",
      },
    ],
    guaranteeDays: 30,
    maintenanceReco:
      "La Maintenance Sérénité Essentielle à 49€/mois assure la pérennité de votre site.",
  },
  {
    slug: "ia-tech",
    name: "Pack IA Tech",
    tagline: "Professions libérales, cabinets et startups",
    description:
      "Un site web complet avec fonctionnalités intelligentes pour les structures ambitieuses qui veulent que leur site soit un vrai outil stratégique.",
    price: 2890,
    duration: "3 semaines",
    durationDays: "15 jours ouvrés",
    forWho: "Startups, cabinets, marques, structures avec besoin tech",
    objective: "Automatiser, qualifier, convertir à grande échelle",
    highlight: false,
    accentColor: "#B08080",
    accentSoft: "rgba(176, 128, 128, 0.08)",
    keyFeatures: [
      "Tout le Pack Vitrine inclus (6 à 10 pages)",
      "Une fonctionnalité IA ou tech majeure au choix",
      "Audit réglementaire et accompagnement stratégique",
    ],
    inclusions: [
      {
        category: "Tout ce qui est dans le Pack Vitrine",
        items: [
          "Direction artistique personnalisée (5 archétypes)",
          "Site complet 6 à 10 pages",
          "Animations et micro-interactions avancées",
          "SEO technique complet",
          "Formulaires avancés et accessibilité AA",
          "Surveillance UptimeRobot, Sentry et PostHog",
        ],
      },
      {
        category: "Fonctionnalité IA ou tech au choix",
        items: [
          "Chatbot IA conversationnel (Claude d'Anthropic) avec base de connaissances personnalisée",
          "Prise de RDV intelligente avec synchronisation Google Calendar",
          "Espace client avec authentification sécurisée (Clerk)",
          "Simulateur de devis ou outil de calcul interactif",
          "Paiement en ligne Stripe (packs, abonnements, formations)",
          "Version multilingue avec détection automatique et SEO hreflang",
        ],
      },
      {
        category: "Accompagnement stratégique",
        items: [
          "2 appels stratégiques (début et milieu de projet)",
          "Architecture technique proposée et validée ensemble",
          "Audit réglementaire si secteur sensible (santé, juridique, finance)",
          "Intégrations tierces (CRM, ERP, outils métier)",
          "Documentation technique complète à la livraison",
        ],
      },
      {
        category: "Tests et sécurité renforcés",
        items: [
          "Tests end-to-end sur toutes les fonctionnalités",
          "Audit sécurité sur les APIs et les formulaires",
          "Surveillance active des coûts API",
          "Code source livré sur GitHub avec documentation",
          "Vidéo Loom de livraison",
        ],
      },
    ],
    notIncluded: [
      {
        label: "Fonctionnalités IA supplémentaires",
        redirect: "#options",
        redirectLabel: "Sur devis",
      },
      {
        label: "Création de logo",
        redirect: "#options",
        redirectLabel: "Option disponible",
      },
      {
        label: "Rédaction des textes",
        redirect: "#options",
        redirectLabel: "Option +350€",
      },
    ],
    options: [
      { label: "Fonctionnalité IA ou tech supplémentaire", price: "Sur devis" },
      { label: "Page supplémentaire (au-delà de 10)", price: "+150€ HT / page" },
      { label: "Rédaction complète des textes", price: "+350€ HT" },
      { label: "Version multilingue (langue supplémentaire)", price: "+350€ HT" },
      { label: "Module blog avec CMS Sanity", price: "+450€ HT" },
      { label: "Espace client Clerk (si non sélectionné)", price: "+300€ HT" },
      { label: "Migration depuis un site existant", price: "Sur devis" },
      { label: "Création de logo (designer externe)", price: "+600 à 800€ HT" },
    ],
    process: [
      {
        step: "1",
        title: "Brief approfondi",
        description:
          "40 questions dont 5 techniques : fonctionnalités souhaitées, intégrations existantes, contraintes réglementaires.",
        who: "client",
      },
      {
        step: "2",
        title: "Analyse et cadrage technique",
        description:
          "Archétype visuel, architecture technique, intégrations, audit réglementaire, calendrier détaillé.",
        who: "axiome",
      },
      {
        step: "3",
        title: "Appel de validation",
        description:
          "30 min pour valider ensemble le scope, les intégrations, le planning avant démarrage.",
        who: "both",
      },
      {
        step: "4",
        title: "Production UI",
        description:
          "Site visuel avec toutes les pages et animations (10 jours). Previews régulières.",
        who: "axiome",
      },
      {
        step: "5",
        title: "Développement des fonctionnalités",
        description:
          "Intégration de la fonctionnalité IA ou tech, tests, connexions aux APIs (3 à 5 jours).",
        who: "axiome",
      },
      {
        step: "6",
        title: "Tests et audits",
        description:
          "Tests end-to-end, audit sécurité, audit performance, audit accessibilité.",
        who: "axiome",
      },
      {
        step: "7",
        title: "Livraison et formation",
        description:
          "Mise en ligne, formation complète à la prise en main, documentation technique.",
        who: "axiome",
      },
    ],
    guaranteeDays: 30,
    maintenanceReco:
      "La Maintenance Premium à 129€/mois est fortement recommandée pour les projets IA Tech.",
  },
];
