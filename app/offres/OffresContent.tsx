"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Pack {
  id: string;
  eyebrow: string;
  title: string;
  prix: string;
  delai: string;
  highlight: boolean;
  badge: string | null;
  intro: string | null;
  inclus: string[];
  note: string | null;
  options: string[] | null;
  tableau: { niveau: string; desc: string; prix: string }[] | null;
  ctaLabel: string;
  ctaHref: string;
  ctaPrimary: boolean;
  accent: string;
}

const PACKS: Pack[] = [
  {
    id: "flash",
    eyebrow: "Indépendants & auto-entrepreneurs",
    title: "Pack Flash",
    prix: "400€ - 550€ HT",
    delai: "5 jours ouvrés",
    highlight: false,
    badge: null,
    intro: null,
    inclus: [
      "Site one-page responsive (desktop, tablette, mobile)",
      "Sections : Hero, Services, À propos, Témoignages, Contact",
      "Formulaire de contact + notifications email",
      "Lien WhatsApp ou téléphone cliquable",
      "SEO de base : balises meta, sitemap, robots.txt",
      "Google Search Console configuré",
      "Mentions légales et politique de confidentialité",
      "Bannière cookies conforme RGPD",
      "Monitoring uptime 24h/24",
      "Déploiement Vercel + domaine client configuré",
      "Score Lighthouse supérieur à 90",
      "Code source livré sur GitHub privé",
    ],
    note: "Option : page supplémentaire +80€ HT (max 3 pages)",
    options: null,
    tableau: null,
    ctaLabel: "Démarrer",
    ctaHref: "/#contact",
    ctaPrimary: false,
    accent: "#4F7FFF",
  },
  {
    id: "vitrine",
    eyebrow: "TPE, artisans, commerces locaux",
    title: "Pack Vitrine",
    prix: "650€ - 900€ HT",
    delai: "10 jours ouvrés",
    highlight: true,
    badge: "Le plus demandé",
    intro: "Tout le Pack Flash, plus :",
    inclus: [
      "Jusqu'à 6 pages (Accueil, Services, À propos, Réalisations, Contact + 1 page au choix)",
      "Design premium avec direction artistique par secteur",
      "SEO local complet (Schema.org LocalBusiness)",
      "Animations Framer Motion sur sections clés",
      "Intégration Google Maps",
      "Galerie photos ou portfolio",
      "Monitoring erreurs (Sentry)",
      "Analytics comportemental (Clarity + PostHog)",
      "Vidéo Loom de présentation à la livraison",
      "Documentation de livraison complète",
    ],
    note: null,
    options: [
      "+ CMS pour modifier vos textes : +150€",
      "+ Blog + 3 articles : +200€",
      "+ Rédaction des textes : +250€",
      "+ Visuels sur mesure : +100€",
    ],
    tableau: null,
    ctaLabel: "Démarrer",
    ctaHref: "/#contact",
    ctaPrimary: true,
    accent: "#4F7FFF",
  },
  {
    id: "iatech",
    eyebrow: "Professions libérales & cabinets",
    title: "Pack IA Tech",
    prix: "À partir de 1200€ HT",
    delai: "15 jours ouvrés",
    highlight: false,
    badge: null,
    intro: "Tout le Pack Vitrine, plus :",
    inclus: [
      "Chatbot IA disponible 24h/24, 7j/7",
      "Entraîné sur les informations de votre business",
      "Qualification automatique des demandes entrantes",
      "Prise de rendez-vous intégrée",
      "Rate limiting et sécurité API",
      "Monitoring erreurs avancé (Sentry)",
    ],
    note: null,
    options: null,
    tableau: [
      { niveau: "Essentiel", desc: "6 pages + chatbot FAQ", prix: "1200€" },
      { niveau: "Standard", desc: "8 pages + chatbot parcours guidés", prix: "1500€" },
      { niveau: "Avancé", desc: "10 pages + chatbot avancé", prix: "1800€" },
    ],
    ctaLabel: "Discutons-en",
    ctaHref: "/#contact",
    ctaPrimary: false,
    accent: "#4F7FFF",
  },
];

const FAQ_ITEMS = [
  {
    question: "Que se passe-t-il si je dépasse les révisions incluses ?",
    answer:
      "Les révisions supplémentaires sont facturées à 75€ HT/h sur devis préalable. 2 cycles de révisions sont inclus dans tous les packs.",
  },
  {
    question: "Le code m'appartient vraiment ?",
    answer:
      "Oui, intégralement. À la livraison et après paiement du solde, le code source complet vous est remis sur GitHub. Vous n'êtes jamais otage d'Axiome.",
  },
  {
    question: "Que comprend exactement la Maintenance Sérénité ?",
    answer:
      "Deux niveaux : Essential à 39€ HT/mois (hébergement Vercel, SSL, monitoring uptime, mises à jour sécurité, 20 min de modifications, support 72h) et Pro à 59€ HT/mois pour les clients Pack IA Tech (tout l'Essential + rapport mensuel Lighthouse/Clarity, audit Sentry, surveillance coûts API, 45 min de modifications, support 48h). Sans engagement. Hors abonnement : 75€ HT/h.",
  },
  {
    question: "Puis-je passer d'un pack à l'autre ?",
    answer:
      "Oui. Si votre besoin évolue après l'appel découverte, la proposition est ajustée. Le délai et le tarif sont recalculés en conséquence.",
  },
];

