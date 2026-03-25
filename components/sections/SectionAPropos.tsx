"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
    <section ref={sectionRef} id="apropos" className="relative overflow-hidden bg-surface px-6 py-24">
      <motion.div
        className="absolute inset-0 w-full h-full opacity-50"
        style={{ y: imageY }}
      >
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80"
          alt=""
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.90) 0%, rgba(15,23,40,0.85) 100%)" }}
        />
      </motion.div>

      <div
        className="hidden md:block pointer-events-none absolute z-0"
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

      <div ref={ref} className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-16 md:grid-cols-2">
        <motion.div
          initial={shouldAnimate ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
          animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }) : { opacity: 1, x: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="flex flex-col"
        >
          <span className="mb-4 inline-block self-start rounded-full bg-accent/10 px-3 py-1 font-mono text-xs tracking-widest text-accent">
            Le fondateur
          </span>

          <RevealText className="mb-8">
            <h2 className="font-display text-3xl font-bold text-primary">
              Pourquoi Axiome ?
            </h2>
          </RevealText>

          <div className="flex flex-col gap-4">
            <p
              className="font-sans leading-relaxed text-muted pl-4"
              style={{ borderLeft: "2px solid rgba(79,127,255,0.3)" }}
            >
              Je m&apos;appelle Jason. Je suis étudiant ingénieur en fin de
              cycle Data & IA, et j&apos;ai fondé Axiome avec une conviction
              simple : les petites entreprises méritent des sites aussi bien
              construits que ceux des grandes marques.
            </p>
            <p className="font-sans leading-relaxed text-muted">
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
            <p className="font-sans leading-relaxed text-muted">
              Chaque projet est traité avec la rigueur d&apos;un ingénieur et
              l&apos;oeil d&apos;un designer. Pas de template revendu, pas de
              code jetable.
            </p>
          </div>

          <div ref={statsRef} className="mt-10 flex gap-4">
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
            className="w-full rounded-xl border border-border bg-base p-6"
            style={{ boxShadow: "0 20px 60px rgba(79,127,255,0.08)" }}
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-[10px] w-[10px] rounded-full bg-[#FF5F57]" />
                <span className="h-[10px] w-[10px] rounded-full bg-[#FEBC2E]" />
                <span className="h-[10px] w-[10px] rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-xs text-muted">axiome.sh</span>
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
      className="flex flex-1 flex-col rounded-lg p-4"
      style={{
        backgroundColor: "#111111",
        border: `1px solid ${hovered ? "rgba(79,127,255,0.3)" : "#1F1F1F"}`,
        transition: "border-color 0.2s ease",
      }}
    >
      <span className="font-display text-3xl font-bold text-primary">
        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
      </span>
      <span className="mt-1 font-sans text-xs text-muted">{stat.label}</span>
    </motion.div>
  );
}
