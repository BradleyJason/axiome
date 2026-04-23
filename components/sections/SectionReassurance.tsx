"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Check, Shield, Sparkles, ArrowRight, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PLANS = [
  {
    id: "essentiel",
    name: "Essentiel",
    tagline: "Pour garder votre site en bonne santé.",
    price: 49,
    highlight: false,
    badgeLabel: undefined as string | undefined,
    icon: Shield as LucideIcon,
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
    features: [
      "Hébergement, sécurité et monitoring",
      "Mises à jour mensuelles",
      "30 minutes de modifications par mois",
    ],
    footerLabel: "Uptime 99.9% garanti",
    href: "/maintenance#essentiel",
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Pour faire évoluer votre site avec exigence.",
    price: 129,
    highlight: true,
    badgeLabel: "Recommandé" as string | undefined,
    icon: Sparkles as LucideIcon,
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.1)",
    features: [
      "Tout l'Essentiel inclus",
      "2 heures de modifications par mois",
      "Appel trimestriel + suggestions stratégiques",
    ],
    footerLabel: "Accompagnement stratégique",
    href: "/maintenance#premium",
  },
];

function PlanCard({
  plan,
  index,
  reduced,
}: {
  plan: typeof PLANS[number];
  index: number;
  reduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = plan.icon;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay: index * 0.12 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Badge "Recommandé" au niveau du wrapper, hors overflow hidden */}
      {plan.highlight && plan.badgeLabel && (
        <div style={{
          position: "absolute",
          top: "-13px",
          left: "24px",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 14px",
          background: "linear-gradient(135deg, #C9A96E, #E8D7B0)",
          color: "#2C4457",
          borderRadius: "99px",
          fontFamily: "var(--font-body)",
          fontSize: "10px",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          boxShadow: "0 4px 12px rgba(201, 169, 110, 0.35)",
          zIndex: 3,
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}>
          <Sparkles size={10} />
          {plan.badgeLabel}
        </div>
      )}

      {/* Card avec overflow hidden (contient le liseré et les gradients) */}
      <div
        style={{
          position: "relative",
          padding: "32px",
          paddingTop: plan.highlight ? "44px" : "32px",
          flex: 1,
          background: hovered
            ? (plan.highlight
              ? "linear-gradient(180deg, #FFFFFF 0%, rgba(201, 169, 110, 0.08) 100%)"
              : `linear-gradient(180deg, #FFFFFF 0%, ${plan.accentSoft} 100%)`)
            : (plan.highlight
              ? "linear-gradient(180deg, #FFFFFF 0%, rgba(201, 169, 110, 0.04) 100%)"
              : "#FFFFFF"),
          border: `${hovered && plan.highlight ? "2.5px" : plan.highlight ? "2px" : "1px"} solid ${hovered ? plan.accentColor : plan.highlight ? plan.accentColor : "#E8E6E1"}`,
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          transition: "background 500ms ease-out, box-shadow 400ms ease-out, border 300ms ease-out",
          boxShadow: hovered
            ? "0 4px 12px rgba(44, 68, 87, 0.06), 0 20px 48px rgba(44, 68, 87, 0.1)"
            : "0 1px 3px rgba(44, 68, 87, 0.04), 0 4px 16px rgba(44, 68, 87, 0.04)",
          overflow: "hidden",
          cursor: "default",
        }}
      >
      {/* Liseré doré en haut au hover */}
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

      {/* Header : icône + nom + prix */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        marginBottom: "8px",
        gap: "16px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            background: plan.accentSoft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `1px solid ${plan.accentColor}20`,
            flexShrink: 0,
            transform: hovered
              ? (plan.id === "premium" ? "scale(1.08) rotate(8deg)" : "rotate(5deg)")
              : "scale(1) rotate(0deg)",
            transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            <Icon size={22} color={plan.accentColor} strokeWidth={1.5} />
          </div>

          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "26px",
            fontWeight: 400,
            color: "#0A0A0A",
            margin: 0,
            letterSpacing: "-0.01em",
          }}>
            {plan.name}
          </h3>
        </div>

        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "4px", justifyContent: "flex-end" }}>
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "36px",
              fontWeight: 400,
              color: "#0A0A0A",
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}>
              {plan.price}€
            </span>
          </div>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "#999999",
            display: "block",
            marginTop: "4px",
          }}>
            /mois HT
          </span>
        </div>
      </div>

      {/* Tagline */}
      <p style={{
        fontFamily: "var(--font-display)",
        fontSize: "15px",
        fontStyle: "italic",
        color: "#666666",
        margin: "0 0 24px 0",
      }}>
        {plan.tagline}
      </p>

      {/* Séparateur */}
      <div style={{ width: "100%", height: "1px", background: "#E8E6E1", marginBottom: "20px" }} />

      {/* Features */}
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", flexGrow: 1 }}>
        {plan.features.map((feature, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              marginBottom: "12px",
              transform: hovered ? "translateX(3px)" : "translateX(0)",
              transition: `transform 400ms cubic-bezier(0.16, 1, 0.3, 1) ${i * 40}ms`,
            }}
          >
            <div style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: plan.accentSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: "2px",
            }}>
              <Check size={11} color={plan.accentColor} strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#3D3D3D", lineHeight: 1.5 }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* Footer avec indicateur + CTA */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: "16px",
        borderTop: "1px solid #E8E6E1",
        gap: "16px",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          transform: hovered ? "translateX(3px)" : "translateX(0)",
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <TrendingUp
            size={12}
            color={plan.accentColor}
            strokeWidth={2}
            style={{
              transform: hovered ? "translateY(-2px)" : "translateY(0)",
              transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: hovered ? plan.accentColor : "#666666",
            fontWeight: hovered ? 600 : 500,
            transition: "color 400ms ease-out, font-weight 400ms ease-out",
          }}>
            {plan.footerLabel}
          </span>
        </div>

        <Link
          href={plan.href}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 500,
            color: plan.accentColor,
            textDecoration: "none",
          }}
        >
          Découvrir
          <ArrowRight
            size={14}
            style={{
              transform: hovered ? "translateX(4px)" : "translateX(0)",
              transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </Link>
      </div>
      </div>
    </motion.div>
  );
}

