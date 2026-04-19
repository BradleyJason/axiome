# Notes d'inspiration — Refonte axiome-studio.fr

> Références visuelles curées pour la Phase 5 (production)
> Archétype : Minimal confiance, palette Porcelain
> Cible : professionnels libéraux, positionnement premium accessible

---

## Comment utiliser ce document

Ce document est la **source d'inspiration officielle** pour la production du site.

Il contient :
- Les sites de référence à étudier (URLs directes)
- L'analyse précise de chaque référence
- Ce qu'on garde, ce qu'on évite
- Les directives transversales (fils rouges)

**Pour Claude Code :** consulter ce document avant chaque prompt de production d'une section. Adapter les patterns identifiés ici au contexte d'Axiome (palette Porcelain, cible pro libéraux).

**Pour Jason :** explorer les URLs listées pour s'imprégner visuellement. Repérer les éléments qui t'attirent dans chaque site.

---

## Positionnement recherché

**NON pas** : Linear SaaS dark mode générique (trop tech, trop dark)
**OUI** : élégance éditoriale accessible avec touches chaudes

Analogie : imagine un croisement entre
- **Linear** (précision, minimalisme)
- **Stripe Press** (typographie éditoriale)
- **Resend** (chaleur contrôlée)

Le résultat doit évoquer un **studio de design premium parisien** plus qu'une **startup SaaS américaine**.

---

## Catégorie 1 — Hero / Above the fold

### Référence 1.1 — Vercel.com

**URL :** https://vercel.com

**Ce qu'il faut retenir :**

1. **Titre hero en serif display très gros** (64-80px sur desktop)
2. **Sous-titre court, 1 ligne idéalement**, taille confortable (18-20px)
3. **2 CTAs côte à côte** : primaire (fond noir) + secondaire (outline)
4. **Aucune image de fond Unsplash** : la typographie est la star
5. **Espace généreux** entre le titre et le sous-titre (24-32px)
6. **Padding vertical énorme** sur la section hero (py-32 ou plus desktop)

**Pour Axiome :**
- Titre hero en **Crimson Pro 72px**, poids semi-bold
- Sous-titre **Geist 18px**, couleur text-secondary
- CTAs : primaire noir + secondaire outline
- **Aucune image de fond** (signature typographique à la place)

**À éviter :**
- Le gradient bleu-violet du logo Vercel (on utilise rose poudré)
- Leur dark mode (on reste clair)

---

### Référence 1.2 — Stripe Press (https://press.stripe.com)

**URL :** https://press.stripe.com

**Ce qu'il faut retenir :**

1. **Typographie éditoriale ultra premium** (serif custom)
2. **Layout asymétrique mais mesuré**
3. **Fond blanc cassé chaud** (très proche de notre Porcelain #FAFAF8)
4. **Photos de couvertures de livres comme hero** (expression éditoriale)
5. **Micro-animations subtiles** au hover
6. **Espace blanc énorme** entre les sections

**Pour Axiome :**
- Adopter cette **élégance éditoriale** pour le ton général
- Utiliser des **layouts légèrement asymétriques** sans chaos
- **Fond #FAFAF8 validé** (proche de leur background)
- Pour la signature visuelle du hero : pourquoi pas des **aperçus stylisés des 5 archétypes** à la place du terminal décoratif ?

**À éviter :**
- Leur ton "livre académique" (trop élitiste pour Axiome)
- Les photos de livres (pas notre domaine)

---

### Référence 1.3 — Linear.app

**URL :** https://linear.app

**Ce qu'il faut retenir (malgré leur dark mode) :**

1. **Hero avec headline courte, percutante, précise**
2. **Sous-titre focalisé sur le bénéfice client**
3. **Animations de démonstration produit en arrière-plan** (leur force)
4. **Navigation ultra épurée** (logo + 3-5 liens max)
5. **CTA "Start building" / "Log in"** très visibles mais sobres

**Pour Axiome :**
- **Structure de navigation à imiter** : logo + Packs + Méthode + Réalisations + Contact
- **Qualité de copy** : phrases courtes, directes, sans jargon
- **Headline** : inspirer du rythme "bénéfice + précision"

**À éviter :**
- Le dark mode (on est Porcelain)
- L'animation produit en arrière-plan (on n'a pas de produit SaaS à animer)

---

## Catégorie 2 — Cards et grilles (pour les packs et portfolio)

### Référence 2.1 — Resend.com/pricing

**URL :** https://resend.com/pricing

**Ce qu'il faut retenir :**

