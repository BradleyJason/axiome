# Axiome Base — Fondations universelles

> Fichier de référence universel Axiome Web Studio
> Version 1.0 | Dernière mise à jour : 2026
> S'applique à TOUS les projets, indépendamment de l'archétype choisi

---

## Table des matières

1. [Philosophie Axiome](#1-philosophie-axiome)
2. [Stack technique universelle](#2-stack-technique-universelle)
3. [Breakpoints responsifs universels](#3-breakpoints-responsifs-universels)
4. [Principes de collapsing universels](#4-principes-de-collapsing-universels)
5. [Règles non-négociables](#5-règles-non-négociables)
6. [Structure de projet type](#6-structure-de-projet-type)
7. [Performance et accessibilité](#7-performance-et-accessibilité)

---

## 1. Philosophie Axiome

### Principe fondamental

Chaque site produit par Axiome doit être **visuellement et structurellement unique**. Deux sites côte à côte ne doivent jamais paraître sortir du même template. Ils doivent paraître sortir du même **niveau de qualité**.

### Les 3 couches du design system

1. **Base universelle Axiome** (ce fichier) : règles partagées, stack, breakpoints
2. **Archétype** : ADN visuel et structurel du projet (1 parmi 5)
3. **Personnalisation client** : couleur de marque, contenu, signature créative unique

### Les 5 archétypes disponibles

- **Éditorial chaleureux** : artisans, thérapeutes, métiers narratifs
- **Minimal confiance** : consultants, avocats, PME B2B, cabinets
- **Commerce de proximité** : restaurants, boulangeries, salons, commerces locaux
- **Communautaire & sacré** : associations, églises, ONG
- **Vivant & organique** : startups, coaches, lifestyle moderne

---

## 2. Stack technique universelle

### Socle technique (TOUS les projets)

- **Next.js 15** avec App Router
- **TypeScript strict mode**
- **Tailwind v4** avec variables `@theme` (couleurs, typo, espacements)
- **next/font** pour chargement optimisé des polices
- **next/image** obligatoire pour toutes les images
- **framer-motion** pour animations React

### Librairies additionnelles selon archétype

| Librairie | Quand l'utiliser |
|---|---|
| **GSAP + ScrollTrigger** | Éditorial chaleureux, Vivant organique (animations scroll complexes) |
| **Lenis** | Éditorial chaleureux uniquement (smooth scroll signature) |
| **Splitting.js** | Éditorial chaleureux (animations texte mot-par-mot) |
| **Three.js** | Pack IA Tech Vivant organique uniquement (rare) |
| **Leaflet / react-leaflet** | Commerce de proximité, Communautaire (cartes non-Google) |
| **@next/third-parties/google** | Pour embed Google Maps, Analytics |
| **react-hook-form + zod** | Tous les formulaires complexes |
| **Resend** | Envoi de tous les emails transactionnels |
| **shadcn/ui** | Base de composants réutilisables (fortement personnalisée) |
| **Lucide React** | Icônes outline (tous les archétypes) |
| **Recharts / Tremor** | Data visualization (rare, Pack IA Tech) |
| **Tone.js** | Sound design (Vivant organique, très rare) |

### Infrastructure

- **Vercel** pour déploiement
- **GitHub** pour versioning (BradleyJason)
- **OVH** pour domaine et email professionnel
- **Upstash** pour rate limiting (tous les chatbots/AI)
- **PostHog** pour analytics (Axiome + sites livrés)
- **Sentry** pour error tracking (Pack IA Tech)
- **Clerk** pour auth (Pack IA Tech avec espace client)

---

## 3. Breakpoints responsifs universels

### Échelle de breakpoints Axiome

Tous les archétypes utilisent la même échelle. C'est ce qui permet le code réutilisable entre projets.

```css
/* Breakpoints Axiome — universels */
--breakpoint-xs: 380px;       /* Mobile ultra-compact (iPhone SE, Galaxy S8) */
--breakpoint-sm: 480px;       /* Mobile standard (iPhone 12/13/14) */
--breakpoint-md: 768px;       /* Tablet portrait / grand mobile */
--breakpoint-lg: 1024px;      /* Tablet landscape / small desktop */
--breakpoint-xl: 1280px;      /* Desktop standard */
--breakpoint-2xl: 1536px;     /* Large desktop / écrans 4K adaptés */
```

### Correspondance Tailwind v4

Dans `app/globals.css` :

```css
@theme {
  --breakpoint-xs: 380px;
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}
```

Utilisation en Tailwind :
```tsx
<div className="text-sm md:text-base lg:text-lg xl:text-xl">
```

### Points d'ancrage design universels

- **Mobile** : < 768px — design mobile-first, tout doit fonctionner sur 380px minimum
- **Tablet** : 768px - 1024px — layout intermédiaire, souvent 2 colonnes
- **Desktop** : 1024px - 1280px — layout complet, mais container limité à 1200px généralement
- **Large** : > 1280px — container max 1440px, marges latérales généreuses

### Principes de tests responsifs

Tester systématiquement sur ces résolutions :
- **380px** (iPhone SE, Galaxy S8) — le plus contraint
- **430px** (iPhone 15 Pro Max) — mobile standard
- **768px** (iPad portrait)
- **1024px** (iPad landscape, petit laptop)
- **1440px** (laptop standard)
- **1920px** (desktop Full HD)

---

## 4. Principes de collapsing universels

Comment les éléments de layout s'adaptent aux breakpoints. Les spécificités par archétype sont dans leur fichier respectif.

### Navigation

| Breakpoint | Comportement |
|---|---|
| < 768px | Menu hamburger, logo centré ou à gauche, CTA principal toujours visible |
| 768px - 1024px | Nav horizontale compacte ou menu icone qui ouvre un drawer |
| > 1024px | Nav horizontale complète avec tous les liens |

### Grilles d'items (produits, services, équipe, etc.)

| Type de grille | Mobile | Tablet | Desktop | Large |
|---|---|---|---|---|
| Services/features | 1 col | 2 col | 3-4 col | 3-4 col |
| Équipe / portraits | 1 col | 2 col | 3 col | 4 col |
| Produits / menu | 1 col | 2 col | 3 col | 3-4 col |
| Galerie photos | 1 col | 2 col | 3-4 col (masonry ok) | 4-5 col |
| Logos clients | 2-3 col | 4 col | 5-6 col | 6-8 col |

### Typographie responsive

Règle universelle : **réduire la scale sur mobile de ~25%**.

Exemple pour un hero :
- Mobile : `text-3xl` (48px)
- Tablet : `text-4xl` (64-76px selon archétype)
- Desktop : `text-5xl` (100-112px)
- Large : `text-hero` (128-144px)

### Espacements responsive

Sections verticales :
- Mobile : padding section ÷ 2 (ex : `py-12` au lieu de `py-24`)
- Tablet : padding section × 0.75
- Desktop : padding section nominal

Container :
- Mobile : padding horizontal 16-24px
- Tablet : padding horizontal 32px
- Desktop : container fixe (1200-1440px selon archétype)

### Hero responsive

- Mobile : pleine largeur, hauteur ~80vh, image en background ou dessous du texte
- Tablet : hauteur ~70vh, layout empilé ou 60/40
- Desktop : hauteur 80-90vh, layout côte à côte si pertinent

### Images responsive

- Utiliser `next/image` avec `sizes` prop adapté
- Format : WebP par défaut, AVIF si possible
- Mobile : fetch image plus petite (ex : 800px de large max)
- Desktop : fetch image pleine résolution
- Lazy loading obligatoire pour tout ce qui est sous le fold

### Footer

| Breakpoint | Comportement |
|---|---|
| Mobile | 1 colonne, sections empilées |
| Tablet | 2 colonnes |
| Desktop | 3-4 colonnes |

---

## 5. Règles non-négociables

Ces règles s'appliquent **à TOUS les archétypes**, sans exception.

### Typographie

- Pas de caractère tiret cadratin (em-dash) dans aucun contenu
- Pas d'emojis dans le code, les commentaires, ou le copywriting des sites
- Font-display : swap pour toutes les polices custom
- Scale typo cohérente avec les tokens de l'archétype

### Code

- TypeScript strict, no `any`
- Composants React fonctionnels avec hooks
- Pas de classes Tailwind pour propriétés complexes (gradients, glows, blurs) : utiliser inline `style` ou CSS modules
- Variables `@theme` dans `globals.css` uniquement, pas dispersées
- Commentaires en français dans le code projet
- `suppressHydrationWarning` sur inputs/buttons quand nécessaire

### Animations

- Toujours respecter `prefers-reduced-motion`
- Jamais d'animation qui bloque l'accès à l'information critique
- Jamais de scroll-jacking
- Durées cohérentes avec les tokens de l'archétype

### Images

- `next/image` obligatoire pour toutes les images
- Alt text descriptif (accessibilité)
- Pas de stock photos évidentes (commander au client si besoin)
- Formats WebP ou AVIF préférés
- Dimensions explicites pour éviter CLS

### Accessibilité

- Contraste AA minimum (4.5:1 pour le texte)
- Navigation clavier complète
- ARIA labels sur éléments interactifs non-textuels
- Focus visible sur tous les éléments interactifs
- Alt sur toutes les images

### SEO

- Meta description et title par page
- Open Graph tags complets
- Schema.org structured data quand pertinent (LocalBusiness, Organization, Product, etc.)
- Sitemap.xml généré
- Robots.txt propre

### Performance

- Lighthouse mobile > 90 obligatoire
- Lighthouse desktop > 95 obligatoire
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1

---

## 6. Structure de projet type

### Arborescence standard Axiome

```
mon-projet-client/
├── .claude/
│   ├── archetypes/
│   │   ├── axiome-base.md                  (ce fichier)
│   │   └── 0X-archetype-choisi.md          (1 seul archétype)
│   └── inspiration/
│       ├── 01-color-reference.jpg
│       ├── 02-typography-reference.jpg
│       └── ... (8 à 15 screenshots)
├── app/
│   ├── layout.tsx                          (fonts + metadata globale)
│   ├── page.tsx                            (home)
│   ├── globals.css                         (tokens via @theme)
│   ├── [autres pages]/
│   └── api/
│       └── contact/route.ts                (Resend)
├── components/
│   ├── ui/                                 (composants réutilisables : button, card, etc.)
│   ├── sections/                           (sections composées : Hero, Services, etc.)
│   └── layout/                             (Header, Footer, Nav)
├── lib/
│   ├── utils.ts
│   ├── constants.ts                        (constantes projet)
│   └── [data].ts                           (données structurées ex: services, doctors)
├── public/
│   ├── icon.svg                            (favicon unique)
│   └── images/
├── styles/                                 (optionnel si CSS modules)
├── CLAUDE.md                               (cadrage projet, archétype, palette choisie)
├── .env.local
├── next.config.ts
├── tsconfig.json
└── package.json
```

### Fichier CLAUDE.md type

```markdown
# Projet [Nom Client]

## Archétype
Ce projet utilise l'archétype **[Nom]** documenté dans
`.claude/archetypes/0X-archetype-nom.md`.

Palette choisie : **[Lettre]** ([Nom de palette])

## Client
- Secteur : [secteur]
- Couleur de marque : [hex]
- Site actuel : [url ou "aucun"]
- Cible : [description courte]

## Stack spécifique à ce projet
- Archétype base : Next.js 15 + Tailwind v4 + framer-motion
- Additions : [libs spécifiques selon archétype]

## Signature créative retenue
[Description de l'élément unique qui rendra ce site mémorable]

## Règles non-négociables (rappel)
- Pas de tiret cadratin
- Pas d'emojis dans le code ou la copy
- Respect strict des tokens archétype
- Lighthouse mobile > 90, desktop > 95

## Checklist de livraison
- [ ] Responsive testé sur 380px, 768px, 1024px, 1440px
- [ ] Lighthouse scores atteints
- [ ] Alt text sur toutes les images
- [ ] Meta descriptions sur toutes les pages
- [ ] Formulaire Resend testé
- [ ] Maintenance Sérénité proposée au client
```

---

## 7. Performance et accessibilité

### Standards Axiome

| Métrique | Minimum | Cible | Premium (IA Tech) |
|---|---|---|---|
| Lighthouse Performance (mobile) | 85 | 90 | 95+ |
| Lighthouse Performance (desktop) | 90 | 95 | 98+ |
| Lighthouse Accessibility | 95 | 100 | 100 |
| Lighthouse Best Practices | 90 | 100 | 100 |
| Lighthouse SEO | 95 | 100 | 100 |
| FCP mobile | < 2s | < 1.5s | < 1s |
| LCP mobile | < 3s | < 2.5s | < 2s |
| CLS | < 0.1 | < 0.05 | 0 |

### Accessibilité essentielle

- **Contraste** : AA minimum (4.5:1 texte standard, 3:1 texte large)
- **Navigation clavier** : tous les éléments interactifs atteignables et utilisables au clavier
- **Focus visible** : ring de focus toujours présent sur les éléments focusable
- **Alt text** : descriptif et contextuel sur toutes les images
- **ARIA** : labels sur éléments interactifs non-textuels (icon buttons)
- **Landmarks HTML** : utiliser `<nav>`, `<main>`, `<footer>`, `<section>`
- **Headings** : hiérarchie h1 → h6 respectée, 1 seul h1 par page
- **Lang attribute** : `<html lang="fr">` obligatoire
- **prefers-reduced-motion** : respecter pour toutes les animations

### Optimisation images

- Formats : AVIF > WebP > JPEG/PNG
- `next/image` avec `sizes` prop précis
- Lazy loading pour tout ce qui est sous le fold
- Width/height explicites pour éviter CLS
- Images critiques en `priority`

### Optimisation polices

- `next/font` obligatoire (self-hosted Google Fonts)
- `display: swap` pour éviter FOIT
- Preload des fonts critiques
- Subsets adaptés (latin généralement suffit)

---

## Utilisation dans Claude Code

Ce fichier est **obligatoirement** chargé dans chaque projet Axiome, peu importe l'archétype. Il définit le socle technique partagé.

1. Placer ce fichier dans le projet : `/.claude/archetypes/axiome-base.md`
2. Le référencer dans le `CLAUDE.md` du projet
3. Charger également le fichier archétype spécifique au projet
4. Claude Code applique les règles de ce fichier ET celles de l'archétype choisi

### Ordre de priorité en cas de conflit

1. `CLAUDE.md` du projet (plus spécifique, projet-spécifique)
2. Fichier archétype (`/.claude/archetypes/0X-*.md`)
3. Fichier base (`/.claude/archetypes/axiome-base.md`)

Si un archétype ou un CLAUDE.md contredit une règle du fichier base, il doit le justifier explicitement.

---

*Fin du fichier base. Version 1.0.*
