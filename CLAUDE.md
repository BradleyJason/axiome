# CLAUDE.md - Refonte axiome-studio.fr

> Cadrage projet pour Claude Code
> Version : refonte-2026 - Avril 2026
> Branche Git : refonte-2026

---

## Contexte du projet

Axiome est un studio de création et refonte de sites web premium destiné aux 
TPE, artisans, professionnels libéraux et startups early-stage. Le fondateur 
est Jason, ingénieur Data & IA.

Ce projet est **le site vitrine d'Axiome lui-même**. Il doit incarner exactement 
ce que le studio vend : design premium, performance technique, rendu artisanal 
et sur mesure.

L'avantage concurrentiel d'Axiome repose sur :
- Une méthode structurée à 5 archétypes visuels (voir AXIOME_MASTER.md)
- Un système de design à 3 couches (base + archétype + projet)
- L'utilisation d'outils IA de dernière génération (Claude Code) pour produire 
  en moins de temps, sans que cela ne se voie dans le rendu final
- Une Maintenance Sérénité mensuelle pour la relation long terme

### Pourquoi cette refonte (refonte-2026) ?

Le site actuel présente plusieurs incohérences avec la nouvelle stratégie Axiome :
- Anciens tarifs (400-1800€) au lieu de la nouvelle grille (990/1690/2890€)
- Ancienne Maintenance (39/59€) au lieu de (49/129€)
- Images Unsplash génériques qui manquent de différenciation
- Absence de mention explicite de la méthode à 5 archétypes
- Positionnement "tout le monde" qui dilue le message

La refonte vise à reflèter fidèlement la stratégie validée en avril 2026.

### Cible prioritaire de la refonte

**Professionnels libéraux** : avocats, consultants, thérapeutes, experts-comptables, 
cabinets. Budget 2000-5000€, décision rapide, valorisent la qualité et la fiabilité.

**Cibles secondaires :** TPE artisans ambitieux, startups early-stage.

---

## Direction artistique validée

### Archétype retenu : Minimal confiance (palette Porcelain)

**Voir `.claude/archetypes/02-minimal-confiance.md` pour le détail complet** 
(philosophie, patterns, signatures, anti-patterns).

### Palette "Porcelain"

| Token             | Hex       | Usage                                    |
|-------------------|-----------|------------------------------------------|
| bg-base           | #FAFAF8   | Fond principal (blanc cassé chaud)       |
| bg-surface        | #FFFFFF   | Cards, sections alternatives             |
| bg-border         | #E8E6E1   | Bordures, séparateurs                    |
| text-primary      | #0A0A0A   | Texte principal (noir pur)               |
| text-secondary    | #3D3D3D   | Texte secondaire                         |
| text-muted        | #666666   | Texte atténué                            |
| accent            | #D4A5A5   | Accent chaud (rose poudré désaturé)      |
| accent-strong     | #B08080   | Accent hover, emphase                    |

**Tokens CSS exacts à définir en Phase 5 de production dans globals.css via @theme.**

### Typographies cibles

- **Display (titres H1, H2) :** Crimson Pro ou Instrument Serif 
  (serif display moderne, caractère éditorial)
- **Body (corps, H3-H6, paragraphes) :** Geist ou Inter 
  (sans-serif précise, neutre)
- **Mono (labels techniques, badges) :** Geist Mono ou JetBrains Mono

L'association serif display + sans-serif moderne est essentielle pour le 
positionnement "Linear avec touche éditoriale".

### Inspirations de référence

Marques qui inspirent la direction visuelle :
- **Linear.app** — minimalisme tech premium, animations précises
- **Vercel.com** — typographie et composition
- **Superhuman.com** — élégance sans ostentation

Références à collecter dans `.claude/inspiration/` en Phase 3.

---

## Stack technique

- **Framework** : Next.js 15 (App Router)
- **Style** : Tailwind CSS v4 (configuration via @theme dans globals.css, 
  pas de tailwind.config.ts)
- **Composants** : Shadcn/UI (toujours modifiés, jamais utilisés tels quels)
- **Icônes** : Lucide React exclusivement
- **Animations** : Framer Motion
- **Fonts** : À définir selon archétype (Crimson Pro + Geist + Geist Mono envisagés)
- **Déploiement** : Vercel (branche refonte-2026 en preview, merge vers main après validation)

---

## Outils et services tiers

