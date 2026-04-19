# Audit et cadrage — Refonte axiome-studio.fr

> Livrable final de la Phase 2 du Chantier 7
> Document de référence pour toutes les phases suivantes
> Version 1.0 — Avril 2026

---

## Objectif de ce document

Servir de **source de vérité** tout au long de la refonte. Il contient :

- L'audit détaillé du site actuel (sections par sections)
- Le plan d'action consolidé (garder / modifier / refondre / ajouter)
- Les décisions stratégiques validées
- L'ordre de production recommandé

À consulter à chaque début de phase pour ne pas dériver.

---

## 1. Contexte de la refonte

### Objectif stratégique

Aligner le site axiome-studio.fr avec la nouvelle stratégie validée en avril 2026 :
- Nouveaux tarifs d'entrée (990€ / 1 690€ / 2 890€)
- Nouvelle Maintenance Sérénité (49€ / 129€)
- Méthode Axiome à 5 archétypes mise en avant
- Ciblage affiné sur professionnels libéraux
- Rendu visuel différencié (Minimal Porcelain)

### Contraintes

- **Branche Git :** refonte-2026 (pas de risque pour la prod)
- **Délai cible :** pas de pression immédiate, mais prioritaire car prospection bloquée
- **Budget :** 0€ (travail personnel, pas de prestataire externe)
- **Risque identifié :** 7 vulnérabilités Dependabot à traiter avant merge final

---

## 2. Direction artistique validée

### Archétype retenu

**Minimal confiance** — Voir `.claude/archetypes/02-minimal-confiance.md`

### Palette retenue

**Porcelain (palette B)** — noir pur + blanc cassé chaud + rose poudré désaturé

| Token             | Hex       | Usage                                    |
|-------------------|-----------|------------------------------------------|
| bg-base           | #FAFAF8   | Fond principal                           |
| bg-surface        | #FFFFFF   | Cards, sections alternatives             |
| bg-border         | #E8E6E1   | Bordures, séparateurs                    |
| text-primary      | #0A0A0A   | Texte principal                          |
| text-secondary    | #3D3D3D   | Texte secondaire                         |
| text-muted        | #666666   | Texte atténué                            |
| accent            | #D4A5A5   | Accent chaud (rose poudré)               |
| accent-strong     | #B08080   | Accent emphase                           |

### Typographies cibles

- **Display (H1, H2) :** Crimson Pro ou Instrument Serif (serif éditoriale)
- **Body :** Geist ou Inter (sans-serif précise)
- **Mono :** Geist Mono (labels techniques, badges)

### Cible prioritaire

**Professionnels libéraux** (avocats, consultants, thérapeutes, experts-comptables)
- Budget : 2 000-5 000€
- Décision : rapide (1-2 semaines)
- Valorisent : qualité, fiabilité, différenciation

**Cibles secondaires :** TPE artisans ambitieux, startups early-stage.

### Références inspirantes

- **Linear.app** — minimalisme tech premium, animations précises
- **Vercel.com** — typographie et composition
- **Superhuman.com** — élégance sans ostentation

---

## 3. Audit section par section de la home actuelle

### Section 1 — Hero

**Contenu actuel :**
- Titre : "Un site professionnel, moderne et performant. Livré en 5 à 15 jours. Garanti."
- Sous-titre : cible "artisans, commercants et TPE"
- Badge : "STUDIO WEB - PARIS & FRANCE ENTIÈRE"
- CTAs : "Voir les offres" + "Voir nos réalisations"
- Image de fond : Unsplash working space

**Diagnostic :**
- Titre trop générique ("moderne et performant" = cliché)
- Sous-titre cible mal ajustée à la nouvelle stratégie pro libéraux
- Image Unsplash générique qui ne différencie pas
- Aucune mention de la méthode Axiome

**Décision :** REFONTE COMPLÈTE

### Section 2 — Offres (3 packs)

**Contenu actuel :**
- Flash 400-550€, Vitrine 650-900€, IA Tech dès 1200€
- 3 bullets par pack
- Badge "Le plus demandé" sur Vitrine (à confirmer)

**Diagnostic :**
- Tarifs obsolètes
- Structure cards correcte à adapter
- Mise en avant Vitrine à renforcer visuellement

**Décision :** MODIFIER (tarifs + visuel + bullets alignés nouveaux docs commerciaux)

