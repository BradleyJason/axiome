"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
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
    detailHref: "/offres/ia-tech",
    contactHref: "/contact?pack=ia-tech",
  },
];

function PackCard({ pack, index, reduced }: { pack: Pack; index: number; reduced: boolean | null }) {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const hasHover = useMediaQuery("(hover: hover)");

  const isElevated = pack.highlight && isDesktop;
  const showHover = hovered && hasHover;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : index * 0.1 }}
      style={{ height: "100%" }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "#FFFFFF",
          border: pack.highlight
            ? `2px solid ${showHover ? "#B08080" : "#D4A5A5"}`
            : `1px solid ${showHover ? "#D4A5A5" : "#E8E6E1"}`,
          borderRadius: "16px",
          padding: isDesktop ? "40px" : "32px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          transform: isElevated
            ? showHover ? "scale(1.03) translateY(-4px)" : "scale(1.03)"
            : showHover ? "translateY(-4px)" : "none",
          boxShadow: showHover
            ? "0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.08)"
            : "none",
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {pack.highlight && pack.badgeLabel && (
          <div
            style={{
              position: "absolute",
              top: "-12px",
              left: "50%",
              transform: "translateX(-50%)",
              backgroundColor: "#0A0A0A",
              color: "#FFFFFF",
              padding: "6px 14px",
              borderRadius: "99px",
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            {pack.badgeLabel}
          </div>
        )}

        <div style={{ fontFamily: "var(--font-display)", fontSize: isDesktop ? "28px" : "24px", fontWeight: 400, color: "#0A0A0A" }}>
          {pack.name}
        </div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#666666", marginTop: "4px", marginBottom: "32px" }}>
          {pack.tagline}
        </div>

        <div style={{ marginBottom: "32px" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#999999", marginBottom: "8px" }}>
            À partir de
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "64px", fontWeight: 400, color: "#0A0A0A", letterSpacing: "-0.03em", lineHeight: 1 }}>
              <AnimatedCounter value={pack.price} duration={1.5} />
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: 400, color: "#0A0A0A" }}>€</span>
            <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "#666666" }}>HT</span>
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#666666", marginTop: "12px" }}>
            Livré en {pack.duration}
          </div>
        </div>

        <div style={{ width: "100%", height: "1px", backgroundColor: "#E8E6E1", marginBottom: "24px" }} />

        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
          {pack.features.map((feature, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <Check size={18} style={{ color: "#D4A5A5", flexShrink: 0, marginTop: "2px" }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "#3D3D3D", lineHeight: 1.5 }}>
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: "auto", paddingTop: "32px" }}>
          <Link
            href={pack.contactHref}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "14px 20px",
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
            Choisir ce pack
            <ArrowRight
              size={16}
              style={{
                transform: ctaHovered && !reduced ? "translateX(4px)" : "translateX(0)",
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
              color: linkHovered ? "#0A0A0A" : "#666666",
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
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section
      id="packs"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 32px)" }}>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 80px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#666666" }}>
              Offres
            </span>
            <div style={{ width: "32px", height: "1px", backgroundColor: "#E8E6E1" }} />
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
            Trois packs, zéro surprise.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "18px",
              color: "#3D3D3D",
              lineHeight: 1.6,
              maxWidth: "600px",
              margin: "24px auto 0",
            }}
          >
            Un tarif clair, un délai tenu, un interlocuteur unique. Choisissez le pack adapté à votre projet.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: isDesktop ? "32px" : "24px",
            alignItems: "stretch",
          }}
        >
          {PACKS.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
