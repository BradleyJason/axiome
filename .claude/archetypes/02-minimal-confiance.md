# Archétype 2 — Minimal confiance

> Fichier de référence Axiome Web Studio
> Version 1.0 | Dernière mise à jour : 2026
> Stack technique : Next.js 15 + Tailwind v4 + framer-motion

---

## Table des matières

1. [Philosophie et ADN](#1-philosophie-et-adn)
2. [Cible client et cas d'usage](#2-cible-client-et-cas-dusage)
3. [Tokens — Couleurs](#3-tokens--couleurs)
4. [Tokens — Typographie](#4-tokens--typographie)
5. [Tokens — Espacements, rayons, ombres](#5-tokens--espacements-rayons-ombres)
6. [Philosophie de motion](#6-philosophie-de-motion)
7. [Patterns de layout](#7-patterns-de-layout)
8. [Stack technique](#8-stack-technique)
9. [Signatures créatives candidates](#9-signatures-créatives-candidates)
10. [Références visuelles cibles](#10-références-visuelles-cibles)
11. [Anti-patterns](#11-anti-patterns)

---

## 1. Philosophie et ADN

Le Minimal confiance ne démontre pas sa compétence en la criant. Il la démontre en **l'incarnant dans chaque détail** : la précision de la grille, la rigueur des alignements, la justesse des espacements, la discrétion de l'animation. Un site Minimal confiance parle sans raconter d'histoire. Il dit : "je fais bien mon métier, vous le voyez tout de suite, et je n'ai pas besoin de vous le vendre."

Sa logique de conversion repose sur **l'évidence** : l'information juste, au bon endroit, sans friction. Le visiteur n'hésite pas parce qu'il n'y a rien à hésiter. Il trouve ce qu'il cherche en 5 secondes. Il contacte parce que tout le reste a été dit sans mot superflu.

### ADN visuel

- **Typo géométrique** : sans-serif moderne, neutre, précise
- **Palette restreinte** : noir ou anthracite + blanc cassé + un accent fort unique
- **Rythme sec** : animations courtes et précises, jamais contemplatives
- **Grille stricte** : tout est aligné, tout a sa place, la densité est maîtrisée

C'est l'archétype le plus "professionnel" des 5. Il rassure par sa maîtrise. Il convient aux clients pour qui **chaque erreur de détail serait un signal de manque de sérieux**.

---

## 2. Cible client et cas d'usage

### Profils de clients idéaux

- Consultants indépendants : stratégie, conseil, transformation
- Avocats, notaires, experts-comptables
- Architectes, ingénieurs, bureaux d'études
- Agences B2B : marketing, communication, RP, audit
- PME services professionnels : conseil, formation, coaching entreprise
- Cabinets : médicaux spécialisés, dentaires premium, vétérinaires haut de gamme
- Développeurs freelance, consultants tech
- Coachs professionnels (exécutif, business, leadership)
- Courtiers, gestionnaires de patrimoine, conseillers financiers

### Critères qui font qu'un client est "Minimal confiance"

- Vend un service immatériel (expertise, conseil, savoir-faire)
- Le client final est lui-même professionnel (B2B ou B2B2C)
- La décision d'achat repose sur la crédibilité perçue, pas sur l'émotion
- L'image doit projeter sérieux, rigueur, précision
- Peu de contenu visuel disponible (pas de photos de produit, peu d'images)
- Budget moyen à élevé, attend un standard "corporate moderne"

### Profils à exclure

- Artisans, thérapeutes, métiers narratifs → Éditorial chaleureux
- Startups tech dynamiques → Vivant & organique
- Restaurants, commerces de flux → Commerce de proximité
- Associations, églises → Communautaire & sacré

---

## 3. Tokens — Couleurs

L'archétype propose **3 palettes types** qui se personnalisent selon le client. La règle absolue du Minimal confiance : **un seul accent fort**. Jamais deux couleurs d'accent concurrentes.

### Palette A — "Graphite" (anthracite + blanc + accent unique)

Palette la plus versatile, convient à presque tous les profils B2B.

```css
/* SURFACES */
--token-surface-base: #FAFAF9;
--token-surface-raised: #FFFFFF;
--token-surface-sunken: #F2F2F0;
--token-surface-inverse: #111111;

/* TEXTES */
--token-text-primary: #111111;
--token-text-secondary: #444444;
--token-text-muted: #757575;
--token-text-disabled: #B0B0B0;
--token-text-inverse: #FAFAF9;

/* ACCENTS */
--token-accent-primary: #2E3A87;
--token-accent-secondary: #444444;
--token-accent-tertiary: #111111;

/* INTERACTIFS */
--token-interactive-default: #2E3A87;
--token-interactive-hover: #252F6B;
--token-interactive-active: #1B234F;
--token-interactive-focus: #4255A8;

/* BORDURES */
--token-border-subtle: rgba(17, 17, 17, 0.06);
--token-border-default: rgba(17, 17, 17, 0.12);
--token-border-strong: rgba(17, 17, 17, 0.24);
--token-border-interactive: #111111;

/* FEEDBACK */
--token-feedback-success: #2D7A4F;
--token-feedback-warning: #B08018;
--token-feedback-error: #9B2C2C;
--token-feedback-info: #2E3A87;

/* GRADIENTS (quasi jamais utilisés) */
--token-gradient-start: #FAFAF9;
--token-gradient-end: #F2F2F0;

/* OVERLAYS */
--token-overlay-light: rgba(250, 250, 249, 0.9);
--token-overlay-dark: rgba(17, 17, 17, 0.7);

/* HIGHLIGHT */
--token-highlight-soft: rgba(46, 58, 135, 0.08);
```

**L'accent `#2E3A87` (bleu profond) est un exemple.** Dans la vraie vie, l'accent s'adapte au client : bleu marine pour finance/conseil, vert profond pour santé/environnement, bordeaux pour avocat/notariat, orange rouille pour architecte créatif, etc.

### Palette B — "Porcelain" (noir pur + blanc + accent chaud)

Pour consultants premium, cabinets, avocats d'affaires — quand on veut une élégance nette.

```css
/* SURFACES */
--token-surface-base: #FFFFFF;
--token-surface-raised: #FFFFFF;
--token-surface-sunken: #F7F7F7;
--token-surface-inverse: #000000;

/* TEXTES */
--token-text-primary: #000000;
--token-text-secondary: #333333;
--token-text-muted: #666666;
--token-text-disabled: #AAAAAA;
--token-text-inverse: #FFFFFF;

/* ACCENTS */
--token-accent-primary: #B8410E;
--token-accent-secondary: #333333;
--token-accent-tertiary: #000000;

/* INTERACTIFS */
--token-interactive-default: #000000;
--token-interactive-hover: #333333;
--token-interactive-active: #555555;
--token-interactive-focus: #B8410E;

/* BORDURES */
--token-border-subtle: rgba(0, 0, 0, 0.06);
--token-border-default: rgba(0, 0, 0, 0.12);
--token-border-strong: rgba(0, 0, 0, 0.24);
--token-border-interactive: #000000;

/* FEEDBACK */
--token-feedback-success: #1F6B3F;
--token-feedback-warning: #9B7014;
--token-feedback-error: #8B2626;
--token-feedback-info: #1E4A8A;

/* GRADIENTS */
--token-gradient-start: #FFFFFF;
--token-gradient-end: #F7F7F7;

/* OVERLAYS */
--token-overlay-light: rgba(255, 255, 255, 0.95);
--token-overlay-dark: rgba(0, 0, 0, 0.75);

/* HIGHLIGHT */
--token-highlight-soft: rgba(184, 65, 14, 0.08);
```

### Palette C — "Midnight" (noir profond + accent clair, mode sombre élégant)

Pour consultants tech, développeurs, agences créatives B2B — quand on veut du sérieux moderne avec une touche de singularité.

```css
/* SURFACES */
--token-surface-base: #0A0A0B;
--token-surface-raised: #141416;
--token-surface-sunken: #050506;
--token-surface-inverse: #FFFFFF;

/* TEXTES */
--token-text-primary: #FAFAFA;
--token-text-secondary: #B5B5B8;
--token-text-muted: #75757A;
--token-text-disabled: #4A4A4F;
--token-text-inverse: #0A0A0B;

/* ACCENTS */
--token-accent-primary: #00E5A8;
--token-accent-secondary: #B5B5B8;
--token-accent-tertiary: #FAFAFA;

/* INTERACTIFS */
--token-interactive-default: #00E5A8;
--token-interactive-hover: #00C492;
--token-interactive-active: #00A37B;
--token-interactive-focus: #4DEBC1;

/* BORDURES */
--token-border-subtle: rgba(250, 250, 250, 0.06);
--token-border-default: rgba(250, 250, 250, 0.1);
--token-border-strong: rgba(250, 250, 250, 0.2);
--token-border-interactive: #00E5A8;

/* FEEDBACK */
--token-feedback-success: #00E5A8;
--token-feedback-warning: #E5A800;
--token-feedback-error: #E54B4B;
--token-feedback-info: #4DA8E5;

/* GRADIENTS */
--token-gradient-start: #0A0A0B;
--token-gradient-end: #141416;

/* OVERLAYS */
--token-overlay-light: rgba(250, 250, 250, 0.1);
--token-overlay-dark: rgba(10, 10, 11, 0.9);

/* HIGHLIGHT */
--token-highlight-soft: rgba(0, 229, 168, 0.1);
```

### Règle de personnalisation client

Choisir la palette selon le positionnement :
- **A Graphite** : polyvalente, pour 80% des projets Minimal confiance
- **B Porcelain** : cabinets premium, avocats, conseil haut de gamme
- **C Midnight** : tech, développeurs, agences modernes

L'accent `--token-accent-primary` est la **seule variable vraiment personnalisable**. Il doit être choisi pour :
- S'accorder à l'identité client (logo ou couleur de marque existante)
- Respecter un contraste AA minimum sur `--token-surface-base`
- Ne pas être trop saturé (jamais de fluo, néon, rose vif)

---

## 4. Tokens — Typographie

### Familles de polices

Le Minimal confiance repose sur **une seule famille sans-serif géométrique**, avec éventuellement une famille mono pour les éléments techniques/data.

**Règle fondamentale :** contrairement à l'Éditorial, le Minimal confiance n'utilise **jamais** de serif. Pas d'italiques expressifs. La force vient de la rigueur, pas de l'expressivité.

#### Options pour `--font-display` et `--font-heading` (titres)

| Police | Prix | Commentaire |
|---|---|---|
| Inter | Gratuite | Le meilleur choix gratuit, neutralité parfaite |
| Söhne (Klim) | Payante | Référence absolue du genre, pour Pack IA Tech |
| Founders Grotesk | Payante | Alternative premium à Söhne |
| Neue Haas Grotesk | Payante | Helvetica moderne, pour projets premium |
| General Sans | Gratuite | Bonne alternative gratuite moderne |
| Geist (Vercel) | Gratuite | Excellent pour tech/développeurs |
| Satoshi | Gratuite | Alternative géométrique contemporaine |

#### Options pour `--font-body` (paragraphes)

- **Même famille** que display, en poids et taille différents
- Jamais de mélange avec une autre famille (casserait la rigueur)

#### Options pour `--font-mono` (code, data, détails techniques)

| Police | Prix | Commentaire |
|---|---|---|
| JetBrains Mono | Gratuite | La référence pour code |
| Geist Mono | Gratuite | Excellent équilibre moderne |
| IBM Plex Mono | Gratuite | Caractère affirmé |
| Berkeley Mono | Payante | Premium, pour projets tech haut de gamme |

### Règle forte

**Une seule famille de police principale.** Le mono n'est utilisé que pour des éléments très ponctuels (labels techniques, metrics, codes). Jamais de serif, jamais de cursive, jamais de display typeface expressive.

### Scale typographique

```css
/* Scale rigoureuse et plus compacte que l'Éditorial */
--token-text-xs: 12px;
--token-text-sm: 14px;
--token-text-base: 15px;
--token-text-md: 17px;
--token-text-lg: 20px;
--token-text-xl: 26px;
--token-text-2xl: 36px;
--token-text-3xl: 48px;
--token-text-4xl: 64px;
--token-text-5xl: 84px;
--token-text-hero: 112px;
```

Scale plus petite que l'Éditorial car la lisibilité prime sur l'expressivité.

### Poids

```css
--token-font-weight-light: 300;
--token-font-weight-regular: 400;
--token-font-weight-medium: 500;
--token-font-weight-semibold: 600;
--token-font-weight-bold: 700;
```

**Règle forte :** en Minimal confiance, les **titres utilisent 500-600** (medium ou semibold), jamais 700 (bold). Le bold lourd casse l'élégance. Le corps de texte est en 400 strict.

### Hauteurs de ligne

```css
--token-leading-tight: 1.1;
--token-leading-snug: 1.25;
--token-leading-normal: 1.5;
--token-leading-relaxed: 1.65;
--token-leading-loose: 1.8;
```

### Letter-spacing

```css
--token-tracking-tight: -0.015em;
--token-tracking-normal: 0;
--token-tracking-wide: 0.02em;
--token-tracking-wider: 0.06em;
--token-tracking-widest: 0.12em;
```

Letter-spacing plus serré que l'Éditorial (qui utilise jusqu'à 0.2em).

### Feature numeric

```css
--token-font-feature-numeric: "tnum" on, "lnum" on, "ss01" on;
```

### Règles d'usage typo spécifiques

- Les **chiffres dans les statistiques** utilisent `tabular-nums` obligatoirement
- Les labels techniques utilisent le **mono** à font-size réduite
- Les CTA sont en **medium 500**, casse normale (pas d'uppercase)
- Jamais d'italique
- Jamais de décorations typographiques (soulignement décoratif, barre, effet)
- Texte courant : paragraphes de **65-80 caractères par ligne**, plus denses que l'Éditorial

---

## 5. Tokens — Espacements, rayons, ombres

### Espacements

```css
/* Scale rigoureuse, basée sur multiples de 4 ou 8 */
--token-space-2xs: 4px;
--token-space-xs: 8px;
--token-space-sm: 12px;
--token-space-md: 16px;
--token-space-lg: 24px;
--token-space-xl: 40px;
--token-space-2xl: 64px;
--token-space-3xl: 96px;
--token-space-4xl: 128px;
--token-space-5xl: 160px;
--token-space-6xl: 200px;

--token-padding-card: 24px 32px;
--token-padding-button: 12px 24px;
--token-padding-input: 12px 16px;
--token-padding-section: 120px 0;

--token-gap-compact: 12px;
--token-gap-normal: 24px;
--token-gap-generous: 48px;

--token-container-narrow: 720px;
--token-container-default: 1280px;
--token-container-wide: 1440px;
--token-container-full: 100%;
```

**Différence avec Éditorial :** espacements entre sections plus modérés (120px vs 160px), container par défaut plus large (1280px vs 1200px). Le Minimal peut se permettre plus de densité car sa grille est rigoureuse.

### Rayons

```css
--token-radius-none: 0;
--token-radius-sm: 2px;
--token-radius-md: 4px;
--token-radius-lg: 6px;
--token-radius-xl: 8px;
--token-radius-2xl: 12px;
--token-radius-full: 9999px;
```

**Règle forte :** le Minimal confiance aime les **petits rayons (2-6px maximum)** ou le full pour les pills. Jamais de grands rayons (12px+ sauf cas très rares) qui donneraient un feel "startup friendly" incompatible.

### Épaisseurs

```css
--token-border-width-thin: 1px;
--token-border-width-medium: 1px;
--token-border-width-thick: 2px;
```

### Ombres (très rares et douces)

```css
--token-shadow-none: none;
--token-shadow-subtle: 0 1px 2px rgba(17, 17, 17, 0.04);
--token-shadow-soft: 0 2px 8px rgba(17, 17, 17, 0.06);
--token-shadow-medium: 0 4px 16px rgba(17, 17, 17, 0.08);
--token-shadow-strong: 0 8px 32px rgba(17, 17, 17, 0.12);
--token-shadow-dramatic: 0 16px 48px rgba(17, 17, 17, 0.18);
```

**Règle forte :** le Minimal confiance préfère **les bordures aux ombres**. Une card a souvent juste `border: 1px solid var(--token-border-subtle)` et pas d'ombre. L'ombre est réservée aux éléments flottants (modals, dropdowns).

---

## 6. Philosophie de motion

### Durées (rapides, fonctionnelles)

```css
--token-duration-instant: 100ms;
--token-duration-fast: 200ms;
--token-duration-normal: 300ms;
--token-duration-slow: 500ms;
--token-duration-deliberate: 800ms;
--token-duration-atmospheric: 1200ms;
```

**Durées nettement plus courtes que l'Éditorial** (qui va jusqu'à 2400ms). Ici tout doit être réactif.

### Easings

```css
--token-ease-linear: linear;
--token-ease-in: cubic-bezier(0.4, 0, 1, 1);
--token-ease-out: cubic-bezier(0, 0, 0.2, 1);
--token-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--token-ease-spring: cubic-bezier(0.34, 1.2, 0.64, 1);
--token-ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);
--token-ease-technical: cubic-bezier(0.65, 0, 0.35, 1);
```

L'easing signature du Minimal confiance est `--token-ease-technical` — une courbe symétrique, contrôlée, sans dramatique.

### Distances et intensités

```css
--token-motion-distance-subtle: 4px;
--token-motion-distance-normal: 12px;
--token-motion-distance-marked: 24px;
--token-motion-distance-dramatic: 48px;

--token-motion-scale-subtle: 1.01;
--token-motion-scale-normal: 1.02;

--token-motion-rotate-subtle: 0.5deg;

--token-motion-blur-atmospheric: 2px;
```

Intensités divisées par 2 ou 3 par rapport à l'Éditorial. Le Minimal ne bouge presque pas.

### Animations privilégiées

- **Fade ins simples** : opacity 0→1 sur 300ms, avec translateY(12px→0).
- **Hover précis sur liens et boutons** : changement de couleur immédiat (150-200ms), pas de scale
- **Underline animé sur liens** : trait qui se dessine de gauche à droite au hover
- **Reveal au scroll discret** : apparition des sections à 80% du viewport, pas en séquence dramatique
- **Transitions de page** : fade simple entre routes, 200-300ms
- **Micro-interactions sur CTA** : léger changement de fond (jamais de scale, jamais de rotation)
- **Charts/data animations** : apparition progressive des barres/courbes, 400-600ms, très précise

### Animations à éviter

- Durées > 1000ms (sauf atmospheric rare)
- Bounces, springs marqués
- Parallax (incompatible avec rigueur)
- Rotations
- Scale importants (jamais > 1.03)
- Blur/noise (casserait la précision)
- Mask reveals expressifs
- Curseurs customisés "wow"

### Règle signature motion

> "Si le mouvement est remarqué avant le contenu, c'est qu'il y en a trop. Le Minimal confiance se ressent sans être vu."

---

## 7. Patterns de layout

### Sections courantes

**Hero minimaliste**
- Titre clair (text-3xl à text-4xl), poids 500-600
- Sous-titre 1-2 lignes en text-md ou text-lg, couleur secondary
- CTA principal simple (bouton ou lien texte avec flèche)
- Parfois un visuel discret à droite (screenshot produit, photo portrait, illustration technique)
- Hauteur : 70-80% du viewport, pas nécessairement plein écran

**Section "Services" ou "Expertise" en grille stricte**
- Grille 2, 3 ou 4 colonnes
- Chaque service : icône outline + titre + 2-3 lignes + lien "En savoir plus"
- Alignements parfaits, gaps identiques
- Bordures fines entre items OU séparation par gap, jamais les deux

**Section "Chiffres / Metrics"**
- 3-4 statistiques alignées horizontalement
- Grand chiffre (text-3xl ou text-4xl, medium) + label court en dessous
- Souvent séparés par des lignes verticales fines
- Animation d'apparition au scroll (compteur qui s'incrémente, 600ms)

**Section "Méthodologie" / "Processus"**
- Étapes numérotées en format horizontal ou vertical
- Numéro en mono ou en grand chiffre minimaliste
- Titre de l'étape + description 2-3 lignes
- Parfois reliées par une ligne horizontale fine

**Section "Références clients"**
- Logos clients en grille (ou carousel infini discret)
- Ou citations courtes de clients (sans effet pompeux)
- Parfois cases studies en cards minimales

**Section "Équipe"**
- Photos en portraits carrés ou ronds discrets
- Nom + poste + lien LinkedIn
- Grille 3-4 colonnes stricte
- Parfois juste textuel sans photos (minimalisme extrême)

**Section contact / RDV**
- Formulaire clair avec labels au-dessus des inputs
- Ou bloc avec téléphone + email + bouton calendly
- Pas de fioritures, juste l'essentiel

**Footer sobre**
- 3-4 colonnes : liens rapides, légal, contact, réseaux
- Logo + tagline en haut à gauche
- Copyright discret en bas

### Dispositions typiques

- **Grille 12 colonnes stricte et symétrique** (contrairement à l'Éditorial qui est asymétrique)
- **Alignements parfaits** entre sections (jamais de décalage)
- **Marges internes régulières** (120px vertical entre sections)
- **Container default (1280px)** utilisé presque partout

### Densité informationnelle

**Moyenne à moyenne-haute.** Le Minimal confiance peut se permettre plus de contenu par écran que l'Éditorial, parce que sa structure rigoureuse rend tout lisible. Les sections peuvent contenir 6-8 services dans une grille, là où l'Éditorial en limiterait à 3-4.

### Gestion des images

- **Photographies très retravaillées** : portraits corporate propres, traitement uniforme
- **Illustrations techniques/abstraites** : line art, SVG géométrique
- **Screenshots produit** (pour tech/SaaS) : dans des mockups discrets
- **Pas de photos "lifestyle"** ou "émotionnelles" : casse la rigueur
- Format carré ou 4:3 plutôt que paysage
- Bordures éventuellement (jamais rayonnées sauf 4-6px max)

---

## 8. Stack technique

### Stack Axiome unifié

- **Next.js 15** (App Router)
- **Tailwind v4** avec `@theme` variables
- **framer-motion** pour toutes les animations (suffisant dans Minimal confiance)
- **Lucide React** pour icônes outline
- **next/font** pour chargement polices

### Spécifique à Minimal confiance

- **framer-motion suffit** — pas besoin de GSAP, les animations sont simples et React-friendly
- **Pas de Lenis** — le smooth scroll romantique ne convient pas, scroll natif préféré
- **Pas de Three.js, pas de WebGL**
- **Pas de Splitting.js** — pas d'animations texte expressives
- Polices : **Inter ou Geist** via next/font/google (gratuit, excellent)

### Exemple d'import polices Next.js

```tsx
import { Inter, Geist_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})
```

### Librairies optionnelles

- **Recharts** ou **Tremor** si le projet présente de la data (dashboard client, pricing calculator)
- **React Hook Form** + **Zod** pour les formulaires complexes
- **shadcn/ui** en base, fortement personnalisé avec les tokens Axiome (attention à ne pas laisser le look shadcn par défaut)

---

## 9. Signatures créatives candidates

Dans le Minimal confiance, les signatures créatives sont **plus retenues** que dans l'Éditorial. Elles doivent renforcer la rigueur, pas la contredire.

1. **Grille visible discrète** — une grille 12 colonnes devient visible pendant un bref instant au chargement, comme un blueprint, puis disparaît. Signature "ingénieur".

2. **Underline animé signature** — tous les liens ont un underline qui se dessine de gauche à droite au hover, avec un easing signature unique au projet.

3. **Keyboard shortcuts visibles** — les CTA principaux affichent leur raccourci clavier (ex: ⌘K pour contact). Touche tech crédible.

4. **Compteurs de chiffres animés** — les statistiques s'incrémentent au scroll avec un `tabular-nums` parfait. Signature "précision chiffrée".

5. **Diagrammes techniques SVG animés** — pour un site de conseil ou architecture, un diagramme qui s'anime et se redessine selon le scroll. Line art uniquement.

6. **Mode sombre parfait** — un toggle light/dark mode ultra-soigné où tout transite parfaitement, y compris les charts et images. Démontre la rigueur.

7. **Table of contents sticky** — dans les pages longues, une TOC qui suit le scroll et indique la section active, comme une doc technique. Signature "contenu structuré".

8. **Progress bar de lecture** — une fine ligne en haut du viewport qui indique la progression dans l'article. Détail technique qui rassure.

9. **Command palette** — un `⌘K` ouvre une command palette pour naviguer le site, comme dans Linear ou Notion. Signature tech premium.

10. **Chiffres en mono défilant** — les chiffres dans les statistiques sont en police mono avec un effet de défilement type "compteur mécanique" au scroll.

---

## 10. Références visuelles cibles

### Sites à étudier

**Consulting / Strategy :**
- bain.com (certaines pages)
- strategyand.pwc.com
- oliverwyman.com

**Tech / SaaS premium (modèles de rigueur) :**
- linear.app (référence absolue du genre)
- stripe.com
- vercel.com
- notion.so
- framer.com

**Agences B2B :**
- mattsson.studio
- work-and-co.com
- huge.com

**Cabinets avocats / notaires premium :**
- aswat.fr (ou équivalents français haut de gamme)
- gunderson.com

**Architectes / ingénieurs :**
- foster-partners.com
- zaha-hadid.com (section "studio")
- atelierlavit.com

**Plateformes d'inspiration à parcourir :**
- siteinspire.com/categories/minimal
- godly.website/tags/minimal
- awwwards.com (tags "minimal", "typography", "grid")
- typewolf.com (pour l'usage rigoureux de la typographie)
- mobbin.com (filtres "B2B", "SaaS", "Professional")

### Méthode de collecte

Pour chaque nouveau projet Minimal confiance, constituer un dossier `inspiration/` avec 8-15 screenshots répartis en :
- 3 références de Hero épurés
- 2-3 références de sections Services/Processus en grille
- 2 références d'utilisation typographique (hiérarchies, scales)
- 1-2 références motion/interactions
- 1-2 références signature créative

Injecter ces 8-15 images à Claude Code au démarrage du projet.

---

## 11. Anti-patterns

### Couleurs

- Pas plus d'un accent fort dans le site (si deux couleurs apparaissent, l'une doit être très atténuée)
- Pas de dégradés multi-couleurs
- Pas de mesh gradients
- Pas de couleurs fluo ou néon (sauf exceptionnellement palette Midnight avec vert tech)
- Pas de couleurs terreuses ou patinées (→ Éditorial)
- Pas de couleurs vives saturées (→ Vivant)

### Typographie

- Pas de serif (même pour les titres)
- Pas d'italique
- Pas de display typefaces expressives (Fraunces, Playfair, etc.)
- Pas de mix de 3 familles
- Pas de text en uppercase systématique (petits labels ok, titres non)
- Pas de drop caps
- Pas de letter-spacing extrême (jamais > 0.15em)
- Pas de texte justifié

### Mise en page

- Pas de grilles asymétriques marquées
- Pas de layouts "magazine" style éditorial
- Pas de sections avec énorme vide (→ Éditorial)
- Pas de sections avec too much density (tableaux de 15 colonnes)
- Pas de sections "wavy" ou avec formes organiques (→ Vivant)
- Pas de sticky headers opaques épais : préférer transparence subtile + shrink discret

### Motion

- Pas d'animations > 1000ms
- Pas de parallax
- Pas de spring/bounce marqués
- Pas de rotations
- Pas de mask reveals expressifs
- Pas de scroll-jacking
- Pas de curseurs "wow"

### Images

- Pas de photographie "lifestyle" émotionnelle
- Pas de stock photos génériques type "homme en costume qui sourit"
- Pas de filtres Instagram
- Pas d'images avec bords très arrondis
- Pas d'images en ovale ou forme organique

### Icônes

- Icônes outline fines (1.5-2px)
- Couleur text-primary ou accent-primary seulement
- Pas d'icônes colorées multi-tons
- Pas de duotone
- Pas d'emojis
- Taille cohérente dans tout le site (ex : toujours 24px)

### Copywriting

- Pas de superlatifs ("le meilleur", "l'excellence", "la référence")
- Pas de "solutions innovantes", "expertise reconnue", jargon corporate creux
- Phrases courtes, affirmatives, factuelles
- Chiffres quand c'est possible ("50 clients accompagnés" > "de nombreux clients")
- Pas de "en tant que", "nous sommes convaincus que"
- Ton professionnel mais humain, pas robotique
- Interdiction absolue du caractère tiret cadratin dans tout le contenu

---

## 12. Responsive et adaptations par breakpoint

Les breakpoints universels Axiome sont définis dans `axiome-base.md`. Cette section décrit les **adaptations spécifiques à l'archétype Minimal confiance**.

### Scale typographique responsive

Le Minimal confiance privilégie la lisibilité et la structure. Ses scales sont plus compactes que l'Éditorial :

| Token | Mobile (<768px) | Tablet (768-1024px) | Desktop (>1024px) |
|---|---|---|---|
| `--token-text-hero` | 56px | 80px | 112px |
| `--token-text-5xl` | 44px | 64px | 84px |
| `--token-text-4xl` | 36px | 52px | 64px |
| `--token-text-3xl` | 28px | 40px | 48px |
| `--token-text-2xl` | 24px | 30px | 36px |
| `--token-text-xl` | 20px | 24px | 26px |
| `--token-text-base` | 15px | 15px | 15px |

**Règle spécifique Minimal :** la scale mobile est proportionnellement **moins réduite** que l'Éditorial, car les tailles de base sont déjà plus petites. Le corps reste constant à 15px partout.

### Espacements section responsive

| Breakpoint | Padding vertical section |
|---|---|
| Mobile (<768px) | 64px 0 |
| Tablet (768-1024px) | 88px 0 |
| Desktop (>1024px) | 120px 0 |

Espacements **plus modérés que l'Éditorial** (160px desktop) car la rigueur de la grille compense.

### Containers

```css
/* Container narrow (articles longs, formulaires) */
@media (max-width: 767px) {
  --token-container-narrow: 100%;
}
@media (min-width: 768px) {
  --token-container-narrow: 720px;
}

/* Container default */
@media (max-width: 767px) {
  --token-container-default: 100%;
}
@media (min-width: 768px) and (max-width: 1023px) {
  --token-container-default: 720px;
}
@media (min-width: 1024px) and (max-width: 1279px) {
  --token-container-default: 960px;
}
@media (min-width: 1280px) {
  --token-container-default: 1280px;
}
```

Padding horizontal mobile : **16-20px** (plus compact que l'Éditorial qui demande 24px). Le Minimal peut se permettre une densité plus forte.

### Grille stricte responsive

Le Minimal confiance utilise des **grilles rigoureuses et symétriques**. Adaptations :

| Type de grille | Mobile | Tablet | Desktop |
|---|---|---|---|
| Services (3 items) | 1 col | 2 col | 3 col |
| Services (4-6 items) | 1 col | 2 col | 3-4 col |
| Metrics/stats | 2 col | 4 col | 4 col |
| Équipe | 1 col | 2 col | 3-4 col |
| Case studies | 1 col | 2 col | 2-3 col |

**Règle forte :** jamais d'asymétrie de grille dans le Minimal confiance, même sur mobile.

---

## 13. Collapsing strategy par type de section

### Navigation

| Breakpoint | Comportement |
|---|---|
| Mobile | Menu hamburger minimaliste (icône `Menu` Lucide 20px), ouvre un drawer latéral ou overlay avec fade simple (pas de grand effet dramatique) |
| Tablet | Nav horizontale condensée OU menu hamburger si > 5 items |
| Desktop | Nav horizontale complète, alignée à droite, CTA "Contact" visuellement distinct |

**Spécificité Minimal :** le menu mobile est **fonctionnel et rapide**, pas une "expérience" comme l'Éditorial. Il s'ouvre en 200ms, pas plus.

### Hero

| Breakpoint | Disposition |
|---|---|
| Mobile | Vertical : titre → sous-titre → CTA → optionnellement visuel discret en dessous |
| Tablet | Vertical ou 60/40 selon contenu (texte dominant) |
| Desktop | 50/50 côte à côte courant, ou pleine largeur texte avec visuel secondaire |

Le hero Minimal confiance **n'est jamais plein écran inutilement** — il fait 70-80% de viewport maximum. L'info pratique doit être accessible rapidement.

### Section Services/Expertise

| Breakpoint | Comportement |
|---|---|
| Mobile | 1 colonne, chaque item avec icône outline au-dessus du titre |
| Tablet | 2 colonnes, gap serré (24px) |
| Desktop | 3-4 colonnes selon nombre d'items, gap 32-48px |

**Règle :** les items sont **toujours alignés par le haut** (align-items: start), jamais centrés. La rigueur de la grille prime.

### Section Chiffres/Metrics

| Breakpoint | Comportement |
|---|---|
| Mobile | 2 colonnes (jamais 1), chiffres en `text-2xl`, labels en `text-sm` |
| Tablet | 4 colonnes horizontales |
| Desktop | 4 colonnes horizontales, séparées par lignes verticales fines |

### Section Méthodologie/Processus

| Breakpoint | Comportement |
|---|---|
| Mobile | Vertical avec numéros en mono discrets (01, 02, 03) à gauche du titre |
| Tablet | Vertical ou horizontal avec numéros au-dessus |
| Desktop | Horizontal avec ligne de progression fine entre étapes |

### Références clients

| Breakpoint | Comportement |
|---|---|
| Mobile | Logos en grille 3 colonnes compacte OU carousel auto-scroll discret |
| Tablet | 4-5 colonnes |
| Desktop | 5-6 colonnes en grille, ou carousel infini très lent |

### Formulaire contact

| Breakpoint | Comportement |
|---|---|
| Mobile | Inputs pleine largeur, labels au-dessus, bouton submit pleine largeur |
| Tablet | Inputs pleine largeur, mais container narrow |
| Desktop | Container narrow (720px max), inputs pleine largeur du container, bouton submit aligné à droite |

### Footer

| Breakpoint | Comportement |
|---|---|
| Mobile | 1 colonne, sections légales très compactes en bas |
| Tablet | 2 colonnes |
| Desktop | 4 colonnes : Logo + tagline / Liens navigation / Légal / Contact |

---

## 14. Guide de prompts pour Claude Code

### Principe général d'utilisation

Quand tu démarres un composant, prefixe ton prompt par :

> *"Pour ce composant, je suis dans l'archétype Minimal confiance (voir .claude/archetypes/02-minimal-confiance.md). Palette choisie : [A Graphite / B Porcelain / C Midnight]. Accent client : [hex]. Respecte strictement les tokens, les règles motion, et les anti-patterns."*

### Prompts types par composant

**Hero Minimal**
```
Crée un composant Hero pour un [type de client] dans l'archétype Minimal confiance.
- Pas de label décoratif (pas de small caps au-dessus)
- Titre clair en font-display (Inter ou Geist), poids 500-600, text-4xl mobile / text-hero desktop
- Sous-titre 1-2 lignes en text-md ou text-lg, couleur token-text-secondary
- CTA principal : bouton simple, poids 500, pas d'uppercase sauf si exception
- CTA secondaire optionnel : lien texte avec flèche Lucide ArrowRight
- Layout desktop : 50/50 ou texte dominant 60% avec screenshot/illustration discret à droite
- Hauteur max 80vh, pas plein écran
- Animation : fade in + translateY(12px), durée 300ms ease-out, pas de séquence dramatique
```

**Section Services Minimal**
```
Crée une section "Services" dans l'archétype Minimal confiance.
- Header de section : titre en text-2xl, poids 600, + sous-titre optionnel en text-md muted
- Grille : 1 col mobile, 2 col tablet, 3-4 col desktop
- Alignement items : align-items: start strict
- Chaque item :
  - Icône Lucide outline 24px en accent-primary
  - Titre en text-lg, poids 500
  - Description en text-base, leading-normal (1.5), couleur text-secondary
  - Optionnel : lien "En savoir plus" avec flèche
- Pas d'ombres sur les cards par défaut, juste border token-border-subtle
- Hover : border passe à token-border-default (subtilité)
- Gap : 32px (mobile), 40px (desktop)
```

**Section Metrics/Chiffres**
```
Crée une section de statistiques dans l'archétype Minimal confiance.
- Layout : 2 col mobile, 4 col tablet+
- Chaque stat : 
  - Grand chiffre en text-3xl (mobile) ou text-4xl (desktop), poids 500, tabular-nums OBLIGATOIRE
  - Label court en text-sm, couleur text-muted, poids 400
- Séparation desktop : borders verticales fines (1px solid token-border-subtle) entre items
- Animation : compteur qui s'incrémente au scroll, duration 800ms ease-out, 
  déclenché via useInView threshold 0.5
- Utiliser react-countup ou équivalent pour l'animation chiffrée
```

**Bouton Minimal**
```
Crée un bouton dans l'archétype Minimal confiance.
- Primary : background token-accent-primary, text token-text-inverse, 
  padding 12px 24px, border-radius 6px
- Secondary : background transparent, border 1px solid token-border-default, 
  text token-text-primary
- Typographie : text-sm, poids 500, casse normale (PAS uppercase)
- Hover : primary devient token-interactive-hover (10-20% plus sombre), 
  secondary voit sa border devenir token-border-strong, durée 200ms ease-technical
- Pas de scale au hover
- Active : scale 0.98 pendant 150ms (feedback tactile minimaliste)
```

**Input / Formulaire Minimal**
```
Crée un formulaire de contact dans l'archétype Minimal confiance.
- Layout : stacking vertical, labels au-dessus des inputs (jamais floating labels)
- Labels : text-sm, poids 500, couleur token-text-primary, margin-bottom 8px
- Inputs : 
  - Background token-surface-raised
  - Border 1px solid token-border-default
  - Border-radius 6px
  - Padding 12px 16px
  - Font-size 15px pour éviter zoom iOS
  - Focus : border devient token-border-interactive, 
    outline 3px solid rgba(accent, 0.1), durée 150ms
- Error state : border devient token-feedback-error, message sous l'input en text-sm
- Submit button : primary, aligné à droite sur desktop, pleine largeur mobile
- Utiliser react-hook-form + zod pour validation
```

**Navigation header Minimal**
```
Crée un header de navigation pour l'archétype Minimal confiance.
- Desktop :
  - Logo à gauche en text-lg, poids 500
  - Nav centrée ou alignée à droite, liens en text-sm, poids 500
  - Liens inactifs : token-text-secondary, hover : token-text-primary
  - CTA "Contact" à l'extrême droite : bouton primary compact
  - Hauteur 72px, background transparent au top, devient 
    rgba(token-surface-base, 0.95) + backdrop-blur au scroll
- Mobile :
  - Logo à gauche, menu hamburger (Lucide Menu 20px) à droite
  - Au clic : drawer qui slide depuis la droite (300ms ease-out)
  - Ou overlay plein écran simple (fade 200ms)
```

**Section Case Studies / Références**
```
Crée une section "Études de cas" dans l'archétype Minimal confiance.
- Layout : 1 col mobile, 2 col tablet+
- Chaque case study :
  - Image/screenshot du projet, border-radius 6px
  - Titre du projet en text-lg, poids 500
  - Secteur client en text-xs, uppercase, tracking-wider, token-text-muted
  - Description courte 2 lignes en text-base, token-text-secondary
  - Métriques clés optionnelles : "+40% de conversions", "3x ROI", en accent
  - Lien "Lire l'étude complète" avec flèche Lucide ArrowRight
- Hover image : légère translation -4px + transition 300ms ease-out
- Pas de scale pour respecter l'esprit minimal
```

**Tableau de données / Pricing**
```
Crée un tableau de comparaison tarifaire dans l'archétype Minimal confiance.
- Utiliser une vraie <table> HTML, pas des divs
- Headers : background token-surface-sunken, padding 16px 24px, 
  text-sm poids 500, text-muted
- Rows : alternance subtile background, padding 16px 24px
- Border entre rows : 1px solid token-border-subtle
- Chiffres en tabular-nums OBLIGATOIRE
- Colonne "recommandé" : background légèrement teinté accent-primary (opacity 0.05),
  border-left 2px solid accent-primary
- Mobile : transformer en cards empilées, pas de scroll horizontal
```

**Toggle Light/Dark mode (signature candidate)**
```
Implémente un toggle light/dark mode parfait pour l'archétype Minimal confiance.
- Icône Lucide Sun/Moon outline 20px dans un bouton 40x40px
- Border-radius 6px ou full (pill), à déterminer selon le site
- Transition entre modes : 300ms ease-technical sur background-color et color
- Utiliser next-themes pour persistance
- Stocker préférence dans localStorage
- Respecter prefers-color-scheme par défaut
- Vérifier que TOUS les éléments (y compris SVG, images) s'adaptent au mode
```

### Iteration guide

1. Partir du hero (définit le niveau de rigueur du site)
2. Construire en ordre linéaire : nav, hero, sections, footer
3. Tester le clavier (Tab + Enter) à chaque composant interactif
4. Vérifier contrastes AA dès la palette choisie (utiliser WebAIM Contrast Checker)
5. Le Minimal confiance se juge dans les détails : alignements pixel-perfect, espacements réguliers
6. Injecter 3-4 screenshots de Linear, Stripe, ou Vercel comme références récurrentes

---

## Utilisation dans Claude Code

Ce fichier est conçu pour être utilisé comme **source de référence** dans tes sessions Claude Code. Au démarrage d'un projet Minimal confiance :

1. Placer ce fichier dans le projet : `/.claude/archetypes/02-minimal-confiance.md`
2. Référencer dans le `CLAUDE.md` du projet : "Ce projet utilise l'archétype Minimal confiance documenté dans .claude/archetypes/02-minimal-confiance.md"
3. Claude Code lit automatiquement ce fichier en début de session et applique tous les tokens, règles et patterns décrits
4. Choisir la palette de tokens (A, B ou C) et placer le bloc correspondant dans `app/globals.css` sous `@theme`
5. Injecter la bibliothèque d'inspiration du dossier `inspiration/` comme contexte visuel

---

*Fin du fichier archétype. Version 1.0.*
