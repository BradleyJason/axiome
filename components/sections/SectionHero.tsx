"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const TITLE = "Un site qui vous ressemble, livré en 3 semaines et sans vous ruiner.";
const WORDS = TITLE.split(" ");
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const TITLE_END_DELAY = WORDS.length * 0.06;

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
        @keyframes gradientDrift {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(-2%, 1%); }
          66% { transform: translate(1%, -1%); }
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
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(212, 165, 165, 0.08) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 70%, rgba(212, 165, 165, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.6) 0%, transparent 65%)
          `,
          animation: prefersReducedMotion
            ? "none"
            : "gradientDrift 45s ease-in-out infinite",
        }}
      />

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
            <motion.span
              key={i}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 16, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.6,
                ease: EASE_EXPO,
                delay: prefersReducedMotion ? 0 : i * 0.06,
              }}
              style={{ display: "inline-block" }}
            >
              {word}
              {i < WORDS.length - 1 ? "\u00A0" : ""}
            </motion.span>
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
          <Link
            href="#packs"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              backgroundColor: "#0A0A0A",
              color: "#FFFFFF",
              borderRadius: "8px",
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              fontWeight: 500,
              textDecoration: "none",
              transition: "opacity 300ms ease-out",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Voir les packs
          </Link>
          <Link
            href="#contact"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              backgroundColor: "transparent",
              color: "#0A0A0A",
              border: "1px solid #0A0A0A",
              borderRadius: "8px",
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              fontWeight: 500,
              textDecoration: "none",
              transition: "background-color 300ms ease-out, color 300ms ease-out",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0A0A0A";
              e.currentTarget.style.color = "#FFFFFF";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#0A0A0A";
            }}
          >
            Réserver un appel
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
