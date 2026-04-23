"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, ClipboardList, Palette, Users, Code2, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STEPS = [
  {
    number: "01",
    title: "Vous me décrivez votre projet",
    description: "Tout commence par un questionnaire détaillé. Vous partagez votre contexte, vos objectifs, vos références visuelles et vos contraintes. Plus vous êtes précis, plus le résultat sera juste.",
    duration: "30 minutes, côté client",
    icon: ClipboardList as LucideIcon,
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
  },
  {
    number: "02",
    title: "Je vous propose une direction artistique",
    description: "Je reviens vers vous avec une proposition visuelle complète et argumentée : palette, typographie, références. Chaque choix est justifié par votre contexte.",
    duration: "2 à 3 jours",
    icon: Palette as LucideIcon,
    accentColor: "#D4A5A5",
    accentSoft: "rgba(212, 165, 165, 0.1)",
  },
  {
    number: "03",
    title: "Nous validons ensemble la vision",
    description: "Un appel de trente minutes pour débattre, affiner, valider. Rien n'est figé avant cet échange. Vous êtes le décideur final.",
    duration: "30 minutes, ensemble",
    icon: Users as LucideIcon,
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.12)",
  },
  {
    number: "04",
    title: "Je produis votre site, vous voyez les avancées",
    description: "Développement section par section avec des previews régulières. Vous suivez l'avancement en direct, vous pouvez ajuster avant qu'il ne soit trop tard.",
    duration: "1 à 3 semaines selon le pack",
    icon: Code2 as LucideIcon,
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
  },
  {
    number: "05",
    title: "Livraison, formation, mise en ligne",
    description: "Tests complets, optimisations SEO, déploiement sur votre domaine. Je vous forme à la gestion simple de votre site et je reste disponible pour les retouches.",
    duration: "1 jour en fin de projet",
    icon: Rocket as LucideIcon,
    accentColor: "#D4A5A5",
    accentSoft: "rgba(212, 165, 165, 0.1)",
  },
];

function GiantNumber({
  number,
  accentColor,
  smaller = false,
}: {
  number: string;
  accentColor: string;
  smaller?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        fontFamily: "var(--font-display)",
        fontSize: smaller ? "clamp(48px, 8vw, 64px)" : "clamp(72px, 10vw, 100px)",
        fontStyle: "italic",
        fontWeight: 400,
        color: accentColor,
        opacity: 0.15,
        lineHeight: 0.9,
        letterSpacing: "-0.04em",
        userSelect: "none",
      }}
    >
      {number}
    </span>
  );
}

function StepCard({
  step,
  hovered,
  setHovered,
  alignRight,
}: {
  step: typeof STEPS[number];
  hovered: boolean;
  setHovered: (v: boolean) => void;
  alignRight: boolean;
}) {
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-block",
        maxWidth: "400px",
        textAlign: "left",
        padding: "20px 22px",
        background: "#FFFFFF",
        border: `1px solid ${hovered ? step.accentColor : "#E8E6E1"}`,
        borderRadius: "16px",
        boxShadow: hovered
          ? "0 4px 12px rgba(44, 68, 87, 0.06), 0 20px 40px rgba(44, 68, 87, 0.08)"
          : "0 1px 3px rgba(44, 68, 87, 0.04), 0 4px 16px rgba(44, 68, 87, 0.04)",
        transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 400ms ease-out, border-color 300ms ease-out",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: step.accentColor,
          fontWeight: 600,
        }}>
          {`Étape ${step.number}`}
        </span>
        <span style={{
          flex: 1,
          height: "1px",
          background: `linear-gradient(90deg, ${step.accentColor}40, transparent)`,
        }} />
      </div>

      <h3 style={{
        fontFamily: "var(--font-display)",
        fontSize: "19px",
        fontWeight: 400,
        color: "#0A0A0A",
        letterSpacing: "-0.01em",
        lineHeight: 1.25,
        margin: "0 0 10px 0",
      }}>
        {step.title}
      </h3>

      <p style={{
        fontFamily: "var(--font-body)",
        fontSize: "13.5px",
        color: "#3D3D3D",
        lineHeight: 1.6,
        margin: "0 0 12px 0",
      }}>
        {step.description}
      </p>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        paddingTop: "10px",
        borderTop: "1px solid #E8E6E1",
      }}>
        <Clock size={13} color={step.accentColor} strokeWidth={1.8} />
        <span style={{
          fontFamily: "var(--font-body)",
          fontSize: "13px",
          fontStyle: "italic",
          color: "#666666",
        }}>
          {step.duration}
        </span>
      </div>
    </div>
  );
}