### Email
- **Resend** : envoi des emails formulaire contact et notifications chatbot
  Clé : `RESEND_API_KEY` dans `.env.local`

### IA
- **Anthropic Claude API** : chatbot Pack IA Tech (pour les futurs projets clients, 
  pas nécessaire sur le site Axiome lui-même)
  Modèle : claude-haiku-3-5 (FAQ simple) ou claude-sonnet-4-5 (avancé)
  Clé : `ANTHROPIC_API_KEY` dans `.env.local`

### Rate limiting
- **Upstash Redis** : limiter les appels API chatbot (10 messages/h par IP)
  Variables : `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN`

### Monitoring
- **UptimeRobot** : disponibilité site (gratuit)
- **Sentry** : erreurs JS production
- **PostHog** : analytics sans cookies tiers (privilégié sur le site Axiome)

### Analytics
- **Google Search Console** : indexation SEO
- **Google Business Profile** : SEO local

### Déploiement
- **Vercel** : hébergement et CI/CD
- **GitHub** (BradleyJason) : tous les repos

### Design
- **Loom** : vidéos de livraison client
- **Midjourney** : visuels sur mesure (option)

---

## Conventions techniques découvertes (pépites à conserver)

Ces conventions ont été validées par l'expérience. Ne pas y déroger sans raison 
majeure.

### Tailwind v4 : configuration via @theme

La configuration Tailwind v4 se fait via `@theme` dans `globals.css` uniquement.
**Ne jamais créer de `tailwind.config.ts`, il n'a aucun effet.**

### Dégradés sur texte : toujours en inline style

**Ne jamais utiliser** les classes Tailwind `bg-clip-text` car elles produisent 
un rectangle coloré au lieu d'un dégradé sur le texte.

**Utiliser systématiquement :**
```tsx
style={{
  background: 'linear-gradient(to right, #0A0A0A, #3D3D3D)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}}
```

### Glows et effets de fond : toujours en inline avec rgba

**Ne jamais utiliser** les classes Tailwind `bg-accent/X` pour les glows car le 
rendu est imprévisible en v4.

**Utiliser systématiquement :**
```tsx
style={{ backgroundColor: 'rgba(212, 165, 165, 0.08)' }}
```

### suppressHydrationWarning sur les formulaires

Ajouter `suppressHydrationWarning` sur tous les `<input>`, `<button>`, `<select>` 
et `<textarea>` pour éviter les warnings d'hydratation causés par les extensions 
de navigateur (LastPass, Grammarly, etc.).

### Pattern structurel des sections

Chaque section de page suit ce pattern :

1. **Balise `<section>` avec `overflow-hidden`** et `position: relative`
2. **Glow(s) de fond** : 1 ou 2 glows décoratifs en `position: absolute`, 
   `pointer-events-none`, `z-index: 0`
3. **Contenu principal** : wrapper en `position: relative`, `z-index: 10`
4. **Badge de section** au-dessus du titre (voir ci-dessous)
5. **Titre H2** avec typographie display
6. **Contenu de la section**

### Badge de section systématique

Chaque section a un badge au-dessus du titre. Style à adapter selon l'archétype 
Minimal Porcelain :

```tsx
<span className="inline-block font-mono text-xs uppercase tracking-wider 
  text-neutral-500 bg-neutral-100 rounded-full px-3 py-1 mb-4">
  NOM SECTION
</span>
```

**Toujours `inline-block`** (width fit-content), jamais pleine largeur.

### Zéro jargon technique visible côté client

**Ne jamais afficher** de noms d'outils ou de frameworks (Next.js, Tailwind, 
Vercel, Supabase, Resend, etc.) dans le contenu visible par l'utilisateur final.

Remplacer systématiquement par des bénéfices orientés client :
- "Next.js" → "Technologie utilisée par les plus grandes marques"
- "Vercel" → "Hébergement professionnel mondial"
- "Tailwind" → n'a pas à apparaître

### Badges résultats sur les cards portfolio

Toujours orientés bénéfice client, jamais technique :
- OK : "Temps de chargement divisé par 3"
- Pas OK : "Lighthouse 98/100 avec Next.js"

---

## Règles de code