1. **3 cards pricing avec hiérarchie claire** (mis en avant = card du milieu)
2. **Le pack "le plus populaire" est légèrement plus grand** que les autres (scale 1.05)
3. **Bordure accent subtile** sur le pack mis en avant
4. **Liste de features avec icône check** sobre
5. **Prix gros et clair** en haut de chaque card (serif display)
6. **CTA primaire qui varie** selon la card (outline sur Flash, plein sur Vitrine, outline sur IA Tech)

**Pour Axiome :**
- **Copier exactement ce pattern** pour la section "Les 3 packs" :
  - Pack Vitrine au centre, card scale 1.05, bordure accent rose poudré
  - Prix en Crimson Pro 56px
  - Liste de features avec check icons Lucide outline
  - Vitrine : CTA plein (fond noir). Flash et IA Tech : CTA outline
- **Reprendre la structure pricing** pour /tarifs dédiée

**À éviter :**
- Leurs gradients multicolores (on reste sobre)

---

### Référence 2.2 — Clay.global/work (agence digitale)

**URL :** https://clay.global/work

**Ce qu'il faut retenir :**

1. **Cards portfolio avec image + titre + description courte**
2. **Hover : léger zoom image + apparition overlay**
3. **Grille 2 colonnes desktop, 1 colonne mobile**
4. **Espacement massif entre les cards** (gap 80-100px)
5. **Image ratio 4/5 ou 3/4** (pas carré)
6. **Typographie titre serif display**

**Pour Axiome :**
- Adopter ce pattern pour la section "Réalisations" et la page /realisations
- Grille 2 colonnes avec cards portfolio
- Hover propre (zoom image 1.03 + overlay noir à 10%)
- Image ratio 4/5 (plus élégant que 16/9 pour du portfolio)

**À éviter :**
- Leurs couleurs saturées (accent rose suffit)

---

### Référence 2.3 — Vercel.com/templates

**URL :** https://vercel.com/templates

**Ce qu'il faut retenir :**

1. **Grille 3 colonnes avec cards templates**
2. **Filtres horizontaux en haut** (par catégorie)
3. **Cards minimalistes** : juste image + titre + 1-2 tags
4. **Hover : élévation subtile** (shadow grandit)
5. **Design "catalog" plutôt qu'"éditorial"**

**Pour Axiome :**
- Pattern utilisable pour la page /realisations (avec 3 projets en vrac au début, extensible)
- Ne pas forcément imiter les filtres (on n'a que 3 projets pour l'instant)

---

## Catégorie 3 — Typographie et titres éditoriaux

### Référence 3.1 — Instrument.com

**URL :** https://instrument.com

**Ce qu'il faut retenir :**

1. **Gros titres serif ULTRA travaillés** (Garamond ou custom)
2. **Mélange bold/italic/regular** dans un même titre pour créer rythme
3. **Body text en sans-serif moderne** (contraste serif/sans)
4. **Marges énormes**, la respiration est reine
5. **Pas de sous-titre superflu**, les titres parlent d'eux-mêmes

**Pour Axiome :**
- Adopter ce **rythme serif/sans-serif**
- Permettre des **titres avec italique ponctuel** pour le rythme : *"Des sites **premium sur-mesure**, sans le prix d'une agence parisienne"*
- Espace blanc généreux partout

**À éviter :**
- Trop ambitieux sur les variations italiques (on reste pro)

---

### Référence 3.2 — Superhuman.com

**URL :** https://superhuman.com

**Ce qu'il faut retenir :**

1. **Sans-serif premium très travaillée** (tracking serré, poids parfait)
2. **Grilles verticales invisibles** mais rigoureuses
3. **Animations typographiques au scroll** (fade subtil, pas de saut)
4. **Hero sans aucun visuel décoratif** (juste le texte + CTA)
5. **Fonts display et body bien différenciées**

**Pour Axiome :**
- **Animation typographique au scroll** : fade + légère translation Y (16px max)
- **Hiérarchie de poids** : H1 semi-bold 600, H2 medium 500, body regular 400
- **Hero sans visuel** : le texte porte l'émotion

---

### Référence 3.3 — Notion.so (page d'accueil)

**URL :** https://notion.so

**Ce qu'il faut retenir :**

1. **Ton chaleureux mais pro** (on cherche cet équilibre)
2. **Images d'utilisation produit intégrées** au flow de lecture
3. **Sections qui se succèdent avec cohérence** visuelle
4. **Copy orientée bénéfice** très clairement

**Pour Axiome :**
- **S'inspirer du ton**, pas du design (Notion est plus coloré que notre cible)
- **Copy orientée bénéfice** : systématique