export default function SectionReassurance() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="maintenance"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(80px, 10vw, 120px)",
        paddingBottom: "clamp(96px, 12vw, 140px)",
        background: "#FAF6EE",
      }}
    >
      <style>{`
        @keyframes maintenanceBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.05); }
        }
        @keyframes maintenanceBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-25px, 15px) scale(0.95); }
        }
      `}</style>

      {/* Glow bleu pétrole haut gauche */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "-5%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.12) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "maintenanceBlob1 24s ease-in-out infinite",
      }} />

      {/* Glow or bas droite */}
      <div style={{
        position: "absolute",
        bottom: "10%",
        right: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.15) 0%, transparent 65%)",
        filter: "blur(80px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "maintenanceBlob2 28s ease-in-out infinite",
      }} />

      {/* Cercles dashed concentriques haut droite */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "5%",
          right: "3%",
          width: "240px",
          height: "240px",
          opacity: 0.35,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#2C4457" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#C9A96E" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.6" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Pattern de points bleu pétrole bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "8%",
        left: "2%",
        width: "160px",
        height: "160px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.5,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
      }} />

      {/* Container principal avec layout asymétrique */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "1fr 1.2fr" : "1fr",
        gap: isDesktop ? "80px" : "48px",
        alignItems: "center",
      }}>

        {/* Colonne gauche : titre + citation */}
        <div>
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
              Maintenance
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
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 400,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Prendre{" "}
            <span style={{ fontStyle: "italic", color: "#2C4457", position: "relative", display: "inline-block" }}>
              soin
              <svg
                style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "8px" }}
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path d="M 2 5 Q 25 2 50 5 T 98 5" stroke="#C9A96E" strokeWidth="2" fill="none" />
              </svg>
            </span>{" "}de votre site,<br />
            chaque mois.
          </motion.h2>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.2 }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              color: "#3D3D3D",
              lineHeight: 1.6,
              margin: "24px 0 0 0",
              maxWidth: "480px",
            }}
          >
            Votre site est en ligne ? Parfait. Mais il doit évoluer, rester sécurisé, s'adapter à vos besoins. La Maintenance Sérénité s'occupe de tout.
          </motion.p>

          {/* Citation de Jason */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.3 }}
            style={{
              position: "relative",
              marginTop: "40px",
              paddingLeft: "20px",
              backgroundImage: "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
              backgroundSize: "2px 100%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "left top",
              maxWidth: "420px",
            }}
          >
            <p style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontStyle: "italic",
              color: "#2C4457",
              lineHeight: 1.5,
              margin: 0,
            }}>
              Un site, c'est comme un local commercial. Il a besoin d'entretien régulier pour continuer à performer.
            </p>
            <p style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#666666",
              marginTop: "12px",
              marginBottom: 0,
            }}>
              Jason, fondateur d'Axiome
            </p>
          </motion.div>
        </div>

        {/* Colonne droite : les 2 cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px", alignItems: "stretch" }}>
          {PLANS.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}
