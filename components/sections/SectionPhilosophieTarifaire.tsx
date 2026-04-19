"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Principle {
  number: string;
  title: string;
  accroche: string;
  detail: string;
}

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "Transparence",
    accroche: "Prix affichés, pas de simulateur caché.",
    detail:
      "Chaque pack a son tarif public sur le site. Vous savez avant l'appel combien coûte un site Axiome. Pas de jeu de séduction commerciale pour vous faire monter en gamme.",
  },
  {
    number: "02",
    title: "Honnêteté",
    accroche: "Vous payez ce que vous voyez.",
    detail:
      "Pas de frais cachés ni d'upsell en cours de projet. Le tarif annoncé est le tarif final, sauf si vous demandez vous-même une extension de périmètre.",
  },
  {
    number: "03",
    title: "Respect",
    accroche: "Votre temps vaut plus qu'une mise en scène commerciale.",
    detail:
      "Je réponds en moins de 24h, je respecte les délais annoncés, et je ne vous facture jamais un appel de découverte. Votre temps et le mien se valent.",
  },
];

function PrincipleCard({
  principle,
  index,
  reduced,
}: {
  principle: Principle;
  index: number;
  reduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);
  const hasHover = useMediaQuery("(hover: hover)");

  const showHover = hovered && hasHover;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : index * 0.12 }}
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "40px 32px",
        background: showHover ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0.5)",
        border: showHover ? "1px solid #D4A5A5" : "1px solid rgba(232, 230, 225, 0.8)",
        borderRadius: "12px",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        transform: showHover && !reduced ? "translateY(-4px)" : "translateY(0)",
        transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), background 400ms ease, border-color 400ms ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "56px",
          fontWeight: 400,
          lineHeight: 1,
          color: "#D4A5A5",
          letterSpacing: "-0.04em",
          marginBottom: "24px",
        }}
      >
        {principle.number}
      </div>

      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "28px",
          fontWeight: 400,
          color: "#0A0A0A",
          letterSpacing: "-0.02em",
          marginBottom: "12px",
        }}
      >
        {principle.title}
      </div>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "16px",
          fontWeight: 500,
          fontStyle: "italic",
          color: "#0A0A0A",
          lineHeight: 1.4,
          margin: 0,
          marginBottom: "20px",
        }}
      >
        {principle.accroche}
      </p>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          color: "#3D3D3D",
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {principle.detail}
      </p>
    </motion.div>
  );
}

export default function SectionPhilosophieTarifaire() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="philosophie"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
        backgroundColor: "#F5F2EC",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          mixBlendMode: "multiply",
          opacity: 0.06,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="philosophie-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#philosophie-grain)" />
        </svg>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
        }}
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            marginBottom: isDesktop ? "80px" : "56px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#666666",
            }}
          >
            Philosophie tarifaire
          </span>
          <div
            style={{
              width: "32px",
              height: "1px",
              backgroundColor: "#D4C8BE",
            }}
          />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "3fr 2fr" : "1fr",
            gap: isDesktop ? "64px" : "40px",
            maxWidth: "1100px",
            margin: "0 auto",
            marginBottom: isDesktop ? "96px" : "64px",
          }}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#D4A5A5",
                marginBottom: "24px",
              }}
            >
              Manifesto
            </div>

            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 5.5vw, 64px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#0A0A0A",
                maxWidth: "600px",
                margin: 0,
              }}
            >
              {"Facturer à la "}
              <span style={{ fontStyle: "italic" }}>confiance</span>
              {", pas à l\u2019obscurité."}
            </p>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.15 }}
            style={{ alignSelf: "center" }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                lineHeight: 1.7,
                color: "#3D3D3D",
                margin: 0,
              }}
            >
              Les agences vous promettent un devis sur-mesure, puis vous font
              attendre deux semaines pour un PDF aux tarifs opaques. J&apos;ai
              choisi de faire l&apos;inverse. Prix publiés, périmètre clair,
              décisions possibles en une heure.
            </p>
          </motion.div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "32px",
          }}
        >
          {PRINCIPLES.map((principle, i) => (
            <PrincipleCard
              key={principle.number}
              principle={principle}
              index={i}
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
