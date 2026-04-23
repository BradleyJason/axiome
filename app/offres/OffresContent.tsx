"use client";

import { useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Zap,
  LayoutTemplate,
  Cpu,
  Shield,
  Globe,
  Gauge,
  Smartphone,
  Scale,
  Code2,
  Clock,
  Users,
} from "lucide-react";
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

// ============================================================
// PACK CARD
// ============================================================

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

        <div style={{ height: "1px", background: "#E8E6E1", marginBottom: "20px" }} />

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

// ============================================================
// SCENARIO CARD
// ============================================================

function ScenarioCard({ scenario, index }: { scenario: (typeof SCENARIOS)[0]; index: number }) {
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

// ============================================================
// COMPARATIF
// ============================================================

type CellValue =
  | { kind: "check" }
  | { kind: "cross" }
  | { kind: "text"; value: string }
  | { kind: "option"; value: string };

type ComparatifRow =
  | { type: "category"; label: string }
  | { type: "row"; label: string; flash: CellValue; vitrine: CellValue; iatech: CellValue };

const COMPARATIF: ComparatifRow[] = [
  { type: "category", label: "Conception" },
  {
    type: "row",
    label: "Pages incluses",
    flash: { kind: "text", value: "1 page" },
    vitrine: { kind: "text", value: "4 à 6 pages" },
    iatech: { kind: "text", value: "6 à 10 pages" },
  },
  {
    type: "row",
    label: "Direction artistique personnalisée",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Choix parmi 5 archétypes visuels",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Appel de cadrage inclus",
    flash: { kind: "cross" },
    vitrine: { kind: "text", value: "30 min" },
    iatech: { kind: "text", value: "2 appels" },
  },
  { type: "category", label: "Contenu" },
  {
    type: "row",
    label: "Rédaction des textes",
    flash: { kind: "option", value: "+150 € HT" },
    vitrine: { kind: "option", value: "+250 € HT" },
    iatech: { kind: "option", value: "+350 € HT" },
  },
  {
    type: "row",
    label: "Blog / actualités",
    flash: { kind: "cross" },
    vitrine: { kind: "option", value: "+200 € HT" },
    iatech: { kind: "option", value: "+450 € HT" },
  },
  {
    type: "row",
    label: "CMS (édition autonome)",
    flash: { kind: "cross" },
    vitrine: { kind: "option", value: "+450 € HT" },
    iatech: { kind: "option", value: "+450 € HT" },
  },
  {
    type: "row",
    label: "Version multilingue",
    flash: { kind: "cross" },
    vitrine: { kind: "cross" },
    iatech: { kind: "option", value: "+350 € HT" },
  },
  { type: "category", label: "Fonctionnalités" },
  {
    type: "row",
    label: "Formulaire de contact",
    flash: { kind: "check" },
    vitrine: { kind: "text", value: "Avancé" },
    iatech: { kind: "text", value: "Avancé" },
  },
  {
    type: "row",
    label: "Animations Framer Motion",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "text", value: "Avancées" },
  },
  {
    type: "row",
    label: "Chatbot IA",
    flash: { kind: "cross" },
    vitrine: { kind: "cross" },
    iatech: { kind: "text", value: "Au choix" },
  },
  {
    type: "row",
    label: "Prise de RDV automatisée",
    flash: { kind: "cross" },
    vitrine: { kind: "option", value: "+80 € HT" },
    iatech: { kind: "text", value: "Au choix" },
  },
  {
    type: "row",
    label: "Espace client",
    flash: { kind: "cross" },
    vitrine: { kind: "cross" },
    iatech: { kind: "option", value: "+300 € HT" },
  },
  {
    type: "row",
    label: "Paiement en ligne Stripe",
    flash: { kind: "cross" },
    vitrine: { kind: "cross" },
    iatech: { kind: "text", value: "Au choix" },
  },
  { type: "category", label: "Technique" },
  {
    type: "row",
    label: "Responsive mobile-first",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Score Lighthouse supérieur à 90",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Hébergement professionnel mondial",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Certificat SSL automatique",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Surveillance disponibilité 24h/7j",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Accessibilité AA (WCAG 2.1)",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Audit sécurité renforcé",
    flash: { kind: "cross" },
    vitrine: { kind: "cross" },
    iatech: { kind: "check" },
  },
  { type: "category", label: "SEO" },
  {
    type: "row",
    label: "SEO de base",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Schema.org",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Open Graph",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Google Search Console",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Google Business Profile",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  { type: "category", label: "Livraison" },
  {
    type: "row",
    label: "Délai de livraison",
    flash: { kind: "text", value: "5 jours ouvrés" },
    vitrine: { kind: "text", value: "10 jours ouvrés" },
    iatech: { kind: "text", value: "15 jours ouvrés" },
  },
  {
    type: "row",
    label: "Cycles de révisions inclus",
    flash: { kind: "text", value: "2 inclus" },
    vitrine: { kind: "text", value: "2 inclus" },
    iatech: { kind: "text", value: "2 inclus" },
  },
  {
    type: "row",
    label: "Corrections gratuites après livraison",
    flash: { kind: "text", value: "15 jours" },
    vitrine: { kind: "text", value: "30 jours" },
    iatech: { kind: "text", value: "30 jours" },
  },
  {
    type: "row",
    label: "Code source sur GitHub",
    flash: { kind: "check" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
  {
    type: "row",
    label: "Vidéo Loom de livraison",
    flash: { kind: "cross" },
    vitrine: { kind: "check" },
    iatech: { kind: "check" },
  },
];

const PACK_COLS = [
  { label: "Pack Flash", color: "#2C4457", key: "flash" as const, highlight: false },
  { label: "Pack Vitrine", color: "#C9A96E", key: "vitrine" as const, highlight: true },
  { label: "Pack IA Tech", color: "#B08080", key: "iatech" as const, highlight: false },
];

function ComparCell({ value, accentColor }: { value: CellValue; accentColor: string }) {
  if (value.kind === "check") {
    return <Check size={16} color={accentColor} />;
  }
  if (value.kind === "cross") {
    return <Minus size={14} color="#CCCCCC" />;
  }
  if (value.kind === "text") {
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
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        color: "#888888",
        letterSpacing: "0.02em",
        background: "#F0EFEC",
        borderRadius: "4px",
        padding: "2px 6px",
        whiteSpace: "nowrap",
      }}
    >
      {value.value}
    </span>
  );
}

function ComparatifSection({ isDesktop }: { isDesktop: boolean | null }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="comparatif"
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
        borderTop: "1px solid #E8E6E1",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
            Tableau comparatif détaillé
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
            Toutes les inclusions, pack par pack. Pas de flou, pas d'ambiguïté.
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
              minWidth: "580px",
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
                    width: "40%",
                  }}
                >
                  Prestation
                </th>
                {PACK_COLS.map((col) => (
                  <th
                    key={col.key}
                    style={{
                      textAlign: "center",
                      padding: "20px 12px",
                      borderBottom: "1px solid #E8E6E1",
                      background: col.highlight ? "rgba(201, 169, 110, 0.04)" : "#FAFAF8",
                      borderTop: `3px solid ${col.color}`,
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      fontWeight: 400,
                      color: col.color,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      width: "20%",
                    }}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARATIF.map((row, i) => {
                if (row.type === "category") {
                  return (
                    <tr key={i}>
                      <td
                        colSpan={4}
                        style={{
                          padding: "14px 20px 8px",
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          fontWeight: 400,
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
                        padding: "14px 20px",
                        color: "#3D3D3D",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                      }}
                    >
                      {row.label}
                    </td>
                    {PACK_COLS.map((col) => (
                      <td
                        key={col.key}
                        style={{
                          textAlign: "center",
                          padding: "14px 12px",
                          background: col.highlight ? "rgba(201, 169, 110, 0.02)" : "transparent",
                          verticalAlign: "middle",
                        }}
                      >
                        <ComparCell value={row[col.key]} accentColor={col.color} />
                      </td>
                    ))}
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
// SUR MESURE
// ============================================================

function SurMesureSection({ isDesktop }: { isDesktop: boolean | null }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FAFAF8",
        padding: isDesktop ? "80px 24px" : "64px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          style={{
            background: "#FFFFFF",
            border: "1px solid #E8E6E1",
            borderRadius: "16px",
            padding: isDesktop ? "56px 64px" : "40px 28px",
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            alignItems: isDesktop ? "center" : "flex-start",
            gap: "48px",
          }}
        >
          <div style={{ flex: 1 }}>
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
                marginBottom: "20px",
              }}
            >
              Hors packs
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isDesktop ? "36px" : "26px",
                fontWeight: 400,
                color: "#0A0A0A",
                margin: "0 0 16px",
                letterSpacing: "-0.02em",
              }}
            >
              Votre projet ne rentre pas dans un pack ?
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "#3D3D3D",
                lineHeight: 1.65,
                margin: "0 0 12px",
                maxWidth: "520px",
              }}
            >
              E-commerce complexe, application web dédiée, migration d'un site volumineux :
              certains projets demandent une approche entièrement personnalisée.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "#3D3D3D",
                lineHeight: 1.65,
                margin: 0,
                maxWidth: "520px",
              }}
            >
              Premier appel gratuit pour qualifier votre besoin et vous donner une fourchette
              indicative. Devis détaillé avec transparence totale sur le temps investi.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", flexShrink: 0 }}>
            <Link
              href="/contact"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "#0A0A0A",
                color: "#FFFFFF",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                borderRadius: "8px",
                textDecoration: "none",
                transition: "opacity 200ms ease",
                whiteSpace: "nowrap",
              }}
              onMouseOver={(e) => { e.currentTarget.style.opacity = "0.85"; }}
              onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
            >
              Discuter de mon projet
              <ArrowRight size={16} />
            </Link>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "#999999",
                textAlign: "center",
                margin: 0,
              }}
            >
              Premier appel gratuit, sans engagement
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// MAINTENANCE
// ============================================================

