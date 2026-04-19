# Plan de site et signature créative — Refonte axiome-studio.fr

> Livrable final de la Phase 4 du Chantier 7
> Brief unique pour la Phase 5 (production)
> Version 1.0 — Avril 2026

---

## Objectif de ce document

Ce document fige **toutes les décisions stratégiques** nécessaires pour démarrer 
la production. À consulter en permanence pendant la Phase 5.

À la fin de la Phase 5, si quelque chose est flou pendant la production, on 
revient ici pour trancher.

---

## 1. Typographies retenues

### Display — Instrument Serif

**Usage :** H1 (hero), H2 (sections principales), H3 ponctuels pour emphase

**Propriétés :**
- Google Fonts (gratuite)
- Variable font
- Italique sublime pour emphases
- Style serif contemporaine éditoriale

**Tailles de référence (à ajuster en Phase 5) :**
- H1 desktop : 72px, poids 400, line-height 1.1, tracking -0.02em
- H1 mobile : 40px, poids 400, line-height 1.15
- H2 desktop : 48px, poids 400, line-height 1.15
- H2 mobile : 32px, poids 400, line-height 1.2

**Import Next.js :**
```tsx
import { Instrument_Serif } from 'next/font/google'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})
```

### Body — Geist

**Usage :** paragraphes, sous-titres, labels, CTAs, navigation

**Propriétés :**
- Gratuit (Vercel)
- Variable font (poids 100 à 900 dans un seul fichier)
- Précision technique excellente

**Tailles de référence :**
- Body standard : 16px, poids 400, line-height 1.6
- Body large (sous-titres) : 18-20px, poids 400, line-height 1.5
- Small (labels, tags) : 14px, poids 500
- Micro (footer, mentions) : 12px, poids 400

**Import Next.js :**
```tsx
import { Geist } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-body',
})
```

### Mono — Geist Mono

**Usage :** badges de section, labels techniques, code ponctuel

**Propriétés :**
- Pairing naturel avec Geist
- Variable font
- Caractère tech premium

**Tailles de référence :**
- Badge de section : 12px, poids 500, uppercase, letter-spacing 0.1em
- Code inline : 14px, poids 400

**Import Next.js :**
```tsx
import { Geist_Mono } from 'next/font/google'

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})
```

---

## 2. Copy hero validée

### Titre H1

```
Un site qui vous ressemble, livré en 3 semaines et sans vous ruiner.
```

**Style :**
- Font : Instrument Serif
- Taille desktop : 72px
- Taille mobile : 40px
- Poids : 400 (regular)
- Line-height : 1.1 (desktop) / 1.15 (mobile)
- Couleur : #0A0A0A

### Sous-titre

```
Pour les professionnels exigeants qui veulent un site distinctif sans subir 
les délais et les tarifs d'une agence classique.
```

**Style :**
- Font : Geist
- Taille : 18-20px
- Poids : 400
- Line-height : 1.6
- Couleur : #3D3D3D
- Max-width : 600px

### CTAs

**CTA primaire :** "Voir les packs"
- Fond : #0A0A0A (noir)
- Texte : #FFFFFF
- Padding : 12px 24px
- Border-radius : 8px
- Font : Geist 16px, poids 500
- Lien : section #packs ou /tarifs

**CTA secondaire :** "Réserver un appel"
- Fond : transparent
- Bordure : 1px #0A0A0A
- Texte : #0A0A0A
- Même padding et radius
- Lien : Calendly ou #contact

**Hover primaire :** opacity 0.9, pas de scale
**Hover secondaire :** fond noir, texte blanc (inverse)

---

## 3. Signatures créatives retenues (V1)

### Signature A — Animation typographique au load du hero

**Principe :** le titre H1 apparaît caractère par caractère avec un fade 
subtil + légère translation Y, au chargement initial de la page.

**Spécifications :**
- Trigger : au mount du composant (pas au scroll)
- Technique : framer-motion `stagger` + custom split
- Durée par caractère : 20-30ms
- Durée totale visible : 800ms max
- Fade : opacity 0 → 1
- Translation : translateY(8px) → 0
- Easing : `cubic-bezier(0.16, 1, 0.3, 1)` (expo out)

**Respect accessibilité :** désactivé si `prefers-reduced-motion: reduce`

**Implémentation suggérée :**
```tsx
import { motion } from 'framer-motion'

const chars = titre.split('')
chars.map((char, i) => (
  <motion.span
    key={i}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.025, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
  >
    {char === ' ' ? '\u00A0' : char}
  </motion.span>
))
```

### Signature C — Compteurs animés sur les prix

