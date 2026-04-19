"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Formula {
  id: string;
  number: string;
  name: string;
  price: number;
  tagline: string;
  features: string[];
  highlight: boolean;
}

const FORMULAS: Formula[] = [
  {
    id: "essentiel",
    number: "01",
    name: "Essentiel",
    price: 49,
    tagline: "Pour garder votre site en bonne santé.",
    features: [
      "Hébergement, sécurité et monitoring",
      "Mises à jour mensuelles",
      "30 minutes de modifications par mois",
    ],
    highlight: false,
  },
  {
    id: "premium",
    number: "02",
    name: "Premium",
    price: 129,
    tagline: "Pour faire évoluer votre site avec exigence.",
    features: [
      "Tout l'Essentiel inclus",
      "2 heures de modifications par mois",
      "Appel trimestriel + suggestions stratégiques",
    ],
    highlight: true,
  },
];

function FormulaCard({
  formula,
  index,
  reduced,
}: {
  formula: Formula;
  index: number;
  reduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const hasHover = useMediaQuery("(hover: hover)");

  const showHover = hovered && hasHover;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : index * 0.15 }}
      style={{ height: "100%" }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "#FFFFFF",
          border: formula.highlight
            ? `1px solid ${showHover ? "#B08080" : "#D4A5A5"}`
            : `1px solid ${showHover ? "#D4A5A5" : "#E8E6E1"}`,
          borderRadius: "16px",
          padding: isDesktop ? "48px" : "32px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: "480px",
          transform: showHover ? "translateY(-4px)" : "none",
          boxShadow: showHover
            ? "0 2px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06)"
            : "none",
          transition:
            "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "40px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "13px",
                color: "#D4A5A5",
                letterSpacing: "0.12em",
              }}
            >
              {formula.number}
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "36px",
                fontWeight: 400,
                color: "#0A0A0A",
                lineHeight: 1,
                marginTop: "8px",
              }}
            >
              {formula.name}
            </div>
            <div
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontStyle: "italic",
                color: "#666666",
                marginTop: "8px",
              }}
            >
              {formula.tagline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              textAlign: "right",
              flexShrink: 0,
              marginLeft: "16px",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "#999999",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "4px",
              }}
            >
              /mois
            </div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "48px",
                fontWeight: 400,
                color: "#0A0A0A",
                lineHeight: 1,
                display: "flex",
                alignItems: "baseline",
                gap: "2px",
              }}
            >
              <AnimatedCounter value={formula.price} duration={1.5} />
              <span>€</span>
            </div>
            <div
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "12px",
                color: "#999999",
                marginTop: "4px",
              }}
            >
              HT
            </div>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#E8E6E1",
            marginTop: "8px",
            marginBottom: "32px",
          }}
        />

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {formula.features.map((feature, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(212, 165, 165, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "1px",
                }}
              >
                <Check size={12} style={{ color: "#B08080" }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "#3D3D3D",
                  lineHeight: 1.5,
                }}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "auto", paddingTop: "40px" }}>
          {formula.highlight ? (
            <Link
              href={`/maintenance#${formula.id}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: "100%",
                padding: "14px 24px",
                backgroundColor: "#0A0A0A",
                color: "#FFFFFF",
                borderRadius: "8px",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                textDecoration: "none",
                opacity: ctaHovered ? 0.9 : 1,
                transition: "opacity 200ms ease-out",
              }}
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
            >
              Choisir Premium
              <ArrowRight
                size={16}
                style={{
                  transform: ctaHovered && !reduced ? "translateX(4px)" : "translateX(0)",
                  transition: "transform 300ms ease-out",
                  flexShrink: 0,
                }}
              />
            </Link>
          ) : (
            <Link
              href={`/maintenance#${formula.id}`}
              style={{
                display: "block",
                width: "100%",
                padding: "14px 24px",
                backgroundColor: ctaHovered ? "#0A0A0A" : "transparent",
                color: ctaHovered ? "#FFFFFF" : "#0A0A0A",
                border: "1px solid #0A0A0A",
                borderRadius: "8px",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                textDecoration: "none",
                textAlign: "center",
                transition:
                  "background-color 300ms ease-out, color 300ms ease-out",
              }}
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
            >
              {"Choisir l\u2019Essentiel"}
            </Link>
          )}

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              color: "#999999",
              textAlign: "center",
              marginTop: "16px",
              marginBottom: 0,
            }}
          >
            Sans engagement, résiliable par email
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SectionReassurance() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="maintenance"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: "48px",
            marginBottom: "96px",
          }}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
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
                Maintenance
              </span>
              <div
                style={{
                  width: "32px",
                  height: "1px",
                  backgroundColor: "#E8E6E1",
                }}
              />
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4.5vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#0A0A0A",
                margin: 0,
              }}
            >
              Prendre{" "}
              <span style={{ fontStyle: "italic" }}>soin</span>
              {" "}de votre site, chaque mois.
            </h2>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                color: "#3D3D3D",
                lineHeight: 1.6,
                maxWidth: "480px",
                marginTop: "24px",
                marginBottom: 0,
              }}
            >
              Votre site est en ligne ? Parfait. Mais il doit évoluer, rester
              sécurisé, s'adapter à vos besoins. La Maintenance Sérénité
              s'occupe de tout.
            </p>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : 0.15 }}
            style={{
              alignSelf: "center",
              paddingLeft: isDesktop ? "32px" : "0",
              borderLeft: isDesktop ? "1px solid #E8E6E1" : "none",
              paddingTop: isDesktop ? "0" : "32px",
              borderTop: isDesktop ? "none" : "1px solid #E8E6E1",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "1px",
                backgroundColor: "#D4A5A5",
                marginBottom: "16px",
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "20px",
                lineHeight: 1.5,
                color: "#3D3D3D",
                marginTop: 0,
                marginBottom: "16px",
              }}
            >
              {
                "Un site, c\u2019est comme un local commercial. Il a besoin d\u2019entretien régulier pour continuer à performer."
              }
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#666666",
                letterSpacing: "0.02em",
                margin: 0,
              }}
            >
              {"Jason, fondateur d\u2019Axiome"}
            </p>
          </motion.div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "5fr 7fr" : "1fr",
            gap: "32px",
            alignItems: "stretch",
          }}
        >
          {FORMULAS.map((formula, i) => (
            <FormulaCard
              key={formula.id}
              formula={formula}
              index={i}
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
