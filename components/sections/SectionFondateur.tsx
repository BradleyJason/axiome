"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VALEURS = [
  {
    number: "01",
    title: "Exigence",
    description: "Aucun raccourci sur la qualité. Si quelque chose peut être mieux fait, je le refais.",
    accentColor: "#C9A96E",
  },
  {
    number: "02",
    title: "Transparence",
    description: "Prix publics, délais tenus, périmètre clair. Vous savez toujours où nous en sommes.",
    accentColor: "#2C4457",
  },
  {
    number: "03",
    title: "Engagement",
    description: "Un seul interlocuteur du brief à la livraison. Je porte votre projet de bout en bout.",
    accentColor: "#D4A5A5",
  },
];

function ValeurRow({
  valeur,
  index,
  reduced,
  isLast,
}: {
  valeur: typeof VALEURS[number];
  index: number;
  reduced: boolean | null;
  isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.35 + index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "auto auto 1fr",
        gap: "20px",
        alignItems: "center",
        padding: "20px 0 20px 16px",
        borderBottom: isLast ? "none" : "1px solid rgba(44, 68, 87, 0.08)",
        cursor: "default",
      }}
    >
      {/* Accent latéral vertical */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          transform: "translateY(-50%)",
          width: "3px",
          height: hovered ? "60%" : "20%",
          background: valeur.accentColor,
          borderRadius: "2px",
          transition: "height 500ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      <span style={{
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        fontWeight: 600,
        color: valeur.accentColor,
        letterSpacing: "0.14em",
      }}>
        {valeur.number}
      </span>

      <span style={{
        fontFamily: "var(--font-display)",
        fontSize: "20px",
        fontWeight: 400,
        color: hovered ? valeur.accentColor : "#0A0A0A",
        letterSpacing: "-0.01em",
        transition: "color 300ms ease-out",
        minWidth: "140px",
      }}>
        {valeur.title}
      </span>

      <span style={{
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        color: "#666666",
        lineHeight: 1.55,
      }}>
        {valeur.description}
      </span>
    </motion.div>
  );
}

function FounderCTA() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/contact"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "13px 22px",
        background: "#2C4457",
        color: "#FFFFFF",
        borderRadius: "99px",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 500,
        textDecoration: "none",
        letterSpacing: "-0.01em",
        boxShadow: hovered
          ? "0 8px 24px rgba(44, 68, 87, 0.3), 0 0 20px rgba(201, 169, 110, 0.2)"
          : "0 2px 8px rgba(44, 68, 87, 0.15)",
        transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        flexShrink: 0,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: hovered ? "100%" : "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.3) 50%, transparent 100%)",
          transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>
        Me parler directement
      </span>
      <ArrowRight
        size={14}
        style={{
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative",
          zIndex: 1,
        }}
      />
    </Link>
  );
}

