"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Clock, Sparkles, Zap, LayoutTemplate, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PACKS = [
  {
    id: "flash",
    icon: Zap as LucideIcon,
    name: "Pack Flash",
    tagline: "Indépendants et auto-entrepreneurs",
    price: 990,
    duration: "1 semaine",
    highlight: false,
    badgeLabel: undefined as string | undefined,
    features: [
      "Site one-page responsive et rapide",
      "Design adapté à votre image",
      "Formulaire contact et SEO de base",
    ],
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
    detailHref: "/offres/flash",
    contactHref: "/contact?pack=flash",
  },
  {
    id: "vitrine",
    icon: LayoutTemplate as LucideIcon,
    name: "Pack Vitrine",
    tagline: "TPE, artisans et commerçants",
    price: 1690,
    duration: "2 semaines",
    highlight: true,
    badgeLabel: "Le plus populaire" as string | undefined,
    features: [
      "Jusqu'à 6 pages sur-mesure",
      "Direction artistique personnalisée",
      "SEO complet, Google Business Profile",
    ],
    accentColor: "#D4A5A5",
    accentSoft: "rgba(212, 165, 165, 0.1)",
    detailHref: "/offres/vitrine",
    contactHref: "/contact?pack=vitrine",
  },
  {
    id: "ia-tech",
    icon: Cpu as LucideIcon,
    name: "Pack IA Tech",
    tagline: "Professions libérales et startups",
    price: 2890,
    duration: "3 semaines",
    highlight: false,
    badgeLabel: undefined as string | undefined,
    features: [
      "Tout le Pack Vitrine inclus",
      "Une fonctionnalité IA ou tech majeure",
      "Accompagnement stratégique approfondi",
    ],
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
    detailHref: "/offres/ia-tech",
    contactHref: "/contact?pack=ia-tech",
  },
];

