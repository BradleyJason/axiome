"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Check,
  Minus,
  ChevronDown,
  ArrowRight,
  Shield,
  RefreshCw,
  BarChart2,
  Zap,
  Clock,
  FileText,
  MessageSquare,
} from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ============================================================
// HERO
// ============================================================

function MaintenanceHero() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#FAFAF8",
        paddingTop: "100px",
        paddingBottom: "80px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-60px",
          right: "-100px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(44, 68, 87, 0.05)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "0",
          left: "-80px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(201, 169, 110, 0.04)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          flexDirection: isDesktop ? "row" : "column",
          alignItems: isDesktop ? "center" : "flex-start",
          gap: isDesktop ? "80px" : "48px",
        }}
      >
        <div style={{ flex: 1, maxWidth: isDesktop ? "580px" : "100%" }}>
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "24px",
            }}
          >
            Maintenance Sérénité
          </motion.span>

          <motion.h1
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.06 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "54px" : "38px",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#0A0A0A",
              margin: "0 0 20px",
              letterSpacing: "-0.02em",
            }}
          >
            Votre site{" "}
            <em style={{ fontStyle: "italic", color: "#C9A96E" }}>fonctionne</em>,
            <br />
            évolue et reste rapide.
          </motion.h1>

          <motion.p
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EXPO, delay: 0.12 }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "18px",
              lineHeight: 1.65,
              color: "#3D3D3D",
              margin: "0 0 32px",
              maxWidth: "480px",
            }}
          >
            Vous ne vous en occupez plus, je m'en occupe. Mises à jour, surveillance,
            modifications incluses et rapport mensuel chiffré.
          </motion.p>

          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.18 }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <Link
              href="#formules"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "#2C4457",
                color: "#FFFFFF",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                borderRadius: "8px",
                textDecoration: "none",
                transition: "opacity 200ms ease",
              }}
              onMouseOver={(e) => { e.currentTarget.style.opacity = "0.85"; }}
              onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              Voir les formules
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 24px",
                background: "transparent",
                color: "#3D3D3D",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                borderRadius: "8px",
                textDecoration: "none",
                border: "1px solid #E8E6E1",
                transition: "border-color 200ms ease",
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = "#2C4457"; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = "#E8E6E1"; }}
            >
              Poser une question
            </Link>
          </motion.div>
        </div>

        {/* Colonne droite : stack prix éditorial */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.22 }}
          style={{
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: isDesktop ? "flex-end" : "flex-start",
            gap: "0",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isDesktop ? "flex-end" : "flex-start",
              opacity: 0.35,
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "#2C4457",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "4px",
              }}
            >
              Essentiel
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isDesktop ? "80px" : "56px",
                  fontWeight: 400,
                  color: "#2C4457",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                49
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#2C4457" }}>
                € HT/mois
              </span>
            </div>
          </div>

          <div style={{ width: "100%", height: "1px", background: "#E8E6E1", margin: "0 0 16px" }} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isDesktop ? "flex-end" : "flex-start",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "#C9A96E",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "4px",
              }}
            >
              Premium
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isDesktop ? "112px" : "76px",
                  fontWeight: 400,
                  color: "#C9A96E",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                129
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#C9A96E" }}>
                € HT/mois
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "#C9A96E",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "4px",
              }}
            >
              Recommandée
            </span>
          </div>

          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "#999999",
              marginTop: "20px",
              textAlign: isDesktop ? "right" : "left",
              lineHeight: 1.5,
            }}
          >
            Sans engagement.
            <br />
            Résiliable par email à tout moment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// 3 PILIERS
// ============================================================