export default function SectionFondateur() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="fondateur"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(88px, 11vw, 140px)",
        background: "#FAF6EE",
      }}
    >
      <style>{`
        @keyframes fondateurBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -15px) scale(1.05); }
        }
        @keyframes fondateurBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}</style>

      {/* Glow bleu pétrole haut droite */}
      <div style={{
        position: "absolute",
        top: "10%",
        right: "-5%",
        width: "420px",
        height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.1) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "fondateurBlob1 28s ease-in-out infinite",
      }} />

      {/* Glow or bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "15%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.14) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "fondateurBlob2 32s ease-in-out infinite",
      }} />

      {/* Arc dashed concentrique haut gauche */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "8%",
          left: "3%",
          width: "220px",
          height: "220px",
          opacity: 0.28,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#C9A96E" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#D4A5A5" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#2C4457" strokeWidth="0.6" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Pattern de points bleu pétrole bas droite */}
      <div style={{
        position: "absolute",
        bottom: "10%",
        right: "4%",
        width: "160px",
        height: "160px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.45,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 80%)",
      }} />

      {/* Label de section centré */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "900px",
        margin: "0 auto 64px",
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
            Le fondateur
          </span>
          <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)" }} />
        </motion.div>
      </div>

      {/* Layout principal asymétrique */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "0.85fr 1fr" : "1fr",
        gap: isDesktop ? "72px" : "48px",
        alignItems: "center",
      }}>

        {/* Colonne gauche : photo avec cadre éditorial */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE_EXPO }}
          style={{ position: "relative" }}
        >
          {/* Coin décoratif haut gauche */}
          <svg
            viewBox="0 0 60 60"
            style={{
              position: "absolute",
              top: "-12px",
              left: "-12px",
              width: "60px",
              height: "60px",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            <path d="M 4 30 L 4 4 L 30 4" stroke="#C9A96E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>

          {/* Coin décoratif bas droite */}
          <svg
            viewBox="0 0 60 60"
            style={{
              position: "absolute",
              bottom: "-12px",
              right: "-12px",
              width: "60px",
              height: "60px",
              zIndex: 2,
              pointerEvents: "none",
            }}
          >
            <path d="M 56 30 L 56 56 L 30 56" stroke="#C9A96E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>

          {/* Container photo */}
          <div style={{
            position: "relative",
            width: "100%",
            paddingBottom: "130%",
            background: "linear-gradient(135deg, #EDE4D3 0%, #FAF6EE 100%)",
            borderRadius: "4px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(44, 68, 87, 0.12), 0 20px 60px rgba(44, 68, 87, 0.08)",
          }}>
            <Image
              src="/images/jason.jpg"
              alt="Jason Bradley, fondateur d'Axiome Web Studio"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
              style={{ objectFit: "cover", objectPosition: "center center" }}
              priority={false}
            />

            {/* Overlay gradient subtil */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, transparent 0%, transparent 60%, rgba(44, 68, 87, 0.15) 100%)",
                pointerEvents: "none",
              }}
            />

            {/* Tag éditorial bas de photo */}
            <div style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              background: "rgba(250, 246, 238, 0.95)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(201, 169, 110, 0.3)",
              borderRadius: "99px",
              zIndex: 3,
            }}>
              <span style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#C9A96E",
              }} />
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "#2C4457",
                fontWeight: 600,
              }}>
                Jason Bradley
              </span>
            </div>
          </div>

          {/* Mini-card flottante haut droite */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.4 }}
            style={{
              position: "absolute",
              top: "24px",
              right: isDesktop ? "-32px" : "12px",
              padding: "14px 16px",
              background: "#FFFFFF",
              border: "1px solid #E8E6E1",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(44, 68, 87, 0.06), 0 12px 32px rgba(44, 68, 87, 0.08)",
              zIndex: 3,
              transform: "rotate(2deg)",
            }}
          >
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#C9A96E",
              fontWeight: 600,
              display: "block",
              marginBottom: "4px",
            }}>
              Parcours
            </span>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "14px",
              fontStyle: "italic",
              color: "#2C4457",
              lineHeight: 1.3,
              display: "block",
            }}>
              Ingénieur Data & IA
            </span>
          </motion.div>
        </motion.div>

        {/* Colonne droite : contenu */}
        <div>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4.2vw, 44px)",
              fontWeight: 400,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              margin: "0 0 24px 0",
            }}
          >
            {"J'ai créé Axiome parce que le web "}
            <span style={{
              fontStyle: "italic",
              color: "#2C4457",
              position: "relative",
              display: "inline-block",
            }}>
              premium
              <svg
                style={{ position: "absolute", bottom: "-5px", left: 0, width: "100%", height: "6px" }}
                viewBox="0 0 100 6"
                preserveAspectRatio="none"
              >
                <path d="M 1 3 Q 20 1 40 3 T 80 3 T 99 3" stroke="#C9A96E" strokeWidth="1.5" fill="none" />
              </svg>
            </span>
            {" ne devrait pas être réservé aux grandes structures."}
          </motion.h2>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.15 }}
            style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}
          >
            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#3D3D3D",
              lineHeight: 1.7,
              margin: 0,
            }}>
              Ingénieur Data et IA en fin de cycle, j'ai accompagné plusieurs projets à grande échelle avant de vouloir revenir à ce qui me passionne vraiment : la conception de sites web exigeants, pour des clients exigeants.
            </p>
            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#3D3D3D",
              lineHeight: 1.7,
              margin: 0,
            }}>
              {"Axiome, c'est un studio solo qui refuse les raccourcis. Pas de templates, pas d'interlocuteurs intermédiaires, pas de devis qui traînent pendant trois semaines. "}
              <span style={{ fontStyle: "italic", color: "#2C4457" }}>
                {"Juste du travail soigné, livré dans les délais, à un prix juste."}
              </span>
            </p>
          </motion.div>

          {/* 3 valeurs en liste verticale */}
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.25 }}
            style={{
              marginBottom: "40px",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              borderTop: "1px solid rgba(44, 68, 87, 0.12)",
              borderBottom: "1px solid rgba(44, 68, 87, 0.12)",
            }}
          >
            {VALEURS.map((valeur, index) => (
              <ValeurRow
                key={valeur.number}
                valeur={valeur}
                index={index}
                reduced={reduced}
                isLast={index === VALEURS.length - 1}
              />
            ))}
          </motion.div>

          {/* Signature + CTA */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.5 }}
            style={{
              display: "flex",
              flexDirection: isDesktop ? "row" : "column",
              alignItems: isDesktop ? "center" : "flex-start",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <svg
                width="140"
                height="32"
                viewBox="0 0 140 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 4 22 Q 12 8, 24 18 Q 32 24, 42 12 T 66 16 Q 76 22, 86 10 Q 94 4, 106 14 T 130 12"
                  stroke="#2C4457"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "#666666",
                fontWeight: 500,
              }}>
                Jason Bradley · Fondateur
              </span>
            </div>

            <FounderCTA />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
