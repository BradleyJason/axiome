"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Code2, Zap } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
}

function FadeUp({ children, delay = 0 }: FadeUpProps) {
  const { shouldAnimate } = useAnimationConfig();

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? delay : 0 }}
    >
      {children}
    </motion.div>
  );
}

const GRID_SIZE = 60;

function BackgroundGrid() {
  const cols = Math.ceil(1600 / GRID_SIZE) + 1;
  const rows = Math.ceil(900 / GRID_SIZE) + 1;

  return (
    <svg
      className="absolute inset-0 h-full w-full pointer-events-none z-0"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {Array.from({ length: cols }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={i * GRID_SIZE}
          y1={0}
          x2={i * GRID_SIZE}
          y2="100%"
          stroke="white"
          strokeOpacity={0.03}
          strokeWidth={0.5}
        />
      ))}
      {Array.from({ length: rows }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1={0}
          y1={i * GRID_SIZE}
          x2="100%"
          y2={i * GRID_SIZE}
          stroke="white"
          strokeOpacity={0.03}
          strokeWidth={0.5}
        />
      ))}
    </svg>
  );
}

export default function SectionHero() {
  const { shouldAnimate } = useAnimationConfig();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-base px-6 pt-24 text-center">
      <BackgroundGrid />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-5%",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-geist), sans-serif",
          fontWeight: 900,
          fontSize: "40vw",
          lineHeight: 1,
          color: "rgba(255,255,255,0.015)",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        A.
      </div>

      <motion.div
        className="hidden md:block absolute -left-[200px] -top-[100px] h-[600px] w-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(79,127,255,0.12) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
        animate={shouldAnimate ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="hidden md:block absolute -bottom-[50px] -right-[150px] h-[500px] w-[500px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(123,97,255,0.10) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
        animate={shouldAnimate ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, delay: 2 }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1fr] lg:gap-12 lg:items-center">

          <div className="flex flex-col items-center gap-8 lg:items-start">
            <FadeUp delay={0}>
              <span className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-1 font-mono text-xs tracking-widest text-muted uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Studio web nouvelle génération
              </span>
            </FadeUp>

            <FadeUp delay={0.15}>
              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-primary text-center lg:text-left sm:text-5xl">
                Votre site pro, moderne et performant,{" "}
                <span
                  style={{
                    background: "linear-gradient(to right, #4F7FFF, #7B61FF)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  livré en 7 jours
                </span>{" "}
                pour le prix d&apos;un smartphone.
              </h1>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p className="max-w-xl font-sans text-lg leading-relaxed text-muted text-center lg:text-left">
                Axiome conçoit des sites web pour artisans, indépendants et TPE.
                Design premium, code propre, résultats mesurables.
              </p>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <MagneticButton>
                  <a
                    href="#offres"
                    className="rounded-md bg-accent px-6 py-3 font-sans font-medium text-white transition-colors duration-200 hover:bg-accent-hover block"
                  >
                    Voir les offres
                  </a>
                </MagneticButton>
                <a
                  href="#portfolio"
                  className="flex items-center gap-1.5 font-sans text-muted transition-colors duration-200 hover:text-primary hover:underline"
                >
                  Voir nos réalisations
                  <ArrowRight size={16} />
                </a>
              </div>
            </FadeUp>
          </div>

          <div className="hidden lg:block">
            <div className="relative h-[520px] w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80"
                alt="Développeur web au travail"
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)",
                }}
              />
              <div className="absolute top-4 right-4 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur-md">
                <Zap size={16} className="text-blue-400" />
                <span className="text-sm font-medium">Livré en 7 jours</span>
              </div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur-md">
                <Code2 size={16} className="text-blue-400" />
                <span className="text-sm font-medium">Code propre et performant</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <motion.button
          onClick={() => document.getElementById("offres")?.scrollIntoView({ behavior: "smooth" })}
          aria-label="Voir les offres"
          className="cursor-pointer"
          animate={shouldAnimate ? { y: [0, 8, 0] } : {}}
          transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-muted" />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 z-10 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
}