const PILIERS = [
  {
    icon: Shield,
    label: "Sécurité technique",
    color: "#2C4457",
    colorSoft: "rgba(44, 68, 87, 0.08)",
    description:
      "Mises à jour régulières, surveillance des performances, correctifs immédiats si bug. Votre site ne tombe pas, et si quelque chose arrive, vous êtes prévenu en premier.",
  },
  {
    icon: RefreshCw,
    label: "Évolution permanente",
    color: "#C9A96E",
    colorSoft: "rgba(201, 169, 110, 0.08)",
    description:
      "Petites modifications du contenu sans frais supplémentaire : remplacer une photo, corriger un texte, ajouter un événement. Votre site n'est jamais figé.",
  },
  {
    icon: BarChart2,
    label: "Vigilance stratégique",
    color: "#B08080",
    colorSoft: "rgba(176, 128, 128, 0.08)",
    description:
      "Rapport mensuel avec les données réelles de votre site : visites, comportements, conversions. Vous savez ce qui marche et ce qui peut être amélioré.",
  },
];

function MaintenancePiliers() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ marginBottom: "56px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            Pourquoi
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: "0 0 16px",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Ce que vous achetez réellement
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              margin: 0,
              maxWidth: "520px",
              lineHeight: 1.6,
            }}
          >
            La Maintenance Sérénité repose sur trois piliers. Pas plus, pas moins.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "24px",
          }}
        >
          {PILIERS.map((pilier, i) => (
            <motion.div
              key={pilier.label}
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: i * 0.08 }}
              style={{
                background: "#FAFAF8",
                border: "1px solid #E8E6E1",
                borderRadius: "14px",
                padding: "36px 32px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: pilier.color,
                }}
              />
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: pilier.colorSoft,
                  marginBottom: "20px",
                }}
              >
                <pilier.icon size={22} color={pilier.color} />
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "22px",
                  fontWeight: 400,
                  color: "#0A0A0A",
                  margin: "0 0 12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {pilier.label}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "#3D3D3D",
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                {pilier.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FORMULES
// ============================================================

const FORMULES = [
  {
    name: "Essentiel",
    price: "49",
    tagline: "Artisans, indépendants, petites structures",
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.06)",
    highlight: false,
    features: [
      "Mises à jour de sécurité mensuelles",
      "Surveillance disponibilité 24h/7j",
      "Renouvellement SSL automatique",
      "Correction de bug bloquant en moins de 24h",
      "30 min de modifications de contenu par mois",
      "Jusqu'à 3 actualités ou événements par mois",
      "Surveillance Lighthouse mensuelle",
      "Compression et optimisation des nouvelles images",
      "Rapport mensuel : visites et performance",
      "Surveillance indexation Google",
      "Support par email sous 72h ouvrées",
    ],
  },
  {
    name: "Premium",
    price: "129",
    tagline: "PME actives, professions libérales, projets IA Tech",
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.06)",
    highlight: true,
    recommendedLabel: "Recommandée",
    features: [
      "Tout ce qui est dans Essentiel",
      "2 h de modifications de contenu par mois",
      "Actualités et événements illimités",
      "Modification de sections existantes",
      "1 nouvelle page simple par trimestre",
      "Correction de bug non bloquant en moins de 24h",
      "Optimisation Core Web Vitals si dégradation",
      "Suggestions d'amélioration stratégique mensuelle",
      "Analyse des pages sous-performantes",
      "Appel trimestriel de bilan (30 min)",
      "Corrections techniques SEO en continu",
      "Optimisation des méta-descriptions",
      "Support WhatsApp prioritaire sous 24h",
    ],
  },
];

