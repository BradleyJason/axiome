"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import RevealH2 from "@/components/ui/RevealH2";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CATEGORIES = {
  delais: { label: "Délais", color: "#C9A96E" },
  proprio: { label: "Propriété", color: "#2C4457" },
  tarifs: { label: "Tarifs", color: "#D4A5A5" },
  processus: { label: "Processus", color: "#2C4457" },
  public: { label: "Public", color: "#C9A96E" },
  hebergement: { label: "Hébergement", color: "#D4A5A5" },
  seo: { label: "SEO", color: "#C9A96E" },
  post: { label: "Après livraison", color: "#2C4457" },
} as const;

type CategoryKey = keyof typeof CATEGORIES;

const QUESTIONS: Array<{
  number: string;
  category: CategoryKey;
  question: string;
  answer: string;
}> = [
  {
    number: "01",
    category: "delais",
    question: "Les délais affichés sont-ils vraiment tenus ?",
    answer: "Oui, systématiquement. Le délai annoncé pour chaque pack (1, 2 ou 3 semaines) correspond à la phase de production, qui démarre à la validation de la direction artistique. Le brief initial et la phase de cadrage représentent quelques jours supplémentaires, variables selon votre disponibilité. En cas de retard de mon côté, vous êtes immédiatement prévenu.",
  },
  {
    number: "02",
    category: "proprio",
    question: "À qui appartient le site une fois livré ?",
    answer: "À vous, intégralement. Vous récupérez le code source, les accès à l'hébergement, au domaine et à tous les services utilisés. Aucun verrouillage technique ni commercial. Vous pouvez changer de prestataire demain sans aucun frais de sortie.",
  },
  {
    number: "03",
    category: "processus",
    question: "Que se passe-t-il si le rendu ne me plaît pas ?",
    answer: "La direction artistique est validée AVANT toute production. Si la proposition ne correspond pas, on ajuste ensemble jusqu'à ce qu'elle vous convienne. Aucun code n'est écrit tant que vous n'avez pas dit oui. Cette étape est cruciale et je prends le temps qu'il faut.",
  },
  {
    number: "04",
    category: "public",
    question: "Pour qui ces packs sont-ils adaptés ?",
    answer: "Les packs Axiome conviennent aux indépendants, TPE, artisans, professions libérales et startups qui veulent un site distinctif sans passer par une agence classique. Si votre projet sort du cadre des packs (e-commerce complexe, application métier, site à plus de 10 pages), on en discute lors de l'appel découverte et je vous oriente.",
  },
  {
    number: "05",
    category: "tarifs",
    question: "Comment fonctionne la facturation ?",
    answer: "Un acompte de 50% à la signature du devis pour démarrer le projet, solde de 50% à la livraison finale. Pas de surprise, pas de frais cachés. Le tarif annoncé est le tarif total, sauf si vous demandez vous-même une extension de périmètre pendant le projet.",
  },
  {
    number: "06",
    category: "hebergement",
    question: "L'hébergement est-il inclus ?",
    answer: "L'hébergement Vercel est configuré et pris en charge la première année avec les packs Vitrine et IA Tech. Ensuite, il peut être intégré à la Maintenance Sérénité ou vous pouvez gérer vous-même. Le domaine reste toujours à vos frais et à votre nom.",
  },
  {
    number: "07",
    category: "seo",
    question: "Le SEO est-il inclus dans les packs ?",
    answer: "Le SEO technique de base (balises, sitemap, performance, schema markup) est inclus dans tous les packs. Le pack Vitrine ajoute le référencement local et Google Business Profile. Le pack IA Tech peut inclure une stratégie SEO sur-mesure si c'est votre besoin principal. Le SEO éditorial continu (rédaction d'articles) fait partie de la Maintenance Premium.",
  },
  {
    number: "08",
    category: "post",
    question: "Je pourrai modifier le site moi-même après livraison ?",
    answer: "Oui, et je vous forme à le faire. Lors de la livraison, je vous montre comment gérer les contenus simples (textes, images). Pour les modifications structurelles ou le développement de nouvelles fonctionnalités, la Maintenance Sérénité inclut des heures dédiées, ou vous pouvez demander un devis ponctuel.",
  },
];