function StepRow({
  step,
  index,
  isDesktop,
  reduced,
  isLast,
}: {
  step: typeof STEPS[number];
  index: number;
  isDesktop: boolean;
  reduced: boolean | null;
  isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = step.icon;
  const isRight = index % 2 === 1;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO }}
      style={{
        position: "relative",
        display: isDesktop ? "grid" : "block",
        gridTemplateColumns: isDesktop ? "1fr auto 1fr" : undefined,
        gap: isDesktop ? "32px" : undefined,
        alignItems: "center",
        marginBottom: isLast ? "0" : (isDesktop ? "24px" : "32px"),
      }}
    >
      {/* Colonne gauche */}
      {isDesktop && (
        <div style={{
          textAlign: "right",
          display: "flex",
          justifyContent: !isRight ? "flex-end" : "flex-end",
          alignItems: "center",
        }}>
          {!isRight ? (
            <StepCard step={step} hovered={hovered} setHovered={setHovered} alignRight />
          ) : (
            <GiantNumber number={step.number} accentColor={step.accentColor} />
          )}
        </div>
      )}

      {/* Colonne centre : noeud sur la ligne verticale */}
      {isDesktop && (
        <div style={{
          position: "relative",
          width: "48px",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          flexShrink: 0,
        }}>
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "#FAFAF8",
            border: `2px solid ${step.accentColor}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 0 4px #FAFAF8, 0 3px 10px ${step.accentColor}25`,
            transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
            transform: hovered ? "scale(1.1)" : "scale(1)",
          }}>
            <Icon size={18} color={step.accentColor} strokeWidth={1.5} />
          </div>
        </div>
      )}

      {/* Colonne droite */}
      {isDesktop && (
        <div style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}>
          {isRight ? (
            <StepCard step={step} hovered={hovered} setHovered={setHovered} alignRight={false} />
          ) : (
            <GiantNumber number={step.number} accentColor={step.accentColor} />
          )}
        </div>
      )}

      {/* Mobile : layout colonne unique */}
      {!isDesktop && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <GiantNumber number={step.number} accentColor={step.accentColor} smaller />
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: step.accentSoft,
              border: `1px solid ${step.accentColor}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <Icon size={20} color={step.accentColor} strokeWidth={1.5} />
            </div>
          </div>
          <StepCard step={step} hovered={hovered} setHovered={setHovered} alignRight={false} />
        </div>
      )}
    </motion.div>
  );
}

export default function SectionProcessus() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="processus"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(56px, 7vw, 88px)",
        paddingBottom: "clamp(56px, 7vw, 88px)",
        background: "#FAFAF8",
      }}
    >
      <style>{`
        @keyframes processBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -15px) scale(1.05); }
        }
        @keyframes processBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}</style>

      {/* Glow rose haut droite */}
      <div style={{
        position: "absolute",
        top: "15%",
        right: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212, 165, 165, 0.15) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "processBlob1 26s ease-in-out infinite",
      }} />

      {/* Glow bleu pétrole bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "15%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.1) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "processBlob2 30s ease-in-out infinite",
      }} />

      {/* Cercles dashed haut gauche */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "8%",
          left: "3%",
          width: "200px",
          height: "200px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#C9A96E" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#2C4457" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.6" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Header */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "900px",
        margin: "0 auto 56px",
        padding: "0 clamp(20px, 5vw, 32px)",
        textAlign: "center",
      }}>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}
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
            Processus
          </span>
          <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)" }} />
        </motion.div>

        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            color: "#0A0A0A",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          {"De l\u2019idée à la mise en ligne, en toute "}
          <span style={{
            fontStyle: "italic",
            color: "#2C4457",
            position: "relative",
            display: "inline-block",
          }}>
            transparence
            <svg
              style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "8px" }}
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
            >
              <path d="M 2 5 Q 25 2 50 5 T 100 5 T 150 5 T 198 5" stroke="#C9A96E" strokeWidth="2" fill="none" />
            </svg>
          </span>
          {"."}
        </motion.h2>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.2 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            color: "#3D3D3D",
            lineHeight: 1.6,
            maxWidth: "560px",
            margin: "24px auto 0",
          }}
        >
          Cinq étapes{" "}
          <span style={{ fontStyle: "italic", color: "#2C4457" }}>claires</span>
          , des points de validation à chaque moment clé. Pas de boîte noire, pas de mauvaise surprise.
        </motion.p>
      </div>

      {/* Timeline */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
      }}>
        {/* Ligne verticale centrale dorée */}
        {isDesktop && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "48px",
              bottom: "48px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "1px",
              background: "linear-gradient(180deg, transparent 0%, #C9A96E 15%, #D4A5A5 50%, #C9A96E 85%, transparent 100%)",
              opacity: 0.4,
              zIndex: 0,
            }}
          />
        )}

        {STEPS.map((step, index) => (
          <StepRow
            key={step.number}
            step={step}
            index={index}
            isDesktop={isDesktop}
            reduced={reduced}
            isLast={index === STEPS.length - 1}
          />
        ))}
      </div>

    </section>
  );
}