- **TypeScript strict** sur tous les fichiers, jamais de `any`
- **Composants découpés** finement, un rôle par composant
- **Nommage explicite** : `SectionHero.tsx`, `CardService.tsx`, `ButtonCTA.tsx`
- **Props typées avec interface**, jamais de type `any`
- **Pas de logique métier** dans les composants visuels
- **Imports organisés** : React en premier, libs externes, puis imports internes
- **Pas de commentaires** sauf si la logique est réellement non évidente
- **next/image** obligatoire pour toutes les images
- **next/font** obligatoire pour toutes les polices
- **prefers-reduced-motion** respecté sur toutes les animations

---

## Règles visuelles strictes (Minimal confiance)

### Icônes

- Utiliser **uniquement Lucide React**
- **Style outline exclusivement** (pas de variantes filled sauf exception validée)
- Taille cohérente : 20px ou 24px selon le contexte
- Micro-interaction au survol : léger zoom (scale-110) ou changement d'opacité
- Jamais de mélange de styles dans une même section

### Animations (Framer Motion) — archétype Minimal

L'archétype Minimal confiance privilégie les animations **subtiles et précises**, 
jamais ostentatoires.

- Entrées : fade-in + translateY(16px vers 0) — distance plus faible qu'avant
- Duration : entre 0.4s et 0.6s
- Easing : easeOut ou easeInOut
- Stagger entre éléments : 50-100ms
- Pas d'animations qui distraient du contenu
- Toujours respecter `prefers-reduced-motion`

**Spécifique Minimal :** animations typographiques (split text au scroll), 
chiffres qui comptent à l'apparition, hover states précis sur les CTAs.

### Signature créative à choisir (Phase 4)

Candidates pour axiome-studio.fr (détail dans `.claude/archetypes/02-minimal-confiance.md`) :
- **Animation typographique au scroll** (split text, character reveal)
- **Chiffres qui comptent** sur la section statistiques (990, 1690, 2890)
- **Grille dynamique** sur le portfolio
- **Hover states précis** sur les cards (élévation, rotation 0.5deg)

Une seule signature à retenir pour éviter la surcharge visuelle.

### Conventions visuelles pour Minimal Porcelain

