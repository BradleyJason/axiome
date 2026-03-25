"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface FAQItem {
  question: string;
  reponse: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Est-ce que je dois fournir les textes et photos ?",
    reponse:
      "Oui, vous fournissez vos contenus via un formulaire simple. Si vous n'avez pas de photos, je peux créer des visuels sur mesure adaptés à votre secteur. Le délai démarre à la réception de tous les éléments.",
  },
  {
    question: "Que se passe-t-il après la livraison ?",
    reponse:
      "Vous recevez le code source complet et les accès à votre hébergement Vercel. Vous pouvez opter pour l'abonnement Sérénité (29€ à 49€/mois) pour la maintenance, ou repartir en mode autonome avec votre site entre les mains.",
  },
  {
    question: "Combien de modifications puis-je demander ?",
    reponse:
      "Chaque offre inclut 2 cycles de révisions complets. Une révision = une liste de retours que j'intègre en une fois. Au-delà, les modifications sont facturées 75€/h.",
  },
  {
    question: "Quels sont les délais selon le pack choisi ?",
    reponse:
      "Pack Flash (one-page) : 5 jours ouvrés. Pack Vitrine (multi-pages) : 10 jours ouvrés. Pack IA Tech (avec chatbot) : 15 jours ouvrés. Ces délais démarrent à la réception de l'intégralité de vos contenus (textes, photos, logo). Ils sont contractuels.",
  },
  {
    question: "Est-ce que mon site sera visible sur Google ?",
    reponse:
      "Oui. Chaque site est optimisé pour le SEO dès la construction : balises meta, structure sémantique, performance technique et, pour le Pack Vitrine, SEO local ciblé sur votre zone géographique.",
  },
  {
    question: "Je ne suis pas technique, est-ce un problème ?",
    reponse:
      "Pas du tout. Mon rôle est de gérer toute la partie technique. Vous vous concentrez sur votre activité, je m'occupe du reste. Un formulaire de démarrage suffit pour lancer le projet.",
  },
];

function padIndex(i: number) {
  return String(i + 1).padStart(2, "0");
}

interface AccordionItemProps {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, index, isOpen, onToggle }: AccordionItemProps) {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
      animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }) : { opacity: 1, y: 0 }}
      transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? index * 0.08 : 0 }}
      style={{ borderBottom: `1px solid ${isOpen ? "var(--accent)" : "var(--bg-border)"}` }}
    >
      <button
        onClick={onToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex w-full items-center justify-between py-5 text-left"
        style={{
          backgroundColor: hovered ? "rgba(17,17,17,0.5)" : "transparent",
          transition: "background-color 0.2s ease",
        }}
        aria-expanded={isOpen}
        suppressHydrationWarning={true}
      >
        <span className="flex items-center pr-4">
          <span
            className="mr-4 hidden font-mono text-xs md:inline"
            style={{ color: "rgba(136,136,136,0.4)" }}
          >
            {padIndex(index)}
          </span>
          <span className="font-display text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            {item.question}
          </span>
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="shrink-0 transition-colors duration-200"
          style={{ color: "var(--accent)" }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 pl-4 font-sans text-sm leading-relaxed md:pl-10"
              style={{ borderLeft: "2px solid rgba(79,127,255,0.4)", color: "var(--text-secondary)" }}
            >
              {item.reponse}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SectionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { shouldAnimate } = useAnimationConfig();
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="relative overflow-hidden px-6 py-14 md:py-24" style={{ backgroundColor: "var(--bg)" }}>
      <div
        className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2"
        style={{
          backgroundColor: "rgba(79, 127, 255, 0.05)",
          filter: "blur(150px)",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-8 top-1/2 select-none font-display font-bold"
        style={{
          fontSize: "320px",
          opacity: 0.025,
          color: "var(--text-primary)",
          transform: "translateY(-50%)",
          zIndex: 0,
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        ?
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-8 md:mb-16 flex flex-col items-center gap-2 md:gap-4 text-center"
        >
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest"
            style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent)" }}
          >
            FAQ
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
              Questions fréquentes
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans" style={{ color: "var(--text-muted)" }}>
            Tout ce que vous voulez savoir avant de vous lancer.
          </p>
        </motion.div>

        <div>
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem
              key={item.question}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
