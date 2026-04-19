"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Step {
  number: string;
  title: string;
  description: string;
  duration: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Vous me décrivez votre projet",
    description:
      "Tout commence par un questionnaire détaillé. Vous partagez votre contexte, vos objectifs, vos références visuelles et vos contraintes. Plus vous êtes précis, plus le résultat sera juste.",
    duration: "30 minutes, côté client",
  },
  {
    number: "02",
    title: "Je vous propose une direction artistique",
    description:
      "Je reviens vers vous avec une proposition visuelle complète et argumentée : palette, typographie, références. Chaque choix est justifié par votre contexte.",
    duration: "2 à 3 jours",
  },
  {
    number: "03",
    title: "Nous validons ensemble la vision",
    description:
      "Un appel de trente minutes pour débattre, affiner, valider. Rien n'est figé avant cet échange. Vous êtes le décideur final.",
    duration: "30 minutes, ensemble",
  },
  {
    number: "04",
    title: "Je produis votre site, vous voyez les avancées",
    description:
      "Développement section par section avec des previews régulières. Vous suivez l'avancement en direct, vous pouvez ajuster avant qu'il ne soit trop tard.",
    duration: "1 à 3 semaines selon le pack",
  },
  {
    number: "05",
    title: "Livraison, formation, mise en ligne",
    description:
      "Tests complets, optimisations SEO, déploiement sur votre domaine. Je vous forme à la gestion simple de votre site et je reste disponible pour les retouches.",
    duration: "1 jour en fin de projet",
  },
];

function StepRow({
  step,
  index,
  reduced,
  isDesktop,
}: {
  step: Step;
  index: number;
  reduced: boolean | null;
  isDesktop: boolean;
}) {
  const [ctaHovered, setCtaHovered] = useState(false);
  const isEven = index % 2 === 0;
  const isLast = index === STEPS.length - 1;

  const numberBlock = (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE_EXPO, delay: reduced ? 0 : 0 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gridColumn: isDesktop ? (isEven ? 1 : 2) : undefined,
        gridRow: isDesktop ? 1 : undefined,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(120px, 18vw, 240px)",
          fontWeight: 400,
          fontStyle: isEven ? "italic" : "normal",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          background: "linear-gradient(180deg, #0A0A0A 0%, rgba(10,10,10,0.25) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          userSelect: "none",
        }}
        aria-hidden="true"
      >
        {step.number}
      </span>
    </motion.div>
  );

  const contentBlock = (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE_EXPO, delay: reduced ? 0 : 0.2 }}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        maxWidth: "500px",
        gridColumn: isDesktop ? (isEven ? 2 : 1) : undefined,
        gridRow: isDesktop ? 1 : undefined,
        margin: isDesktop ? undefined : "0 auto",
        width: "100%",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#D4A5A5",
          marginBottom: "16px",
        }}
      >
        {`Étape ${step.number}`}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 400,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          color: "#0A0A0A",
          margin: 0,
          marginBottom: "20px",
        }}
      >
        {step.title}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "17px",
          lineHeight: 1.7,
          color: "#3D3D3D",
          margin: 0,
          marginBottom: "24px",
        }}
      >
        {step.description}
      </p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          paddingTop: "16px",
          borderTop: "1px solid #E8E6E1",
        }}
      >
        <Clock size={14} style={{ color: "#666666", flexShrink: 0 }} />
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            fontStyle: "italic",
            color: "#666666",
          }}
        >
          {step.duration}
        </span>
      </div>

      {isLast && (
        <Link
          href="/contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "24px",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            fontWeight: 500,
            color: "#0A0A0A",
            textDecoration: "underline",
            opacity: ctaHovered ? 0.7 : 1,
            transition: "opacity 200ms ease-out",
          }}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
        >
          {"Démarrer votre projet"}
          <ArrowRight size={14} style={{ flexShrink: 0 }} />
        </Link>
      )}
    </motion.div>
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
        gap: isDesktop ? "48px" : "32px",
        alignItems: "center",
        minHeight: isDesktop ? "400px" : "320px",
        marginBottom: isDesktop ? "64px" : "40px",
      }}
    >
      {isDesktop ? (
        <>
          {numberBlock}
          {contentBlock}
        </>
      ) : (
        <>
          {numberBlock}
          {contentBlock}
        </>
      )}
    </div>
  );
}

export default function SectionProcessus() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="processus"
      style={{
        position: "relative",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
          textAlign: "center",
          marginBottom: isDesktop ? "120px" : "80px",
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
            marginBottom: "24px",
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
            Processus
          </span>
          <div style={{ width: "32px", height: "1px", backgroundColor: "#E8E6E1" }} />
        </motion.div>

        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : 0.1 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
            margin: "0 auto",
            maxWidth: "800px",
          }}
        >
          {"De l\u2019idée à la mise en ligne, en toute "}
          <span style={{ fontStyle: "italic" }}>transparence.</span>
        </motion.h2>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : 0.2 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            color: "#3D3D3D",
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: "24px auto 0",
            textAlign: "center",
          }}
        >
          Cinq étapes claires, des points de validation à chaque moment clé.
          Pas de boîte noire, pas de mauvaise surprise.
        </motion.p>
      </div>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 64px)",
        }}
      >
        {STEPS.map((step, i) => (
          <div key={step.number}>
            <StepRow
              step={step}
              index={i}
              reduced={reduced}
              isDesktop={isDesktop}
            />
            {i < STEPS.length - 1 && isDesktop && (
              <div
                aria-hidden="true"
                style={{
                  width: "1px",
                  height: "48px",
                  backgroundColor: "#E8E6E1",
                  margin: "0 auto",
                  marginBottom: "0",
                }}
              />
            )}
          </div>
        ))}

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{
            maxWidth: "720px",
            margin: "80px auto 0",
            padding: "32px",
            borderLeft: "2px solid #D4A5A5",
            background: "rgba(212, 165, 165, 0.04)",
            borderRadius: "0 8px 8px 0",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              lineHeight: 1.7,
              color: "#3D3D3D",
              margin: 0,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#D4A5A5",
                display: "block",
                marginBottom: "8px",
              }}
            >
              Bon à savoir
            </span>
            Le délai de livraison annoncé pour chaque pack (1, 2 ou 3 semaines)
            correspond à la phase de production, qui démarre à la validation de
            la direction artistique. Le brief initial et la phase de cadrage
            représentent quelques jours supplémentaires, variables selon votre
            disponibilité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