function PackCard({ pack, index }: { pack: Pack; index: number }) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      id={pack.id}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.12 : 0 }}
      className={`relative flex flex-col rounded-2xl border p-8${pack.badge ? " pt-12" : ""}`}
      style={{
        borderColor: pack.highlight ? pack.accent + "60" : "#1F1F1F",
        backgroundColor: pack.highlight ? "rgba(79,127,255,0.04)" : "#111111",
        zIndex: pack.highlight ? 10 : 0,
      }}
    >
      {pack.badge && (
        <span
          className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-xs font-medium text-white"
          style={{ backgroundColor: pack.accent }}
        >
          {pack.badge}
        </span>
      )}

      <p className="mb-2 font-mono text-xs tracking-widest" style={{ color: pack.accent }}>
        {pack.eyebrow}
      </p>
      <h3 className="mb-1 font-display text-2xl font-bold text-primary">{pack.title}</h3>
      <p className="mb-1 font-display text-xl font-semibold text-primary">{pack.prix}</p>
      <p className="mb-4 font-mono text-xs text-muted">{pack.delai}</p>

      {pack.intro && (
        <p className="mb-3 font-sans text-sm italic text-muted">{pack.intro}</p>
      )}

      <ul className="mb-4 flex flex-col gap-2">
        {pack.inclus.map((item) => (
          <li key={item} className="flex items-start gap-2 font-sans text-sm text-muted">
            <Check size={15} className="mt-0.5 shrink-0 text-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {pack.note && (
        <p className="mb-4 font-sans text-xs text-muted">{pack.note}</p>
      )}

      {pack.options && (
        <>
          <div className="mb-4 h-px bg-border" />
          <ul className="mb-4 flex flex-col gap-1.5">
            {pack.options.map((opt) => (
              <li key={opt} className="font-sans text-xs text-muted">{opt}</li>
            ))}
          </ul>
        </>
      )}

      {pack.tableau && (
        <div className="mb-4 overflow-hidden rounded-xl border" style={{ borderColor: pack.accent + "33" }}>
          {pack.tableau.map((row, i) => (
            <div
              key={row.niveau}
              className="flex flex-row items-start gap-3 px-4 py-3 font-sans"
              style={{
                backgroundColor: i % 2 === 0 ? "#111111" : "#0d0d0d",
                borderBottom: i < pack.tableau!.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <span className="w-[28%] shrink-0 text-sm font-medium text-primary whitespace-nowrap">
                {row.niveau}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-snug text-muted">
                {row.desc}
              </span>
              <span
                className="w-[18%] shrink-0 text-right font-mono text-sm font-semibold whitespace-nowrap"
                style={{ color: pack.accent }}
              >
                {row.prix}
              </span>
            </div>
          ))}
        </div>
      )}

      <a
        href={pack.ctaHref}
        className="mt-auto block rounded-lg px-6 py-3 text-center font-sans font-medium transition-colors duration-200"
        style={pack.ctaPrimary ? {
          backgroundColor: pack.accent,
          color: "#fff",
        } : {
          border: "1px solid #1F1F1F",
          color: "#F0F0F0",
        }}
      >
        {pack.ctaLabel}
      </a>
    </motion.div>
  );
}

export default function OffresContent() {
  const { shouldAnimate } = useAnimationConfig();
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-80px" });
  const packsRef = useRef<HTMLDivElement>(null);
  const packsInView = useInView(packsRef, { once: true, margin: "-80px" });
  const maintenanceRef = useRef<HTMLDivElement>(null);
  const maintenanceInView = useInView(maintenanceRef, { once: true, margin: "-80px" });
  const faqRef = useRef<HTMLDivElement>(null);
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });

  return (
    <main className="bg-base">
      {/* Hero */}
      <section className="relative overflow-hidden bg-base px-6 py-20 text-center">
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-0 h-[400px] w-[700px] -translate-x-1/2"
          style={{ backgroundColor: "rgba(79,127,255,0.05)", filter: "blur(120px)" }}
          aria-hidden="true"
        />
        <motion.div
          ref={heroRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-2xl flex flex-col items-center gap-6"
        >
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest text-accent"
            style={{ backgroundColor: "rgba(79,127,255,0.08)" }}
          >
            NOS OFFRES
          </span>
          <h1 className="font-display text-4xl font-bold text-primary">
            Des tarifs clairs pour chaque ambition.
          </h1>
          <p
            className="font-sans text-lg leading-relaxed"
            style={{ color: "rgba(240,240,240,0.65)" }}
          >
            Pas d&apos;abonnement caché, pas de surprise. Un prix fixe, un délai contractuel, un site qui convertit.
          </p>
        </motion.div>
      </section>

      {/* Packs */}
      <section className="relative bg-base px-6 pb-16">
        <motion.div
          ref={packsRef}
          initial={shouldAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (packsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-6xl"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PACKS.map((pack, i) => (
              <PackCard key={pack.id} pack={pack} index={i} />
            ))}
          </div>

          <motion.div
            ref={maintenanceRef}
            initial={shouldAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            animate={shouldAnimate ? (maintenanceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }) : { opacity: 1, y: 0 }}
            transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? 0.3 : 0 }}
            className="mt-8"
          >
            <p className="mb-4 font-display text-lg font-semibold text-primary">Maintenance Sérénité</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                className="flex flex-col rounded-xl border p-6"
                style={{ backgroundColor: "#111111", borderColor: "#1F1F1F" }}
              >
                <p className="mb-0.5 font-mono text-xs tracking-widest" style={{ color: "#4F7FFF" }}>
                  Pack Flash + Pack Vitrine
                </p>
                <p className="mb-2 font-display text-lg font-bold text-primary">Sérénité Essential</p>
                <p className="mb-5 font-display text-2xl font-semibold text-primary">39€ HT/mois</p>
                <ul className="flex flex-col gap-2">
                  {[
                    "Hébergement Vercel inclus",
                    "SSL automatique",
                    "Monitoring uptime 24h/24",
                    "Mises à jour sécurité npm",
                    "20 min de modifications/mois",
                    "Support email sous 72h",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 font-sans text-sm text-muted">
                      <Check size={14} className="mt-0.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="relative flex flex-col rounded-xl border p-6"
                style={{ backgroundColor: "#111111", borderColor: "rgba(79,127,255,0.35)" }}
              >
                <span
                  className="absolute -top-3 left-4 rounded-full px-3 py-1 font-mono text-xs font-medium text-white"
                  style={{ backgroundColor: "#4F7FFF" }}
                >
                  Recommandé IA Tech
                </span>
                <p className="mb-0.5 font-mono text-xs tracking-widest" style={{ color: "#4F7FFF" }}>
                  Pack IA Tech
                </p>
                <p className="mb-2 font-display text-lg font-bold text-primary">Sérénité Pro</p>
                <p className="mb-5 font-display text-2xl font-semibold text-primary">59€ HT/mois</p>
                <ul className="flex flex-col gap-2">
                  {[
                    "Tout l'Essential inclus",
                    "Rapport mensuel (Lighthouse + Clarity)",
                    "Audit Sentry mensuel",
                    "Surveillance coûts API Anthropic",
                    "45 min de modifications/mois",
                    "Support email sous 48h",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 font-sans text-sm text-muted">
                      <Check size={14} className="mt-0.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-center font-sans text-xs" style={{ color: "#666666" }}>
              Sans abonnement : 75€ HT/h
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="relative overflow-hidden bg-surface px-6 py-16">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2"
          style={{ backgroundColor: "rgba(79,127,255,0.04)", filter: "blur(100px)" }}
          aria-hidden="true"
        />
        <motion.div
          ref={faqRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <div className="mb-12 flex flex-col items-center gap-4 text-center">
            <span
              className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest text-accent"
              style={{ backgroundColor: "rgba(79,127,255,0.08)" }}
            >
              FAQ
            </span>
            <h2 className="font-display text-3xl font-bold text-primary">
              Questions fréquentes
            </h2>
          </div>

          <div className="flex flex-col">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.question}>
                <div className="py-6">
                  <p className="mb-3 font-display text-base font-semibold text-primary">
                    {item.question}
                  </p>
                  <p className="font-sans text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </div>
                {i < FAQ_ITEMS.length - 1 && (
                  <div className="h-px" style={{ backgroundColor: "#1F1F1F" }} />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA final */}
      <section
        className="relative overflow-hidden px-6 py-16 text-center"
        style={{ backgroundColor: "#4F7FFF" }}
      >
        <div className="relative z-10 mx-auto max-w-xl flex flex-col items-center gap-6">
          <h2 className="font-display text-3xl font-bold text-white">
            Prêt à démarrer ?
          </h2>
          <a
            href="/#contact"
            className="rounded-lg px-6 py-3 font-sans font-medium transition-colors duration-200 hover:bg-white/90"
            style={{ backgroundColor: "#ffffff", color: "#4F7FFF" }}
          >
            Démarrer mon projet
          </a>
          <p
            className="font-sans text-sm"
            style={{ color: "rgba(255,255,255,0.70)" }}
          >
            Réponse sous 24h, du lundi au vendredi
          </p>
        </div>
      </section>
    </main>
  );
}