function MaintenanceFormules() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="formules"
      style={{
        background: "#FAFAF8",
        padding: isDesktop ? "96px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ marginBottom: "56px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            Les 2 formules
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: "0 0 16px",
              letterSpacing: "-0.02em",
            }}
          >
            Choisissez votre niveau de sérénité
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              margin: 0,
              maxWidth: "520px",
              lineHeight: 1.6,
            }}
          >
            Deux formules, sans engagement, résiliables à tout moment par simple email.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(2, 1fr)" : "1fr",
            gap: "24px",
            maxWidth: isDesktop ? "900px" : "100%",
          }}
        >
          {FORMULES.map((formule, i) => (
            <motion.div
              key={formule.name}
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: i * 0.1 }}
              style={{
                position: "relative",
                background: formule.highlight ? "rgba(201, 169, 110, 0.04)" : "#FFFFFF",
                border: `1px solid ${formule.highlight ? "rgba(201, 169, 110, 0.40)" : "#E8E6E1"}`,
                borderRadius: "16px",
                overflow: "hidden",
                padding: "32px",
                boxShadow: formule.highlight
                  ? "0 4px 32px rgba(201, 169, 110, 0.10)"
                  : "0 1px 4px rgba(10,10,10,0.04)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: formule.accentColor,
                }}
              />

              {formule.highlight && (
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: formule.accentColor,
                    background: formule.accentSoft,
                    borderRadius: "100px",
                    padding: "3px 10px",
                    marginBottom: "16px",
                  }}
                >
                  Recommandée
                </span>
              )}

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "26px",
                  fontWeight: 400,
                  color: "#0A0A0A",
                  margin: "0 0 8px",
                  letterSpacing: "-0.01em",
                }}
              >
                {formule.name}
              </h3>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#666666",
                  margin: "0 0 20px",
                  lineHeight: 1.45,
                }}
              >
                {formule.tagline}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "5px",
                  marginBottom: "28px",
                  paddingBottom: "28px",
                  borderBottom: "1px solid #F0EFEC",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "52px",
                    fontWeight: 400,
                    color: formule.accentColor,
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {formule.price}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "13px",
                    color: "#666666",
                  }}
                >
                  € HT / mois
                </span>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  margin: "0 0 32px",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "11px",
                }}
              >
                {formule.features.map((feat, fi) => (
                  <li key={fi} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <Check
                      size={15}
                      color={formule.accentColor}
                      style={{ flexShrink: 0, marginTop: "2px" }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: feat === "Tout ce qui est dans Essentiel" ? formule.accentColor : "#3D3D3D",
                        lineHeight: 1.5,
                        fontWeight: feat === "Tout ce qui est dans Essentiel" ? 500 : 400,
                      }}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "14px 24px",
                  background: formule.highlight ? formule.accentColor : "transparent",
                  color: formule.highlight ? "#FFFFFF" : "#3D3D3D",
                  border: formule.highlight ? "none" : "1px solid #E8E6E1",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: formule.highlight ? 500 : 400,
                  borderRadius: "8px",
                  textDecoration: "none",
                  transition: "opacity 200ms ease",
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = "0.85"; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
              >
                Souscrire à {formule.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TABLEAU COMPARATIF
// ============================================================

type CellValue =
  | { kind: "check" }
  | { kind: "cross" }
  | { kind: "text"; value: string };

type ComparatifRow =
  | { type: "category"; label: string }
  | { type: "row"; label: string; essentiel: CellValue; premium: CellValue };

const COMPARATIF: ComparatifRow[] = [
  { type: "category", label: "Sécurité technique" },
  {
    type: "row",
    label: "Mises à jour Next.js et dépendances",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Surveillance disponibilité 24h/7j",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Renouvellement SSL automatique",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Correction bug bloquant",
    essentiel: { kind: "text", value: "Moins de 24h" },
    premium: { kind: "text", value: "Moins de 24h" },
  },
  {
    type: "row",
    label: "Correction bug non bloquant",
    essentiel: { kind: "text", value: "72h ouvrées" },
    premium: { kind: "text", value: "24h ouvrées" },
  },
  {
    type: "row",
    label: "Backups hebdomadaires",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  { type: "category", label: "Évolution de contenu" },
  {
    type: "row",
    label: "Modifications de texte ou photo",
    essentiel: { kind: "text", value: "30 min/mois" },
    premium: { kind: "text", value: "2h/mois" },
  },
  {
    type: "row",
    label: "Ajout d'actualités ou événements",
    essentiel: { kind: "text", value: "3 par mois" },
    premium: { kind: "text", value: "Illimité" },
  },
  {
    type: "row",
    label: "Modification de sections existantes",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Nouvelle page simple",
    essentiel: { kind: "cross" },
    premium: { kind: "text", value: "1 par trimestre" },
  },
  { type: "category", label: "Performance" },
  {
    type: "row",
    label: "Surveillance Lighthouse mensuelle",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Optimisation Core Web Vitals",
    essentiel: { kind: "text", value: "Détection" },
    premium: { kind: "text", value: "Correction" },
  },
  {
    type: "row",
    label: "Optimisation des nouvelles images",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  { type: "category", label: "Analytics et rapport" },
  {
    type: "row",
    label: "Rapport mensuel chiffré",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Suggestions d'amélioration stratégique",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Analyse des pages sous-performantes",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Appel trimestriel de bilan (30 min)",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  { type: "category", label: "SEO" },
  {
    type: "row",
    label: "Surveillance indexation Google",
    essentiel: { kind: "check" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Corrections techniques SEO",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  {
    type: "row",
    label: "Optimisation des méta-descriptions",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
  { type: "category", label: "Support" },
  {
    type: "row",
    label: "Support par email",
    essentiel: { kind: "text", value: "72h ouvrées" },
    premium: { kind: "text", value: "24h ouvrées" },
  },
  {
    type: "row",
    label: "Support WhatsApp prioritaire",
    essentiel: { kind: "cross" },
    premium: { kind: "check" },
  },
];

function ComparCell({ value, accentColor }: { value: CellValue; accentColor: string }) {
  if (value.kind === "check") return <Check size={16} color={accentColor} />;
  if (value.kind === "cross") return <Minus size={14} color="#CCCCCC" />;
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        color: accentColor,
        letterSpacing: "0.02em",
      }}
    >
      {value.value}
    </span>
  );
}

function MaintenanceComparatif() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ marginBottom: "48px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            Comparatif
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: "0 0 12px",
              letterSpacing: "-0.02em",
            }}
          >
            Ce qui est inclus, précisément
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Pas d'ambiguïté sur ce que vous payez chaque mois.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
          style={{
            overflowX: "auto",
            borderRadius: "12px",
            border: "1px solid #E8E6E1",
          }}
        >
          <table
            style={{
              width: "100%",
              minWidth: "480px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    textAlign: "left",
                    padding: "20px 20px",
                    borderBottom: "1px solid #E8E6E1",
                    background: "#FAFAF8",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "#666666",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    width: "55%",
                  }}
                >
                  Prestation
                </th>
                <th
                  style={{
                    textAlign: "center",
                    padding: "20px 16px",
                    borderBottom: "1px solid #E8E6E1",
                    background: "#FAFAF8",
                    borderTop: "3px solid #2C4457",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "#2C4457",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    width: "22.5%",
                  }}
                >
                  Essentiel
                  <br />
                  <span style={{ fontSize: "10px", opacity: 0.7 }}>49 € HT/mois</span>
                </th>
                <th
                  style={{
                    textAlign: "center",
                    padding: "20px 16px",
                    borderBottom: "1px solid #E8E6E1",
                    background: "rgba(201, 169, 110, 0.04)",
                    borderTop: "3px solid #C9A96E",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    fontWeight: 400,
                    color: "#C9A96E",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    width: "22.5%",
                  }}
                >
                  Premium
                  <br />
                  <span style={{ fontSize: "10px", opacity: 0.7 }}>129 € HT/mois</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARATIF.map((row, i) => {
                if (row.type === "category") {
                  return (
                    <tr key={i}>
                      <td
                        colSpan={3}
                        style={{
                          padding: "14px 20px 8px",
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          color: "#999999",
                          textTransform: "uppercase",
                          letterSpacing: "0.12em",
                          background: "#FAFAF8",
                          borderBottom: "1px solid #F0EFEC",
                          borderTop: i > 0 ? "1px solid #E8E6E1" : "none",
                        }}
                      >
                        {row.label}
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={i} style={{ borderBottom: "1px solid #F0EFEC" }}>
                    <td
                      style={{
                        padding: "13px 20px",
                        color: "#3D3D3D",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                      }}
                    >
                      {row.label}
                    </td>
                    <td style={{ textAlign: "center", padding: "13px 16px", verticalAlign: "middle" }}>
                      <ComparCell value={row.essentiel} accentColor="#2C4457" />
                    </td>
                    <td
                      style={{
                        textAlign: "center",
                        padding: "13px 16px",
                        background: "rgba(201, 169, 110, 0.02)",
                        verticalAlign: "middle",
                      }}
                    >
                      <ComparCell value={row.premium} accentColor="#C9A96E" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// CE QUI N'EST PAS INCLUS
// ============================================================

const HORS_MAINTENANCE = [
  "Refonte de section ou de page existante",
  "Ajout d'une fonctionnalité entièrement nouvelle (chatbot, espace client, paiement)",
  "Formation ou consulting stratégique approfondi",
  "Migration vers un nouveau domaine ou hébergeur",
  "Création de contenus (rédaction, photographie, vidéo)",
  "Garantie contre un piratage (votre site est sécurisé, mais aucun système n'est infaillible)",
];

function MaintenanceHorsPack() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FAFAF8",
        padding: isDesktop ? "80px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            gap: "48px",
            alignItems: isDesktop ? "flex-start" : "flex-start",
          }}
        >
          <div style={{ flex: "0 0 auto", maxWidth: isDesktop ? "280px" : "100%" }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#666666",
                background: "#F0EFEC",
                borderRadius: "100px",
                padding: "4px 12px",
                marginBottom: "16px",
              }}
            >
              Hors Maintenance
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isDesktop ? "32px" : "26px",
                fontWeight: 400,
                color: "#0A0A0A",
                margin: "0 0 16px",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
            >
              Ce qui n'est pas inclus
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "#666666",
                lineHeight: 1.6,
                margin: "0 0 16px",
              }}
            >
              Ces prestations sont facturées au taux horaire de{" "}
              <strong style={{ color: "#0A0A0A" }}>80 € HT/h</strong> (minimum 30 min).
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                color: "#666666",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Un devis écrit est systématiquement envoyé avant toute intervention
              hors Maintenance. Pas de facture surprise.
            </p>
          </div>

          <ul
            style={{
              flex: 1,
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {HORS_MAINTENANCE.map((item, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "16px 0",
                  borderBottom: i < HORS_MAINTENANCE.length - 1 ? "1px solid #E8E6E1" : "none",
                }}
              >
                <Minus size={16} color="#CCCCCC" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "15px",
                    color: "#3D3D3D",
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// PROCESSUS MENSUEL
// ============================================================

const PROCESSUS = [
  {
    icon: Zap,
    number: "01",
    title: "Mises à jour techniques",
    description:
      "Chaque 1er du mois, j'exécute les mises à jour de dépendances, je teste en local et je déploie. Votre site reste sur les versions les plus récentes et sécurisées.",
    color: "#2C4457",
  },
  {
    icon: Clock,
    number: "02",
    title: "Audit de performance",
    description:
      "Je lance Lighthouse sur toutes vos pages, je vérifie les Core Web Vitals et je note les éventuelles dégradations. Pour Premium : je corrige. Pour Essentiel : je signale.",
    color: "#C9A96E",
  },
  {
    icon: BarChart2,
    number: "03",
    title: "Lecture des données",
    description:
      "J'analyse les visites, les pages les plus consultées, le comportement des visiteurs et les conversions via le formulaire de contact. Les chiffres parlent, je les interprète.",
    color: "#B08080",
  },
  {
    icon: FileText,
    number: "04",
    title: "Rapport mensuel",
    description:
      "Vous recevez un rapport chiffré personnalisé : performances du mois, actions effectuées, et pour les abonnés Premium, 1 à 2 suggestions stratégiques concrètes.",
    color: "#2C4457",
  },
];

function MaintenanceProcessus() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ marginBottom: "56px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            Chaque mois
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: "0 0 16px",
              letterSpacing: "-0.02em",
            }}
          >
            Ce qui se passe réellement
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              margin: 0,
              maxWidth: "520px",
              lineHeight: 1.6,
            }}
          >
            En Essentiel : environ 40 min de travail par mois. En Premium : environ 75 min.
            C'est ce qui rend ces tarifs possibles. Et c'est honnête.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
            gap: "20px",
          }}
        >
          {PROCESSUS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: i * 0.07 }}
              style={{
                background: "#FAFAF8",
                border: "1px solid #E8E6E1",
                borderRadius: "12px",
                padding: "28px 24px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "3px",
                  bottom: 0,
                  background: step.color,
                  borderRadius: "12px 0 0 12px",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: step.color,
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: "16px",
                }}
              >
                {step.number}
              </span>
              <step.icon size={20} color={step.color} style={{ display: "block", marginBottom: "12px" }} />
              <h3
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#0A0A0A",
                  margin: "0 0 10px",
                  lineHeight: 1.3,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "#666666",
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FAQ
// ============================================================

