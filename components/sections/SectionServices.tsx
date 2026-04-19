"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight, Clock, Sparkles } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Pack {
  id: string;
  name: string;
  tagline: string;
  price: number;
  duration: string;
  highlight: boolean;
  badgeLabel?: string;
  features: string[];
  accentColor: string;
  accentBg: string;
  detailHref: string;
  contactHref: string;
}

const PACKS: Pack[] = [
  {
    id: "flash",
    name: "Pack Flash",
    tagline: "Indépendants et auto-entrepreneurs",
    price: 990,
    duration: "1 semaine",
    highlight: false,
    features: [
      "Site one-page responsive et rapide",
      "Design adapté à votre image",
      "Formulaire contact et SEO de base",
    ],
    accentColor: "#C58C6F",
    accentBg: "rgba(197, 140, 111, 0.08)",
    detailHref: "/offres/flash",
    contactHref: "/contact?pack=flash",
  },
  {
    id: "vitrine",
    name: "Pack Vitrine",
    tagline: "TPE, artisans et commerçants",
    price: 1690,
    duration: "2 semaines",
    highlight: true,
    badgeLabel: "Le plus populaire",
    features: [
      "Jusqu\u2019à 6 pages sur-mesure",
      "Direction artistique personnalisée",
      "SEO complet, Google Business Profile",
    ],
    accentColor: "#D4A5A5",
    accentBg: "rgba(212, 165, 165, 0.1)",
    detailHref: "/offres/vitrine",
    contactHref: "/contact?pack=vitrine",
  },
  {
    id: "ia-tech",
    name: "Pack IA Tech",
    tagline: "Professions libérales et startups",
    price: 2890,
    duration: "3 semaines",
    highlight: false,
    features: [
      "Tout le Pack Vitrine inclus",
      "Une fonctionnalité IA ou tech majeure",
      "Accompagnement stratégique approfondi",
    ],
    accentColor: "#9B6B52",
    accentBg: "rgba(155, 107, 82, 0.08)",
    detailHref: "/offres/ia-tech",
    contactHref: "/contact?pack=ia-tech",
  },
];

