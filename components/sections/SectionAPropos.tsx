"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 15, suffix: " jours max", label: "Délai de livraison garanti" },
  { value: 3, suffix: "x", label: "Plus rapide qu'une agence classique" },
  { value: 100, suffix: "%", label: "Code propriétaire, aucun template" },
];

interface TerminalLine {
  text: string;
  color: "accent" | "muted" | "primary";
  timestamp: string;
}

const TERMINAL_LINES: TerminalLine[] = [
  { text: "$ axiome init projet-client", color: "accent", timestamp: "09:41" },
  { text: "Analyse du secteur...", color: "muted", timestamp: "09:41" },
  { text: "Maquette générée en 2min", color: "primary", timestamp: "09:43" },
  { text: "Composants : Header Hero Services Footer", color: "muted", timestamp: "09:44" },
  { text: "Build optimisé : 98/100 Lighthouse", color: "primary", timestamp: "09:47" },
  { text: "Deploy to Vercel...", color: "muted", timestamp: "09:48" },
  { text: "Site en ligne.", color: "accent", timestamp: "09:48" },
];

const COLOR_MAP: Record<TerminalLine["color"], string> = {
  accent: "text-accent",
  muted: "text-muted",
  primary: "text-primary",
};

const LAST_LINE = TERMINAL_LINES[TERMINAL_LINES.length - 1].text;

function TypingLastLine({ inView }: { inView: boolean }) {
  const reduced = useReducedMotion();
  const { shouldAnimate } = useAnimationConfig();
  const [displayed, setDisplayed] = useState(reduced ? LAST_LINE : "");

  useEffect(() => {
    if (!inView || reduced) {
      if (reduced) setDisplayed(LAST_LINE);
      return;
    }
    setDisplayed("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(LAST_LINE.slice(0, i));
      if (i >= LAST_LINE.length) clearInterval(id);
    }, 80);
    return () => clearInterval(id);
  }, [inView, reduced]);

  return (
    <span className="font-mono text-sm text-accent">
      {displayed}
      <motion.span
        animate={shouldAnimate ? { opacity: [1, 0, 1] } : {}}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        className="ml-0.5 inline-block h-4 w-0.5 bg-accent"
      />
    </span>
  );
}

export default function SectionAPropos() {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <section id="apropos" className="relative overflow-hidden px-6 py-14 md:py-24" style={{ backgroundColor: "#0a0f1e" }}>
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=90"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority={false}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(10,15,30,0.88) 0%, rgba(10,15,30,0.82) 100%)" }}
        />
      </div>

      <div
        className="hidden md:block pointer-events-none absolute z-[1]"
        style={{
          width: "400px",
          height: "400px",
          right: "-100px",
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(123, 97, 255, 0.07)",
          filter: "blur(100px)",
        }}
        aria-hidden="true"
      />

      <div ref={ref} className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-8 md:gap-16 md:grid-cols-2">
        <motion.div
          initial={shouldAnimate ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
          animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }) : { opacity: 1, x: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="flex flex-col"
        >
          <span className="mb-4 inline-block self-start rounded-full px-3 py-1 font-mono text-xs tracking-widest" style={{ backgroundColor: "rgba(79,127,255,0.15)", color: "#7B9FFF" }}>
            Le fondateur
          </span>

          <RevealText className="mb-8">
            <h2 className="font-display text-3xl font-bold" style={{ color: "rgba(255,255,255,0.95)" }}>
              Pourquoi Axiome ?
            </h2>
          </RevealText>

          <div className="flex flex-col gap-4">
            <p
              className="font-sans leading-relaxed pl-4"
              style={{ borderLeft: "2px solid rgba(79,127,255,0.3)", color: "rgba(255,255,255,0.60)" }}
            >
              Je m&apos;appelle Jason. Je suis étudiant ingénieur en fin de
              cycle Data & IA, et j&apos;ai fondé Axiome avec une conviction
              simple : les petites entreprises méritent des sites aussi bien
              construits que ceux des grandes marques.
            </p>
            <p className="font-sans leading-relaxed" style={{ color: "rgba(255,255,255,0.60)" }}>
              La plupart des agences web facturent l&apos;attente autant que le
              travail. Chez Axiome, j&apos;utilise les outils IA de dernière
              génération pour aller droit au but : un site moderne, performant,
              livré en{" "}
              <span
                style={{
                  background: "linear-gradient(to right, #4F7FFF, #7B61FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                5 à 15 jours selon le projet
              </span>
              .
            </p>
            <p className="font-sans leading-relaxed" style={{ color: "rgba(255,255,255,0.60)" }}>
              Chaque projet est traité avec la rigueur d&apos;un ingénieur et
              l&apos;oeil d&apos;un designer. Pas de template revendu, pas de
              code jetable.
            </p>
          </div>

          <div ref={statsRef} className="mt-10 grid grid-cols-3 gap-2 md:flex md:gap-4">
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} inView={statsInView} shouldAnimate={shouldAnimate} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={shouldAnimate ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
          animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }) : { opacity: 1, x: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? 0.15 : 0 }}
        >
          <div
            className="w-full rounded-xl p-6"
            style={{
              backgroundColor: "rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 20px 60px rgba(79,127,255,0.08)",
            }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-[10px] w-[10px] rounded-full bg-[#FF5F57]" />
                <span className="h-[10px] w-[10px] rounded-full bg-[#FEBC2E]" />
                <span className="h-[10px] w-[10px] rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>axiome.sh</span>
            </div>

            <div className="flex flex-col gap-3">
              {TERMINAL_LINES.slice(0, -1).map((line, i) => (
                <div key={i} className="flex items-center gap-0">
                  <span
                    className="mr-3 shrink-0 font-mono text-xs"
                    style={{ color: "rgba(136,136,136,0.4)" }}
                  >
                    {line.timestamp}
                  </span>
                  <span className={`font-mono text-sm ${COLOR_MAP[line.color]}`}>
                    {line.text}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-0">
                <span
                  className="mr-3 shrink-0 font-mono text-xs"
                  style={{ color: "rgba(136,136,136,0.4)" }}
                >
                  {TERMINAL_LINES[TERMINAL_LINES.length - 1].timestamp}
                </span>
                <TypingLastLine inView={inView} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


interface StatCardProps {
  stat: Stat;
  index: number;
  inView: boolean;
  shouldAnimate: boolean;
}

function StatCard({ stat, index, inView, shouldAnimate }: StatCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.1 : 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col rounded-lg p-3 md:p-4"
      style={{
        backgroundColor: "rgba(0,0,0,0.4)",
        border: `1px solid ${hovered ? "rgba(79,127,255,0.3)" : "rgba(255,255,255,0.08)"}`,
        transition: "border-color 0.2s ease",
      }}
    >
      <span className="font-display text-2xl md:text-3xl font-bold" style={{ color: "rgba(255,255,255,0.95)" }}>
        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
      </span>
      <span className="mt-1 font-sans text-[10px] leading-tight md:text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>{stat.label}</span>
    </motion.div>
  );
}
