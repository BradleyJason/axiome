"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ArrowRight,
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

function useCountUp(target: number) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (shouldReduce) {
      setCount(target);
      return;
    }
    let frame = 0;
    const totalFrames = 50;
    const id = setInterval(() => {
      frame++;
      const p = frame / totalFrames;
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (frame >= totalFrames) {
        setCount(target);
        clearInterval(id);
      }
    }, 1000 / 50);
    return () => clearInterval(id);
  }, [inView, target, shouldReduce]);

  return { count, ref };
}

function formatPrice(n: number): string {
  if (n < 1000) return n.toString();
  const thousands = Math.floor(n / 1000);
  const remainder = n % 1000;
  return remainder === 0
    ? `${thousands} 000`
    : `${thousands} ${remainder.toString().padStart(3, "0")}`;
}

// ============================================================
// HERO
// ============================================================

function TarifsHero() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  const flashCount = useCountUp(990);
  const vitrineCount = useCountUp(1690);
  const iatechCount = useCountUp(2890);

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
          top: "-80px",
          right: "-120px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "rgba(212, 165, 165, 0.06)",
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
        <div style={{ flex: isDesktop ? "0 0 auto" : undefined, maxWidth: isDesktop ? "520px" : "100%" }}>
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
            Tarifs 2026
          </motion.span>

          <motion.h1
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.06 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isDesktop ? "52px" : "36px",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#0A0A0A",
              margin: "0 0 24px",
              letterSpacing: "-0.02em",
            }}
          >
            Des tarifs transparents
            <br />
            pour une qualité{" "}
            <em style={{ fontStyle: "italic", color: "#C9A96E" }}>sans compromis</em>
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
              margin: 0,
              maxWidth: "460px",
            }}
          >
            Pas de devis opaque, pas de surprise à la facture. Vous voyez combien vous
            investissez avant même de me contacter.
          </motion.p>
        </div>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.2 }}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: isDesktop ? "flex-end" : "flex-start",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px", opacity: 0.28 }}>
            <span
              ref={flashCount.ref}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isDesktop ? "68px" : "50px",
                fontWeight: 400,
                color: "#2C4457",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              {formatPrice(flashCount.count)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#2C4457" }}>
              € HT
            </span>
          </div>

          <div style={{ width: "100%", height: "1px", background: "#E8E6E1", margin: "14px 0" }} />

          <div style={{ display: "flex", flexDirection: "column", alignItems: isDesktop ? "flex-end" : "flex-start" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span
                ref={vitrineCount.ref}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: isDesktop ? "92px" : "62px",
                  fontWeight: 400,
                  color: "#C9A96E",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {formatPrice(vitrineCount.count)}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#C9A96E" }}>
                € HT
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#C9A96E",
                marginTop: "4px",
              }}
            >
              Le plus populaire
            </span>
          </div>

          <div style={{ width: "100%", height: "1px", background: "#E8E6E1", margin: "14px 0" }} />

          <div style={{ display: "flex", alignItems: "baseline", gap: "8px", opacity: 0.32 }}>
            <span
              ref={iatechCount.ref}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isDesktop ? "68px" : "50px",
                fontWeight: 400,
                color: "#B08080",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              {formatPrice(iatechCount.count)}
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#B08080" }}>
              € HT
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// PHILOSOPHIE
// ============================================================

const PHILOSOPHIE = [
  {
    number: "01",
    title: "Solo, sans intermédiaire",
    description:
      "Pas de commerciaux, pas de chef de projet, pas de bureaux parisiens. Vous payez directement le travail. Jusqu'à 60 % d'économie à qualité égale.",
    color: "#2C4457",
  },
  {
    number: "02",
    title: "Outils modernes, vitesse maximale",
    description:
      "J'utilise les technologies les plus productives du marché pour livrer en 2 semaines ce qui prend 2 mois aux agences classiques. Vous bénéficiez directement de l'efficacité.",
    color: "#C9A96E",
  },
  {
    number: "03",
    title: "Méthode documentée, zéro improvisation",
    description:
      "Ma méthode à 5 archétypes visuels me permet d'appliquer un niveau de qualité constant sans réinventer la roue. Vous avez le meilleur du sur-mesure sans le coût du tout custom.",
    color: "#B08080",
  },
];

function TarifsPhilosophie() {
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
            Philosophie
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
            Pourquoi des tarifs aussi accessibles ?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              margin: 0,
              maxWidth: "560px",
              lineHeight: 1.6,
            }}
          >
            Les agences parisiennes facturent 5 000 à 15 000 € pour des sites équivalents.
            Chez Axiome, c'est 3 à 5 fois moins. Voici pourquoi.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "24px",
          }}
        >
          {PHILOSOPHIE.map((item, i) => (
            <motion.div
              key={item.number}
              initial={shouldReduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: i * 0.08 }}
              style={{
                background: "#FAFAF8",
                border: "1px solid #E8E6E1",
                borderRadius: "12px",
                padding: "32px",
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
                  background: item.color,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: item.color,
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: "12px",
                }}
              >
                {item.number}
              </span>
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
                {item.title}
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
// PACK CARDS
// ============================================================

const PACK_ICONS_MAP: Record<string, LucideIcon> = {
  flash: Zap,
  vitrine: LayoutTemplate,
  "ia-tech": Cpu,
};

interface TarifsPackCardProps {
  pack: Pack;
  index: number;
  isDesktop: boolean;
}

function TarifsPackCard({ pack, index, isDesktop }: TarifsPackCardProps) {
  const [hovered, setHovered] = useState(false);
  const shouldReduce = useReducedMotion();
  const Icon = PACK_ICONS_MAP[pack.slug] ?? Zap;

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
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
      <div style={{ height: "3px", background: pack.accentColor }} />

      <div style={{ padding: "28px 28px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
        {pack.popularLabel && (
          <span
            style={{
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#C9A96E",
              background: "rgba(201, 169, 110, 0.12)",
              borderRadius: "100px",
              padding: "3px 10px",
              marginBottom: "16px",
              alignSelf: "flex-start",
            }}
          >
            {pack.popularLabel}
          </span>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: pack.accentSoft,
            }}
          >
            <Icon size={18} color={pack.accentColor} />
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: pack.accentColor,
            }}
          >
            {pack.name}
          </span>
        </div>

        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "#999999",
            letterSpacing: "0.04em",
            display: "block",
            marginBottom: "4px",
          }}
        >
          à partir de
        </span>
        <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "20px" }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "38px",
              fontWeight: 400,
              color: pack.accentColor,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            {pack.price.toLocaleString("fr-FR")}
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              color: pack.accentColor,
              opacity: 0.8,
            }}
          >
            € HT
          </span>
        </div>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            color: "#666666",
            margin: "0 0 20px",
            lineHeight: 1.5,
          }}
        >
          {pack.forWho}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "20px",
            paddingBottom: "20px",
            borderBottom: "1px solid #F0EFEC",
          }}
        >
          <Clock size={14} color="#999999" />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#666666" }}>
            Livraison en {pack.durationDays}
          </span>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: "0 0 auto",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {pack.keyFeatures.map((feat, fi) => (
            <li key={fi} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: pack.accentColor,
                  flexShrink: 0,
                  marginTop: "7px",
                }}
              />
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

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
          <Link
            href={`/offres/${pack.slug}`}
            style={{
              display: "block",
              textAlign: "center",
              padding: "12px 20px",
              background: pack.accentColor,
              color: "#FFFFFF",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 500,
              borderRadius: "8px",
              textDecoration: "none",
              transition: "opacity 200ms ease",
            }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = "0.85"; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = "1"; }}
          >
            Voir le détail
          </Link>
          <Link
            href="/contact"
            style={{
              display: "block",
              textAlign: "center",
              padding: "12px 20px",
              background: "transparent",
              color: "#3D3D3D",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              borderRadius: "8px",
              textDecoration: "none",
              border: "1px solid #E8E6E1",
              transition: "border-color 200ms ease",
            }}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = pack.accentColor; }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = "#E8E6E1"; }}
          >
            Démarrer ce projet
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function TarifsPacks() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  const orderedPacks = isDesktop ? PACKS : [PACKS[1], PACKS[0], PACKS[2]];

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
            Les 3 formules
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
            3 formules pour 3 ambitions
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
            Choisissez le pack qui correspond à votre projet. Chaque formule peut être
            enrichie d'options selon vos besoins.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr",
            gap: "24px",
          }}
        >
          {orderedPacks.map((pack, i) => (
            <TarifsPackCard key={pack.slug} pack={pack} index={i} isDesktop={isDesktop} />
          ))}
        </div>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.2 }}
          style={{
            marginTop: "28px",
            padding: "16px 20px",
            background: "#FFFFFF",
            border: "1px solid #E8E6E1",
            borderRadius: "10px",
            display: "flex",
            alignItems: "flex-start",
            gap: "12px",
          }}
        >
          <Check size={16} color="#C9A96E" style={{ flexShrink: 0, marginTop: "2px" }} />
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: "#666666",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            50 % à la commande, 50 % à la livraison. 2 cycles de révisions inclus dans chaque
            formule. Code source et accès hébergement vous appartiennent intégralement.
          </p>
        </motion.div>
      </div>
    </section>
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

