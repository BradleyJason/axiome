"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import RevealH2 from "@/components/ui/RevealH2";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRINCIPES = [
  {
    number: "01",
    title: "Transparence",
    tagline: "Prix affichés, pas de simulateur caché.",
    description: "Chaque pack a son tarif public sur le site. Vous savez avant l'appel combien coûte un site Axiome. Pas de relance, pas d'upsell, pas de devis gonflé après coup.",
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.1)",
  },
  {
    number: "02",
    title: "Honnêteté",
    tagline: "Vous payez ce que vous voyez.",
    description: "Pas de frais cachés ni d'upsell en cours de projet. Le tarif annoncé est le tarif final, sauf si vous demandez vous-même une extension de périmètre.",
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
  },
  {
    number: "03",
    title: "Respect",
    tagline: "Votre temps vaut plus qu'une mise en scène commerciale.",
    description: "Je réponds en moins de 24h, je respecte les délais annoncés, et je ne vous facture jamais un appel de découverte. Le temps est la ressource la plus précieuse des deux côtés.",
    accentColor: "#D4A5A5",
    accentSoft: "rgba(212, 165, 165, 0.1)",
  },
];

function PrincipeCard({
  principe,
  index,
  reduced,
}: {
  principe: typeof PRINCIPES[number];
  index: number;
  reduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        padding: "32px 28px",
        background: hovered
          ? `linear-gradient(180deg, #FFFFFF 0%, ${principe.accentSoft} 100%)`
          : "#FFFFFF",
        border: `1px solid ${hovered ? principe.accentColor : "#E8E6E1"}`,
        borderRadius: "16px",
        transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 400ms ease-out, border-color 300ms ease-out, background 500ms ease-out",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 4px 12px rgba(44, 68, 87, 0.06), 0 20px 40px rgba(44, 68, 87, 0.1)"
          : "0 1px 3px rgba(44, 68, 87, 0.04), 0 4px 16px rgba(44, 68, 87, 0.04)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Liseré animé en haut */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "2px",
          width: hovered ? "100%" : "0%",
          background: `linear-gradient(90deg, transparent, ${principe.accentColor} 50%, transparent)`,
          transition: "width 600ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Header : trait + numéro */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
        <span
          aria-hidden="true"
          style={{
            width: hovered ? "40px" : "24px",
            height: "2px",
            background: principe.accentColor,
            borderRadius: "1px",
            transition: "width 500ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
        <span style={{
          fontFamily: "var(--font-display)",
          fontSize: "20px",
          fontStyle: "italic",
          fontWeight: 400,
          color: principe.accentColor,
          letterSpacing: "-0.01em",
          opacity: 0.85,
        }}>
          {principe.number}
        </span>
      </div>

      <h3 style={{
        fontFamily: "var(--font-display)",
        fontSize: "26px",
        fontWeight: 400,
        color: "#0A0A0A",
        letterSpacing: "-0.01em",
        lineHeight: 1.2,
        margin: "0 0 10px 0",
      }}>
        {principe.title}
      </h3>

      <p style={{
        fontFamily: "var(--font-display)",
        fontSize: "15px",
        fontStyle: "italic",
        color: principe.accentColor,
        lineHeight: 1.4,
        margin: "0 0 18px 0",
        fontWeight: 500,
      }}>
        {principe.tagline}
      </p>

      <p style={{
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        color: "#3D3D3D",
        lineHeight: 1.65,
        margin: 0,
      }}>
        {principe.description}
      </p>
    </motion.div>
  );
}

export default function SectionPhilosophieTarifaire() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="philosophie"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(88px, 11vw, 140px)",
        background: "#FAFAF8",
      }}
    >
      <style>{`
        @keyframes philoBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -15px) scale(1.05); }
        }
        @keyframes philoBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}</style>

      {/* Glow or haut gauche */}
      <div style={{
        position: "absolute",
        top: "8%",
        left: "-5%",
        width: "420px",
        height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.14) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "philoBlob1 28s ease-in-out infinite",
      }} />

      {/* Glow rose poudré bas droite */}
      <div style={{
        position: "absolute",
        bottom: "15%",
        right: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212, 165, 165, 0.12) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "philoBlob2 32s ease-in-out infinite",
      }} />

      {/* Arc dashed concentrique haut droite */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "6%",
          right: "4%",
          width: "240px",
          height: "240px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#C9A96E" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#2C4457" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.6" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Pattern de points bleu pétrole bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "12%",
        left: "3%",
        width: "160px",
        height: "160px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.5,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
      }} />

      {/* Label de section centré */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "900px",
        margin: "0 auto 48px",
        padding: "0 clamp(20px, 5vw, 32px)",
        textAlign: "center",
      }}>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          style={{ display: "inline-flex", alignItems: "center", gap: "12px" }}
        >
          <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.16em",
            color: "#2C4457",
            fontWeight: 500,
          }}>
            Manifesto
          </span>
          <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)" }} />
        </motion.div>
      </div>

      {/* Manifesto asymétrique */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "0 auto 80px",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "1.3fr 1fr" : "1fr",
        gap: isDesktop ? "72px" : "40px",
        alignItems: "center",
      }}>
        {/* Colonne gauche : titre avec barre verticale */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
          style={{ position: "relative", paddingLeft: "28px" }}
        >
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: "3px",
              background: "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
              borderRadius: "2px",
            }}
          />
          <RevealH2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            color: "#0A0A0A",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
          }}>
            {"Facturer à la "}
            <span style={{
              fontStyle: "italic",
              color: "#2C4457",
              position: "relative",
              display: "inline-block",
            }}>
              confiance
              <svg
                style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "8px" }}
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
              >
                <path d="M 2 5 Q 25 2 50 5 T 100 5 T 150 5 T 198 5" stroke="#C9A96E" strokeWidth="2" fill="none" />
              </svg>
            </span>
            {", pas à l'obscurité."}
          </RevealH2>
        </motion.div>

        {/* Colonne droite : paragraphe + citation + signature */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
          style={{ display: "flex", flexDirection: "column", gap: "18px" }}
        >
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "16px",
            color: "#3D3D3D",
            lineHeight: 1.7,
            margin: 0,
          }}>
            {"Les agences vous promettent un devis "}
            <span style={{ fontStyle: "italic", color: "#2C4457" }}>sur-mesure</span>
            {", puis vous font attendre deux semaines pour un PDF aux tarifs opaques. J'ai choisi de faire l'inverse."}
          </p>
          <p style={{
            fontFamily: "var(--font-display)",
            fontSize: "18px",
            fontStyle: "italic",
            color: "#2C4457",
            lineHeight: 1.5,
            margin: 0,
          }}>
            Prix publiés, périmètre clair, décisions possibles en une heure.
          </p>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginTop: "10px",
            paddingTop: "16px",
            borderTop: "1px solid rgba(44, 68, 87, 0.15)",
          }}>
            <span style={{ width: "32px", height: "1px", background: "#C9A96E" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: "#666666",
              fontWeight: 500,
            }}>
              {"Jason, fondateur d'Axiome"}
            </span>
          </div>
        </motion.div>
      </div>

      {/* 3 cards principes */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "1fr 1fr 1fr" : "1fr",
        gap: "24px",
        alignItems: "stretch",
      }}>
        {PRINCIPES.map((principe, index) => (
          <PrincipeCard
            key={principe.number}
            principe={principe}
            index={index}
            reduced={reduced}
          />
        ))}
      </div>
    </section>
  );
}