function PackCard({ pack, index, reduced, isDesktop }: {
  pack: typeof PACKS[number];
  index: number;
  reduced: boolean | null;
  isDesktop: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: index * 0.1 }}
      style={{
        position: "relative",
        transform: pack.highlight && isDesktop ? "scale(1.03)" : "scale(1)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {pack.highlight && pack.badgeLabel && (
          <div style={{
            position: "absolute",
            top: "-14px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 16px",
            background: "linear-gradient(135deg, #D4A5A5, #B08080)",
            color: "#FFFFFF",
            borderRadius: "99px",
            fontFamily: "var(--font-body)",
            fontSize: "11px",
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            boxShadow: "0 4px 12px rgba(212, 165, 165, 0.4)",
            zIndex: 3,
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}>
            <Sparkles size={12} />
            {pack.badgeLabel}
          </div>
        )}

        <div style={{
          flex: 1,
          position: "relative",
          padding: "48px 32px 32px 32px",
          background: hovered
            ? `linear-gradient(180deg, #FFFFFF 0%, ${pack.accentSoft} 100%)`
            : "#FFFFFF",
          border: pack.highlight ? `2px solid ${pack.accentColor}` : "1px solid #E8E6E1",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          transition: "background 500ms ease-out, box-shadow 400ms ease-out, border-color 300ms ease-out",
          boxShadow: hovered
            ? "0 4px 12px rgba(44, 68, 87, 0.06), 0 20px 48px rgba(44, 68, 87, 0.12)"
            : "0 1px 3px rgba(44, 68, 87, 0.04), 0 4px 20px rgba(44, 68, 87, 0.04)",
          borderColor: hovered ? pack.accentColor : (pack.highlight ? pack.accentColor : "#E8E6E1"),
          overflow: "hidden",
        }}>
          {/* Liseré doré qui se dessine au hover */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "2px",
              width: hovered ? "100%" : "0%",
              background: "linear-gradient(90deg, transparent, #C9A96E 50%, transparent)",
              transition: "width 600ms cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          {/* Indicateur doré haut droite */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(-8px)",
              transition: "opacity 400ms ease-out, transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
            }}
          >
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C9A96E", boxShadow: "0 0 8px rgba(201, 169, 110, 0.5)" }} />
            <span style={{ width: "12px", height: "1px", background: "linear-gradient(90deg, #C9A96E, transparent)" }} />
          </span>

          {(() => {
            const Icon = pack.icon;
            return (
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: pack.accentSoft,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
                border: `1px solid ${pack.accentColor}20`,
              }}>
                <Icon size={22} color={pack.accentColor} strokeWidth={1.5} />
              </div>
            );
          })()}

          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            fontWeight: 400,
            color: "#0A0A0A",
            margin: "0 0 4px 0",
            letterSpacing: "-0.01em",
          }}>
            {pack.name}
          </h3>

          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "#666666",
            margin: "0 0 28px 0",
            minHeight: "42px",
            lineHeight: 1.5,
          }}>
            {pack.tagline}
          </p>

          <div style={{ position: "relative", padding: "20px 0", marginBottom: "24px", borderBottom: "1px solid #E8E6E1" }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "40px",
              height: "2px",
              background: `linear-gradient(90deg, ${pack.accentColor}, transparent)`,
              borderRadius: "2px",
            }} />

            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#999999",
              display: "block",
              marginBottom: "8px",
            }}>
              A partir de
            </span>

            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span style={{
                fontFamily: "var(--font-display)",
                fontSize: "56px",
                fontWeight: 400,
                color: "#0A0A0A",
                lineHeight: 1,
                letterSpacing: "-0.03em",
              }}>
                <AnimatedCounter value={pack.price} duration={1.5} />€
              </span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#999999" }}>
                HT
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "12px" }}>
              <Clock size={13} color={pack.accentColor} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#666666" }}>
                Livré en {pack.duration}
              </span>
            </div>
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", minHeight: "168px" }}>
            {pack.features.map((feature, i) => (
              <li key={i} style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "14px",
                transform: hovered ? "translateX(4px)" : "translateX(0)",
                transition: `transform 400ms cubic-bezier(0.16, 1, 0.3, 1) ${i * 50}ms`,
              }}>
                <div style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: pack.accentSoft,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "2px",
                }}>
                  <Check size={12} color={pack.accentColor} strokeWidth={2.5} />
                </div>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "#3D3D3D", lineHeight: 1.5 }}>
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          <div style={{ flexGrow: 1 }} />

          <Link
            href={pack.contactHref}
            style={{
              position: "relative",
              overflow: "hidden",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "14px 20px",
              background: hovered
                ? (pack.highlight
                  ? `linear-gradient(135deg, ${pack.accentColor} 0%, #B08080 50%, ${pack.accentColor} 100%)`
                  : "linear-gradient(135deg, #2C4457 0%, #425D72 50%, #2C4457 100%)")
                : (pack.highlight
                  ? `linear-gradient(135deg, ${pack.accentColor}, #B08080)`
                  : "linear-gradient(135deg, #0A0A0A 0%, #2C4457 100%)"),
              color: "#FFFFFF",
              borderRadius: "10px",
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 500,
              textDecoration: "none",
              transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
              transform: hovered ? "translateY(-2px)" : "translateY(0)",
              boxShadow: hovered ? "0 8px 24px rgba(44, 68, 87, 0.2)" : "0 2px 8px rgba(44, 68, 87, 0.1)",
              letterSpacing: "-0.01em",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: hovered ? "100%" : "-100%",
                width: "100%",
                height: "100%",
                background: "linear-gradient(120deg, transparent, rgba(255,255,255,0.25), transparent)",
                transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
                pointerEvents: "none",
              }}
            />
            <span style={{ position: "relative", zIndex: 1 }}>Choisir ce pack</span>
            <ArrowRight
              size={16}
              style={{
                position: "relative",
                zIndex: 1,
                transform: hovered ? "translateX(4px)" : "translateX(0)",
                transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </Link>

          <Link
            href={pack.detailHref}
            style={{
              display: "block",
              textAlign: "center",
              marginTop: "16px",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 500,
              color: "#666666",
              textDecoration: "none",
              transition: "color 200ms ease-out",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = pack.accentColor; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#666666"; }}
          >
            En savoir plus →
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
        paddingTop: "clamp(32px, 4vw, 60px)",
        paddingBottom: "clamp(96px, 12vw, 140px)",
        background: "#FAFAF8",
      }}
    >
      {/* Pattern points bleu pétrole haut gauche */}
      <div style={{
        position: "absolute",
        top: "6%",
        left: "3%",
        width: "180px",
        height: "180px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.3) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.5,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at top left, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at top left, black 30%, transparent 80%)",
      }} />

      {/* Glow rose haut droite */}
      <div style={{
        position: "absolute",
        top: "-5%",
        right: "-8%",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212, 165, 165, 0.2) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Glow or bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.15) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Glow bleu pétrole bas droite */}
      <div style={{
        position: "absolute",
        bottom: "5%",
        right: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.12) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Arc décoratif haut droite */}
      <svg
        viewBox="0 0 400 400"
        style={{
          position: "absolute",
          top: "5%",
          right: "4%",
          width: "280px",
          height: "280px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="200" cy="200" r="180" stroke="#2C4457" strokeWidth="0.6" fill="none" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="140" stroke="#D4A5A5" strokeWidth="0.8" fill="none" />
        <circle cx="200" cy="200" r="100" stroke="#C9A96E" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Header de section */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "900px",
        margin: "0 auto 80px",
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
            Offres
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
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            color: "#0A0A0A",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Trois packs,{" "}
          <span style={{ fontStyle: "italic", color: "#2C4457", position: "relative", display: "inline-block" }}>
            zéro surprise
            <svg
              style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "8px" }}
              viewBox="0 0 200 10"
              preserveAspectRatio="none"
            >
              <path d="M 2 5 Q 25 2 50 5 T 100 5 T 150 5 T 198 5" stroke="#C9A96E" strokeWidth="2" fill="none" />
            </svg>
          </span>.
        </motion.h2>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.2 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            color: "#3D3D3D",
            lineHeight: 1.6,
            maxWidth: "640px",
            margin: "24px auto 0",
          }}
        >
          Un tarif{" "}
          <span style={{ fontStyle: "italic", color: "#2C4457" }}>clair</span>, un délai{" "}
          <span style={{ fontStyle: "italic", color: "#B08080" }}>tenu</span>, un interlocuteur{" "}
          <span style={{ fontStyle: "italic", color: "#C9A96E" }}>unique</span>. Choisissez le pack adapté à votre projet.
        </motion.p>
      </div>

      {/* Grille des 3 cards */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
        gap: "24px",
        alignItems: "stretch",
      }}>
        {PACKS.map((pack, index) => (
          <PackCard key={pack.id} pack={pack} index={index} reduced={reduced} isDesktop={isDesktop} />
        ))}
      </div>
    </section>
  );
}