- **Contraste fort** entre texte noir et fond blanc cassé
- **Espace blanc généreux** entre les sections (py-24 à py-32 desktop)
- **Pas de gradient mesh** (réservé à l'archétype Vivant)
- **Pas de glassmorphism** (cliché 2023)
- **Bordures fines** 1px couleur neutre plutôt qu'ombres portées
- **Photographie minimaliste** si besoin (pas d'Unsplash générique)

---

## Exigences Design Frontend

### Philosophie générale

Chaque interface produite doit être visuellement distinctive, mémorable et 
irréprochable. Éviter absolument les esthétiques génériques produites par les 
outils IA. Chaque site doit avoir une direction artistique forte, intentionnelle 
et unique.

Avant de coder une section, se poser ces questions :
- Quel problème cette interface résout-elle ?
- Quel est le ton exact : Minimal Porcelain (confiance, élégance accessible) ?
- Qu'est-ce qui rendra cette interface mémorable ?
- Qu'est-ce qui différencie ce design des autres sites de freelances ?

### Typographie

- Police display (Crimson Pro ou équivalent serif) pour l'émotion
- Police body (Geist ou équivalent sans-serif) pour la précision
- La typographie doit amplifier l'identité "premium accessible"
- Jamais de Inter seul sans police display (trop générique)

### Couleurs

- S'engager dans la palette Porcelain (noir + blanc + rose poudré)
- Les couleurs dominantes (noir et blanc) avec accent chaud désaturé
- Utiliser des variables CSS pour la cohérence
- Éviter absolument : dégradés violet/bleu (cliché IA), couleurs saturées (archétype Vivant)

### Composition spatiale

- Layouts asymétriques mais maîtrisés (ton Linear)
- Alignements précis, grilles visibles au besoin
- Espace blanc généreux (le silence visuel renforce la confiance)
- Chevauchements discrets, jamais chaotiques
- Jamais de layouts prévisibles et génériques

### Arrière-plans et profondeur visuelle

Pour Minimal Porcelain :
- **Fond principal uni** (bg-base #FAFAF8)
- **Glows discrets** de l'accent chaud (rgba(212,165,165,0.05))
- **Pas de patterns chargés**
- **Grain overlay très subtil** possible (noise texture à 2-3% d'opacité)
- **Bordures fines** comme éléments décoratifs

### Animations et interactions

- Animations au chargement orchestrées avec stagger
- Scroll-triggered animations précises et mesurées
- Hover states qui délectent sans surcharger
- Un chargement de page bien orchestré vaut mieux que des micro-interactions dispersées
- Correspondre la complexité des animations à la sobriété du projet

### Ce qu'il faut absolument éviter

- **Polices génériques** sans intention : Inter seul, Roboto, Arial, system fonts
- **Clichés IA** : dégradé violet/bleu, glassmorphism, particules
- **Layouts prévisibles** et composants cookie-cutter
- **Images Unsplash génériques** (working space, laptops, abstract)
- **Space Grotesk** utilisé systématiquement
- **Dark mode simpliste** (fond noir + texte blanc sans travail)

---

## Règles rédactionnelles

- **Langue** : français exclusivement
- **Ton** : direct, naturel, professionnel, chaleureux sans familiarité
- **Phrases** : courtes, concrètes, orientées bénéfice client
- **Interdiction des formulations génériques** :
  - "solutions innovantes"
  - "sur mesure" (trop utilisé)
  - "expertise"
  - "accompagnement"
  - "synergie"
  - "en tant que"
  - "plongez dans"
- **Tout placeholder** doit être réaliste et contextualisé, jamais du Lorem Ipsum

### Ton spécifique Axiome

- Direct mais pas brusque
- Honnête sur les limites (on ne vend pas WordPress à un projet ecommerce massif)
- Chaleureux sur le fondateur (humaniser Jason)
- Technique sans jargon (expliquer la valeur, pas les outils)

---

## Interdictions strictes

### Symboles

- Le caractère tiret cadratin est **strictement interdit** dans tout le code 
  et tout le contenu texte. Reformuler la phrase ou utiliser ":"

### Emojis interdits

**Aucun emoji** ne doit apparaître dans le code ou le contenu, en particulier :
- Checklists (OK, X, warning)
- IA (robot, fusée, étoiles)
- Décoratifs (ampoule, target, feu)
- Réactions (pouce, coeur, applaudissements)

Remplacer systématiquement par des icônes Lucide ou du texte simple.

**Exception unique :** le rapport bilan annuel Maintenance peut contenir 
quelques emojis célébratifs (voir TEMPLATE_RAPPORT_MENSUEL.md).

### Rendu visuel

- Aucun élément ne doit trahir une génération automatisée
- Pas de listes à puces génériques en remplacement d'un vrai composant designé
- Pas de structure répétitive mécanique qui sonne comme du contenu généré
- Pas de "copiez-collez" entre projets

---

## Contenu de référence Axiome (tarifs 2026 palier 1)

Cette section contient les éléments de contenu réels d'Axiome à utiliser 
directement dans les composants. Ne pas inventer d'autres formulations.

### Promesse principale (headline possible, à valider en Phase 4)

Options candidates :
- "Des sites premium sur-mesure, sans le prix d'une agence parisienne"
- "Savoir combien vous investissez, sans surprise"
- "Le meilleur des agences, à des tarifs de freelance"

### Positionnement

Jason est ingénieur Data & IA. Axiome n'est pas une agence classique ni un 
freelance généraliste. C'est un studio technique qui applique une méthode 
documentée à 5 archétypes visuels pour produire des sites uniques, livrés avec 
la rigueur d'un ingénieur et l'oeil d'un designer.

### Les trois offres (NOUVEAUX TARIFS)

**Pack Flash - 990€ HT (à partir de)**
- Cible : indépendants, auto-entrepreneurs, artisans solo
- Délai : 5 jours ouvrés (1 semaine)
- Contenu : site one-page responsive, sections Hero/Services/A propos/Témoignages/Contact, 
  formulaire Resend, WhatsApp cliquable, SEO de base, Google Search Console, 
  mentions légales, bannière cookies RGPD, monitoring UptimeRobot, 
  déploiement Vercel, score Lighthouse > 90, code sur GitHub
- Options : page supplémentaire +80€ (max 3 pages), rédaction +150€, logo +80€

**Pack Vitrine - 1 690€ HT (à partir de) — LE PLUS POPULAIRE**
- Cible : TPE, artisans établis, commerçants, professions libérales
- Délai : 10 jours ouvrés (2 semaines)
- Contenu : jusqu'à 6 pages, direction artistique personnalisée via méthode Axiome 
  (5 archétypes), choix d'archétype + palette + signature créative, responsive 
  mobile réel, SEO complet Schema.org, Google Business Profile, formulaire Resend, 
  Google Maps, galerie photos, animations Framer Motion, UptimeRobot + Sentry + 
  PostHog, vidéo Loom de livraison, code GitHub
- Options : CMS Sanity +450€, blog +200€, visuels Midjourney +150€, 
  rédaction textes +250€, Calendly +80€, logo +150€ ou +400€

**Pack IA Tech - 2 890€ HT (à partir de)**
- Cible : professions libérales, cabinets, startups early-stage, marques ambitieuses
- Délai : 15 jours ouvrés (3 semaines)
- Contenu : tout le Pack Vitrine + une fonctionnalité IA/tech majeure (chatbot IA 
  Anthropic Claude, prise de RDV automatisée, espace client, calculateur), 
  intégrations tierces, audit réglementaire si secteur sensible, accompagnement 
  stratégique, documentation technique complète
- Options : Clerk espace client +300€, RAG Pinecone +500€, multilingue +350€, 
  logo externe +600-800€

**Plan de progression tarifaire :**
- Mois 1-6 (actuellement) : 990/1690/2890€
- Mois 7-12 : 1290/2190/3690€
- Mois 13-18 : 1490/2690/4490€
- Les clients qui signent maintenant conservent leur tarif de souscription

### Maintenance Sérénité (NOUVEAUX TARIFS)

**Essentiel - 49€ HT/mois**
- Cible : clients Pack Flash et Pack Vitrine
- Contenu : hébergement Vercel, SSL auto, monitoring UptimeRobot, 
  mises à jour sécurité npm, 30 min de modifications mineures/mois, 
  rapport mensuel chiffré, support email sous 72h
- Sans engagement, résiliable par email

**Premium - 129€ HT/mois**
- Cible : clients Pack IA Tech, PME en croissance
- Contenu : tout l'Essentiel + 2h de modifications/mois, suggestions 
  stratégiques mensuelles, appel trimestriel de bilan, support WhatsApp 
  prioritaire 24h, optimisations SEO continues, surveillance coûts API
- Sans engagement, résiliable par email

**Sans abonnement (interventions ponctuelles)**
- Tarif : 80€ HT/h
- Minimum de facturation : 30 min

### Processus de production (méthode Axiome)

1. **Brief approfondi** (client, 30-40 min) : questionnaire Tally structuré 
   selon le pack
2. **Analyse via grille Axiome** (Axiome, 2-5 jours) : choix archétype + palette + 
   signature créative, présentation au client
3. **Validation direction artistique** (client + Axiome) : appel de 30 min pour 
   valider la direction
4. **Production** (Axiome, durée selon pack) : développement section par section 
   avec previews régulières
5. **Tests et audits** : responsive, accessibilité, performance, SEO
6. **Livraison et mise en ligne** : déploiement Vercel, formation, documentation

### Conditions commerciales

- Acompte de 50% à la commande (pas 40% comme avant)
- Solde de 50% à la livraison
- 2 cycles de révisions inclus dans chaque offre
- Délai déclenché à la réception de tous les contenus
- Corrections gratuites : 15 jours (Flash) / 30 jours (Vitrine et IA Tech) 
  après livraison

---

## Scope du projet — Pages à produire

### Pages principales

1. **/ (home)** — Landing complète avec sections :
   - Hero (promesse principale + CTA)
   - Philosophie tarifaire (3 raisons d'être accessible)
   - Les 3 packs (cards avec Vitrine mis en avant)
   - Méthode Axiome (5 archétypes illustrés)
   - Portfolio (3 réalisations)
   - Maintenance Sérénité (2 cards Premium mis en avant)
   - Fondateur (humaniser Jason)
   - FAQ (8-10 questions)
   - Contact

2. **/tarifs** — Page dédiée (voir `documents-commerciaux/STRATEGIE_PAGE_TARIFS.md`)

3. **/offres/[slug]** — Page par pack (Flash, Vitrine, IA Tech) :
   - Contenu détaillé de chaque pack
   - Inclusions exhaustives
   - Options disponibles
   - CTA vers devis

4. **/realisations** — Liste complète des portfolios
5. **/realisations/[slug]** — Détail par projet :
   - S2Sound v2
   - Artisans Digitaux  
   - Vélia Santé

6. **/maintenance** — Page dédiée Maintenance Sérénité :
   - Les 2 formules comparées
   - Ce qui est inclus en détail
   - FAQ Maintenance
   - Souscription

7. **/contact** — Formulaire complet avec qualification
8. **/mentions-legales** et **/politique-confidentialite** (existantes, à mettre à jour)

### Fonctionnalités

- Formulaire de contact avec Resend
- Qualification via champs "Budget" et "Description projet"
- Responsive mobile-first
- SEO technique complet (Schema.org, Open Graph, sitemap)
- Animations framer-motion respectueuses des préférences

### Hors scope (pour cette refonte)

- Blog (possiblement v2)
- Espace client Axiome
- Paiement en ligne
- Chatbot sur le site Axiome lui-même (les prospects appellent)

---

## Structure des fichiers

```
app/
  layout.tsx
  page.tsx
  globals.css            (tokens CSS via @theme)
  offres/
    page.tsx
    [slug]/
      page.tsx
  realisations/
    page.tsx
    [slug]/
      page.tsx
  tarifs/
    page.tsx
  maintenance/
    page.tsx
  contact/
    page.tsx
  api/
    contact/
      route.ts
components/
  sections/               (SectionHero, SectionMethode, SectionPacks...)
  ui/                     (ButtonCTA, CardPack, Badge, Accordion...)
  layout/                 (Header, Footer, Navigation)
lib/
  fonts.ts
  utils.ts
  data/
    packs.ts              (données des 3 packs)
    realisations.ts       (données portfolio)
    maintenance.ts        (données Maintenance)
public/
  images/                 (photos optimisées, pas d'Unsplash)
.claude/
  base/
    axiome-base.md
  archetypes/
    02-minimal-confiance.md
  inspiration/            (références visuelles à collecter en Phase 3)
CLAUDE.md                 (ce fichier)
```

---

## Workflow de développement

- Une section à la fois, jamais plusieurs en parallèle
- Chaque composant est testé visuellement avant de passer au suivant
- Aucune dépendance npm ajoutée sans validation explicite
- Toujours vérifier le rendu mobile après chaque section (390px)
- En cas de doute sur un choix de design, poser la question plutôt qu'improviser
- Commit après chaque feature validée

---

## Règles de livraison

### Checklist avant push

- `npm run build` sans erreur TypeScript ni warnings critiques
- Test responsive 390px, 768px, 1440px sur toutes les pages modifiées
- Formulaire de contact : test envoi email
- Lighthouse > 92 mobile et desktop sur les 4 catégories
- Aucun tiret cadratin dans le contenu
- Aucun emoji dans le code
- prefers-reduced-motion testé

### Variables d'environnement

Ne jamais committer `.env.local` sur GitHub.
Toutes les clés doivent être aussi configurées dans Vercel : 
**Settings > Environment Variables**

### Commits Git

Format :
- `feat: [description]` pour nouvelles fonctionnalités
- `fix: [description]` pour corrections de bugs
- `chore: [description]` pour tâches techniques (setup, deps, refactor léger)
- `style: [description]` pour changements visuels sans logique

Un commit après chaque feature validée. Pas de commit "wip" ou "update" flou.

### Livraison finale (merge refonte-2026 vers main)

Avant le merge vers main :
- [ ] Toutes les pages produites et testées
- [ ] Lighthouse > 92 sur les 4 catégories
- [ ] Accessibilité AA validée
- [ ] Formulaires testés (réception email)
- [ ] Images optimisées (AVIF/WebP, lazy loading)
- [ ] SEO complet (meta, Schema, Open Graph)
- [ ] Les 7 vulnérabilités Dependabot traitées
- [ ] Validation preview Vercel OK
- [ ] Backup de la version main actuelle (tag Git)

---

## Références documentaires

Documents Axiome à consulter selon le besoin :

- `AXIOME_MASTER.md` — stratégie globale Axiome
- `.claude/base/axiome-base.md` — règles universelles design system
- `.claude/archetypes/02-minimal-confiance.md` — archétype retenu (détail complet)
- `documents-commerciaux/STRATEGIE_PAGE_TARIFS.md` — brief détaillé page /tarifs
- `documents-commerciaux/PACK_FLASH_COMMERCIAL.md` — contenu pour /offres/flash
- `documents-commerciaux/PACK_VITRINE_COMMERCIAL.md` — contenu pour /offres/vitrine
- `documents-commerciaux/PACK_IA_TECH_COMMERCIAL.md` — contenu pour /offres/ia-tech
- `docs/STRATEGIE_MAINTENANCE.md` — pour la page /maintenance

Tous ces documents sont dans le starter Axiome : 
`C:\STORAGE\AXIOME STUDIO\axiome-starter\`