**Principe :** les chiffres des prix (990, 1690, 2890) s'animent de 0 à leur 
valeur finale quand ils apparaissent dans le viewport au scroll.

**Spécifications :**
- Trigger : scroll (Intersection Observer ou `useInView` de framer-motion)
- Durée : 1500ms
- Easing : `easeOut` (rapide au début, lent à la fin)
- Format : "€" ou "HT" statique, chiffre animé

**Implémentation suggérée :**
```tsx
import { useMotionValue, useTransform, animate, useInView } from 'framer-motion'

// Au viewport entry :
const count = useMotionValue(0)
const rounded = useTransform(count, (v) => Math.round(v))

useEffect(() => {
  if (isInView) {
    animate(count, 1690, { duration: 1.5, ease: 'easeOut' })
  }
}, [isInView])
```

### Signature E — Hover subtil sur les cards

**Principe :** quand l'utilisateur survole une card (packs, portfolio, etc.), 
elle s'anime subtilement pour récompenser l'interaction.

**Spécifications :**
- Trigger : hover (désactivé sur mobile)
- Translate Y : -2px
- Rotate : 0.3deg (très subtil, juste pour casser le rectangle)
- Shadow : augmente légèrement
- Durée : 300ms
- Easing : `ease-out`

**Implémentation suggérée (CSS ou framer-motion) :**
```css
.card-pack {
  transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}
.card-pack:hover {
  transform: translateY(-2px) rotate(0.3deg);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

@media (hover: none) {
  .card-pack:hover { transform: none; box-shadow: initial; }
}
```

### Signature F — Gradient paper grain éditorial en fond de hero

**Principe :** une texture de "papier qui respire" en arrière-plan du hero, 
créée par superposition de grain + micro-variations de luminosité animées 
lentement.

**Spécifications :**
- Zone : uniquement la section hero (pas le reste du site)
- Composants :
  1. **Grain noise texture** : SVG ou image PNG répétable (pattern Perlin noise)
  2. **Variations de luminosité** : 2-3 cercles radiaux très diffus
  3. **Animation lente** : translation ultra-lente des cercles (30-45s par cycle)
