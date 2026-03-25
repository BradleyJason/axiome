"use client";

import { useRef, Fragment, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MessageSquare, Layout, Code2, Rocket, LucideIcon } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Etape {
  number: string;
  decorNumber: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const ETAPES: Etape[] = [
  {
    number: "01",
    decorNumber: "1",
    icon: MessageSquare,
    title: "Brief & audit",
    description:
      "On analyse votre secteur, vos concurrents et vos objectifs. Un formulaire simple suffit pour démarrer.",
  },
  {
    number: "02",
    decorNumber: "2",
    icon: Layout,
    title: "Maquette validée",
    description:
      "Vous visualisez le résultat avant qu'une seule ligne de code soit écrite. 2 cycles de révisions inclus dans tous les packs.",
  },
  {
    number: "03",
    decorNumber: "3",
    icon: Code2,
    title: "Développement",
    description:
      "Construction du site composant par composant, avec des previews en direct accessibles à tout moment.",
  },
  {
    number: "04",
    decorNumber: "4",
    icon: Rocket,
    title: "Mise en ligne",
    description:
      "Déploiement sur Vercel, tests complets sur tous les appareils, et remise des accès.",
  },
];

interface EtapeCardProps {
  etape: Etape;
  index: number;
}

function EtapeCard({ etape, index }: EtapeCardProps) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);
  const Icon = etape.icon;

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.15 : 0 }}
      className="relative flex flex-col"
    >
      <span
        className="pointer-events-none absolute font-display font-bold select-none"
        style={{
          fontSize: "7rem",
          color: "rgba(255,255,255,0.02)",
          top: "-20px",
          left: "-10px",
          lineHeight: 1,
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        {etape.decorNumber}
      </span>

      <div className="relative z-10 flex flex-col">
        <p className="mb-2 font-mono text-xs tracking-widest text-muted">
          {etape.number}
        </p>

        <motion.div
          initial={shouldAnimate ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
          animate={shouldAnimate ? (inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }) : { opacity: 1, scale: 1 }}
          transition={{ duration: shouldAnimate ? 0.4 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.15 : 0 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mb-4 w-fit cursor-default rounded-lg p-3 transition-colors duration-200"
          style={{
            backgroundColor: hovered
              ? "rgba(79,127,255,0.20)"
              : "rgba(79,127,255,0.10)",
            boxShadow: hovered
              ? "0 0 20px rgba(79,127,255,0.2)"
              : "none",
            transform: hovered && shouldAnimate ? "scale(1.05)" : "scale(1)",
            transition:
              "background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
          }}
        >
          <Icon size={24} className="text-accent" />
        </motion.div>

        <p className="mb-2 font-display text-lg font-semibold text-primary">
          {etape.title}
        </p>
        <p className="font-sans text-sm leading-relaxed text-muted">
          {etape.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function SectionProcessus() {
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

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
    <section ref={sectionRef} id="processus" className="relative overflow-hidden bg-surface px-6 py-24">
      <motion.div
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ y: imageY }}
      >
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.75) 100%)" }}
        />
      </motion.div>

      <div
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 z-0 h-[300px] w-[900px] -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundColor: "rgba(123, 97, 255, 0.06)",
          filter: "blur(160px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <RevealText>
            <h2 className="font-display text-3xl font-bold text-primary">
              De zéro à en ligne en 5 à 15 jours selon le pack
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans text-muted">
            Un processus rodé, sans allers-retours inutiles. Vous fournissez
            les contenus, on s&apos;occupe du reste.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:hidden">
          {ETAPES.map((etape, i) => (
            <EtapeCard key={etape.number} etape={etape} index={i} />
          ))}
        </div>

        <div className="hidden md:flex md:items-start">
          {ETAPES.map((etape, i) => (
            <Fragment key={etape.number}>
              <div className="flex-1">
                <EtapeCard etape={etape} index={i} />
              </div>
              {i < ETAPES.length - 1 && (
                <div
                  className="mt-8 flex w-10 shrink-0 items-center"
                  aria-hidden="true"
                >
                  <div
                    className="w-full border-t-2 border-dashed"
                    style={{ borderColor: "rgba(255,255,255,0.08)" }}
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
