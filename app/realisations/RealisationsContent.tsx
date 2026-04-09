"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Realisation {
  title: string;
  tag: string;
  description: string;
  stack: string[];
  href: string;
  accent: string;
  initiale: string;
  gradientFrom: string;
  gradientTo: string;
  imageSrc?: string;
  imageAlt?: string;
}

const REALISATIONS: Realisation[] = [
  {
    title: "S2Sound",
    tag: "Prestataire technique · Pack Vitrine",
    description:
      "Refonte complète pour S2Sound, prestataire technique événementiel spécialisé son, lumière et structure de scène. Design premium, pages services et références détaillées, formulaire de devis.",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    href: "https://s2sound.vercel.app",
    accent: "#D4A017",
    initiale: "S",
    gradientFrom: "#1a1500",
    gradientTo: "#2a2200",
    imageSrc: "/images/portfolio-s2sound.png",
    imageAlt: "S2Sound - Prestataire technique événementiel",
  },
  {
    title: "Artisans Digitaux",
    tag: "Agence digitale · Pack Flash",
    description:
      "Landing page haute conversion pour une agence digitale spécialisée artisans. Violet premium, Playfair Display, formulaire avec redirection Calendly, envoi email Resend.",
    stack: ["Next.js", "Resend", "Calendly"],
    href: "https://artisans-digitaux.vercel.app",
    accent: "#7B61FF",
    initiale: "A",
    gradientFrom: "#120f29",
    gradientTo: "#1e1a40",
    imageSrc: "/images/portfolio-artisans-digitaux.png",
    imageAlt: "Artisans Digitaux - Agence digitale",
  },
  {
    title: "Vélia Santé",
    tag: "Cabinet médical · Pack IA Tech",
    description:
      "Centre médical pluridisciplinaire Paris 11e. Chatbot IA Anthropic Claude, prise de RDV intégrée, SEO local optimisé, design médical premium.",
    stack: ["Next.js", "Anthropic API", "Supabase"],
    href: "https://velia-sante.vercel.app",
    accent: "#2A7D5F",
    initiale: "V",
    gradientFrom: "#0f1f1a",
    gradientTo: "#1a2f28",
    imageSrc: "/images/portfolio-velia-sante.png",
    imageAlt: "Vélia Santé - Cabinet médical Paris 11e",
  },
  {
    title: "Le Comptoir de Nina",
    tag: "Restaurant · Pack Vitrine",
    description:
      "Refonte pour une table bistronomique à Lyon. Identité Neo-Bistrot, menu en ligne, réservation intégrée, SEO local.",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    href: "https://comptoir-nina.vercel.app",
    accent: "#7B61FF",
    initiale: "N",
    gradientFrom: "#1a0f29",
    gradientTo: "#2d1a4a",
    imageSrc: "/images/portfolio-comptoir-nina.png",
    imageAlt: "Le Comptoir de Nina - Site restaurant Lyon",
  },
  {
    title: "Électricité Moreau",
    tag: "Artisan · Pack Flash",
    description:
      "Site one-page pour un électricien indépendant en région parisienne. Formulaire contact, WhatsApp, score Lighthouse 98/100.",
    stack: ["Next.js", "Resend", "Tailwind"],
    href: "https://electricite-moreau.vercel.app",
    accent: "#4F7FFF",
    initiale: "M",
    gradientFrom: "#0f1729",
    gradientTo: "#1a2a4a",
    imageSrc: "/images/portfolio-electricite-moreau.png",
    imageAlt: "Électricité Moreau - Site vitrine artisan",
  },
  {
    title: "Aritsagency",
    tag: "Agence créative · Pack Vitrine",
    description:
      "Refonte complète du site d'une agence créative parisienne spécialisée en photo, vidéo et réseaux sociaux. Design éditorial sombre, typographie Cormorant Garamond, galerie de réalisations par catégorie.",
    stack: ["Next.js 15", "Tailwind CSS v4", "Framer Motion"],
    href: "https://aritsagency.vercel.app",
    accent: "#C8A97E",
    initiale: "A",
    gradientFrom: "#1a1510",
    gradientTo: "#2a2018",
    imageSrc: "/images/portfolio-aritsagency.png",
    imageAlt: "Aritsagency - Agence créative Paris",
  },
];

