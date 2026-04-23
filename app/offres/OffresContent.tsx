"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Zap, LayoutTemplate, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { PACKS } from "@/lib/data/packs";
import type { Pack } from "@/lib/data/packs";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PACK_ICONS: Record<string, LucideIcon> = {
  flash: Zap,
  vitrine: LayoutTemplate,
  "ia-tech": Cpu,
};

const SCENARIOS = [
  {
    question: "Vous venez de vous lancer et avez besoin d'une présence rapide ?",
    pack: "Pack Flash",
    description:
      "Un site one-page propre, livré en une semaine. Le bon format pour démarrer sans sur-investir.",
    href: "/offres/flash",
    accentColor: "#2C4457",
  },
  {
    question: "Vous avez une activité établie et voulez un site à votre image ?",
    pack: "Pack Vitrine",
    description:
      "Direction artistique personnalisée, 4 à 6 pages, animations précises. Le choix de la majorité des clients.",
    href: "/offres/vitrine",
    accentColor: "#C9A96E",
  },
  {
    question: "Vous voulez automatiser, qualifier ou encaisser en ligne ?",
    pack: "Pack IA Tech",
    description:
      "Tout le Vitrine plus une fonctionnalité intelligente qui transforme votre site en outil stratégique.",
    href: "/offres/ia-tech",
    accentColor: "#B08080",
  },
];

function PackCard({ pack, index }: { pack: Pack; index: number }) {
  const [hovered, setHovered] = useState(false);
  const shouldReduce = useReducedMotion();
  const Icon = PACK_ICONS[pack.slug] ?? Zap;

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: EASE_EXPO, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background: pack.highlight ? "rgba(201, 169, 110, 0.04)" : "#FFFFFF",
        border: `1px solid ${pack.highlight ? "rgba(201, 169, 110, 0.45)" : "#E8E6E1"}`,
        borderRadius: "16px",
        overflow: "hidden",
        transition: "box-shadow 400ms ease, transform 400ms ease",
        boxShadow: hovered
          ? "0 12px 48px rgba(10, 10, 10, 0.10)"
          : pack.highlight
          ? "0 4px 24px rgba(201, 169, 110, 0.12)"
          : "0 1px 4px rgba(10, 10, 10, 0.04)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
      }}
    >
      <div
        style={{
          height: "3px",
          background: pack.accentColor,
          opacity: hovered ? 1 : pack.highlight ? 0.8 : 0.5,
          transition: "opacity 300ms ease",
        }}
      />

      {pack.popularLabel && (
        <div
          style={{
            position: "absolute",
            top: "19px",
            right: "16px",
            background: pack.accentColor,
            color: "#FAFAF8",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "100px",
          }}
        >
          {pack.popularLabel}
        </div>
      )}

      <div style={{ padding: "28px 28px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: pack.accentSoft,
              flexShrink: 0,
            }}
          >
            <Icon size={18} strokeWidth={1.5} style={{ color: pack.accentColor }} />
          </div>
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: pack.accentColor,
                marginBottom: "1px",
              }}
            >
              {pack.slug === "ia-tech" ? "Pack IA Tech" : pack.name}
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#666666" }}>
              {pack.tagline}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "38px",
                fontWeight: 600,
                lineHeight: 1,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
              }}
            >
              {pack.price.toLocaleString("fr-FR")}€
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#666666",
                marginBottom: "2px",
              }}
            >
              HT
            </span>
          </div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "#888888",
              marginTop: "4px",
            }}
          >
            à partir de &nbsp;·&nbsp; {pack.durationDays}
          </p>
        </div>

        <div style={{ marginBottom: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {pack.keyFeatures.map((feature) => (
            <div key={feature} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
              <div
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: pack.accentColor,
                  marginTop: "7px",
                  flexShrink: 0,
                  opacity: 0.7,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  lineHeight: "1.5",
                  color: "#3D3D3D",
                }}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            height: "1px",
            background: "#E8E6E1",
            marginBottom: "20px",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Link
            href={`/offres/${pack.slug}`}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "11px 20px",
              borderRadius: "10px",
              background: pack.highlight ? pack.accentColor : pack.accentSoft,
              color: pack.highlight ? "#FAFAF8" : pack.accentColor,
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
              textDecoration: "none",
              transition: "opacity 200ms ease",
            }}
          >
            <span>Découvrir le {pack.slug === "ia-tech" ? "Pack IA Tech" : pack.name}</span>
            <ArrowRight size={14} strokeWidth={1.8} />
          </Link>
          <Link
            href={`/contact?pack=${pack.slug}`}
            style={{
              display: "block",
              textAlign: "center",
              padding: "10px 20px",
              borderRadius: "10px",
              border: "1px solid #E8E6E1",
              color: "#666666",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              textDecoration: "none",
              transition: "border-color 200ms ease, color 200ms ease",
            }}
          >
            Démarrer ce pack
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function ScenarioCard({
  scenario,
  index,
}: {
  scenario: (typeof SCENARIOS)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 20 }}
      whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO, delay: index * 0.09 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "28px",
        borderRadius: "14px",
        border: "1px solid #E8E6E1",
        background: "#FFFFFF",
        transition: "border-color 300ms ease",
        borderColor: hovered ? scenario.accentColor + "60" : "#E8E6E1",
        cursor: "default",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          lineHeight: "1.55",
          color: "#3D3D3D",
          marginBottom: "16px",
          fontStyle: "italic",
        }}
      >
        &ldquo;{scenario.question}&rdquo;
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
        <div
          style={{
            width: "3px",
            height: hovered ? "20px" : "16px",
            borderRadius: "2px",
            background: scenario.accentColor,
            transition: "height 300ms ease",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: scenario.accentColor,
            fontWeight: 600,
          }}
        >
          {scenario.pack}
        </span>
      </div>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "13px",
          lineHeight: "1.55",
          color: "#666666",
          marginBottom: "16px",
        }}
      >
        {scenario.description}
      </p>
      <Link
        href={scenario.href}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          fontFamily: "var(--font-body)",
          fontSize: "13px",
          color: scenario.accentColor,
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        <span>En savoir plus</span>
        <ArrowRight size={13} strokeWidth={2} />
      </Link>
    </motion.div>
  );
}

