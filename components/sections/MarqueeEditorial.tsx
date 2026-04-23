"use client";

import { useReducedMotion } from "framer-motion";

const WORDS = [
  "SUR-MESURE",
  "PARIS",
  "TRANSPARENT",
  "PREMIUM",
  "LIVRÉ RAPIDE",
  "HUMAIN",
  "ARTISANAL",
  "ÉDITORIAL",
];

export default function MarqueeEditorial() {
  const reduced = useReducedMotion();
  const duplicatedWords = [...WORDS, ...WORDS];

  return (
    <section
      aria-hidden="true"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "clamp(40px, 5vw, 64px) 0",
        background: "linear-gradient(180deg, #FAFAF8 0%, #FAF6EE 100%)",
        borderTop: "1px solid rgba(232, 230, 225, 0.6)",
        borderBottom: "1px solid rgba(232, 230, 225, 0.6)",
        maskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div
        style={{
          display: "flex",
          gap: "48px",
          whiteSpace: "nowrap",
          animation: reduced ? "none" : "marqueeScroll 40s linear infinite",
          width: "fit-content",
        }}
      >
        {duplicatedWords.map((word, i) => (
          <div
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "48px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 48px)",
                fontStyle: "italic",
                fontWeight: 400,
                color: i % 3 === 0 ? "#2C4457" : i % 3 === 1 ? "#0A0A0A" : "#C9A96E",
                letterSpacing: "-0.02em",
              }}
            >
              {word}
            </span>
            <span
              style={{
                display: "inline-block",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#C9A96E",
                opacity: 0.6,
                flexShrink: 0,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
