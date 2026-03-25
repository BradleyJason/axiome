"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Critere {
  label: string;
  axiome: string;
  agence: string;
}

const CRITERES: Critere[] = [
  {
    label: "Délai de livraison",
    axiome: "5 à 15 jours",
    agence: "4 à 8 semaines",
  },
  {
    label: "Tarif moyen",
    axiome: "400€ à 1800€",
    agence: "2000€ à 10 000€",
  },
  {
    label: "Interlocuteur",
    axiome: "Jason, ingénieur IA",
    agence: "Chef de projet, développeur, commercial",
  },
  {
    label: "Code livré",
    axiome: "100% propriétaire",
    agence: "Souvent sous CMS fermé",
  },
  {
    label: "Réactivité",
    axiome: "Réponse sous 24h",
    agence: "Selon disponibilité",
  },
  {
    label: "Contrat",
    axiome: "Sans engagement",
    agence: "Contrat longue durée",
  },
];

interface LigneProps {
  critere: Critere;
  index: number;
  isLast: boolean;
}

function LigneCritere({ critere, index, isLast }: LigneProps) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const borderBottom = isLast ? "none" : "1px solid #1F1F1F";

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }) : { opacity: 1, x: 0 }}
      transition={{ duration: shouldAnimate ? 0.4 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.08 : 0 }}
      className="grid grid-cols-2 md:grid-cols-3"
    >
      <div
        className="flex items-center px-3 py-3 font-sans text-xs md:px-6 md:py-4 md:text-sm"
        style={{ borderBottom, color: "var(--text-secondary)" }}
      >
        {critere.label}
      </div>

      <div
        className="flex min-w-[120px] items-center gap-2 px-3 py-3 md:min-w-[280px] md:px-6 md:py-4"
        style={{
          backgroundColor: "var(--accent-subtle)",
          borderLeft: "1px solid rgba(79,127,255,0.30)",
          borderRight: "1px solid rgba(79,127,255,0.30)",
          borderBottom,
        }}
      >
        <Check size={14} className="shrink-0 text-accent" aria-hidden="true" />
        <span className="font-sans text-xs font-medium md:text-sm" style={{ color: "var(--text-primary)" }}>
          {critere.axiome}
        </span>
      </div>

      <div
        className="hidden md:flex min-w-[120px] items-center gap-2 px-3 py-3 md:min-w-[280px] md:px-6 md:py-4"
        style={{ borderBottom }}
      >
        <X
          size={14}
          className="shrink-0"
          style={{ color: "rgba(136,136,136,0.50)" }}
          aria-hidden="true"
        />
        <span className="font-sans text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>{critere.agence}</span>
      </div>
    </motion.div>
  );
}

export default function SectionComparaison() {
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });

  return (
    <section
      id="comparaison"
      className="relative overflow-hidden py-14 md:py-24"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundColor: "rgba(79,127,255,0.06)",
          filter: "blur(140px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-8 md:mb-16 flex flex-col items-center gap-2 md:gap-4 text-center"
        >
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-xs tracking-widest text-accent">
            Pourquoi Axiome
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
              Ce qui nous différencie
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans" style={{ color: "var(--text-muted)" }}>
            Une comparaison honnête.
          </p>
        </motion.div>

        <div className="hidden md:overflow-x-auto md:block">
        <div className="md:min-w-[480px] overflow-hidden rounded-xl border" style={{ borderColor: "var(--bg-border)" }}>
          <div className="grid grid-cols-2 md:grid-cols-3" style={{ borderBottom: "1px solid var(--bg-border)" }}>
            <div className="px-3 py-3 font-sans text-xs md:px-6 md:py-4" style={{ color: "var(--text-muted)" }} />

            <div
              className="flex flex-col items-center justify-center px-3 py-4 md:px-6 md:py-5"
              style={{
                backgroundColor: "var(--accent-subtle)",
                borderLeft: "1px solid rgba(79,127,255,0.30)",
                borderRight: "1px solid rgba(79,127,255,0.30)",
              }}
            >
              <span
                className="font-display text-base font-bold"
                style={{
                  background: "linear-gradient(to right, #4F7FFF, #7B61FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Axiome.
              </span>
            </div>

            <div className="hidden md:flex items-center justify-center px-3 py-4 md:px-6 md:py-5">
              <span className="font-sans text-xs md:text-sm" style={{ color: "var(--text-muted)" }}>
                Agence classique
              </span>
            </div>
          </div>

          {CRITERES.map((critere, i) => (
            <LigneCritere
              key={critere.label}
              critere={critere}
              index={i}
              isLast={i === CRITERES.length - 1}
            />
          ))}

          <div className="grid grid-cols-2 md:grid-cols-3">
            <div />

            <div
              style={{
                backgroundColor: "rgba(79,127,255,0.05)",
                borderLeft: "1px solid rgba(79,127,255,0.30)",
                borderRight: "1px solid rgba(79,127,255,0.30)",
              }}
            >
              <MagneticButton>
                <a
                  href="#contact"
                  className="flex w-full items-center justify-center rounded-b-xl bg-accent py-4 font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
                  suppressHydrationWarning
                >
                  Démarrer mon projet
                </a>
              </MagneticButton>
            </div>

            <div className="hidden md:block rounded-b-xl" style={{ backgroundColor: "var(--bg-surface)" }} />
          </div>
        </div>
        </div>

        <div className="flex flex-col gap-4 md:hidden">
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: "rgba(79,127,255,0.40)" }}
          >
            <div
              className="px-4 py-3 text-center"
              style={{ backgroundColor: "rgba(79,127,255,0.15)" }}
            >
              <span className="font-display font-bold text-accent text-lg">
                Axiome.
              </span>
            </div>
            {[
              { critere: "Délai de livraison", valeur: "5 à 15 jours" },
              { critere: "Tarif moyen", valeur: "400€ à 1800€" },
              { critere: "Interlocuteur", valeur: "Jason, ingénieur IA" },
              { critere: "Code livré", valeur: "100% propriétaire" },
              { critere: "Réactivité", valeur: "Réponse sous 24h" },
              { critere: "Contrat", valeur: "Sans engagement" },
            ].map((item) => (
              <div
                key={item.critere}
                className="flex items-center justify-between px-4 py-3 border-t"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                <span className="text-xs text-muted font-sans">{item.critere}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium text-primary">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2.5 7l3 3 6-6" stroke="#4F7FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item.valeur}
                </span>
              </div>
            ))}
          </div>

          <div
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="px-4 py-3 text-center"
              style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
            >
              <span className="font-sans font-medium text-muted text-base">
                Agence classique
              </span>
            </div>
            {[
              { critere: "Délai de livraison", valeur: "4 à 8 semaines" },
              { critere: "Tarif moyen", valeur: "2000€ à 10 000€" },
              { critere: "Interlocuteur", valeur: "Multiples interlocuteurs" },
              { critere: "Code livré", valeur: "Souvent CMS fermé" },
              { critere: "Réactivité", valeur: "Selon disponibilité" },
              { critere: "Contrat", valeur: "Contrat longue durée" },
            ].map((item) => (
              <div
                key={item.critere}
                className="flex items-center justify-between px-4 py-3 border-t"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                <span className="text-xs text-muted font-sans">{item.critere}</span>
                <span className="flex items-center gap-1.5 text-sm text-muted">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  {item.valeur}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-2 block w-full rounded-xl bg-accent py-3.5 text-center font-sans text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Démarrer mon projet
          </a>
        </div>
      </div>
    </section>
  );
}