function PackCard({
  pack,
  index,
  reduced,
}: {
  pack: Pack;
  index: number;
  reduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const hasHover = useMediaQuery("(hover: hover)");

  const isElevated = pack.highlight && isDesktop;
  const showHover = hovered && hasHover;

  const pulseStyle =
    pack.highlight && !reduced
      ? { animation: "pulseAccent 3s ease-out infinite" }
      : {};

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        ease: EASE_EXPO,
        delay: reduced ? 0 : index * 0.1,
      }}
      style={{
        position: "relative",
        height: "100%",
        transform: isElevated ? "scale(1.03)" : undefined,
      }}
    >
      <div
        style={{
          position: "relative",
          background: "linear-gradient(165deg, #FFFFFF 0%, #FAF6EE 100%)",
          border: pack.highlight
            ? `2px solid ${showHover ? "#B08080" : pack.accentColor}`
            : `1px solid ${showHover ? pack.accentColor : "#E8E6E1"}`,
          borderRadius: "20px",
          padding: isDesktop ? "40px" : "32px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxSizing: "border-box",
          transform: showHover
            ? isElevated
              ? "translateY(-6px) scale(1.03)"
              : "translateY(-6px)"
            : isElevated
            ? "scale(1.03)"
            : "translateY(0)",
          boxShadow: showHover
            ? "0 4px 12px rgba(0,0,0,0.06), 0 20px 48px rgba(0,0,0,0.1)"
            : "0 1px 3px rgba(0,0,0,0.04), 0 4px 20px rgba(0,0,0,0.04)",
          transition:
            "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 400ms cubic-bezier(0.16, 1, 0.3, 1)",
          ...pulseStyle,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {pack.highlight && pack.badgeLabel && (
          <div
            style={{
              position: "absolute",
              top: "-14px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "linear-gradient(135deg, #D4A5A5, #C58C6F)",
              color: "#FFFFFF",
              padding: "6px 16px",
              borderRadius: "99px",
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(212, 165, 165, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Sparkles size={12} color="#FFFFFF" />
            {pack.badgeLabel}
          </div>
        )}

        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "14px",
            background: pack.accentBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "24px",
            flexShrink: 0,
          }}
        >
          {pack.id === "flash" && (
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={pack.accentColor}
              strokeWidth="1.5"
            >
              <path d="M13 2L4.09 12.97C3.71 13.43 3.72 14.09 4.09 14.55L10 22" />
            </svg>
          )}
          {pack.id === "vitrine" && (
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={pack.accentColor}
              strokeWidth="1.5"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          )}
          {pack.id === "ia-tech" && (
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke={pack.accentColor}
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v6m0 6v6" />
              <path d="M4.22 4.22l4.24 4.24m7.08 7.08l4.24 4.24" />
              <path d="M1 12h6m6 0h6" />
              <path d="M4.22 19.78l4.24-4.24m7.08-7.08l4.24-4.24" />
            </svg>
          )}
        </div>

        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: isDesktop ? "28px" : "24px",
            fontWeight: 400,
            color: "#0A0A0A",
          }}
        >
          {pack.name}
        </div>
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "#666666",
            marginTop: "4px",
            marginBottom: "32px",
          }}
        >
          {pack.tagline}
        </div>

        <div
          style={{
            position: "relative",
            padding: "20px 0",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "40px",
              height: "2px",
              background: `linear-gradient(90deg, ${pack.accentColor}, transparent)`,
              borderRadius: "2px",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#999999",
              display: "block",
              marginBottom: "8px",
            }}
          >
            À partir de
          </span>
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "64px",
                fontWeight: 400,
                color: "#0A0A0A",
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}
            >
              <AnimatedCounter value={pack.price} duration={1.5} />
              <span>€</span>
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: "#999999",
              }}
            >
              HT
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "10px",
            }}
          >
            <Clock size={13} color={pack.accentColor} />
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: "#666666",
              }}
            >
              Livré en {pack.duration}
            </span>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: "1px",
            background: "#E8E6E1",
            marginBottom: "24px",
          }}
        />

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {pack.features.map((feature, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: pack.accentBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "2px",
                }}
              >
                <Check size={12} color={pack.accentColor} strokeWidth={2.5} />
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

        <div style={{ marginTop: "auto", paddingTop: "32px" }}>
          <Link
            href={pack.contactHref}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "14px 20px",
              background: "linear-gradient(135deg, #0A0A0A 0%, #2C2C2C 100%)",
              color: "#FFFFFF",
              borderRadius: "10px",
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 500,
              textDecoration: "none",
              overflow: "hidden",
              boxShadow: ctaHovered
                ? "0 8px 24px rgba(0,0,0,0.15)"
                : "none",
              transition: "box-shadow 300ms ease-out",
            }}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
          >
            <span
              style={{
                position: "absolute",
                top: 0,
                left: ctaHovered && !reduced ? "100%" : "-100%",
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(120deg, transparent, rgba(255,255,255,0.2), transparent)",
                transition:
                  "left 800ms cubic-bezier(0.16, 1, 0.3, 1)",
                pointerEvents: "none",
              }}
            />
            <span>Choisir ce pack</span>
            <ArrowRight
              size={16}
              style={{
                transform:
                  ctaHovered && !reduced
                    ? "translateX(4px)"
                    : "translateX(0)",
                transition: "transform 300ms ease-out",
                flexShrink: 0,
              }}
            />
          </Link>
          <Link
            href={pack.detailHref}
            style={{
              display: "block",
              marginTop: "16px",
              textAlign: "center",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 500,
              color: linkHovered ? pack.accentColor : "#666666",
              textDecoration: "none",
              transition: "color 200ms ease-out",
            }}
            onMouseEnter={() => setLinkHovered(true)}
            onMouseLeave={() => setLinkHovered(false)}
          >
            En savoir plus &rarr;
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function SectionServices() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="packs"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
        background:
          "linear-gradient(180deg, #FAFAF8 0%, #F5F2EC 50%, #FAFAF8 100%)",
      }}
    >
      <style>{`
        @keyframes pulseAccent {
          0%, 100% { box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 20px rgba(0,0,0,0.04), 0 0 0 0 rgba(212, 165, 165, 0.4); }
          50% { box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 20px rgba(0,0,0,0.04), 0 0 0 12px rgba(212, 165, 165, 0); }
        }
      `}</style>

      {/* Glow terre cuite haut gauche */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "5%",
          left: "-10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(197, 140, 111, 0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Glow rose bas droite */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "10%",
          right: "-5%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212, 165, 165, 0.1) 0%, transparent 65%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Pattern de points */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(197, 140, 111, 0.1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.5,
          pointerEvents: "none",
          zIndex: 0,
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Arc décoratif SVG */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "8%",
          right: "8%",
          width: "160px",
          height: "160px",
          opacity: 0.4,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="#D4A5A5"
          strokeWidth="1"
          fill="none"
          strokeDasharray="2 4"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          stroke="#C58C6F"
          strokeWidth="0.5"
          fill="none"
        />
      </svg>

      {/* Header */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE_EXPO }}
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
          marginBottom: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "4px",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              width: "24px",
              height: "2px",
              background: "#D4A5A5",
              borderRadius: "2px",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: "16px",
              height: "2px",
              background: "#C58C6F",
              borderRadius: "2px",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: "8px",
              height: "2px",
              background: "#9B6B52",
              borderRadius: "2px",
              display: "inline-block",
            }}
          />
        </div>

        <div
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
            Offres
          </span>
          <div
            style={{ width: "32px", height: "1px", background: "#E8E6E1" }}
          />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
            margin: 0,
          }}
        >
          {"Trois packs, "}
          <span style={{ fontStyle: "italic" }}>{"zéro surprise"}</span>
          {"."}
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            lineHeight: 1.6,
            maxWidth: "640px",
            margin: "24px auto 0",
            color: "#3D3D3D",
          }}
        >
          {"Un tarif "}
          <span style={{ fontStyle: "italic", color: "#C58C6F" }}>clair</span>
          {", un délai "}
          <span style={{ fontStyle: "italic", color: "#D4A5A5" }}>tenu</span>
          {", un interlocuteur "}
          <span style={{ fontStyle: "italic", color: "#9B6B52" }}>unique</span>
          {". Choisissez le pack adapté à votre projet."}
        </p>
      </motion.div>

      {/* Grille des cards */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
          display: "grid",
          gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
          gap: "24px",
          alignItems: "stretch",
        }}
      >
        {PACKS.map((pack, i) => (
          <PackCard key={pack.id} pack={pack} index={i} reduced={reduced} />
        ))}
      </div>
    </section>
  );
}
