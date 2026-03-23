@AGENTS.md

# CLAUDE.md - Axiome Web Studio

## Contexte du projet

Axiome est un studio de création et refonte de sites web premium destiné aux TPE,
artisans et indépendants. Le fondateur est Jason, étudiant ingénieur en fin de cycle
Data & IA. Chaque site produit reflète un niveau d'exigence technique et esthétique élevé.

Ce projet est le site vitrine d'Axiome lui-même. Il doit incarner exactement ce que
le studio vend : design premium, performance technique, rendu artisanal et sur mesure.

L'avantage concurrentiel d'Axiome repose sur l'utilisation d'outils IA (Claude Code,
Stitch AI) pour produire des sites modernes en moins de 10h de travail effectif, sans
jamais que cela ne se voie dans le rendu final.

---

## Stack technique

- Framework : Next.js 15 (App Router)
- Style : Tailwind CSS v4 (configuration via @theme dans globals.css, pas de tailwind.config.ts)
- Composants : Shadcn/UI (toujours modifiés, jamais utilisés tels quels)
- Icônes : Lucide React exclusivement
- Animations : Framer Motion
- Fonts : Geist (titres), Inter (corps), Geist Mono (accents techniques)
- Déploiement : Vercel

---

## État du projet

### Sections construites

Toutes ces sections existent et sont fonctionnelles.
Ne jamais les recréer, uniquement les modifier si demandé :

- components/layout/Header.tsx
- components/layout/Footer.tsx
- components/sections/SectionHero.tsx
- components/sections/SectionServices.tsx
- components/sections/SectionReassurance.tsx
- components/sections/SectionProcessus.tsx
- components/sections/SectionPortfolio.tsx
- components/sections/SectionAPropos.tsx
- components/sections/SectionFAQ.tsx
- components/sections/SectionContact.tsx

### Sections restantes à construire

- SectionTemoignages (après SectionPortfolio)
- SectionComparaison (après SectionTemoignages)
- CTAFlottant (composant global, toujours visible au scroll)

### Ordre dans app/page.tsx

SectionHero
SectionServices
SectionReassurance
SectionProcessus
SectionPortfolio
SectionTemoignages
SectionComparaison
SectionAPropos
SectionFAQ
SectionContact

---

## Design System

### Palette de couleurs

| Token Tailwind | Hex     | Usage                        |
|----------------|---------|------------------------------|
| bg-base        | #080808 | Fond principal               |
| bg-surface     | #111111 | Cards, sections alternatives |
| bg-border      | #1F1F1F | Bordures, séparateurs        |
| text-primary   | #F0F0F0 | Texte principal              |
| text-muted     | #888888 | Texte secondaire             |
| accent         | #4F7FFF | CTA, liens, highlights       |
| accent-hover   | #7B61FF | Hover sur éléments accent    |

### Typographie

- Titres (h1, h2, h3) : font-display (Geist), font-weight 600 ou 700
- Corps de texte : font-sans (Inter), font-weight 400
- Labels techniques, badges : font-mono (Geist Mono)

### Espacements

- Sections : padding vertical minimum py-24 (desktop), py-16 (mobile)
- Containers : max-w-6xl mx-auto px-6
- Gap entre éléments : gap-8 minimum

---

## Règles de code

- TypeScript strict sur tous les fichiers
- Composants découpés finement, un rôle par composant
- Nommage explicite : SectionHero.tsx, CardService.tsx, ButtonCTA.tsx
- Props typées avec interface, jamais de type any
- Pas de logique métier dans les composants visuels
- Imports organisés : React en premier, libs externes, puis imports internes
- Pas de commentaires sauf si la logique est réellement non évidente

### Conventions techniques découvertes

- Tailwind v4 : configuration via @theme dans globals.css uniquement.
  Ne jamais créer de tailwind.config.ts, il n'a aucun effet.