export default function OffresContent() {
  const shouldReduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <main style={{ background: "#FAFAF8", minHeight: "100vh" }}>
      <style>{`
        @keyframes draw-line {
          from { width: 0; }
          to { width: 100%; }
        }
      `}</style>

      {/* Glow décoratif */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          background: "rgba(201, 169, 110, 0.05)",
          filter: "blur(100px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: "120px",
          paddingBottom: "80px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
          zIndex: 1,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: isDesktop ? "80px" : "40px",
            alignItems: "center",
          }}
        >
          {/* Left col */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#888888",
                background: "#F0EDEA",
                borderRadius: "100px",
                padding: "4px 12px",
                marginBottom: "24px",
              }}
            >
              Nos offres
            </span>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(38px, 5vw, 60px)",
                fontWeight: 500,
                lineHeight: 1.1,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
                marginBottom: "24px",
              }}
            >
              Trois façons de{" "}
              <span
                style={{
                  fontStyle: "italic",
                  color: "#C9A96E",
                }}
              >
                créer votre site.
              </span>
            </h1>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                lineHeight: "1.65",
                color: "#3D3D3D",
                maxWidth: "460px",
                marginBottom: "36px",
              }}
            >
              Même niveau d&apos;exigence, des scopes adaptés. Que vous démarriez ou cherchiez à convertir davantage, Axiome a une offre calibrée pour vous.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <Link
                href="#packs"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "12px 24px",
                  borderRadius: "10px",
                  background: "#0A0A0A",
                  color: "#FAFAF8",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <span>Comparer les offres</span>
                <ArrowRight size={14} strokeWidth={1.8} />
              </Link>
              <Link
                href="/contact"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#666666",
                  textDecoration: "none",
                }}
              >
                Pas encore sûr ? Parlons-en
              </Link>
            </div>
          </motion.div>

          {/* Right col : stack éditorial */}
          {isDesktop && (
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0px",
                userSelect: "none",
              }}
              aria-hidden="true"
            >
              {[
                { name: "Pack Flash", price: "990€", color: "#2C4457", opacity: 0.18 },
                { name: "Pack Vitrine", price: "1 690€", color: "#C9A96E", opacity: 0.85 },
                { name: "Pack IA Tech", price: "2 890€", color: "#B08080", opacity: 0.22 },
              ].map((item, i) => (
                <div
                  key={item.name}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    paddingTop: i > 0 ? "16px" : "0",
                    paddingBottom: i < 2 ? "16px" : "0",
                    borderBottom: i < 2 ? "1px solid #E8E6E1" : "none",
                    opacity: item.opacity,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(28px, 3.5vw, 44px)",
                      fontWeight: 500,
                      fontStyle: "italic",
                      color: item.color,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "16px",
                      color: item.color,
                    }}
                  >
                    {item.price} HT
                  </span>
                </div>
              ))}
              <p
                style={{
                  marginTop: "16px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#BBBBBB",
                }}
              >
                Tarifs palier 1 · Avril 2026
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Pack cards */}
      <section
        id="packs"
        style={{
          position: "relative",
          paddingTop: "16px",
          paddingBottom: "100px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Section header */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            style={{ marginBottom: "48px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 500,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
                marginBottom: "8px",
              }}
            >
              Les trois packs
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "#666666",
              }}
            >
              Prix fixes, délais contractuels, code propriétaire. Pas de surprise.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "1fr 1fr 1fr" : "1fr",
              gap: "20px",
              alignItems: "stretch",
            }}
          >
            {PACKS.map((pack, i) => (
              <PackCard key={pack.slug} pack={pack} index={i} />
            ))}
          </div>

          {/* Note conditions */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            whileInView={shouldReduce ? {} : { opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.3 }}
            style={{
              marginTop: "32px",
              padding: "20px 24px",
              background: "#FFFFFF",
              border: "1px solid #E8E6E1",
              borderRadius: "12px",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Check size={15} strokeWidth={2} style={{ color: "#C9A96E", marginTop: "1px", flexShrink: 0 }} />
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                lineHeight: "1.55",
                color: "#3D3D3D",
              }}
            >
              Tous les packs incluent : acompte de 50% au démarrage, solde de 50% à la livraison. 2 cycles de révisions inclus. Propriété intellectuelle intégralement transmise. Sans abonnement obligatoire.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quelle offre pour vous */}
      <section
        style={{
          background: "#FFFFFF",
          paddingTop: "80px",
          paddingBottom: "80px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
          borderTop: "1px solid #E8E6E1",
          borderBottom: "1px solid #E8E6E1",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            style={{ marginBottom: "48px" }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#888888",
                background: "#F0EDEA",
                borderRadius: "100px",
                padding: "4px 12px",
                marginBottom: "16px",
              }}
            >
              Guide de choix
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(26px, 3vw, 38px)",
                fontWeight: 500,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
              }}
            >
              Laquelle vous correspond ?
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isDesktop ? "1fr 1fr 1fr" : "1fr",
              gap: "16px",
            }}
          >
            {SCENARIOS.map((scenario, i) => (
              <ScenarioCard key={scenario.pack} scenario={scenario} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section
        style={{
          background: "#FAFAF8",
          paddingTop: "80px",
          paddingBottom: "100px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ maxWidth: "560px", margin: "0 auto" }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              fontWeight: 500,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
            }}
          >
            Pas encore sûr de votre choix ?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              lineHeight: "1.65",
              color: "#3D3D3D",
              marginBottom: "32px",
            }}
          >
            Décrivez votre projet en deux lignes. Je vous confirme le pack adapté et vous envoie un devis sous 24h.
          </p>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              borderRadius: "10px",
              background: "#0A0A0A",
              color: "#FAFAF8",
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            <span>Me décrire mon projet</span>
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
          <p
            style={{
              marginTop: "16px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "#999999",
              letterSpacing: "0.04em",
            }}
          >
            Réponse sous 24h, du lundi au vendredi
          </p>
        </motion.div>
      </section>
    </main>
  );
}
