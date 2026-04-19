"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

const TITLE = "Un site qui vous ressemble, livré en 3 semaines et sans vous ruiner.";
const WORDS = TITLE.split(" ");
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const TITLE_END_DELAY = WORDS.length * 0.06;

function WordSpan({
  word,
  index,
  isLastWord,
  prefersReducedMotion,
}: {
  word: string;
  index: number;
  isLastWord: boolean;
  prefersReducedMotion: boolean | null;
}) {
  return (
    <motion.span
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: 0.6,
        ease: EASE_EXPO,
        delay: prefersReducedMotion ? 0 : index * 0.06,
      }}
      style={{ display: "inline-block" }}
    >
      {word}
      {!isLastWord ? "\u00A0" : ""}
    </motion.span>
  );
}

function CTAPrimary({ reduced }: { reduced: boolean | null }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="#packs"
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "14px 28px",
        backgroundColor: "#0A0A0A",
        color: "#FFFFFF",
        borderRadius: "8px",
        fontFamily: "var(--font-body)",
        fontSize: "16px",
        fontWeight: 500,
        textDecoration: "none",
        transition: "opacity 300ms ease-out",
        opacity: hovered ? 0.88 : 1,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: hovered && !reduced ? "100%" : "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
          transition: "left 600ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      <span>Voir les packs</span>
      <ArrowRight
        size={16}
        style={{
          transform: hovered && !reduced ? "translateX(4px)" : "translateX(0)",
          transition: "transform 300ms ease-out",
          flexShrink: 0,
        }}
      />
    </Link>
  );
}

function CTASecondary({ reduced }: { reduced: boolean | null }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="#contact"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "14px 28px",
        backgroundColor: hovered ? "#0A0A0A" : "transparent",
        color: hovered ? "#FFFFFF" : "#0A0A0A",
        border: "1px solid #0A0A0A",
        borderRadius: "8px",
        fontFamily: "var(--font-body)",
        fontSize: "16px",
        fontWeight: 500,
        textDecoration: "none",
        transition: "background-color 300ms ease-out, color 300ms ease-out",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Calendar
        size={16}
        style={{
          transform: hovered && !reduced ? "rotate(12deg)" : "rotate(0deg)",
          transition: "transform 300ms ease-out",
          flexShrink: 0,
        }}
      />
      <span>Réserver un appel</span>
    </Link>
  );
}

export default function SectionHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        paddingTop: "clamp(80px, 12vw, 128px)",
        paddingBottom: "clamp(80px, 12vw, 128px)",
      }}
    >
      <style>{`
        @keyframes meshShift1 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          33% { transform: translate(-15%, 10%) scale(1.1); }
          66% { transform: translate(10%, -12%) scale(0.95); }
        }
        @keyframes meshShift2 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          33% { transform: translate(12%, -15%) scale(0.9); }
          66% { transform: translate(-10%, 8%) scale(1.1); }
        }
        @keyframes meshShift3 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(-8%, -10%) scale(1.15); }
        }
        @keyframes meshShift4 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(10%, 12%) scale(0.9); }
        }
        @media (max-width: 768px) {
          #hero { min-height: 90vh; }
          .hero-local-grain { opacity: 0.05 !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "-10%",
            width: "70%",
            height: "70%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212, 165, 165, 0.35) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: prefersReducedMotion ? "none" : "meshShift1 20s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "10%",
            right: "-15%",
            width: "65%",
            height: "65%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(232, 220, 200, 0.45) 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: prefersReducedMotion ? "none" : "meshShift2 25s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "20%",
            width: "55%",
            height: "55%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(196, 180, 160, 0.3) 0%, transparent 70%)",
            filter: "blur(100px)",
            animation: prefersReducedMotion ? "none" : "meshShift3 18s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            width: "40%",
            height: "40%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(250, 240, 230, 0.6) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: prefersReducedMotion ? "none" : "meshShift4 22s ease-in-out infinite",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="hero-local-grain"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          mixBlendMode: "multiply",
          opacity: 0.08,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="hero-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            marginBottom: "32px",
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
            Studio web premium
          </span>
          <div
            style={{
              width: "32px",
              height: "1px",
              backgroundColor: "#E8E6E1",
            }}
          />
        </motion.div>

        <h1
          aria-label={TITLE}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(40px, 6vw, 72px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
            maxWidth: "760px",
            margin: "0 auto",
            textWrap: "balance",
          }}
        >
          {WORDS.map((word, i) => (
            <WordSpan
              key={i}
              word={word}
              index={i}
              isLastWord={i === WORDS.length - 1}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: EASE_EXPO,
            delay: prefersReducedMotion ? 0 : TITLE_END_DELAY + 0.1,
          }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(18px, 2vw, 20px)",
            fontWeight: 400,
            lineHeight: 1.6,
            color: "#3D3D3D",
            maxWidth: "600px",
            textAlign: "center",
            marginTop: "32px",
          }}
        >
          Pour les professionnels exigeants qui veulent un site distinctif sans
          subir les délais et les tarifs d{"\u2019"}une agence classique.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: EASE_EXPO,
            delay: prefersReducedMotion ? 0 : TITLE_END_DELAY + 0.3,
          }}
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "48px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <CTAPrimary reduced={prefersReducedMotion} />
          <CTASecondary reduced={prefersReducedMotion} />
        </motion.div>
      </div>
    </section>
  );
}