### Section 3 — Maintenance Sérénité

**Contenu actuel :**
- Essential 39€ / Pro 59€
- Mention horaire 75€ HT/h

**Diagnostic :**
- Tarifs et noms obsolètes
- Structure 2 cards correcte

**Décision :** MODIFIER (Essentiel 49€ / Premium 129€ / 80€ HT/h)

### Section 4 — Statistiques (chiffres clés)

**Contenu actuel :**
- "15 jours max", "3x plus rapide", "100% code propriétaire", "24h de réponse"

**Diagnostic :**
- "15 jours max" à ajuster (nouveaux délais : 3 semaines max)
- Les 3 autres chiffres sont solides

**Décision :** MODIFIER (ajuster "15 jours" → "3 semaines")

### Section 5 — Processus (4 étapes)

**Contenu actuel :**
- 01 Brief & audit
- 02 Maquette validée
- 03 Développement
- 04 Mise en ligne

**Diagnostic :**
- Étape "Maquette validée" ne correspond pas à la réalité (tu développes directement)
- Aucune mention de la méthode Axiome (5 archétypes)
- Process générique, pas différenciant

**Décision :** REFONTE COMPLÈTE (nouveau process 5 étapes alignées méthode Axiome)

Nouveau process proposé :
1. Brief structuré (Tally, 35 questions selon pack)
2. Analyse via grille Axiome (choix archétype + palette + signature)
3. Validation direction artistique (appel 30 min)
4. Production directe avec previews régulières
5. Tests, audits et livraison

### Section 6 — Réalisations (portfolio)

**Contenu actuel :**
- S2Sound, Artisans Digitaux, Vélia Santé

**Diagnostic :**
- Les 3 projets sont réels et à conserver
- Screenshots à vérifier (probablement à jour)
- Style cards à adapter à Minimal Porcelain

**Décision :** GARDER avec retouches visuelles

**Important :** Le Comptoir de Nina et Electricité Moreau mentionnés dans l'ancien CLAUDE.md ne sont PAS des projets réels. À exclure de la refonte.

### Section 7 — Témoignages (POINT CRITIQUE)

**Contenu actuel :**
- Marc Lefevre (électricien), Sophie Arnaud (restauratrice), Thomas Girard (coach)
- **Témoignages fictifs** confirmés

**Diagnostic :**
- **Risque éthique et légal** (pratique commerciale trompeuse DGCCRF)
- **Risque réputationnel** si découvert par un prospect
- À retirer impérativement de la refonte

**Décision :** REFONTE COMPLÈTE — Transformer en section "Études de cas"

Plan d'action :
1. **Immédiatement :** refonte en section "Études de cas" sur les 3 projets réels (S2Sound, Artisans Digitaux, Vélia Santé)
2. **En parallèle :** envoyer un email aux 3 clients pour obtenir un vrai témoignage (2-3 phrases, nom + fonction + entreprise)
3. **Dès réception :** intégrer les vrais témoignages au site
4. **Ne plus jamais mentionner** Marc Lefevre, Sophie Arnaud, Thomas Girard nulle part

### Section 8 — Comparatif Axiome vs Agence

**Contenu actuel :**
- Tableau 6 lignes comparant délai, tarif, interlocuteur, code, réactivité, contrat

**Diagnostic :**
- Tarif "400€ à 1800€" obsolète
- Les autres lignes sont pertinentes
- Ton factuel OK à conserver

**Décision :** MODIFIER (mise à jour tarifs + légère reformulation pour rester factuel)

Nouveau tarif à afficher : "990€ à 2890€"

### Section 9 — Fondateur

**Contenu actuel :**
- Texte personnel Jason
- 3 chiffres clés répétés
- Terminal décoratif "axiome.sh" avec fausses commandes

**Diagnostic :**
- Positionnement "étudiant ingénieur fin de cycle" à mettre à jour pour avril 2026
- Terminal décoratif daté (cliché 2023-2024)
- Absence de photo (indispensable pour cible pro libéraux)

**Décision :** REFONTE COMPLÈTE

Changements :
- Statut actualisé : "École d'ingénieur Data & IA, en fin de cycle" ou "Ingénieur Data & IA (diplômé fin 2026)"
- Remplacer le terminal par la signature créative Minimal (animation typographique par exemple)
- **Photo pro de Jason** à intégrer (à produire si pas disponible)

