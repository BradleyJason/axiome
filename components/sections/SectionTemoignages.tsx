"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import RevealText from "@/components/ui/RevealText";

interface Temoignage {
  nom: string;
  metier: string;
  initiales: string;
  texte: string;
}

const TEMOIGNAGES: Temoignage[] = [
  {
    nom: "Marc Lefevre",
    metier: "Électricien indépendant, Paris",
    initiales: "ML",
    texte:
      "En une semaine, j'avais un site qui me ressemble vraiment. Depuis, je reçois des demandes de devis directement en ligne. Jason a géré tout du début à la fin, je n'ai rien eu à faire.",
  },
  {
    nom: "Sophie Arnaud",
    metier: "Gérante, Le Comptoir de Nina",
    initiales: "SA",
    texte:
      "Notre ancien site datait de 2015. Le nouveau est moderne, rapide et nos clients peuvent réserver directement. Le délai de 7 jours m'a surprise, c'était tenu.",
  },
  {
    nom: "Thomas Girard",
    metier: "Coach professionnel, Lyon",
    initiales: "TG",
    texte:
      "J'hésitais entre une agence et Axiome. Le rapport qualité-prix n'est pas comparable. Mon site a l'air d'avoir coûté 10 fois plus cher qu'il n'a réellement coûté.",
  },
];

interface TemoignageCardProps {
  temoignage: Temoignage;
  index: number;
  animated?: boolean;
}

function TemoignageCard({ temoignage, index, animated = true }: TemoignageCardProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  const shouldAnimate = animated && !reduced;
  const isVisible = !animated || inView;

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay: animated ? index * 0.15 : 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full flex-col rounded-xl bg-base p-8"
      style={{
        border: `1px solid ${hovered ? "rgba(79,127,255,0.30)" : "#1F1F1F"}`,
        transform: hovered && !reduced ? "translateY(-4px)" : "translateY(0)",
        transition: "border-color 0.25s ease, transform 0.25s ease",
      }}
    >
      <Quote size={32} style={{ color: "rgba(79,127,255,0.20)" }} aria-hidden="true" />

      <p className="mt-4 mb-6 font-sans text-sm leading-relaxed text-muted">
        {temoignage.texte}
      </p>

      <div className="mb-6 flex flex-row items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} style={{ fill: "#4F7FFF", color: "#4F7FFF" }} aria-hidden="true" />
        ))}
      </div>

      <div className="mb-6" style={{ borderTop: "1px solid #1F1F1F" }} aria-hidden="true" />

      <div className="flex flex-row items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold text-accent"
          style={{
            backgroundColor: "rgba(79,127,255,0.10)",
            border: "1px solid rgba(79,127,255,0.20)",
          }}
        >
          {temoignage.initiales}
        </div>
        <div className="flex flex-col justify-center">
          <span className="font-display text-sm font-semibold leading-tight text-primary">
            {temoignage.nom}
          </span>
          <span className="font-sans text-xs leading-tight text-muted">
            {temoignage.metier}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function CarouselMobile({ temoignages }: { temoignages: Temoignage[] }) {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [step, setStep] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const calculate = () => setStep(window.innerWidth * 0.85 + 16);
    calculate();
    window.addEventListener("resize", calculate);
    return () => window.removeEventListener("resize", calculate);
  }, []);

  const handleDragEnd = () => {
    if (!step) return;
    const current = x.get();
    const index = Math.round(-current / step);
    const clamped = Math.max(0, Math.min(temoignages.length - 1, index));
    setActiveIndex(clamped);
  };

  if (reduced) {
    return (
      <div className="flex flex-col gap-6">
        {temoignages.map((t, i) => (
          <TemoignageCard key={t.nom} temoignage={t} index={i} animated={false} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: -(temoignages.length - 1) * step, right: 0 }}
          dragElastic={0.08}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          style={{ x }}
          className="flex cursor-grab flex-row gap-4 active:cursor-grabbing"
        >
          {temoignages.map((t, i) => (
            <div key={t.nom} style={{ width: "85vw", flexShrink: 0 }}>
              <TemoignageCard temoignage={t} index={i} animated={false} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {temoignages.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-colors duration-300"
            style={{
              width: 6,
              height: 6,
              backgroundColor: i === activeIndex ? "#4F7FFF" : "#1F1F1F",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function SectionTemoignages() {
  const reduced = useReducedMotion();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="temoignages" className="relative overflow-hidden bg-surface py-24">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2"
        style={{ backgroundColor: "rgba(123,97,255,0.05)", filter: "blur(150px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={headerRef}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={headerInView ? (reduced ? { opacity: 1 } : { opacity: 1, y: 0 }) : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-xs tracking-widest text-accent">
            Témoignages
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold text-primary">
              Ils ont fait confiance à Axiome
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans text-muted">
            Des vrais retours, de vrais clients.
          </p>
        </motion.div>

        <div className="hidden md:grid md:grid-cols-3 md:gap-6">
          {TEMOIGNAGES.map((t, i) => (
            <TemoignageCard key={t.nom} temoignage={t} index={i} />
          ))}
        </div>

        <div className="md:hidden">
          <CarouselMobile temoignages={TEMOIGNAGES} />
        </div>
      </div>
    </section>
  );
}
