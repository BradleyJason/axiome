"use client";

import { useRef, useState, MouseEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Info, Zap, Layout, Bot, LucideIcon } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Pack {
  title: string;
  price: string;
  target: string;
  points: string[];
  cta: string;
  icon: LucideIcon;
  featured?: boolean;
  badge?: string;
}

const PACKS: Pack[] = [
  {
    title: "Pack Flash",
    price: "300€ - 450€ HT",
    target: "Indépendants & auto-entrepreneurs",
    points: [
      "Site one-page responsive",
      "Formulaire de contact intégré",
      "Lien WhatsApp direct",
      "Livraison en 7 jours",
    ],
    cta: "Démarrer",
    icon: Zap,
  },
  {
    title: "Pack Vitrine",
    price: "500€ - 800€ HT",
    target: "TPE, artisans, commerces locaux",
    badge: "Le plus demandé",
    points: [
      "Site multi-pages (5 à 6 pages)",
      "SEO local optimisé",
      "Design premium sur mesure",
      "Livraison en 7 jours",
    ],
    cta: "Démarrer",
    icon: Layout,
    featured: true,
  },
  {
    title: "Pack IA Tech",
    price: "À partir de 1000€ HT",
    target: "Startups & professions libérales",
    points: [
      "Tout le Pack Vitrine",
      "Agent IA intégré (chatbot expert)",
      "Automatisation des demandes entrantes",
      "Délai selon périmètre",
    ],
    cta: "Discutons-en",
    icon: Bot,
  },
];

interface CardProps {
  pack: Pack;
  index: number;
}

function PackCard({ pack, index }: CardProps) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });
  const Icon = pack.icon;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  }

  function handleMouseLeave() {
    setSpotlight((prev) => ({ ...prev, visible: false }));
  }

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
      whileHover={shouldAnimate ? { y: -4 } : {}}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col overflow-hidden rounded-xl p-8"
      style={
        pack.featured
          ? {
              border: "1px solid #4F7FFF",
              backgroundColor: "#111111",
              boxShadow: "0 0 40px rgba(79, 127, 255, 0.12)",
              transition: "box-shadow 0.2s ease, transform 0.2s ease",
            }
          : {
              border: "1px solid #1F1F1F",
              backgroundColor: "#111111",
              transition: "box-shadow 0.2s ease, transform 0.2s ease",
            }
      }
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: spotlight.visible
            ? `radial-gradient(300px circle at ${spotlight.x}px ${spotlight.y}px, rgba(79,127,255,0.06), transparent 70%)`
            : "none",
        }}
      />

      {pack.featured && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 rounded-xl"
          animate={shouldAnimate ? { opacity: [0.6, 1, 0.6] } : {}}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
          style={{ border: "1px solid #4F7FFF" }}
        />
      )}

      <div className="relative z-10 flex flex-col flex-1">
        {pack.badge && (
          <span className="absolute right-0 top-0 rounded-full bg-accent/10 px-3 py-1 font-mono text-xs tracking-widest text-accent">
            {pack.badge}
          </span>
        )}

        <div className="mb-4 w-fit rounded-lg bg-accent/10 p-2">
          <Icon size={20} className="text-accent" />
        </div>

        <p className="mb-1 font-display text-xl font-bold text-primary">
          {pack.title}
        </p>
        <p className="mb-2 font-mono text-xs tracking-widest text-muted uppercase">
          {pack.target}
        </p>
        <p className="mb-6 font-display text-2xl font-bold text-primary">
          {pack.price}
        </p>

        <ul className="mb-8 flex flex-col gap-3">
          {pack.points.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              <span className="font-sans text-sm text-muted">{point}</span>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="mt-auto block rounded-md bg-accent py-3 text-center font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
        >
          {pack.cta}
        </a>
      </div>
    </motion.div>
  );
}

export default function SectionServices() {
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="offres" className="relative bg-base px-6 pt-24 pb-24 overflow-hidden">
      <div
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundColor: "rgba(79, 127, 255, 0.05)",
          filter: "blur(150px)",
        }}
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
              Des offres pensées pour les vrais besoins
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans text-muted">
            Pas d&apos;abonnement caché, pas de surprise. Un prix clair, un
            délai tenu, un site qui convertit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PACKS.map((pack, i) => (
            <PackCard key={pack.title} pack={pack} index={i} />
          ))}
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-center font-sans text-sm text-muted">
          <Info size={16} className="shrink-0" />
          Chaque projet peut être accompagné d&apos;un abonnement Sérénité (29€
          à 49€/mois) incluant hébergement, SSL et mises à jour.
        </p>
      </div>
    </section>
  );
}
