"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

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
      "Notre ancien site datait de 2015. Le nouveau est moderne, rapide et nos clients peuvent réserver directement. Le délai de 10 jours annoncé a été parfaitement tenu.",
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
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  const cardShouldAnimate = animated && shouldAnimate;
  const isVisible = !animated || inView;

  return (
    <motion.div
      ref={ref}
      initial={cardShouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: cardShouldAnimate ? 0.5 : 0, ease: "easeOut", delay: animated ? index * 0.15 : 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full flex-col rounded-xl bg-base p-8"
      style={{
        border: `1px solid ${hovered ? "rgba(79,127,255,0.30)" : "#1F1F1F"}`,
        transform: hovered && shouldAnimate ? "translateY(-4px)" : "translateY(0)",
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
  const { shouldAnimate } = useAnimationConfig();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, offsetWidth } = containerRef.current;
    const cardWidth = offsetWidth * 0.85 + 16;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(temoignages.length - 1, index)));
  };

  if (!shouldAnimate) {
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
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="scrollbar-hide flex flex-row gap-4 overflow-x-auto pb-4"
        style={{
          WebkitOverflowScrolling: "touch",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
        }}
      >
        {temoignages.map((t, i) => (
          <div
            key={t.nom}
            style={{ width: "85vw", flexShrink: 0, scrollSnapAlign: "start" }}
          >
            <TemoignageCard temoignage={t} index={i} animated={false} />
          </div>
        ))}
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
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-50px" });

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const enableParallax = !prefersReducedMotion && !isMobile;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    enableParallax ? ["0%", "20%"] : ["0%", "0%"]
  );

  return (
    <section ref={sectionRef} id="temoignages" className="relative overflow-hidden bg-surface py-24">
      <motion.div
        className="absolute inset-0 w-full h-full opacity-45"
        style={{ y: imageY }}
      >
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0,0,0,0.88)" }}
        />
      </motion.div>

      <div
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2"
        style={{ backgroundColor: "rgba(123,97,255,0.05)", filter: "blur(150px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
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
