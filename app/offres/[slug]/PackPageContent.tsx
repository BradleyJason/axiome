"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Clock,
  Users,
  Target,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { Pack, ProcessStep } from "@/lib/data/packs";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function PackHero({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const stats = [
    { icon: Clock, label: "Délai", value: pack.durationDays },
    { icon: Users, label: "Pour qui", value: pack.forWho },
    { icon: Target, label: "Objectif", value: pack.objective },
    { icon: ShieldCheck, label: "Garantie corrections", value: `${pack.guaranteeDays} jours` },
  ];

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "100px",
        paddingBottom: "64px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
        background: "#FAFAF8",
      }}
    >
      {/* Glow accent */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-80px",
          right: "-80px",
          width: "500px",
          height: "400px",
          borderRadius: "50%",
          background: pack.accentSoft,
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Breadcrumb */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: "40px" }}
        >
          <Link
            href="/offres"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "#888888",
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={13} strokeWidth={1.8} />
            <span>Nos offres</span>
          </Link>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1.1fr 0.9fr" : "1fr",
            gap: isDesktop ? "80px" : "48px",
            alignItems: "start",
          }}
        >
          {/* Left: heading + price */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
          >
            <span
              style={{
                display: "inline-block",
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: pack.accentColor,
                background: pack.accentSoft,
                borderRadius: "100px",
                padding: "4px 12px",
                marginBottom: "20px",
              }}
            >
              {pack.slug === "ia-tech" ? "Pack IA Tech" : pack.name}
            </span>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 5vw, 58px)",
                fontWeight: 500,
                lineHeight: 1.1,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
                marginBottom: "16px",
              }}
            >
              {pack.tagline}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                lineHeight: "1.65",
                color: "#3D3D3D",
                maxWidth: "480px",
                marginBottom: "40px",
              }}
            >
              {pack.description}
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link
                href={`/contact?pack=${pack.slug}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "13px 28px",
                  borderRadius: "10px",
                  background: pack.accentColor,
                  color: "#FAFAF8",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
                suppressHydrationWarning
              >
                <span>
                  Démarrer ce pack
                </span>
                <ArrowRight size={14} strokeWidth={1.8} />
              </Link>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "13px 24px",
                  borderRadius: "10px",
                  border: "1px solid #E8E6E1",
                  color: "#3D3D3D",
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                Poser une question
              </Link>
            </div>
          </motion.div>

          {/* Right: price + stats */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO, delay: 0.12 }}
          >
            <div
              style={{
                padding: "32px",
                background: "#FFFFFF",
                border: `1px solid ${pack.accentColor}40`,
                borderRadius: "16px",
                boxShadow: "0 4px 24px rgba(10, 10, 10, 0.05)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#888888",
                  marginBottom: "8px",
                }}
              >
                Tarif à partir de
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "4px" }}>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "64px",
                    fontWeight: 600,
                    lineHeight: 1,
                    color: "#0A0A0A",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {pack.price.toLocaleString("fr-FR")}€
                </span>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "#888888",
                  marginBottom: "24px",
                }}
              >
                hors taxes · {pack.duration}
              </p>

              <div
                style={{
                  height: "1px",
                  background: "#E8E6E1",
                  marginBottom: "20px",
                }}
              />

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {stats.map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: pack.accentSoft,
                        flexShrink: 0,
                        marginTop: "1px",
                      }}
                    >
                      <Icon size={14} strokeWidth={1.8} style={{ color: pack.accentColor }} />
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#AAAAAA",
                          marginBottom: "1px",
                        }}
                      >
                        {label}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "13px",
                          color: "#3D3D3D",
                          lineHeight: "1.4",
                        }}
                      >
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "20px",
                  paddingTop: "16px",
                  borderTop: "1px solid #E8E6E1",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Check size={13} strokeWidth={2} style={{ color: "#C9A96E", flexShrink: 0 }} />
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "12px",
                    color: "#888888",
                    lineHeight: "1.4",
                  }}
                >
                  50% à la commande, 50% à la livraison. 2 cycles de révisions inclus.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PackInclusions({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E8E6E1",
        borderBottom: "1px solid #E8E6E1",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
            Ce qui est inclus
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
            Tout ce que vous recevez
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: "20px",
          }}
        >
          {pack.inclusions.map((section, i) => (
            <motion.div
              key={section.category}
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: EASE_EXPO, delay: Math.floor(i / 2) * 0.07 }}
              style={{
                padding: "28px",
                background: "#FAFAF8",
                border: "1px solid #E8E6E1",
                borderRadius: "14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <div
                  style={{
                    width: "3px",
                    height: "16px",
                    borderRadius: "2px",
                    background: pack.accentColor,
                    flexShrink: 0,
                  }}
                />
                <h3
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#0A0A0A",
                  }}
                >
                  {section.category}
                </h3>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {section.items.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                    <Check
                      size={13}
                      strokeWidth={2}
                      style={{ color: pack.accentColor, marginTop: "2px", flexShrink: 0 }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        lineHeight: "1.5",
                        color: "#3D3D3D",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStepItem({
  step,
  index,
  accentColor,
  accentSoft,
  isLast,
}: {
  step: ProcessStep;
  index: number;
  accentColor: string;
  accentSoft: string;
  isLast: boolean;
}) {
  const shouldReduce = useReducedMotion();

  const whoColors: Record<string, string> = {
    client: "#2C4457",
    axiome: "#C9A96E",
    both: "#B08080",
  };
  const whoLabels: Record<string, string> = {
    client: "Vous",
    axiome: "Axiome",
    both: "Ensemble",
  };

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, x: -16 }}
      whileInView={shouldReduce ? {} : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO, delay: index * 0.06 }}
      style={{
        display: "flex",
        gap: "20px",
        position: "relative",
      }}
    >
      {/* Step indicator + vertical line */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: accentSoft,
            border: `1.5px solid ${accentColor}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 600,
              color: accentColor,
            }}
          >
            {step.step}
          </span>
        </div>
        {!isLast && (
          <div
            style={{
              width: "1px",
              flex: 1,
              minHeight: "32px",
              background: "#E8E6E1",
              marginTop: "8px",
              marginBottom: "8px",
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: isLast ? "0" : "28px", paddingTop: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px", flexWrap: "wrap" }}>
          <h3
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 600,
              color: "#0A0A0A",
            }}
          >
            {step.title}
          </h3>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: whoColors[step.who],
              background: whoColors[step.who] + "14",
              padding: "2px 8px",
              borderRadius: "100px",
            }}
          >
            {whoLabels[step.who]}
          </span>
        </div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: "1.6",
            color: "#666666",
          }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