### Section 10 — FAQ

**Contenu actuel :**
- 6 questions génériques (textes/photos, livraison, modifications, délais, Google, technique)

**Diagnostic :**
- Accordéon : bonne UX, à conserver
- Questions trop génériques

**Décision :** ENRICHIR avec les 10 questions travaillées dans STRATEGIE_PAGE_TARIFS.md

Répartition :
- **Home :** 6-8 questions (les plus générales)
- **Page /tarifs :** 10 questions complètes

### Section 11 — Contact

**Contenu actuel :**
- Formulaire 6 champs
- Select "Offre souhaitée" avec anciens tarifs
- Citation finale

**Diagnostic :**
- Formulaire correctement pensé
- Tarifs à mettre à jour dans le select
- Ajout possible d'un champ "Budget indicatif" pour projets sur mesure
- Citation à reformuler

**Décision :** MODIFIER

---

## 4. Plan d'action consolidé

### Matrice GARDER / MODIFIER / REFONDRE / AJOUTER

#### À GARDER tel quel
- Stack technique (Next.js 15, Tailwind v4, Framer Motion, Resend)
- Structure 3 offres (Flash / Vitrine / IA Tech)
- Structure Maintenance 2 formules
- Portfolio 3 projets (S2Sound, Artisans Digitaux, Vélia Santé)
- Pages légales (à actualiser légèrement)
- Formulaire Resend (backend API)

#### À MODIFIER (adapter tarifs + palette)
- Section Offres (tarifs, badge, bullets)
- Section Maintenance (tarifs, noms, inclusions)
- Section Statistiques (chiffres actualisés)
- Section Comparatif (tarifs actualisés)
- Section FAQ (questions améliorées)
- Section Contact (select offre + éventuel budget)
- Page Offres (contenu détaillé par pack)

#### À REFONDRE COMPLÈTEMENT
- Section Hero (titre + sous-titre + visuel signature)
- Section Témoignages → devient "Études de cas"
- Section Processus (passer à la méthode Axiome 5 étapes)
- Section Fondateur (positionnement + photo + remplace terminal)
- Globals.css (passage à la palette Porcelain + nouvelles fonts)
- Layout/Header et Footer (navigation adaptée)
- Portfolio (screenshots à vérifier + style cards adapté)

