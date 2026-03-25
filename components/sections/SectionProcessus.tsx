"use client";

import { useRef, useState, Fragment } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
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
    description: "On analyse votre secteur, vos concurrents et vos objectifs. Un formulaire simple suffit pour démarrer.",
  },
  {
    number: "02",
    decorNumber: "2",
    icon: Layout,
    title: "Maquette validée",
    description: "Vous visualisez le résultat avant qu'une seule ligne de code soit écrite. 2 cycles de révisions inclus dans tous les packs.",
  },
  {
    number: "03",
    decorNumber: "3",
    icon: Code2,
    title: "Développement",
    description: "Construction du site composant par composant, avec des previews en direct accessibles à tout moment.",
  },
  {
    number: "04",
    decorNumber: "4",
    icon: Rocket,
    title: "Mise en ligne",
    description: "Déploiement sur Vercel, tests complets sur tous les appareils, et remise des accès.",
  },
];

function EtapeCard({ etape, index }: { etape: Etape; index: number }) {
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
        className="pointer-events-none absolute select-none font-display font-bold text-[4rem] md:text-[7rem]"
        style={{
          color: "rgba(255,255,255,0.03)",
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
        <p className="mb-2 font-mono text-xs tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>
          {etape.number}
        </p>

        <motion.div
          initial={shouldAnimate ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
          animate={shouldAnimate ? (inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }) : { opacity: 1, scale: 1 }}
          transition={{ duration: shouldAnimate ? 0.4 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.15 : 0 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mb-3 md:mb-4 w-fit cursor-default rounded-lg p-3"
          style={{
            backgroundColor: hovered ? "rgba(79,127,255,0.25)" : "rgba(79,127,255,0.15)",
            boxShadow: hovered ? "0 0 20px rgba(79,127,255,0.25)" : "none",
            transform: hovered && shouldAnimate ? "scale(1.05)" : "scale(1)",
            transition: "background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
          }}
        >
          <Icon size={24} className="text-accent" />
        </motion.div>

        <p className="mb-2 font-display text-lg font-semibold" style={{ color: "rgba(255,255,255,0.92)" }}>
          {etape.title}
        </p>
        <p className="font-sans text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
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

  return (
    <section
      id="processus"
      className="relative overflow-hidden px-6 py-14 md:py-24"
      style={{ backgroundColor: "#080808" }}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=90"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority={false}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.72) 50%, rgba(0,0,0,0.82) 100%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-8 md:mb-16 flex flex-col items-center gap-2 md:gap-4 text-center"
        >
          <span
            className="inline-block self-center rounded-full px-3 py-1 font-mono text-xs tracking-widest"
            style={{ backgroundColor: "rgba(79,127,255,0.15)", color: "#7B9FFF" }}
          >
            PROCESSUS
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold" style={{ color: "rgba(255,255,255,0.95)" }}>
              De zéro à en ligne en 5 à 15 jours selon le pack
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
            Un processus rodé, sans allers-retours inutiles. Vous fournissez les contenus, on s&apos;occupe du reste.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:hidden">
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
                <div className="mt-8 flex w-10 shrink-0 items-center" aria-hidden="true">
                  <div
                    className="w-full border-t-2 border-dashed"
                    style={{ borderColor: "rgba(255,255,255,0.12)" }}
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
