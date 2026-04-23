"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const REALISATIONS = [
  {
    slug: "s2sound",
    name: "S2Sound",
    category: "Studio musical",
    pack: "Pack Vitrine",
    description: "Site éditorial pour un studio d'enregistrement parisien. Direction artistique sombre, animations cinématiques, galerie audio intégrée.",
    result: "Demandes de réservation x3 en 2 mois",
    accent: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.08)",
    accentBorder: "rgba(201, 169, 110, 0.25)",
    bg: "linear-gradient(135deg, #1A1A1A 0%, #2C2420 100%)",
    textLight: true,
  },
  {
    slug: "artisans-digitaux",
    name: "Artisans Digitaux",
    category: "Artisanat",
    pack: "Pack Flash",
    description: "One-pager percutant pour un collectif d'artisans. Livré en 5 jours, converti 18% des visiteurs en leads qualifiés dès le premier mois.",
    result: "18% de conversion visiteur vers lead",
    accent: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.06)",
    accentBorder: "rgba(44, 68, 87, 0.2)",
    bg: "linear-gradient(135deg, #FAF6EE 0%, #EDE4D3 100%)",
    textLight: false,
  },
  {
    slug: "velia-sante",
    name: "Vélia Santé",
    category: "Kinésithérapie",
    pack: "Pack IA Tech",
    description: "Plateforme de prise de RDV pour un cabinet de kinésithérapie. Chatbot IA pour pré-qualification, agenda intégré, gestion automatisée.",
    result: "70% des RDV pris sans intervention humaine",
    accent: "#B08080",
    accentSoft: "rgba(176, 128, 128, 0.07)",
    accentBorder: "rgba(176, 128, 128, 0.25)",
    bg: "linear-gradient(135deg, #FDF8F8 0%, #F5EAEA 100%)",
    textLight: false,
  },
] as const;

interface CardProps {
  projet: typeof REALISATIONS[number];
  index: number;
  reduced: boolean | null;
}

function CardRealisation({ projet, index, reduced }: CardProps) {
  const textMuted = projet.textLight ? "rgba(250, 246, 238, 0.45)" : "#666666";
  const textMain = projet.textLight ? "#FAF6EE" : "#0A0A0A";

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: index * 0.1 }}
      style={{
        background: "#FFFFFF",
        border: "1px solid #E8E6E1",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 2px 8px rgba(44, 68, 87, 0.04), 0 8px 24px rgba(44, 68, 87, 0.04)",
      }}
    >
      <div style={{
        position: "relative",
        background: projet.bg,
        padding: "clamp(28px, 3.5vw, 40px) clamp(24px, 3vw, 32px)",
        minHeight: "160px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "20px",
      }}>
        <span style={{
          display: "inline-flex",
          alignSelf: "flex-start",
          padding: "4px 12px",
          background: projet.textLight ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
          border: `1px solid ${projet.accentBorder}`,
          borderRadius: "99px",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          textTransform: "uppercase" as const,
          letterSpacing: "0.12em",
          color: projet.accent,
        }}>
          {projet.pack}
        </span>

        <div>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            textTransform: "uppercase" as const,
            letterSpacing: "0.14em",
            color: textMuted,
            margin: "0 0 6px 0",
          }}>
            {projet.category}
          </p>
          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 3.2vw, 38px)",
            fontWeight: 400,
            fontStyle: "italic",
            color: textMain,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
          }}>
            {projet.name}
          </h3>
        </div>

        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: projet.accent,
            boxShadow: `0 0 16px ${projet.accent}80`,
          }}
        />
      </div>

      <div style={{
        padding: "clamp(20px, 2.5vw, 28px) clamp(24px, 3vw, 32px)",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        borderTop: `3px solid ${projet.accent}`,
      }}>
        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#3D3D3D",
          lineHeight: 1.65,
          margin: 0,
        }}>
          {projet.description}
        </p>

        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 14px",
          background: projet.accentSoft,
          border: `1px solid ${projet.accentBorder}`,
          borderRadius: "8px",
          alignSelf: "flex-start",
        }}>
          <span style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: projet.accent,
            flexShrink: 0,
          }} />
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: projet.accent,
            letterSpacing: "0.03em",
            fontWeight: 500,
          }}>
            {projet.result}
          </span>
        </div>

        <Link
          href={`/realisations/${projet.slug}`}
          style={{
            marginTop: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 500,
            color: projet.accent,
            textDecoration: "none",
            letterSpacing: "-0.01em",
            transition: "opacity 250ms ease-out",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.65"; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
        >
          Voir le projet
          <ExternalLink size={13} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function SectionRealisations() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(72px, 9vw, 112px)",
        background: "#FAF6EE",
      }}
    >
      <div style={{
        position: "absolute",
        top: "15%",
        right: "-6%",
        width: "480px",
        height: "480px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.08) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "-4%",
        width: "360px",
        height: "360px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.06) 0%, transparent 65%)",
        filter: "blur(70px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
      }}>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
          }}>
            <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase" as const,
              letterSpacing: "0.16em",
              color: "#2C4457",
              fontWeight: 500,
            }}>
              Réalisations
            </span>
          </div>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
          }}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4.6vw, 52px)",
              fontWeight: 400,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              margin: 0,
            }}>
              {"Ce que "}
              <span style={{ fontStyle: "italic", color: "#2C4457" }}>nous avons construit</span>
              {"."}
            </h2>

            <Link
              href="/realisations"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 500,
                color: "#2C4457",
                textDecoration: "none",
                letterSpacing: "-0.01em",
                flexShrink: 0,
                transition: "opacity 250ms ease-out",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.65"; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              Voir tout
              <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
          gap: "clamp(16px, 2vw, 24px)",
        }}>
          {REALISATIONS.map((projet, i) => (
            <CardRealisation key={projet.slug} projet={projet} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