**À éviter :**
- Leurs illustrations (on n'a pas besoin)
- Leurs couleurs pop

---

## Catégorie 4 — Animations et micro-interactions

### Référence 4.1 — Linear.app (animations scroll)

**URL :** https://linear.app

**Animations à étudier :**

1. **Au scroll, les sections apparaissent en fade + slight translateY**
2. **Stagger sur les éléments enfants** (les 3 cards d'une grille apparaissent avec 80ms de délai entre chacune)
3. **Parallax très léger** sur certains éléments
4. **Easings ultra propres** (probablement cubic-bezier custom)

**Pour Axiome :**
- **Fade-in + translateY(16px→0)** sur scroll
- **Stagger 80-100ms** entre éléments d'une grille
- **Easing `cubic-bezier(0.16, 1, 0.3, 1)`** pour un feel Linear
- **Pas de parallax complexe** (on garde simple)

---

### Référence 4.2 — Vercel.com (hover states)

**URL :** https://vercel.com

**Hovers à étudier :**

1. **Cards qui s'élèvent légèrement** (translateY(-2px) + shadow augmente)
2. **Boutons qui changent d'opacité** subtilement (no scale)
3. **Liens texte avec underline animé** (border-bottom qui apparaît)
4. **Images qui zooment très légèrement** (scale 1.02, pas 1.1)

**Pour Axiome :**
- **Cards portfolio** : hover = translateY(-2px) + shadow soft
- **Boutons CTA** : hover = opacity 0.9 + pas de scale
- **Liens nav** : underline animé depuis la gauche
- **Images** : scale 1.03 sur hover, transition 400ms ease-out

---

### Référence 4.3 — Ideogram.ai / Perplexity (compteurs animés)

**URL :** https://www.perplexity.ai (chercher section stats)

**À étudier :**

1. **Chiffres qui comptent de 0 à valeur finale** au scroll
2. **Durée 1200-2000ms**
3. **Easing ease-out-cubic** (rapide au début, lent à la fin)

**Pour Axiome :**
- **Section statistiques** : compteur animé pour "990", "1690", "2890"
- **Librairie** : `framer-motion` `useMotionValue` + `animate()` + `useTransform`
- **Durée 1500ms** + easing `easeOut`

---

## Catégorie 5 — Contact et CTA final

### Référence 5.1 — Resend.com (formulaire contact)

**URL :** https://resend.com/contact

**Ce qu'il faut retenir :**

1. **Formulaire simple, fond blanc**, bordures fines 1px
2. **Labels au-dessus des inputs** (pas de placeholder seul)
3. **Focus state sur les inputs** : bordure devient accent + subtle glow
4. **Bouton submit pleine largeur** sur mobile, auto sur desktop
5. **Message de succès in-place** (pas de redirection)

**Pour Axiome :**
- **Formulaire simple** : prénom, nom, email, budget (select), description (textarea)
- **Inputs avec bordure 1px #E8E6E1**, radius 8px
- **Focus** : bordure devient accent #D4A5A5 + shadow 0 0 0 3px rgba(212,165,165,0.15)
- **Bouton noir pleine largeur mobile**, auto desktop

---

### Référence 5.2 — Superhuman.com (CTA final)

**URL :** https://superhuman.com (bas de page)

**Ce qu'il faut retenir :**

1. **Section CTA finale prend tout l'écran** (min-height 60vh)
2. **Titre énorme serif** ("Ready to get started?")
3. **Un seul CTA primaire central**
4. **Fond légèrement différent** du reste pour créer une rupture visuelle
5. **Pas de formulaire direct**, juste un CTA qui ouvre une modale ou redirige

**Pour Axiome :**
- Section CTA finale **"Prêt à concrétiser votre projet ?"**
- Titre en Crimson Pro 56-72px
- **1 CTA primaire** : "Réserver un appel découverte"
- **1 CTA secondaire** : "Envoyer un message"
- Fond légèrement plus chaud que #FAFAF8 (par exemple #F5F2EC)

---

## Fils rouges transversaux

Après analyse de toutes les références, voici les **patterns communs** qu'il faut absolument reproduire :

### Typographie

- **Mix serif display + sans-serif body** (Crimson Pro + Geist pour Axiome)
- **Titres gros** sur desktop (H1 entre 64 et 96px, H2 entre 40 et 56px)
- **Poids 600** (semi-bold) pour les H1/H2, jamais 700 ou plus (pas agressif)
- **Tracking serré** sur les gros titres (-0.02em à -0.04em)
- **Line-height court** sur les titres (1.05 à 1.1)
- **Line-height confortable** sur le body (1.6)

### Espacements

- **py-24 à py-32 minimum** sur desktop pour chaque section
- **py-16 à py-20 sur mobile**
- **Gap 80-100px** entre cards d'une grille sur desktop
- **Espace blanc généreux** partout (ne jamais remplir)

### Couleurs (strict Porcelain)

- **Fond principal** #FAFAF8 (PAS blanc pur #FFFFFF, trop froid)
- **Cards sur fond** #FFFFFF
- **Texte principal** #0A0A0A (noir pur)
- **Texte secondaire** #3D3D3D
- **Accent chaud** #D4A5A5 (rose poudré désaturé) utilisé avec **parcimonie** (max 5% de la surface)
- **Bordures** #E8E6E1 (neutre chaud)

**Règles strictes :**
- **Aucun gradient** (le Minimal ne gradient pas, sauf rares exceptions)
- **Aucune teinte violette ou bleue** (cliché IA)
- **Accent uniquement sur CTAs, badges "populaire", icônes importantes, états hover**

### Animations

- **Fade + translateY(16px)** sur scroll
- **Stagger 80-100ms** entre éléments
- **Durée 400-600ms**
- **Easing** : `cubic-bezier(0.16, 1, 0.3, 1)` (expo out)
- **Respect de `prefers-reduced-motion`** systématique
- **Hover states subtils** : scale max 1.03, translateY max -2px
- **Jamais** de scale 1.1 ou plus (trop voyant)

### Composition

- **Layouts principalement centrés** avec max-width container
- **Asymétries ponctuelles** pour casser le rythme
- **Grilles 2 ou 3 colonnes** pour les cards (jamais 4+)
- **Alignement précis** : tout est aligné sur une grille invisible de 8px

### Copywriting

- **Phrases courtes** et directes
- **Bénéfice client** en premier
- **Pas de jargon technique visible**
- **Zéro emojis**
- **Zéro tiret cadratin**
- **Rythme** : alterner phrases courtes et moyennes

### Signatures créatives candidates pour Axiome

**Pour le Hero** : animation typographique au load (split text character reveal)

**Pour la section Méthode Axiome** : animation des 5 archétypes (transitions entre mini-cartes stylisées)

**Pour la section Statistiques** : compteurs animés sur les chiffres 990, 1690, 2890

**Pour les cards pricing** : subtle float animation sur la card mise en avant (Vitrine)

**Pour le fondateur** : animation de typographie signature (Jason [NOM] en Crimson Pro italique qui s'écrit au scroll)

---

## Anti-patterns stricts (à ne jamais faire)

### Visuel

- **Images Unsplash génériques** (working space, laptops, café, mains sur clavier)
- **Gradient violet/bleu** (cliché 2022-2024)
- **Glassmorphism** (cliché 2023)
- **Particules qui volent** (cliché 2021)
- **Blob animé** (cliché 2024)
- **Dark mode systématique** (on reste Porcelain)
- **Terminal décoratif fake** (cliché dev porté)
- **Emojis** (interdits Axiome)
- **Polices system-ui seules** (Inter, Arial, Roboto sans pairing)

### Copy

- **"Solutions innovantes"**
- **"Sur mesure"** (trop utilisé, à éviter sauf contexte spécifique)
- **"En tant que..."** (langage LLM)
- **"Plongez dans..."** (cliché)
- **"Révolutionner votre..."** (cliché)
- **Tirets cadratins —** (interdit)

### Animations

- **Scale > 1.1** au hover (trop voyant)
- **Durations > 1000ms** (lent)
- **Auto-play de vidéos** dans le hero
- **Parallax complexe** (distrayant)
- **Scroll-jack** (prive l'utilisateur de contrôle)

---

## Checklist avant production (à valider en Phase 4)

Avant de démarrer la Phase 5, s'assurer que :

- [ ] Les fonts Crimson Pro + Geist sont choisies et testées (alternatives Instrument Serif + DM Sans)
- [ ] La palette Porcelain est convertie en tokens CSS dans `globals.css`
- [ ] Les signatures créatives candidates sont priorisées (1 seule retenue par section)
- [ ] Les easings sont définis comme variables CSS
- [ ] Un mood board visuel est constitué (captures des refs ci-dessus)

---

## URLs à explorer en priorité (pour Jason)

Si tu as 30-45 minutes à consacrer à l'imprégnation visuelle, voici l'ordre recommandé :

1. **Stripe Press** (https://press.stripe.com) — 10 min, c'est LA référence éditoriale
2. **Vercel** (https://vercel.com) — 10 min, pour le hero et la typographie
3. **Resend** (https://resend.com/pricing) — 5 min, pour le pattern pricing
4. **Superhuman** (https://superhuman.com) — 5 min, pour la sobriété
5. **Instrument** (https://instrument.com) — 5 min, pour l'audace typographique

Si tu aimes particulièrement un élément, prends une capture d'écran et range-la dans `.claude/inspiration/01-hero/`, `.claude/inspiration/02-cards-grids/`, etc.

---

*Document produit en Phase 3 du Chantier 7*
*Axiome Web Studio — Avril 2026*