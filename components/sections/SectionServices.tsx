"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check, Shield } from "lucide-react";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Pack {
  id: string;
  eyebrow: string;
  title: string;
  prix: string;
  delai: string;
  highlight: boolean;
  badge: string | null;
  inclus: string[];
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
    inclus: [
      "Site one-page responsive",
      "SEO de base + Google Search Console",
      "Score Lighthouse supérieur à 90",
    ],
    ctaLabel: "Démarrer",
    ctaHref: "#contact",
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
    inclus: [
      "Jusqu'à 6 pages avec design premium",
      "SEO local complet (Schema.org)",
      "Analytics + monitoring inclus",
    ],
    ctaLabel: "Démarrer",
    ctaHref: "#contact",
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
    inclus: [
      "Tout le Pack Vitrine inclus",
      "Chatbot IA disponible 24h/24",
      "Prise de rendez-vous automatisée",
    ],
    ctaLabel: "Discutons-en",
    ctaHref: "#contact",
    ctaPrimary: false,
    accent: "#4F7FFF",
  },
];

const SERENITE_ESSENTIAL = [
  "Hébergement Vercel inclus",
  "SSL automatique",
  "Monitoring uptime 24h/24",
  "Mises à jour sécurité npm",
  "20 min de modifications/mois",
  "Support email sous 72h",
];

const SERENITE_PRO = [
  "Tout l'Essential inclus",
  "Rapport mensuel (Lighthouse + Clarity)",
  "Audit Sentry mensuel",
  "Surveillance coûts API Anthropic",
  "45 min de modifications/mois",
  "Support email sous 48h",
];

function PackCard({ pack, index }: { pack: Pack; index: number }) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.12 : 0 }}
      className="relative flex flex-col rounded-2xl border p-8"
      style={{
        borderColor: pack.highlight ? (pack.accent + "60") : "#1F1F1F",
        backgroundColor: pack.highlight ? "rgba(79,127,255,0.04)" : "#111111",
      }}
    >
      {pack.badge && (
        <span
          className="absolute -top-3 left-8 rounded-full px-3 py-1 font-mono text-xs font-semibold text-white"
          style={{ backgroundColor: pack.accent }}
        >
          {pack.badge}
        </span>
      )}

      <p className="mb-2 font-mono text-xs tracking-widest" style={{ color: "#4F7FFF" }}>
        {pack.eyebrow}
      </p>
      <h3 className="mb-1 font-display text-2xl font-bold" style={{ color: "#F0F0F0" }}>{pack.title}</h3>
      <p className="mb-1 font-display text-xl font-semibold" style={{ color: "#F0F0F0" }}>{pack.prix}</p>
      <p className="mb-5 font-mono text-xs" style={{ color: "#888888" }}>{pack.delai}</p>

      <ul className="mb-5 flex flex-col gap-2">
        {pack.inclus.map((item) => (
          <li key={item} className="flex items-start gap-2 font-sans text-sm">
            <Check size={15} className="mt-0.5 shrink-0 text-accent" />
            <span style={{ color: "#AAAAAA" }}>{item}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/offres"
        className="mb-5 flex items-center gap-1 font-sans text-xs transition-colors duration-200 hover:text-accent"
        style={{ color: "#888888" }}
      >
        Voir le détail complet
        <ArrowRight size={13} />
      </Link>

      <a
        href={pack.ctaHref}
        className="mt-auto block rounded-lg px-6 py-3 text-center font-sans font-medium transition-colors duration-200"
        style={pack.ctaPrimary ? {
          backgroundColor: "#4F7FFF",
          color: "#fff",
        } : {
          border: "1px solid #1F1F1F",
          color: "#F0F0F0",
          backgroundColor: "transparent",
        }}
      >
        {pack.ctaLabel}
      </a>
    </motion.div>
  );
}

export default function SectionServices() {
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const maintenanceRef = useRef<HTMLDivElement>(null);
  const maintenanceInView = useInView(maintenanceRef, { once: true, margin: "-80px" });
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <section id="offres" className="relative overflow-hidden px-6 py-14 md:py-24" style={{ backgroundColor: "#080808" }}>
      <div
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[400px] w-[800px] -translate-x-1/2"
        style={{ backgroundColor: "rgba(79,127,255,0.04)", filter: "blur(120px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-8 md:mb-16 flex flex-col items-center gap-2 md:gap-4 text-center"
        >
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest text-accent"
            style={{ backgroundColor: "rgba(79,127,255,0.08)" }}
          >
            OFFRES
          </span>
          <h2 className="font-display text-3xl font-bold" style={{ color: "#F0F0F0" }}>
            Des offres pensées pour les vrais besoins
          </h2>
          <p className="max-w-xl font-sans" style={{ color: "#888888" }}>
            Prix clairs, délais tenus, code propriétaire. Aucun abonnement imposé, aucune surprise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PACKS.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i} />
          ))}
        </div>

        <motion.div
          ref={ctaRef}
          initial={shouldAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (ctaInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? 0.25 : 0 }}
          className="mt-8 flex justify-center"
        >
          <Link
            href="/offres"
            className="flex items-center gap-2 rounded-lg border px-6 py-3 font-sans text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            style={{ borderColor: "#1F1F1F", color: "#AAAAAA" }}
          >
            Comparer toutes les offres en détail
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.div
          ref={maintenanceRef}
          initial={shouldAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (maintenanceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? 0.3 : 0 }}
          className="mt-6"
        >
          <div className="mb-4 flex items-center gap-2">
            <Shield size={18} className="text-accent" />
            <p className="font-display text-base font-semibold" style={{ color: "#F0F0F0" }}>
              Maintenance Sérénité
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              className="flex flex-col rounded-xl border p-5"
              style={{ backgroundColor: "#111111", borderColor: "#1F1F1F" }}
            >
              <p className="mb-0.5 font-mono text-xs tracking-widest" style={{ color: "#4F7FFF" }}>
                Pack Flash + Pack Vitrine
              </p>
              <p className="mb-3 font-display text-lg font-bold" style={{ color: "#F0F0F0" }}>
                Sérénité Essential
              </p>
              <p className="mb-4 font-display text-xl font-semibold" style={{ color: "#F0F0F0" }}>
                39€ HT/mois
              </p>
              <ul className="flex flex-col gap-1.5">
                {SERENITE_ESSENTIAL.map((item) => (
                  <li key={item} className="flex items-start gap-2 font-sans text-xs" style={{ color: "#888888" }}>
                    <Check size={13} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="relative flex flex-col rounded-xl border p-5"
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
              <p className="mb-3 font-display text-lg font-bold" style={{ color: "#F0F0F0" }}>
                Sérénité Pro
              </p>
              <p className="mb-4 font-display text-xl font-semibold" style={{ color: "#F0F0F0" }}>
                59€ HT/mois
              </p>
              <ul className="flex flex-col gap-1.5">
                {SERENITE_PRO.map((item) => (
                  <li key={item} className="flex items-start gap-2 font-sans text-xs" style={{ color: "#888888" }}>
                    <Check size={13} className="mt-0.5 shrink-0 text-accent" />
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
      </div>
    </section>
  );
}
