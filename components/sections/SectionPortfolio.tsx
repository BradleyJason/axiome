"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Projet {
  title: string;
  categorie: string;
  description: string;
  tags: string[];
  accent: string;
  initiale: string;
  gradientFrom: string;
  gradientTo: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
}

const PROJETS: Projet[] = [
  {
    title: "S2Sound",
    categorie: "Prestataire technique / Pack Vitrine",
    description:
      "Refonte complète pour S2Sound, prestataire technique événementiel spécialisé son, lumière et structure de scène. Design premium, pages services et références détaillées, formulaire de devis.",
    tags: ["Multi-pages", "SEO", "Design premium"],
    accent: "#D4A017",
    initiale: "S",
    gradientFrom: "#1a1500",
    gradientTo: "#2a2200",
    href: "https://s2sound.vercel.app",
    imageSrc: "/images/portfolio-s2sound.png",
    imageAlt: "S2Sound - Prestataire technique événementiel",
  },
  {
    title: "Artisans Digitaux",
    categorie: "Agence digitale / Pack Flash",
    description:
      "Landing page haute conversion pour une agence digitale spécialisée artisans. Violet premium, Playfair Display, formulaire avec redirection Calendly, envoi email Resend.",
    tags: ["One-page", "Conversion", "Calendly"],
    accent: "#7B61FF",
    initiale: "A",
    gradientFrom: "#120f29",
    gradientTo: "#1e1a40",
    href: "https://artisans-digitaux.vercel.app",
    imageSrc: "/images/portfolio-artisans-digitaux.png",
    imageAlt: "Artisans Digitaux - Agence digitale",
  },
  {
    title: "Vélia Santé",
    categorie: "Cabinet médical / Pack IA Tech",
    description:
      "Refonte complète pour un centre médical pluridisciplinaire. Chatbot IA intégré, prise de RDV, SEO local et design médical premium.",
    tags: ["Chatbot IA", "Multi-pages", "SEO local"],
    accent: "#2A7D5F",
    initiale: "V",
    gradientFrom: "#0f1f1a",
    gradientTo: "#1a2f28",
    href: "https://velia-sante.vercel.app",
    imageSrc: "/images/portfolio-velia-sante.png",
    imageAlt: "Vélia Santé - Cabinet médical Paris 11e",
  },
];

interface MockUIProps {
  accent: string;
}

function MockUI({ accent }: MockUIProps) {
  return (
    <div className="absolute inset-0 flex flex-col gap-2 p-3">
      <div className="h-5 w-full rounded" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
      <div className="flex gap-2 pt-1">
        <div className="h-14 flex-1 rounded" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
        <div className="h-14 w-1/3 rounded" style={{ backgroundColor: "rgba(255,255,255,0.08)" }} />
      </div>
      <div className="h-8 w-2/3 rounded" style={{ backgroundColor: "rgba(255,255,255,0.05)" }} />
      <div
        className="h-6 w-1/3 rounded"
        style={{ backgroundColor: accent + "4D" }}
      />
    </div>
  );
}

interface ProjetCardProps {
  projet: Projet;
  index: number;
}

function ProjetCard({ projet, index }: ProjetCardProps) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  const isExternal = projet.href !== "#";

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.15 : 0 }}
    >
    <a
      href={projet.href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex flex-col rounded-xl cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${hovered ? projet.accent + "80" : "#1F1F1F"}`,
        transform: hovered && shouldAnimate ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
        transition: "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
        borderRadius: "0.75rem",
        textDecoration: "none",
      }}
    >
      <div
        className="relative h-48 overflow-hidden rounded-t-xl"
        style={!projet.imageSrc ? {
          background: `linear-gradient(135deg, ${projet.gradientFrom}, ${projet.gradientTo})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        } : undefined}
      >
        {projet.imageSrc ? (
          <>
            <Image
              src={projet.imageSrc}
              alt={projet.imageAlt ?? projet.title}
              fill
              style={{
                objectFit: "cover",
                objectPosition: "top",
                transform: hovered && shouldAnimate ? "scale(1.03)" : "scale(1)",
                transition: "transform 0.4s ease",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundColor: hovered ? "rgba(0,0,0,0.10)" : "transparent",
                transition: "background-color 0.4s ease",
              }}
            />
          </>
        ) : (
          <>
            <MockUI accent={projet.accent} />
            {hovered && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at center, ${projet.accent}26 0%, transparent 70%)`,
                  transition: "opacity 0.25s ease",
                }}
              />
            )}
            <span
              className="relative z-10 font-display font-bold select-none"
              style={{
                fontSize: "2.5rem",
                color: projet.accent + "26",
              }}
            >
              {projet.initiale}
            </span>
          </>
        )}
      </div>

      <div
        className="flex flex-1 flex-col rounded-b-xl p-6"
        style={{ backgroundColor: "#111111" }}
      >
        <p
          className="mb-2 font-mono text-xs tracking-widest"
          style={{ color: projet.accent }}
        >
          {projet.categorie}
        </p>
        <p className="mb-3 font-display text-lg font-semibold" style={{ color: "#F0F0F0" }}>
          {projet.title}
        </p>
        <p className="mb-4 font-sans text-sm leading-relaxed" style={{ color: "#AAAAAA" }}>
          {projet.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {projet.tags.map((tag) => (
            <span
              key={tag}
              className="rounded px-2 py-1 font-mono text-xs"
              style={{
                backgroundColor: "#1F1F1F",
                color: "#888888",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-auto flex items-center justify-end gap-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent">
          Voir le projet
          <ExternalLink size={14} />
        </span>
      </div>
    </a>
    </motion.div>
  );
}

export default function SectionPortfolio() {
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative overflow-hidden px-6 py-14 md:py-24 bg-base">
      <div
        className="hidden md:block pointer-events-none absolute left-0 top-1/2 z-0 h-[500px] w-[500px] -translate-y-1/2"
        style={{
          backgroundColor: "rgba(79, 127, 255, 0.05)",
          filter: "blur(120px)",
        }}
        aria-hidden="true"
      />
      <div
        className="hidden md:block pointer-events-none absolute right-0 top-1/2 z-0 h-[500px] w-[500px] -translate-y-1/2"
        style={{
          backgroundColor: "rgba(123, 97, 255, 0.05)",
          filter: "blur(120px)",
        }}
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
            className="font-mono text-xs tracking-widest rounded-full border px-3 py-1"
            style={{
              color: "rgba(79,127,255,0.90)",
              borderColor: "rgba(79,127,255,0.25)",
              backgroundColor: "rgba(79,127,255,0.08)",
            }}
          >
            RÉALISATIONS
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold text-primary">
              Quelques réalisations
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans text-muted">
            Trois secteurs, trois univers visuels, une même exigence technique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROJETS.map((projet, i) => (
            <ProjetCard key={projet.title} projet={projet} index={i} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/realisations"
            className="flex items-center gap-2 rounded-lg border px-6 py-3 font-sans text-sm font-medium transition-colors duration-200 hover:border-accent hover:text-accent"
            style={{ borderColor: "#1F1F1F", color: "#AAAAAA" }}
          >
            Voir toutes nos réalisations
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