function RealisationCard({ item, index }: { item: Realisation; index: number }) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.1 : 0 }}
    >
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col rounded-xl"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          border: `1px solid ${hovered ? item.accent + "80" : "#1F1F1F"}`,
          transform: hovered && shouldAnimate ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
          transition: "border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
          borderRadius: "0.75rem",
          textDecoration: "none",
        }}
      >
        <div
          className="relative overflow-hidden rounded-t-xl"
          style={{
            aspectRatio: "16/9",
            background: !item.imageSrc
              ? `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})`
              : undefined,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.imageSrc ? (
            <Image
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              fill
              style={{
                objectFit: "cover",
                objectPosition: "top",
                transform: hovered && shouldAnimate ? "scale(1.03)" : "scale(1)",
                transition: "transform 0.4s ease",
              }}
            />
          ) : (
            <span
              className="font-display font-bold select-none"
              style={{ fontSize: "3rem", color: item.accent + "40" }}
            >
              {item.initiale}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col rounded-b-xl p-5" style={{ backgroundColor: "#111111" }}>
          <p className="mb-2 font-mono text-xs tracking-widest" style={{ color: item.accent }}>
            {item.tag}
          </p>
          <p className="mb-2 font-display text-lg font-semibold" style={{ color: "#F0F0F0" }}>
            {item.title}
          </p>
          <p className="mb-4 font-sans text-sm leading-relaxed" style={{ color: "#AAAAAA" }}>
            {item.description}
          </p>
          <div className="mb-4 flex flex-wrap gap-2">
            {item.stack.map((s) => (
              <span
                key={s}
                className="rounded px-2 py-1 font-mono text-xs"
                style={{ backgroundColor: "#1F1F1F", color: "#888888" }}
              >
                {s}
              </span>
            ))}
          </div>
          <span className="mt-auto flex items-center justify-end gap-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent">
            Voir le projet
            <ExternalLink size={13} />
          </span>
        </div>
      </a>
    </motion.div>
  );
}

export default function RealisationsContent() {
  const { shouldAnimate } = useAnimationConfig();
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-80px" });

  return (
    <main className="bg-base">
      <section className="relative overflow-hidden px-6 py-24 pt-32 text-center">
        <div
          className="pointer-events-none absolute left-1/2 top-0 z-0 h-[400px] w-[700px] -translate-x-1/2"
          style={{ backgroundColor: "rgba(79,127,255,0.05)", filter: "blur(120px)" }}
          aria-hidden="true"
        />
        <motion.div
          ref={heroRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-2xl flex flex-col items-center gap-4"
        >
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest text-accent"
            style={{ backgroundColor: "rgba(79,127,255,0.08)" }}
          >
            NOS RÉALISATIONS
          </span>
          <h1 className="font-display text-4xl font-bold text-primary">
            {REALISATIONS.length} projets, {REALISATIONS.length} univers visuels
          </h1>
          <p className="max-w-xl font-sans text-lg leading-relaxed text-muted">
            Chaque site est conçu sur-mesure pour son secteur. Aucun template, aucune réutilisation.
          </p>
        </motion.div>
      </section>

      <section className="relative overflow-hidden px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REALISATIONS.map((item, i) => (
              <RealisationCard key={item.title} item={item} index={i} />
            ))}
          </div>

          <div className="mt-20 flex flex-col items-center gap-4 text-center">
            <p className="font-display text-2xl font-bold text-primary">
              Votre projet est le prochain ?
            </p>
            <a
              href="/#contact"
              className="rounded-lg bg-accent px-6 py-3 font-sans font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
            >
              Démarrer mon projet
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