function QuestionItem({
  item,
  index,
  reduced,
  isLast,
}: {
  item: typeof QUESTIONS[number];
  index: number;
  reduced: boolean | null;
  isLast: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const categoryData = CATEGORIES[item.category];

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO, delay: index * 0.06 }}
      style={{
        position: "relative",
        borderBottom: isLast ? "none" : "1px solid rgba(44, 68, 87, 0.12)",
        borderTop: index === 0 ? "1px solid rgba(44, 68, 87, 0.12)" : "none",
      }}
    >
      {/* Trait latéral gauche : animation signature FAQ */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "20%",
          bottom: "20%",
          left: 0,
          width: (hovered || open) ? "3px" : "1px",
          background: (hovered || open) ? categoryData.color : "rgba(44, 68, 87, 0.2)",
          borderRadius: "2px",
          transition: "width 300ms cubic-bezier(0.16, 1, 0.3, 1), background 300ms ease-out",
        }}
      />

      <button
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-expanded={open}
        suppressHydrationWarning
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          padding: "24px 20px 24px 24px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          fontFamily: "inherit",
        }}
      >
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          flex: 1,
          minWidth: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "3px 10px",
              background: `${categoryData.color}12`,
              border: `1px solid ${categoryData.color}30`,
              borderRadius: "99px",
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: categoryData.color,
              lineHeight: 1,
            }}>
              {categoryData.label}
            </span>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              fontWeight: 500,
              color: "#999999",
              letterSpacing: "0.12em",
            }}>
              {item.number}
            </span>
          </div>

          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(16px, 1.8vw, 19px)",
            fontWeight: 400,
            color: hovered ? categoryData.color : "#0A0A0A",
            letterSpacing: "-0.01em",
            lineHeight: 1.3,
            margin: 0,
            transition: "color 300ms ease-out",
          }}>
            {item.question}
          </h3>
        </div>

        <span style={{
          flexShrink: 0,
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: open ? categoryData.color : "transparent",
          border: `1px solid ${open ? categoryData.color : "rgba(44, 68, 87, 0.2)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: open ? "#FFFFFF" : "#666666",
          transition: "background 300ms ease-out, border-color 300ms ease-out, color 300ms ease-out, transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
        }}>
          <Plus size={16} strokeWidth={1.8} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.4, ease: EASE_EXPO },
              opacity: { duration: 0.3, delay: 0.1 },
            }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "0 56px 28px 24px" }}>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "#3D3D3D",
                lineHeight: 1.7,
                margin: 0,
              }}>
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SectionFAQ() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="faq"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(72px, 9vw, 112px)",
        background: "#FAF6EE",
      }}
    >
      <style>{`
        @keyframes faqBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -15px) scale(1.05); }
        }
        @keyframes faqBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 15px) scale(0.95); }
        }
      `}</style>

      {/* Glow or haut gauche */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "faqBlob1 28s ease-in-out infinite",
      }} />

      {/* Glow bleu pétrole bas droite */}
      <div style={{
        position: "absolute",
        bottom: "20%",
        right: "-5%",
        width: "440px",
        height: "440px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.1) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "faqBlob2 32s ease-in-out infinite",
      }} />

      {/* Arc dashed concentrique haut droite */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "6%",
          right: "3%",
          width: "220px",
          height: "220px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#2C4457" strokeWidth="0.5" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#C9A96E" strokeWidth="0.6" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Layout asymétrique */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "0.9fr 1.3fr" : "1fr",
        gap: isDesktop ? "80px" : "48px",
        alignItems: "start",
      }}>

        {/* Colonne gauche : header éditorial sticky */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
          style={{
            position: isDesktop ? "sticky" : "relative",
            top: isDesktop ? "100px" : undefined,
            alignSelf: "start",
          }}
        >
          {/* Label */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}>
            <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#2C4457",
              fontWeight: 500,
            }}>
              Questions fréquentes
            </span>
          </div>

          {/* Titre */}
          <RevealH2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4.2vw, 44px)",
            fontWeight: 400,
            color: "#0A0A0A",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            margin: "0 0 24px 0",
          }}>
            {"Les questions que vous vous posez, les "}
            <span style={{
              fontStyle: "italic",
              color: "#2C4457",
              position: "relative",
              display: "inline-block",
            }}>
              réponses honnêtes
              <svg
                style={{ position: "absolute", bottom: "-5px", left: 0, width: "100%", height: "6px" }}
                viewBox="0 0 200 6"
                preserveAspectRatio="none"
              >
                <path d="M 2 3 Q 25 1 50 3 T 100 3 T 150 3 T 198 3" stroke="#C9A96E" strokeWidth="1.5" fill="none" />
              </svg>
            </span>
            {"."}
          </RevealH2>

          {/* Sous-titre */}
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            color: "#3D3D3D",
            lineHeight: 1.65,
            margin: "0 0 28px 0",
          }}>
            {"Si votre question n'est pas listée, une réponse par email en moins de "}
            <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>24 heures</span>
            {"."}
          </p>

          {/* Encart contact */}
          <div style={{
            position: "relative",
            padding: "24px",
            background: "linear-gradient(135deg, #FFFFFF 0%, rgba(201, 169, 110, 0.08) 100%)",
            border: "1px solid rgba(201, 169, 110, 0.25)",
            borderRadius: "16px",
            overflow: "hidden",
          }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "20px",
                bottom: "20px",
                left: "12px",
                width: "2px",
                background: "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
                borderRadius: "1px",
              }}
            />

            <div style={{ paddingLeft: "14px" }}>
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "#C9A96E",
                fontWeight: 600,
                display: "block",
                marginBottom: "8px",
              }}>
                Une autre question
              </span>

              <p style={{
                fontFamily: "var(--font-display)",
                fontSize: "20px",
                fontStyle: "italic",
                color: "#2C4457",
                lineHeight: 1.3,
                margin: "0 0 16px 0",
              }}>
                {"Votre question n'est pas ici ?"}
              </p>

              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#2C4457",
                  textDecoration: "none",
                  borderBottom: "1px solid #2C4457",
                  paddingBottom: "2px",
                  transition: "color 300ms ease-out, border-color 300ms ease-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#C9A96E";
                  e.currentTarget.style.borderColor = "#C9A96E";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#2C4457";
                  e.currentTarget.style.borderColor = "#2C4457";
                }}
              >
                Poser votre question
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Colonne droite : accordéon */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {QUESTIONS.map((q, index) => (
            <QuestionItem
              key={q.number}
              item={q}
              index={index}
              reduced={reduced}
              isLast={index === QUESTIONS.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