- Opacité globale : 30-50%
- Couleurs : uniquement palette Porcelain (#FAFAF8, #FFFFFF, #D4A5A5 à 3-5% d'opacité)

**Implémentation suggérée :**
```tsx
<section className="hero relative overflow-hidden">
  {/* Grain overlay */}
  <div 
    className="absolute inset-0 opacity-40 pointer-events-none mix-blend-multiply"
    style={{
      backgroundImage: 'url(/grain.png)',
      backgroundSize: '200px 200px',
      backgroundRepeat: 'repeat',
    }}
  />
  
  {/* Luminance gradient animé */}
  <div 
    className="absolute inset-0 pointer-events-none"
    style={{
      background: `
        radial-gradient(ellipse at 20% 30%, rgba(212, 165, 165, 0.06) 0, transparent 50%),
        radial-gradient(ellipse at 80% 70%, rgba(255, 255, 255, 0.4) 0, transparent 50%)
      `,
      animation: 'gradientDrift 45s ease-in-out infinite',
    }}
  />
  
  {/* Contenu principal en z-10 */}
  <div className="relative z-10">
    {/* ... */}
  </div>
</section>

<style jsx>{`
  @keyframes gradientDrift {
    0%, 100% { transform: translate(0, 0); }
    33% { transform: translate(-2%, 1%); }
    66% { transform: translate(1%, -1%); }
  }
  
  @media (prefers-reduced-motion: reduce) {
    [style*="animation"] { animation: none !important; }
  }
`}</style>
```

**Ressource à produire :** `public/grain.png` (texture 200x200px en noise 
Perlin, ~5-10 KB)

---

## 4. Plan de site définitif

### Home (/) — 11 sections

1. **Hero**
   - Titre, sous-titre, CTAs
   - Gradient paper grain en fond (Signature F)
   - Animation typographique au load (Signature A)

2. **Philosophie tarifaire**
   - Titre : "Pourquoi des tarifs aussi accessibles ?"
   - 3 cards expliquant les 3 raisons (solo, outils modernes, méthode 
     documentée sans la nommer explicitement)

3. **Offres (les 3 packs)**
   - 3 cards : Flash 990€, Vitrine 1690€ (mis en avant), IA Tech 2890€
   - Compteurs animés sur les prix (Signature C)
   - Hover subtil sur les cards (Signature E)
   - CTAs "Voir le détail" par pack

4. **Maintenance Sérénité**
   - 2 cards : Essentiel 49€ / Premium 129€ (mis en avant)
   - Mention "Sans engagement, résiliable par email"
   - CTA "En savoir plus sur la Maintenance"

5. **Processus**
   - 5 étapes côté client (version NON-technique) :
     1. Vous me décrivez votre projet (brief guidé)
     2. Je vous propose une direction artistique argumentée
     3. Nous validons ensemble la vision
     4. Je produis votre site, vous voyez les avancées
     5. Livraison, formation, mise en ligne

6. **Études de cas** (ex "Réalisations")
   - 3 projets réels : S2Sound v2, Artisans Digitaux, Vélia Santé
   - Pas de témoignages fictifs
   - Cards avec image + titre + secteur + pack + bénéfice client
   - Lien vers page détail : /realisations/[slug]

7. **Statistiques**
   - 4 chiffres clés :
     - "3 semaines max" (délai)
     - "3x plus rapide qu'une agence classique"
     - "100% code propriétaire"
     - "24h de réponse"
   - Compteurs animés (Signature C peut se réutiliser)

8. **Comparatif Axiome vs Agence**
   - Tableau 6 lignes (délai, tarif, interlocuteur, code, réactivité, contrat)
   - Tarif actualisé : 990€ à 2890€

9. **Fondateur**
   - Photo pro de Jason (à obtenir)
   - Statut : "École d'ingénieur Data & IA, en fin de cycle"
   - Pas de terminal décoratif (remplacé par signature typographique discrète)

10. **FAQ**
    - 6-8 questions (issues de STRATEGIE_PAGE_TARIFS.md)
    - Accordéon fermé par défaut

11. **Contact**
    - Formulaire 6-7 champs (prénom, nom, email, activité, besoin, offre, budget optionnel)
    - Select "Offre souhaitée" avec nouveaux tarifs
    - CTA envoi
    - Infos complémentaires : email, disponibilité, localisation

### Pages secondaires (7 pages)

**Page /tarifs**
- Suivre `documents-commerciaux/STRATEGIE_PAGE_TARIFS.md`
- Page dédiée avec :
  - Philosophie tarifaire (3 raisons)
  - 3 packs avec tarifs détaillés
  - Tableau comparatif
  - Maintenance Sérénité
  - 10 questions FAQ
  - CTA final

**Pages packs (3 pages)**
- `/offres/flash` — contenu depuis `PACK_FLASH_COMMERCIAL.md`
- `/offres/vitrine` — contenu depuis `PACK_VITRINE_COMMERCIAL.md`
- `/offres/ia-tech` — contenu depuis `PACK_IA_TECH_COMMERCIAL.md`

**Page /maintenance**
- Détail des 2 formules (Essentiel + Premium)
- Ce qui est inclus (liste exhaustive)
- Ce qui n'est pas inclus
- FAQ Maintenance
- CTA souscription

**Pages portfolio (3 pages)**
- `/realisations/s2sound`
- `/realisations/artisans-digitaux`
- `/realisations/velia-sante`

Structure commune par page :
- Hero avec image projet
- Contexte client (secteur, problème initial)
- Solution livrée (pack + fonctionnalités clés)
- Résultats (bénéfice client, pas technique)
- Lien vers le site live
- CTA "Discuter de votre projet"

---

## 5. Positionnement stratégique — Méthode cachée

### Principe fondamental

**La méthode Axiome interne ne doit PAS apparaître sur le site côté client.**

**Raisons :**
- Protection du savoir-faire (concurrents ne peuvent pas copier ce qu'ils ne voient pas)
- Positionnement premium (Apple ne montre pas ses rouages)
- Valeur perçue (sur-mesure ressenti plutôt que process exposé)
- Focus client (on vend un résultat, pas un process)

### Vocabulaire à bannir du site

Ces termes ne doivent **jamais** apparaître côté client :

- "Méthode Axiome"
- "Les 5 archétypes" ou "archétype visuel"
- "Grille d'analyse"
- "Workflow inspiration"
- "Brief Tally"
- "Brief 35 questions"
- "Starter kit"
- "Palette CSS"
- "Tokens CSS"
- "Claude Code"
- "Skills Claude"
- "Cowork"

### Vocabulaire de remplacement

À utiliser à la place, côté client :

| Terme interne | Reformulation client |
|---|---|
| Méthode Axiome | Un process structuré / Notre approche |
| 5 archétypes | Une direction artistique unique par projet |
| Grille d'analyse | Un cadrage approfondi |
| Brief 35 questions | Un questionnaire détaillé |
| Workflow inspiration | Un travail d'immersion visuelle |
| Starter kit | Une base technique éprouvée |
| Palette CSS | Une direction visuelle personnalisée |

### Application aux sections du site

**Philosophie tarifaire :** expliquer pourquoi c'est accessible sans dévoiler 
les outils :

Mauvais : *"J'utilise Claude Code et une méthode à archétypes pour aller vite"*

Bon : *"Je travaille seul, avec les outils les plus productifs du marché. 
Vous bénéficiez directement du gain."*

**Section Fondateur :** ne pas mentionner les outils IA :

Mauvais : *"J'utilise Claude Code de dernière génération"*

Bon : *"J'utilise les outils les plus avancés pour livrer en 3 semaines ce 
qui prend 2 mois aux agences classiques."*

**Section Processus :** 5 étapes vues par le client (voir section 4 plus haut)

**FAQ :** pas de question sur "comment vous faites" techniquement

---

## 6. Ordre de production recommandé (Phase 5)

### Phase 5.0 — Fondations (1-2h)

1. Mise à jour `globals.css` avec tokens Porcelain via `@theme`
2. Setup des 3 fonts via `next/font/google`
3. Création de la ressource `public/grain.png` (texture noise)
4. Audit et nettoyage de `layout.tsx`
5. Refonte de `components/layout/Header.tsx`
6. Refonte de `components/layout/Footer.tsx`

### Phase 5.1 — Sections home (8-12h)

Production dans cet ordre (du plus critique au moins critique) :

1. **Hero** avec Signature A (typographie) + Signature F (grain)
2. **Offres (3 packs)** avec Signature C (compteurs) + Signature E (hover)
3. **Maintenance Sérénité**
4. **Études de cas**
5. **Philosophie tarifaire**
6. **Processus** (5 étapes client)
7. **Statistiques**
8. **Comparatif Axiome vs Agence**
9. **Fondateur** (avec photo)
10. **FAQ**
11. **Contact**

### Phase 5.2 — Page /tarifs (2-3h)

Selon `documents-commerciaux/STRATEGIE_PAGE_TARIFS.md`

### Phase 5.3 — Pages packs (3-4h)

3 pages : /offres/flash, /offres/vitrine, /offres/ia-tech

### Phase 5.4 — Page /maintenance (1-2h)

### Phase 5.5 — Pages portfolio (2-3h)

3 pages détail projets

---

## 7. Tokens CSS à produire en Phase 5.0

Résumé des tokens à définir dans `globals.css` via `@theme` :

```css
@theme {
  /* Fonts */
  --font-display: var(--instrument-serif);
  --font-body: var(--geist);
  --font-mono: var(--geist-mono);
  
  /* Couleurs Porcelain */
  --color-bg-base: #FAFAF8;
  --color-bg-surface: #FFFFFF;
  --color-bg-border: #E8E6E1;
  --color-text-primary: #0A0A0A;
  --color-text-secondary: #3D3D3D;
  --color-text-muted: #666666;
  --color-accent: #D4A5A5;
  --color-accent-strong: #B08080;
  
  /* Spacings (base 8px) */
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-6: 48px;
  --space-8: 64px;
  --space-12: 96px;
  --space-16: 128px;
  
  /* Typography scales */
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 32px;
  --text-4xl: 40px;
  --text-5xl: 48px;
  --text-6xl: 72px;
  
  /* Easings */
  --ease-expo-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Durations */
  --duration-fast: 200ms;
  --duration-medium: 400ms;
  --duration-slow: 800ms;
}
```

---

## 8. Validation finale — Checklist avant Phase 5

Avant de démarrer la production, vérifier :

- [ ] CLAUDE.md v2 en place
- [ ] AUDIT_SITE_ACTUEL.md à la racine
- [ ] NOTES.md dans `.claude/inspiration/`
- [ ] PLAN_SITE_ET_SIGNATURE.md à la racine (ce document)
- [ ] Branche `refonte-2026` à jour sur GitHub
- [ ] 3 captures inspiration dans `01-hero/`
- [ ] Décisions typographiques validées
- [ ] Titre et sous-titre hero validés
- [ ] 4 signatures créatives documentées
- [ ] Plan de site validé (11 sections home + 7 pages)
- [ ] Principe méthode cachée compris et documenté

---

## 9. Ce qui reste à produire en parallèle

Ces éléments sont à préparer pendant la Phase 5 :

- **Photo pro de Jason** (séance photo ou photo existante retravaillée)
- **Email aux 3 clients** (S2Sound, Artisans Digitaux, Vélia Santé) pour témoignages
- **Texture grain.png** (200x200 noise Perlin) — générable en 5 min avec NoiseGen ou script
- **Screenshots à jour des 3 projets portfolio** (vérifier que les URLs Vercel sont bien les dernières versions)