#### À AJOUTER
- Page `/tarifs` dédiée (selon STRATEGIE_PAGE_TARIFS.md)
- Page `/maintenance` dédiée
- Pages `/offres/[slug]` (Flash, Vitrine, IA Tech)
- Pages `/realisations/[slug]` (S2Sound, Artisans Digitaux, Vélia Santé)
- Section "Méthode Axiome" sur la home (les 5 archétypes illustrés)
- Section "Philosophie tarifaire" (3 raisons d'être accessible)

---

## 5. Ordre de production recommandé (Phase 5)

### Phase 5.0 — Fondations

1. Mise à jour `globals.css` : tokens Porcelain via `@theme`
2. Mise à jour fonts : Crimson Pro + Geist + Geist Mono
3. Audit et nettoyage `layout.tsx`
4. Refonte Header (navigation vers /tarifs, /maintenance, /realisations, /contact)
5. Refonte Footer (avec liens vers nouvelles pages)

### Phase 5.1 — Sections home dans l'ordre

1. **Hero** (première impression, cruciale)
2. **Philosophie tarifaire** (nouvelle, pour justifier les tarifs accessibles)
3. **Offres** (3 packs avec nouveaux tarifs)
4. **Méthode Axiome** (nouvelle, différenciateur clé)
5. **Maintenance Sérénité** (2 cards Premium mis en avant)
6. **Processus** (refonte 5 étapes)
7. **Études de cas** (refonte complète, 3 projets)
8. **Statistiques** (chiffres clés actualisés)
9. **Comparatif Axiome vs Agence** (tarifs actualisés)
10. **Fondateur** (avec photo + statut à jour)
11. **FAQ** (6-8 questions)
12. **Contact** (formulaire mis à jour)

### Phase 5.2 — Page /tarifs dédiée

Suivre le brief détaillé dans `documents-commerciaux/STRATEGIE_PAGE_TARIFS.md`

### Phase 5.3 — Pages packs

- `/offres/flash` → contenu depuis PACK_FLASH_COMMERCIAL.md
- `/offres/vitrine` → contenu depuis PACK_VITRINE_COMMERCIAL.md
- `/offres/ia-tech` → contenu depuis PACK_IA_TECH_COMMERCIAL.md

### Phase 5.4 — Page /maintenance

Contenu inspiré de STRATEGIE_MAINTENANCE.md et PITCH_MAINTENANCE.md

### Phase 5.5 — Pages portfolio détail

- `/realisations/s2sound`
- `/realisations/artisans-digitaux`
- `/realisations/velia-sante`

---

## 6. Actions parallèles à lancer

### Action 1 — Obtenir de vrais témoignages

**Cible :** les 3 propriétaires des sites livrés
- S2Sound : contacter
- Artisans Digitaux : contacter
- Vélia Santé : contacter

**Demande :** 2-3 phrases courtes avec nom + fonction + entreprise

**Template email :**

> Bonjour [Prénom],
>
> Je refonds actuellement le site d'Axiome et je valorise les études de cas 
> sur nos projets livrés ensemble, dont le vôtre.
>
> Est-ce que vous accepteriez de me partager un court témoignage (2-3 phrases) 
> sur votre expérience avec Axiome ? Votre nom, fonction et entreprise seront 
> affichés avec votre accord.
>
> Merci d'avance, à très vite.
> Jason

### Action 2 — Séance photo pro

**Si pas de photo pro récente :**
- Chercher un photographe local portrait (150-300€)
- Prévoir 1-2h de session
- Style : arrière-plan épuré, lumière naturelle, tenue pro sans costume strict
- Livraison 2-5 photos en HD

**En attendant :** portrait illustré SVG comme placeholder

### Action 3 — Validation finale du statut

**Avant la Phase 5**, clarifier la formulation exacte du statut de Jason :
- Option A : "Ingénieur Data & IA (diplômé fin 2026)"
- Option B : "École d'ingénieur Data & IA, en fin de cycle"
- Option C : "Fondateur, ingénieur Data & IA"
- Option D : autre à proposer

---

## 7. Risques et vigilances

### Risque 1 — Vulnérabilités Dependabot

7 vulnérabilités détectées sur main (4 hautes + 3 modérées). À traiter **avant le merge** final vers main.

Action : audit des dépendances à prévoir en Phase 6 ou 8.

### Risque 2 — Changement tarifaire pour prospects en cours

Si tu as des prospects actifs qui ont vu les anciens tarifs (400-1800€), le nouveau site affichera 990-2890€.

Actions recommandées :
- Contacter les prospects en cours avant mise en ligne pour les prévenir
- Option : proposer l'ancien tarif à ceux qui ont déjà reçu un devis avec les anciens prix (geste commercial)

### Risque 3 — Cohérence multi-documents

Plusieurs documents doivent rester alignés :
- AXIOME_MASTER.md (source de vérité)
- CLAUDE.md du projet
- STRATEGIE_PAGE_TARIFS.md
- Documents commerciaux (Pack Flash/Vitrine/IA Tech)
- Site lui-même

Si un tarif ou une règle change après la refonte, mettre à jour en cascade.

### Risque 4 — Délai et burn-out

La refonte + les chantiers restants (skills, scraper) + la livraison des projets clients en cours = charge importante.

Recommandation : respecter la séquence validée (ne pas tout empiler). Accepter que certaines phases prennent plus de temps que prévu.

---

## 8. Livrables attendus de la refonte

À la fin du Chantier 7 :

- Site complet sur la branche `refonte-2026` validé en preview
- Lighthouse > 92 mobile et desktop sur les 4 catégories
- Accessibilité AA validée
- 8 pages minimum produites (home + tarifs + 3 packs + maintenance + 3 portfolio)
- Formulaires testés (réception email)
- SEO technique complet (Schema, Open Graph, sitemap)
- Les 7 vulnérabilités Dependabot traitées
- Merge propre vers main avec tag Git de l'ancienne version

---

## 9. Prochaine étape

**Phase 3 — Immersion inspiration**

Collecter 8-15 références visuelles précises (issues de Linear, Vercel, Superhuman, 
et autres sites Minimal Porcelain) dans `.claude/inspiration/` avec annotations.

Ces références guideront Claude Code pendant la production en Phase 5 pour éviter 
le rendu générique.

---

*Document produit en Phase 2 du Chantier 7*
*Axiome Web Studio — Avril 2026*