function TarifsComparatif() {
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

function TarifsSurMesure() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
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
              certains projets demandent une approche complètement sur mesure.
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

function TarifsMaintenance() {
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

function TarifsToujours() {
  const isDesktop = useMediaQuery("(min-width: 900px)");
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
    question: "Pourquoi la Maintenance est-elle si accessible ?",
    answer:
      "Parce que j'automatise un maximum de tâches techniques (surveillance, backups, mises à jour) grâce à mes outils. Le temps que je passe réellement sur votre site chaque mois est limité, donc je peux proposer des tarifs accessibles. Et comme c'est du récurrent, je m'y retrouve sur la durée.",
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
    question: "Quels délais pour démarrer ?",
    answer:
      "Mon planning actuel permet de démarrer un projet sous 2 à 4 semaines après signature. Je ne prends que 2 projets en parallèle au maximum pour garantir la qualité. Si vous avez une contrainte de délai particulière, dites-le-moi en prenant contact.",
  },
  {
    question: "Que se passe-t-il si le rendu ne me plaît pas ?",
    answer:
      "La direction artistique est validée avant toute production. Si la proposition ne correspond pas, on ajuste ensemble jusqu'à ce qu'elle vous convienne. Aucun code n'est écrit tant que vous n'avez pas validé la direction. 2 cycles de révisions sont inclus dans chaque pack après la livraison.",
  },
];

function TarifsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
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

function TarifsCTA() {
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
            href="/offres"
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
            Voir les offres détaillées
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

export default function TarifsContent() {
  return (
    <>
      <TarifsHero />
      <TarifsPhilosophie />
      <TarifsPacks />
      <TarifsComparatif />
      <TarifsSurMesure />
      <TarifsMaintenance />
      <TarifsToujours />
      <TarifsFAQ />
      <TarifsCTA />
    </>
  );
}