const MAINTENANCE_PLANS = [
  {
    name: "Essentiel",
    price: "49",
    tagline: "Pour artisans, indépendants et petites structures avec contenu stable.",
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.06)",
    highlight: false,
    features: [
      "Mises à jour de sécurité mensuelles",
      "Surveillance disponibilité 24h/7j",
      "30 min de modifications mineures par mois",
      "Rapport mensuel chiffré",
      "Support par email sous 72h",
    ],
  },
  {
    name: "Premium",
    price: "129",
    tagline: "Pour PME actives, professions libérales et projets IA Tech.",
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.06)",
    highlight: true,
    features: [
      "Tout ce qui est dans Essentiel",
      "2 h de modifications par mois",
      "Suggestions stratégiques mensuelles",
      "Appel trimestriel de bilan",
      "Support WhatsApp prioritaire sous 24h",
      "Optimisations SEO continues",
      "Surveillance active des coûts API",
    ],
  },
];

function MaintenanceSection({ isDesktop }: { isDesktop: boolean | null }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="maintenance"
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
        borderTop: "1px solid #E8E6E1",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
            Maintenance Sérénité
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
            Une fois livré, on continue ensemble ?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#3D3D3D",
              lineHeight: 1.65,
              margin: "0 0 8px",
              maxWidth: "600px",
            }}
          >
            La plupart de mes clients ne veulent pas gérer leur site eux-mêmes après la
            livraison. La Maintenance Sérénité : votre site fonctionne, évolue et reste rapide.
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "#999999",
              margin: 0,
            }}
          >
            Sans engagement. Résiliable à tout moment par simple email.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(2, minmax(0, 380px))" : "1fr",
            gap: "24px",
          }}
        >
          {MAINTENANCE_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: i * 0.08 }}
              style={{
                position: "relative",
                background: plan.highlight ? "rgba(201, 169, 110, 0.04)" : "#FAFAF8",
                border: `1px solid ${plan.highlight ? "rgba(201, 169, 110, 0.40)" : "#E8E6E1"}`,
                borderRadius: "14px",
                overflow: "hidden",
                padding: "28px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: plan.accentColor,
                }}
              />

              {plan.highlight && (
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: plan.accentColor,
                    background: plan.accentSoft,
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
                  fontSize: "22px",
                  fontWeight: 400,
                  color: "#0A0A0A",
                  margin: "0 0 12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {plan.name}
              </h3>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "4px",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "44px",
                    fontWeight: 400,
                    color: plan.accentColor,
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                  }}
                >
                  {plan.price}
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

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#666666",
                  margin: "0 0 24px",
                  lineHeight: 1.5,
                }}
              >
                {plan.tagline}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  margin: "0 0 28px",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {plan.features.map((feat, fi) => (
                  <li key={fi} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <Check size={15} color={plan.accentColor} style={{ flexShrink: 0, marginTop: "2px" }} />
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: "#3D3D3D",
                        lineHeight: 1.5,
                      }}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/maintenance"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "12px 20px",
                  background: plan.highlight ? plan.accentColor : "transparent",
                  color: plan.highlight ? "#FFFFFF" : "#3D3D3D",
                  border: plan.highlight ? "none" : "1px solid #E8E6E1",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  fontWeight: plan.highlight ? 500 : 400,
                  borderRadius: "8px",
                  textDecoration: "none",
                  transition: "opacity 200ms ease",
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = "0.85"; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
              >
                En savoir plus
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TOUJOURS INCLUS
// ============================================================

const ALWAYS_INCLUDED: Array<{ icon: LucideIcon; label: string; description: string }> = [
  {
    icon: Globe,
    label: "Technologie moderne",
    description: "Le même framework que Netflix, TikTok et Nike. Performance garantie.",
  },
  {
    icon: Shield,
    label: "Hébergement professionnel",
    description: "SSL automatique, CDN mondial, surveillance 24h/7j.",
  },
  {
    icon: Gauge,
    label: "Performance garantie",
    description: "Score Lighthouse supérieur à 90, chargement inférieur à 2 secondes.",
  },
  {
    icon: Smartphone,
    label: "Responsive universel",
    description: "Parfait sur mobile, tablette et desktop, quel que soit l'écran.",
  },
  {
    icon: Scale,
    label: "Conformité RGPD",
    description: "Mentions légales, politique de confidentialité, bannière cookies.",
  },
  {
    icon: Users,
    label: "Accessibilité de base",
    description: "Contraste et navigation clavier respectés sur tous les packs.",
  },
  {
    icon: Code2,
    label: "Propriété complète",
    description: "Le code et les contenus vous appartiennent intégralement.",
  },
  {
    icon: Clock,
    label: "Corrections incluses",
    description: "15 à 30 jours de corrections gratuites selon le pack.",
  },
];

function ToujoursSection({ isDesktop }: { isDesktop: boolean | null }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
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
            Tous les packs
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "42px" : "30px",
              fontWeight: 400,
              color: "#0A0A0A",
              margin: 0,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Peu importe le pack, voici ce qui est toujours inclus
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
            gap: "16px",
          }}
        >
          {ALWAYS_INCLUDED.map((item, i) => (
            <motion.div
              key={item.label}
              initial={shouldReduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE_EXPO, delay: i * 0.05 }}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E8E6E1",
                borderRadius: "12px",
                padding: "22px 18px",
              }}
            >
              <item.icon size={20} color="#C9A96E" style={{ marginBottom: "12px", display: "block" }} />
              <h3
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#0A0A0A",
                  margin: "0 0 6px",
                  lineHeight: 1.3,
                }}
              >
                {item.label}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "#666666",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {item.description}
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
    question: "Pourquoi vos tarifs sont-ils plus bas que les agences ?",
    answer:
      "Je suis indépendant solo. Pas de commerciaux, pas de chef de projet, pas de bureaux parisiens. Vous payez directement le travail, pas la structure. J'utilise aussi les outils les plus productifs du marché, qui me permettent de livrer en 2 semaines ce qui prend 2 mois aux agences classiques. La qualité reste la même, le prix est 3 à 5 fois plus bas.",
  },
  {
    question: "Y a-t-il des frais cachés ?",
    answer:
      "Non. Les tarifs affichés sont tout inclus pour le périmètre du pack. Si votre projet nécessite des options (pages supplémentaires, rédaction des textes, logo), je les liste clairement dans le devis avec leurs tarifs avant tout démarrage. Pas de surprise à la facture.",
  },
  {
    question: "Mon projet ne rentre pas dans un pack. Que faire ?",
    answer:
      "La plupart des projets rentrent dans l'un des 3 packs avec éventuellement quelques options. Si vraiment votre besoin est hors cadre (e-commerce complexe avec 50+ produits, application web dédiée, migration d'un gros site existant), je propose un devis sur mesure après un appel de cadrage gratuit. Pas de tarif fixe, mais une transparence totale sur le temps investi.",
  },
  {
    question: "Puis-je payer en plusieurs fois ?",
    answer:
      "Oui, sous conditions. Le modèle standard est 50 % à la signature, 50 % à la livraison. Pour certains projets, je peux accepter 3 versements (50/25/25) avec le dernier tiers à 30 jours post-livraison. Pour la Maintenance, c'est un prélèvement mensuel.",
  },
  {
    question: "Vais-je être propriétaire de mon site ?",
    answer:
      "Oui, intégralement. Le code, les contenus, les accès (hébergement, domaine, GitHub) sont à votre nom et vous appartiennent. Si un jour vous décidez de changer de prestataire, vous emportez tout sans pénalité. Je ne fais pas de location de site.",
  },
  {
    question: "Ces tarifs sont-ils définitifs ?",
    answer:
      "Les tarifs affichés sont les tarifs d'entrée pour les 6 premiers mois. Ils évolueront progressivement sur 18 mois au fur et à mesure que mon portfolio se densifie. Les clients qui signent maintenant conservent leur tarif de souscription, même en cas d'augmentation future. Plus tôt vous signez, plus vous êtes gagnant.",
  },
  {
    question: "Faites-vous des sites e-commerce ?",
    answer:
      "Pas du e-commerce classique avec 200+ produits (Shopify ou WooCommerce sont plus adaptés dans ce cas). En revanche, je réalise très bien les vitrines de commerces locaux avec catalogue limité (Pack Vitrine) ou les systèmes de vente personnalisés avec Stripe (Pack IA Tech). Parlons-en si vous avez un besoin spécifique.",
  },
  {
    question: "Que se passe-t-il si le rendu ne me plaît pas ?",
    answer:
      "La direction artistique est validée avant toute production. Si la proposition ne correspond pas, on ajuste ensemble jusqu'à ce qu'elle vous convienne. Aucun code n'est écrit tant que vous n'avez pas validé la direction. 2 cycles de révisions sont inclus dans chaque pack après la livraison.",
  },
];