const FAQ_ITEMS = [
  {
    question: "La Maintenance est-elle uniquement pour les sites créés par Axiome ?",
    answer:
      "En principe oui, car la Maintenance est pensée pour les sites Next.js que je produis (structure, outils de monitoring, accès GitHub et Vercel déjà configurés). Si vous avez un site Next.js existant construit par quelqu'un d'autre, contactez-moi pour évaluer si une reprise est possible. Pour les sites WordPress ou autres CMS, je ne propose pas de Maintenance.",
  },
  {
    question: "Comment puis-je résilier ?",
    answer:
      "Par simple email, à tout moment. Aucune pénalité, aucun préavis minimum. Vous résiliez avant le 1er du mois : vous n'êtes pas facturé pour le mois suivant. Vous gardez intégralement vos accès (GitHub, Vercel, domaine). Je vous transfère les informations nécessaires si vous passez à un autre prestataire.",
  },
  {
    question: "Que se passe-t-il si j'ai besoin de plus que ce qui est inclus ?",
    answer:
      "Tout ce qui dépasse les inclusions de votre formule est facturé à 80 € HT/h (minimum 30 min). Je vous envoie systématiquement un devis écrit avant toute intervention hors Maintenance. Vous approuvez avant que je commence. Pas de facture surprise.",
  },
  {
    question: "La Maintenance couvre-t-elle les pannes d'hébergement ?",
    answer:
      "Je surveille la disponibilité de votre site 24h/7j via UptimeRobot. En cas de panne détectée, je suis alerté immédiatement et j'interviens. Cependant, certaines pannes sont liées à l'infrastructure d'hébergement (Vercel) et hors de mon contrôle direct. Dans ce cas, je vous informe en temps réel et je suis l'évolution jusqu'à la résolution.",
  },
  {
    question: "Le rapport mensuel contient quoi exactement ?",
    answer:
      "Le rapport mensuel inclut : le nombre de visiteurs uniques, les pages les plus consultées, le taux de rebond, les conversions via le formulaire de contact, les actions techniques effectuées ce mois-ci (mises à jour, corrections), et le score Lighthouse actuel. Pour les abonnés Premium, j'ajoute 1 à 2 suggestions stratégiques concrètes basées sur ces données.",
  },
  {
    question: "Puis-je passer de Essentiel à Premium en cours de route ?",
    answer:
      "Oui, à tout moment. Il suffit de me le signaler par email. La mise à niveau prend effet au 1er du mois suivant. L'inverse est également possible : passer de Premium à Essentiel si vos besoins ont évolué. Sans frais, sans contrainte.",
  },
];

function MaintenanceFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FAFAF8",
        padding: isDesktop ? "96px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{ marginBottom: "48px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#666666",
              background: "#F0EFEC",
              borderRadius: "100px",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            Questions fréquentes
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Vos questions sur la Maintenance
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: EASE_EXPO, delay: i * 0.04 }}
              style={{ borderBottom: "1px solid #E8E6E1" }}
            >
              <button
                suppressHydrationWarning
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: isDesktop ? "16px" : "15px",
                    fontWeight: 500,
                    color: "#0A0A0A",
                    lineHeight: 1.4,
                  }}
                >
                  {item.question}
                </span>
                <ChevronDown
                  size={18}
                  color="#666666"
                  style={{
                    flexShrink: 0,
                    transition: "transform 300ms ease",
                    transform: openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_EXPO }}
                    style={{ overflow: "hidden" }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "15px",
                        color: "#3D3D3D",
                        lineHeight: 1.7,
                        margin: "0 0 20px",
                        paddingRight: isDesktop ? "40px" : "0",
                      }}
                    >
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA FINAL
// ============================================================

function MaintenanceCTA() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#0A0A0A",
        padding: isDesktop ? "96px 24px" : "64px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(44, 68, 87, 0.12)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <motion.span
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          style={{
            display: "inline-block",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "rgba(255, 255, 255, 0.4)",
            background: "rgba(255, 255, 255, 0.06)",
            borderRadius: "100px",
            padding: "4px 12px",
            marginBottom: "24px",
          }}
        >
          Souscrire
        </motion.span>

        <motion.h2
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.06 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: isDesktop ? "52px" : "36px",
            fontWeight: 400,
            color: "#FFFFFF",
            margin: "0 0 20px",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Prêt à ne plus y penser ?
        </motion.h2>

        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_EXPO, delay: 0.12 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "17px",
            color: "rgba(255, 255, 255, 0.65)",
            lineHeight: 1.65,
            margin: "0 0 48px",
          }}
        >
          Indiquez-moi simplement quelle formule vous convient et l'URL de votre site.
          Je m'occupe du reste.
        </motion.p>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.18 }}
          style={{
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            gap: "16px",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "48px",
          }}
        >
          <Link
            href="/contact"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "16px 32px",
              background: "#C9A96E",
              color: "#0A0A0A",
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              fontWeight: 600,
              borderRadius: "8px",
              textDecoration: "none",
              transition: "opacity 200ms ease",
            }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = "0.88"; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
          >
            Souscrire à Premium
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "16px 28px",
              background: "transparent",
              color: "rgba(255, 255, 255, 0.65)",
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              borderRadius: "8px",
              textDecoration: "none",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              transition: "border-color 200ms ease, color 200ms ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.35)";
              e.currentTarget.style.color = "rgba(255, 255, 255, 0.9)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
              e.currentTarget.style.color = "rgba(255, 255, 255, 0.65)";
            }}
          >
            Souscrire à Essentiel
          </Link>
        </motion.div>

        {/* Cartes Essentiel / Premium recap */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_EXPO, delay: 0.28 }}
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(2, 1fr)" : "1fr",
            gap: "16px",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          {[
            { name: "Essentiel", price: "49", color: "#2C4457", items: ["Sécurité et surveillance", "30 min modif./mois", "Rapport mensuel", "Email sous 72h"] },
            { name: "Premium", price: "129", color: "#C9A96E", items: ["2h de modif./mois", "Appel trimestriel", "Suggestions stratégiques", "WhatsApp sous 24h"] },
          ].map((plan) => (
            <div
              key={plan.name}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "24px",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    color: plan.color,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {plan.name}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    color: plan.color,
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {plan.price}
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                    {" "}€/mois
                  </span>
                </span>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "7px" }}>
                {plan.items.map((item) => (
                  <li key={item} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <MessageSquare size={12} color={plan.color} style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "rgba(255,255,255,0.55)" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={shouldReduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.38 }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "rgba(255, 255, 255, 0.3)",
            marginTop: "32px",
            letterSpacing: "0.04em",
          }}
        >
          Sans engagement. Résiliable par email à tout moment. Pas de frais caché.
        </motion.p>
      </div>
    </section>
  );
}

// ============================================================
// PAGE PRINCIPALE
// ============================================================

export default function MaintenanceContent() {
  return (
    <>
      <MaintenanceHero />
      <MaintenancePiliers />
      <MaintenanceFormules />
      <MaintenanceComparatif />
      <MaintenanceHorsPack />
      <MaintenanceProcessus />
      <MaintenanceFAQ />
      <MaintenanceCTA />
    </>
  );
}