function PackProcess({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      style={{
        background: "#FAFAF8",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "0.9fr 1.1fr" : "1fr",
            gap: isDesktop ? "80px" : "48px",
          }}
        >
          {/* Left: heading */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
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
              La méthode Axiome
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(26px, 3vw, 38px)",
                fontWeight: 500,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
                marginBottom: "20px",
              }}
            >
              Comment se passe votre projet
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                lineHeight: "1.65",
                color: "#666666",
                marginBottom: "28px",
              }}
            >
              Chaque étape est documentée. Vous voyez le site se construire. Pas de mauvaise surprise à la livraison.
            </p>

            {/* Legend */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { who: "client", label: "Vous", color: "#2C4457" },
                { who: "axiome", label: "Axiome", color: "#C9A96E" },
                { who: "both", label: "Ensemble", color: "#B08080" },
              ].map(({ who, label, color }) => (
                <div key={who} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "12px",
                      color: "#666666",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: steps */}
          <div>
            {pack.process.map((step, i) => (
              <ProcessStepItem
                key={step.step}
                step={step}
                index={i}
                accentColor={pack.accentColor}
                accentSoft={pack.accentSoft}
                isLast={i === pack.process.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PackOptions({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="options"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E8E6E1",
        borderBottom: "1px solid #E8E6E1",
        paddingTop: "80px",
        paddingBottom: "80px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          style={{ marginBottom: "40px" }}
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
            Options
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(24px, 2.8vw, 36px)",
              fontWeight: 500,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              marginBottom: "8px",
            }}
          >
            Pour aller plus loin
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: "#666666",
            }}
          >
            Ces options s&apos;ajoutent au tarif de base sur demande, avant le démarrage.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {pack.options.map((option, i) => (
            <motion.div
              key={option.label}
              initial={shouldReduce ? false : { opacity: 0, x: -12 }}
              whileInView={shouldReduce ? {} : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, ease: EASE_EXPO, delay: i * 0.05 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 0",
                borderBottom: i < pack.options.length - 1 ? "1px solid #E8E6E1" : "none",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ChevronRight size={14} strokeWidth={1.5} style={{ color: pack.accentColor, flexShrink: 0 }} />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    color: "#3D3D3D",
                  }}
                >
                  {option.label}
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "13px",
                  color: pack.accentColor,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {option.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackNotIncluded({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();

  if (pack.notIncluded.length === 0) return null;

  return (
    <section
      style={{
        background: "#FAFAF8",
        paddingTop: "64px",
        paddingBottom: "64px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
        >
          <h3
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 600,
              color: "#0A0A0A",
              marginBottom: "20px",
            }}
          >
            Ce qui n&apos;est pas inclus
          </h3>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "#888888",
              marginBottom: "20px",
              lineHeight: "1.55",
            }}
          >
            Pour garder ce pack accessible, certains éléments sont volontairement exclus. Ils sont disponibles en option ou dans un pack supérieur.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {pack.notIncluded.map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <X size={13} strokeWidth={1.5} style={{ color: "#CCCCCC", flexShrink: 0 }} />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "#888888",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                {item.redirect && item.redirectLabel && (
                  <Link
                    href={item.redirect}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: pack.accentColor,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {item.redirectLabel}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PackMaintenanceCTA({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E8E6E1",
        paddingTop: "64px",
        paddingBottom: "64px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          style={{
            padding: "32px",
            background: "#FAFAF8",
            border: "1px solid #E8E6E1",
            borderRadius: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div
              style={{
                width: "3px",
                height: "16px",
                borderRadius: "2px",
                background: "#C9A96E",
                flexShrink: 0,
              }}
            />
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#888888",
              }}
            >
              Après la livraison
            </p>
          </div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "22px",
              fontWeight: 500,
              color: "#0A0A0A",
              marginBottom: "10px",
            }}
          >
            Maintenance Sérénité
          </h3>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              lineHeight: "1.6",
              color: "#666666",
              marginBottom: "20px",
            }}
          >
            {pack.maintenanceReco} Je m&apos;occupe de tout : mises à jour techniques, sécurité, modifications de contenu, rapport mensuel chiffré. Sans engagement, résiliable par email.
          </p>
          <Link
            href="/maintenance"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "#C9A96E",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            <span>En savoir plus sur la Maintenance</span>
            <ArrowRight size={13} strokeWidth={2} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function PackFinalCTA({ pack }: { pack: Pack }) {
  const shouldReduce = useReducedMotion();

  return (
    <section
      style={{
        background: "#2C4457",
        paddingTop: "80px",
        paddingBottom: "80px",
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
        style={{ maxWidth: "520px", margin: "0 auto" }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 3.5vw, 42px)",
            fontWeight: 500,
            color: "#FAF6EE",
            letterSpacing: "-0.02em",
            marginBottom: "16px",
          }}
        >
          Prêt à démarrer votre{" "}
          <span style={{ fontStyle: "italic", color: "#C9A96E" }}>
            {pack.slug === "ia-tech" ? "Pack IA Tech" : pack.name}
          </span>{" "}
          ?
        </h2>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            lineHeight: "1.65",
            color: "rgba(250, 246, 238, 0.65)",
            marginBottom: "32px",
          }}
        >
          Décrivez votre projet en quelques lignes. Je reviens vers vous sous 24h avec un devis personnalisé.
        </p>
        <Link
          href={`/contact?pack=${pack.slug}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "14px 32px",
            borderRadius: "10px",
            background: pack.accentColor === "#2C4457" ? "#C9A96E" : pack.accentColor,
            color: "#FAFAF8",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            fontWeight: 500,
            textDecoration: "none",
          }}
          suppressHydrationWarning
        >
          <span>Démarrer ce pack</span>
          <ArrowRight size={16} strokeWidth={1.8} />
        </Link>
        <p
          style={{
            marginTop: "16px",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "rgba(250, 246, 238, 0.4)",
            letterSpacing: "0.04em",
          }}
        >
          Réponse sous 24h · Appel découverte gratuit si besoin
        </p>
      </motion.div>
    </section>
  );
}

export default function PackPageContent({ pack }: { pack: Pack }) {
  return (
    <main style={{ background: "#FAFAF8" }}>
      <PackHero pack={pack} />
      <PackInclusions pack={pack} />
      <PackProcess pack={pack} />
      <PackOptions pack={pack} />
      <PackNotIncluded pack={pack} />
      <PackMaintenanceCTA pack={pack} />
      <PackFinalCTA pack={pack} />
    </main>
  );
}