function FAQSection({ isDesktop }: { isDesktop: boolean | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: isDesktop ? "96px 24px" : "64px 24px",
        borderTop: "1px solid #E8E6E1",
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
            Ce qu'on me demande souvent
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

function CTASection({ isDesktop }: { isDesktop: boolean | null }) {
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
          width: "600px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(201, 169, 110, 0.06)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "640px",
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
          Concrétiser votre projet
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
          Prêt à concrétiser votre projet ?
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
            margin: "0 0 40px",
          }}
        >
          Premier appel gratuit de 30 minutes pour échanger sur votre projet, sans engagement.
          Vous repartez avec une recommandation claire, même si on ne travaille pas ensemble.
        </motion.p>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.18 }}
          style={{
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            gap: "12px",
            justifyContent: "center",
            alignItems: "center",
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
            Démarrer mon projet
            <ArrowRight size={18} />
          </Link>
          <Link
            href="#packs"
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
            Revoir les offres
          </Link>
        </motion.div>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.3 }}
          style={{
            marginTop: "28px",
            display: "flex",
            flexDirection: isDesktop ? "row" : "column",
            gap: "24px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {["Réponse sous 24h ouvrées", "Premier appel gratuit", "Sans engagement commercial"].map(
            (item) => (
              <span
                key={item}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "rgba(255, 255, 255, 0.35)",
                  letterSpacing: "0.04em",
                }}
              >
                {item}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// PAGE PRINCIPALE
// ============================================================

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
              <span style={{ fontStyle: "italic", color: "#C9A96E" }}>créer votre site.</span>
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
          paddingBottom: "80px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
          zIndex: 1,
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
            <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "#666666" }}>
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

      {/* Guide de choix */}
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

      {/* Comparatif, Sur mesure, Maintenance, Toujours inclus, FAQ, CTA */}
      <ComparatifSection isDesktop={isDesktop} />
      <SurMesureSection isDesktop={isDesktop} />
      <MaintenanceSection isDesktop={isDesktop} />
      <ToujoursSection isDesktop={isDesktop} />
      <FAQSection isDesktop={isDesktop} />
      <CTASection isDesktop={isDesktop} />
    </main>
  );
}