- Dégradé sur texte : toujours via style inline uniquement.
  Ne jamais utiliser les classes Tailwind bg-clip-text car elles
  produisent un rectangle coloré au lieu d'un dégradé sur le texte.
  Utiliser :
  style={{
    background: 'linear-gradient(to right, #4F7FFF, #7B61FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }}

- Glows de fond : toujours via backgroundColor inline avec rgba.
  Ne jamais utiliser les classes Tailwind bg-accent/X pour les glows
  car le rendu est imprévisible en v4.
  Utiliser : style={{ backgroundColor: 'rgba(79,127,255,0.08)' }}

- suppressHydrationWarning : ajouter sur tous les <input>, <button>,
  <select> et <textarea> pour éviter les warnings d'hydratation
  causés par les extensions de navigateur.

---

## Règles visuelles strictes

### Icônes

- Utiliser uniquement Lucide React
- Style outline exclusivement (pas de variantes filled sauf exception validée)
- Taille cohérente : 20px ou 24px selon le contexte
- Micro-interaction au survol : léger zoom (scale-110) ou changement d'opacité
- Jamais de mélange de styles dans une même section

### Animations (Framer Motion)

- Entrées : fade-in + translateY(20px) vers translateY(0)
- Duration : entre 0.4s et 0.6s
- Easing : easeOut ou easeInOut
- Pas d'animations qui distraient du contenu
- Toujours respecter prefers-reduced-motion

### Conventions visuelles affinées

- Badge de section : chaque section a un badge au-dessus du titre.
  Style systématique : font-mono text-xs text-accent lettres espacées,
  bg-accent/10 rounded-full px-3 py-1, mb-4, display inline-block.
  Toujours width fit-content (self-start dans un flex-col), jamais pleine largeur.

- Glow de fond : chaque section a un ou deux glows décoratifs
  en position absolute, pointer-events-none, z-0.
  Le contenu est toujours en position relative z-10.
  La section a toujours overflow-hidden.

- Zéro jargon technique visible côté client : ne jamais afficher
  de noms d'outils ou de frameworks (Next.js, Tailwind, Vercel,
  Supabase, etc.) dans le contenu visible par l'utilisateur final.
  Remplacer par des bénéfices orientés client.

- Badges résultats sur les cards portfolio : toujours orientés
  bénéfice client, jamais technique.

---

## Exigences Design Frontend (Frontend Design Skill)

### Philosophie générale

Chaque interface produite doit être visuellement distinctive,
mémorable et irréprochable. Éviter absolument les esthétiques
génériques produites par les outils IA. Chaque site doit avoir
une direction artistique forte, intentionnelle et unique.

Avant de coder une section, se poser ces questions :
- Quel problème cette interface résout-elle ?
- Quel est le ton exact : brutal/minimaliste, luxe/raffiné,
  éditorial, industriel, organique, rétro-futuriste ?
- Qu'est-ce qui rendra cette interface INOUBLIABLE ?
- Qu'est-ce qui différencie ce design de tout ce qui existe ?

### Typographie

- Choisir des polices distinctives et caractérielles
- Éviter absolument : Inter, Roboto, Arial, system fonts
  utilisés seuls sans intention forte
- Associer toujours une police display forte avec
  une police de corps raffinée
- La typographie doit amplifier l'identité du projet

### Couleurs

- S'engager dans une palette cohérente et assumée
- Les couleurs dominantes avec des accents tranchants
  surpassent les palettes timides et équilibrées
- Utiliser des variables CSS pour la cohérence
- Éviter : dégradés violets sur fond blanc (cliché IA)

### Composition spatiale

- Layouts asymétriques et inattendus
- Chevauchements d'éléments
- Flux diagonaux
- Éléments qui cassent la grille
- Espace négatif généreux OU densité contrôlée
- Jamais de layouts prévisibles et génériques

### Arrière-plans et profondeur visuelle

- Créer une atmosphère, pas un fond uni
- Utiliser selon le contexte :
  gradient meshes, textures de bruit, patterns géométriques,
  transparences superposées, ombres dramatiques,
  bordures décoratives, grain overlay, curseurs custom
- Les effets doivent correspondre à l'identité du projet

### Animations et interactions

- Animations au chargement orchestrées avec stagger
- Scroll-triggered animations surprenantes
- Hover states qui délectent
- Un chargement de page bien orchestré vaut mieux
  que des micro-interactions dispersées
- Correspondre la complexité des animations
  à la vision esthétique du projet

### Ce qu'il faut absolument éviter

- Polices génériques sans intention : Inter seul, Roboto, Arial
- Clichés IA : dégradé violet/bleu sur fond blanc
- Layouts prévisibles et composants cookie-cutter
- Designs sans caractère ni contexte spécifique
- Reproduire le même design d'un projet à l'autre
- Space Grotesk utilisé systématiquement

### Règle fondamentale

Chaque projet doit avoir une direction artistique unique.
Ne jamais converger vers des choix communs entre les projets.
Varier : thème clair/sombre, typographie, ambiance, layout.
Un designer humain expert ne ferait jamais deux sites pareils.

---

## Règles rédactionnelles

- Langue : français exclusivement
- Ton direct, naturel, professionnel
- Phrases courtes, concrètes, orientées bénéfice client
- Interdiction des formulations génériques :
  "solutions innovantes", "sur mesure", "expertise", "accompagnement", "synergie"
- Tout placeholder doit être réaliste et contextualisé, jamais du Lorem Ipsum

---

## Interdictions strictes

### Symboles

- Le caractère "—" (tiret cadratin) est strictement interdit dans tout le code et
  tout le contenu texte. Reformuler la phrase ou utiliser ":"

### Emojis interdits

Aucun emoji ne doit apparaitre dans le code ou le contenu, en particulier :
✅ ❌ ⚠️ 🚀 ✨ 🤖 💡 🎯 📊 🔥 ⭐ 👉 et tout emoji de type checklist ou IA.
Remplacer systématiquement par des icônes Lucide ou du texte simple.

### Rendu visuel

- Aucun élément ne doit trahir une génération automatisée
- Pas de listes à puces génériques en remplacement d'un vrai composant designé
- Pas de structure répétitive mécanique qui sonne comme du contenu généré

---

## Contenu de référence

Cette section contient les éléments de contenu réels d'Axiome à utiliser
directement dans les composants. Ne pas inventer d'autres formulations.

### Promesse principale (headline)

"Votre site pro, moderne et performant, livré en 7 jours pour le prix d'un smartphone."

### Positionnement

Jason est étudiant ingénieur en fin de cycle Data & IA. Axiome n'est pas une agence
classique ni un freelance généraliste. C'est un studio technique qui utilise les
outils IA de dernière génération pour livrer un niveau de qualité habituellement
réservé aux grandes structures, à un prix accessible aux petites entreprises.

### Les trois offres

**Pack Flash - 300€ à 450€ HT**
- Cible : indépendants, auto-entrepreneurs
- Contenu : site one-page, responsive, formulaire de contact et lien WhatsApp
- Délai : 7 jours

**Pack Vitrine - 500€ à 800€ HT**
- Cible : TPE, artisans, commerces locaux
- Contenu : site multi-pages (5 à 6 pages), SEO local optimisé, design premium
- Délai : 7 jours

**Pack IA Tech - à partir de 1000€ HT**
- Cible : startups, professions libérales, structures en croissance
- Contenu : Pack Vitrine complet + agent IA intégré (chatbot expert, automatisation)
- Délai : à définir selon le périmètre

### Options de maintenance

**Abonnement Sérénité - 29€ à 49€/mois**
Hébergement Vercel, certificat SSL, mises à jour de sécurité,
30 minutes de modifications mineures incluses par mois.

**Mode Autonome (one-shot)**
Livraison du code source complet. Aucune maintenance incluse.
Interventions ponctuelles facturées 75€/h.

### Processus de production (section "Comment ça marche")

1. Audit et brief : analyse du secteur, des concurrents et des objectifs du client
2. Maquette haute-fidélité : validation visuelle avant tout développement
3. Développement : construction composant par composant avec la stack moderne
4. Livraison et déploiement : mise en ligne sur Vercel, tests complets, formation

### Conditions commerciales

- Acompte de 40% à la commande
- 2 cycles de révisions inclus dans chaque offre
- Délai de 7 jours déclenché à la réception de tous les contenus (textes et photos)

---

## Structure des fichiers
```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  sections/        # Sections de page (SectionHero, SectionServices...)
  ui/              # Composants atomiques (ButtonCTA, CardService, Badge...)
  layout/          # Header, Footer, Navigation
lib/
  fonts.ts
  utils.ts
public/
  images/
CLAUDE.md
tailwind.config.ts
```

---

## Workflow de développement

- Une section à la fois, jamais plusieurs en parallèle
- Chaque composant est testé visuellement avant de passer au suivant
- Aucune dépendance npm ajoutée sans validation explicite
- Toujours vérifier le rendu mobile après chaque section
- En cas de doute sur un choix de design, poser la question plutôt qu'improviser
