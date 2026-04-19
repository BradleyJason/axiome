"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Check } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function SectionHero() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: isDesktop ? "100vh" : "auto",
        paddingTop: "clamp(96px, 12vw, 140px)",
        paddingBottom: "clamp(96px, 12vw, 140px)",
        background: "linear-gradient(180deg, #FAF6EE 0%, #FAFAF8 100%)",
      }}
    >
      <style>{`
        @keyframes heroBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10%, 8%) scale(1.1); }
        }
        @keyframes heroBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-8%, -5%) scale(0.95); }
        }
        @keyframes pulseGold {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        @keyframes floatCard1 {
          0%, 100% { transform: rotate(2deg) translate(0, 0); }
          50% { transform: rotate(2deg) translate(-4px, -6px); }
        }
        @keyframes floatCard2 {
          0%, 100% { transform: rotate(-3deg) translate(0, 0); }
          50% { transform: rotate(-3deg) translate(5px, 4px); }
        }
        @keyframes floatCard3 {
          0%, 100% { transform: rotate(1.5deg) translate(0, 0); }
          50% { transform: rotate(1.5deg) translate(-3px, 5px); }
        }
        @keyframes liveBlink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
        @keyframes barShine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes onlineGlow {
          0%, 100% { box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.25); }
          50% { box-shadow: 0 0 0 6px rgba(201, 169, 110, 0.1); }
        }
        @keyframes scrollArrow {
          0%, 100% { transform: translateY(0); opacity: 0.9; }
          50% { transform: translateY(4px); opacity: 1; }
        }
      `}</style>

      {/* SVG arc top right */}
      <svg
        viewBox="0 0 800 800"
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-15%",
          right: "-20%",
          width: "800px",
          height: "800px",
          zIndex: 0,
          opacity: 0.6,
          pointerEvents: "none",
        }}
      >
        <circle cx="400" cy="400" r="380" stroke="#2C4457" strokeWidth="0.6" fill="none" strokeDasharray="2 12" opacity="0.25" />
        <circle cx="400" cy="400" r="300" stroke="#D4A5A5" strokeWidth="0.8" fill="none" opacity="0.35" />
        <circle cx="400" cy="400" r="220" stroke="#C9A96E" strokeWidth="0.6" fill="none" strokeDasharray="6 6" opacity="0.3" />
        <circle cx="400" cy="400" r="140" stroke="#425D72" strokeWidth="0.5" fill="none" opacity="0.2" />
      </svg>

      {/* Dot pattern left */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: 0,
          width: "45%",
          height: "60%",
          backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          opacity: 0.5,
          zIndex: 0,
          pointerEvents: "none",
          maskImage: "linear-gradient(135deg, black 0%, transparent 70%)",
          WebkitMaskImage: "linear-gradient(135deg, black 0%, transparent 70%)",
        }}
      />

      {/* Rose blob */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212, 165, 165, 0.25) 0%, transparent 70%)",
          filter: "blur(80px)",
          zIndex: 0,
          pointerEvents: "none",
          animation: prefersReducedMotion ? "none" : "heroBlob1 28s ease-in-out infinite",
        }}
      />

      {/* Gold blob */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "5%",
          left: "35%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201, 169, 110, 0.18) 0%, transparent 70%)",
          filter: "blur(100px)",
          zIndex: 0,
          pointerEvents: "none",
          animation: prefersReducedMotion ? "none" : "heroBlob2 32s ease-in-out infinite",
        }}
      />

      {/* Glow central entre les 2 colonnes */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, transparent 60%)",
          filter: "blur(40px)",
          zIndex: 1,
          pointerEvents: "none",
          display: isDesktop ? "block" : "none",
        }}
      />

      {/* Trait narratif titre -> card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 200"
        style={{
          position: "absolute",
          top: "40%",
          left: "48%",
          width: "400px",
          height: "200px",
          opacity: 0.35,
          zIndex: 2,
          pointerEvents: "none",
          display: isDesktop ? "block" : "none",
        }}
      >
        <path
          d="M 10 100 Q 150 50 380 30"
          stroke="#C9A96E"
          strokeWidth="1"
          fill="none"
          strokeDasharray="3 6"
        />
        <circle cx="10" cy="100" r="3" fill="#C9A96E" />
      </svg>

      {/* Micro-particules dorées flottantes */}
      {isDesktop && !prefersReducedMotion && [
        { delay: 0,   top: "25%", left: "48%", size: 3 },
        { delay: 1.2, top: "35%", left: "52%", size: 2 },
        { delay: 2,   top: "45%", left: "50%", size: 4 },
        { delay: 0.8, top: "55%", left: "54%", size: 3 },
        { delay: 3,   top: "30%", left: "56%", size: 2 },
        { delay: 1.5, top: "60%", left: "49%", size: 3 },
        { delay: 2.5, top: "70%", left: "53%", size: 2 },
        { delay: 0.5, top: "40%", left: "58%", size: 3 },
      ].map((p, i) => (
        <FloatingParticle key={i} delay={p.delay} top={p.top} left={p.left} size={p.size} />
      ))}

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1400px",
          margin: "0 auto",
          paddingLeft: "clamp(20px, 5vw, 48px)",
          paddingRight: "clamp(20px, 5vw, 48px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1.15fr 1fr" : "1fr",
            gap: isDesktop ? "64px" : "48px",
            alignItems: "center",
          }}
        >
          {/* Left column */}
          <div>
            {/* Badge */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EXPO }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "8px 18px",
                background: "rgba(44, 68, 87, 0.06)",
                border: "1px solid rgba(44, 68, 87, 0.2)",
                borderRadius: "99px",
                marginBottom: "40px",
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#C9A96E",
                  boxShadow: "0 0 8px rgba(201, 169, 110, 0.7)",
                  animation: prefersReducedMotion ? "none" : "pulseGold 2.5s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "#2C4457",
                  fontWeight: 500,
                }}
              >
                Studio web premium
              </span>
              <span style={{ width: "1px", height: "12px", background: "rgba(44, 68, 87, 0.2)" }} />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  color: "#666666",
                  letterSpacing: "0.08em",
                }}
              >
                Paris, 2026
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_EXPO }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(44px, 6vw, 76px)",
                fontWeight: 400,
                color: "#0A0A0A",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                maxWidth: "680px",
                margin: 0,
              }}
            >
              <span style={{ display: "block" }}>Un site qui vous ressemble,</span>
              <span style={{ display: "block" }}>
                {"livré en "}
                <span style={{ fontStyle: "italic", color: "#2C4457" }}>3 semaines</span>
                {","}
              </span>
              <span style={{ display: "block" }}>
                {"et sans vous "}
                <span style={{ position: "relative", display: "inline-block" }}>
                  ruiner
                  <svg
                    aria-hidden="true"
                    style={{ position: "absolute", bottom: "-6px", left: 0, width: "100%", height: "8px" }}
                    viewBox="0 0 200 10"
                    preserveAspectRatio="none"
                  >
                    <path d="M 2 5 Q 25 2 50 5 T 100 5 T 150 5 T 198 5" stroke="#C9A96E" strokeWidth="2" fill="none" />
                  </svg>
                </span>
                {"."}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_EXPO }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "18px",
                color: "#3D3D3D",
                lineHeight: 1.65,
                marginTop: "32px",
                marginBottom: 0,
                maxWidth: "540px",
              }}
            >
              Pour les professionnels exigeants qui veulent un site{" "}
              <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>distinctif</span>
              {" "}sans subir les délais et les tarifs d&apos;une agence classique.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_EXPO }}
              style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "40px" }}
            >
              <HeroCTAPrimary />
              <HeroCTASecondary />
            </motion.div>

            {/* Stats enrichies */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_EXPO }}
              style={{
                display: "flex",
                gap: isDesktop ? "32px" : "20px",
                flexWrap: "wrap",
                alignItems: "flex-start",
                marginTop: "48px",
                paddingTop: "32px",
                borderTop: "1px solid rgba(44, 68, 87, 0.15)",
                flexDirection: isDesktop ? "row" : "column",
              }}
            >
              {/* Stat 1 : 24h */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "#0A0A0A", lineHeight: 1 }}>
                  24h
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#666666" }}>
                  Réponse max
                </span>
                <div style={{ width: "60px", height: "3px", background: "rgba(44, 68, 87, 0.1)", borderRadius: "2px", marginTop: "8px", overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: prefersReducedMotion ? "90%" : "0%" }}
                    whileInView={{ width: "90%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: EASE_EXPO, delay: 0.3 }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #C9A96E, #D4A5A5)", borderRadius: "2px" }}
                  />
                </div>
              </div>

              {isDesktop && <StatDivider />}

              {/* Stat 2 : 100% */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "#2C4457", fontStyle: "italic", lineHeight: 1 }}>
                  100%
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#666666" }}>
                  Sur-mesure
                </span>
                <div style={{ display: "flex", gap: "4px", marginTop: "8px" }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.span
                      key={i}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
                      style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2C4457", display: "block", flexShrink: 0 }}
                    />
                  ))}
                </div>
              </div>

              {isDesktop && <StatDivider />}

              {/* Stat 3 : 1-3 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "#0A0A0A", lineHeight: 1 }}>
                  1-3
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#666666" }}>
                  Semaines
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "10px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C9A96E", flexShrink: 0 }} />
                  <span style={{ width: "14px", height: "1px", background: "rgba(44, 68, 87, 0.3)" }} />
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#D4A5A5", flexShrink: 0 }} />
                  <span style={{ width: "14px", height: "1px", background: "rgba(44, 68, 87, 0.3)" }} />
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2C4457", flexShrink: 0 }} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: cards collage */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: isDesktop ? "580px" : "auto",
              display: isDesktop ? "block" : "flex",
              flexDirection: isDesktop ? undefined : "column",
              gap: isDesktop ? undefined : "20px",
            }}
          >
            {/* Card 1: Projet en cours */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE_EXPO }}
              style={{
                position: isDesktop ? "absolute" : "relative",
                top: isDesktop ? "40px" : undefined,
                right: isDesktop ? "20px" : undefined,
                width: isDesktop ? "320px" : "100%",
              }}
            >
              <div
                style={{
                  animation: isDesktop && !prefersReducedMotion ? "floatCard1 8s ease-in-out infinite" : "none",
                  padding: "24px",
                  background: "#FFFFFF",
                  border: "1px solid #E8E6E1",
                  borderRadius: "16px",
                  boxShadow: "0 4px 12px rgba(44, 68, 87, 0.06), 0 20px 40px rgba(44, 68, 87, 0.08)",
                }}
              >
                {/* Header avec LIVE */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: "#C9A96E",
                      fontWeight: 500,
                    }}>
                      Aperçu processus
                    </span>
                    <span style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#C9A96E",
                      boxShadow: "0 0 6px rgba(201, 169, 110, 0.8)",
                      animation: prefersReducedMotion ? "none" : "pulseGold 1.8s ease-in-out infinite",
                      flexShrink: 0,
                    }} />
                  </div>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "3px 8px",
                    background: "rgba(44, 68, 87, 0.08)",
                    borderRadius: "10px",
                  }}>
                    <span style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#C9A96E",
                      animation: prefersReducedMotion ? "none" : "liveBlink 1.2s ease-in-out infinite",
                      flexShrink: 0,
                    }} />
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "9px",
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      color: "#2C4457",
                      fontWeight: 600,
                    }}>
                      Axiome
                    </span>
                  </div>
                </div>

                <p style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "#0A0A0A", margin: "0 0 4px 0" }}>
                  Votre projet, en 3 phases
                </p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "#666666", fontStyle: "italic", margin: "0 0 20px 0" }}>
                  De la validation à la livraison
                </p>

                {/* Barre de progression avec shine */}
                <div style={{ width: "100%", height: "6px", background: "rgba(44, 68, 87, 0.1)", borderRadius: "3px", overflow: "hidden", position: "relative", marginBottom: "8px" }}>
                  <motion.div
                    initial={{ width: prefersReducedMotion ? "66%" : "0%" }}
                    animate={{ width: "66%" }}
                    transition={{ duration: 2, ease: EASE_EXPO, delay: 1.2 }}
                    style={{ height: "100%", background: "linear-gradient(90deg, #D4A5A5, #2C4457)", borderRadius: "3px", position: "relative", overflow: "hidden" }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "30%",
                        height: "100%",
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)",
                        animation: prefersReducedMotion ? "none" : "barShine 2.5s ease-in-out infinite",
                      }}
                    />
                  </motion.div>
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#666666", margin: "0 0 16px 0" }}>
                  Phase 2 sur 3
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <ProjectStep done label="Direction artistique" date="validée" />
                  <ProjectStep inProgress label="Production" date="en cours" />
                  <ProjectStep label="Livraison" date="sous 2-3 semaines" />
                </div>

                {/* Waveform secteur */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "16px",
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(232, 230, 225, 0.8)",
                }}>
                  <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
                    <rect x="0" y="4" width="2" height="4" fill="#2C4457" opacity="0.5" />
                    <rect x="4" y="2" width="2" height="8" fill="#2C4457" opacity="0.7" />
                    <rect x="8" y="0" width="2" height="12" fill="#2C4457" />
                    <rect x="12" y="3" width="2" height="6" fill="#2C4457" opacity="0.6" />
                    <rect x="16" y="1" width="2" height="10" fill="#2C4457" opacity="0.8" />
                    <rect x="20" y="4" width="2" height="4" fill="#2C4457" opacity="0.5" />
                    <rect x="24" y="2" width="2" height="8" fill="#2C4457" opacity="0.7" />
                    <rect x="28" y="0" width="2" height="12" fill="#2C4457" />
                    <rect x="32" y="3" width="2" height="6" fill="#2C4457" opacity="0.6" />
                    <rect x="36" y="4" width="2" height="4" fill="#2C4457" opacity="0.5" />
                  </svg>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "rgba(102, 102, 102, 0.7)", letterSpacing: "0.05em" }}>
                    Méthode Axiome · 2026
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Jason */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE_EXPO }}
              style={{
                position: isDesktop ? "absolute" : "relative",
                top: isDesktop ? "280px" : undefined,
                left: isDesktop ? "0" : undefined,
                width: isDesktop ? "240px" : "100%",
              }}
            >
              <div
                style={{
                  animation: isDesktop && !prefersReducedMotion ? "floatCard2 10s ease-in-out infinite" : "none",
                  padding: "20px",
                  background: "linear-gradient(135deg, #FAF6EE 0%, #EDE4D3 100%)",
                  border: "1px solid #E8E6E1",
                  borderRadius: "16px",
                  boxShadow: "0 4px 12px rgba(44, 68, 87, 0.08), 0 20px 40px rgba(44, 68, 87, 0.1)",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid #FFFFFF",
                    boxShadow: "0 2px 8px rgba(44, 68, 87, 0.15)",
                    marginBottom: "14px",
                  }}
                >
                  <Image
                    src="/images/jason.jpg"
                    fill
                    sizes="64px"
                    alt="Jason Bradley, fondateur Axiome"
                    style={{ objectFit: "cover", objectPosition: "center 30%" }}
                  />
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "18px", color: "#0A0A0A", margin: "0 0 2px 0" }}>
                  Jason Bradley
                </p>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#666666", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 14px 0" }}>
                  Fondateur, Axiome
                </p>
                <div style={{ width: "30px", height: "1px", background: "#2C4457" }} />
                <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "14px", color: "#2C4457", lineHeight: 1.4, margin: "12px 0 0 0" }}>
                  &ldquo;Chaque site, une écriture.&rdquo;
                </p>
                {/* Signature SVG */}
                <div style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid rgba(44, 68, 87, 0.1)" }}>
                  <svg width="100" height="24" viewBox="0 0 100 24" fill="none" aria-hidden="true">
                    <path
                      d="M 4 18 Q 10 8, 18 14 Q 24 18, 30 10 T 50 12 Q 58 16, 66 8 Q 72 4, 80 12 T 96 10"
                      stroke="#2C4457"
                      strokeWidth="1.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Card 3: 24h */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE_EXPO }}
              style={{
                position: isDesktop ? "absolute" : "relative",
                bottom: isDesktop ? "40px" : undefined,
                right: isDesktop ? "40px" : undefined,
                width: isDesktop ? "200px" : "100%",
              }}
            >
              <div
                style={{
                  animation: isDesktop && !prefersReducedMotion ? "floatCard3 7s ease-in-out infinite" : "none",
                  padding: "20px",
                  background: "linear-gradient(135deg, #2C4457 0%, #425D72 100%)",
                  color: "#FFFFFF",
                  borderRadius: "16px",
                  boxShadow: "0 4px 12px rgba(44, 68, 87, 0.15), 0 20px 40px rgba(44, 68, 87, 0.2)",
                  position: "relative",
                }}
              >
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#E8D7B0", margin: "0 0 12px 0" }}>
                  Garantie
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "48px", color: "#FFFFFF", lineHeight: 1, margin: "0 0 4px 0" }}>
                  24h
                </p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "rgba(255, 255, 255, 0.85)", margin: "0 0 16px 0" }}>
                  Réponse maximum
                </p>

                {/* En ligne avec glow ring */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
                  <span style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#C9A96E",
                    boxShadow: "0 0 0 3px rgba(201, 169, 110, 0.25)",
                    animation: !prefersReducedMotion ? "onlineGlow 2s ease-in-out infinite" : "none",
                    flexShrink: 0,
                  }} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#E8D7B0", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    En ligne
                  </span>
                </div>

                {/* Horloge animée */}
                <div style={{ position: "absolute", bottom: "16px", right: "16px", width: "32px", height: "32px", opacity: 0.4 }}>
                  <svg viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" stroke="#E8D7B0" strokeWidth="1" fill="none" />
                    <circle cx="16" cy="16" r="1.5" fill="#E8D7B0" />
                    <motion.line
                      x1="16"
                      y1="16"
                      x2="16"
                      y2="6"
                      stroke="#E8D7B0"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      style={{ transformOrigin: "16px 16px" }}
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={prefersReducedMotion ? undefined : { duration: 60, ease: "linear", repeat: Infinity }}
                    />
                    <motion.line
                      x1="16"
                      y1="16"
                      x2="22"
                      y2="16"
                      stroke="#E8D7B0"
                      strokeWidth="1"
                      strokeLinecap="round"
                      style={{ transformOrigin: "16px 16px" }}
                      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                      transition={prefersReducedMotion ? undefined : { duration: 10, ease: "linear", repeat: Infinity }}
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator éditorial */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        style={{
          position: "absolute",
          bottom: "clamp(24px, 4vw, 48px)",
          left: "clamp(20px, 5vw, 48px)",
          display: isDesktop ? "flex" : "none",
          alignItems: "center",
          gap: "12px",
          zIndex: 10,
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          style={{ animation: prefersReducedMotion ? "none" : "scrollArrow 2.5s ease-in-out infinite" }}
        >
          <path d="M 10 12 L 20 22 L 30 12" stroke="#2C4457" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 20 6 L 20 22" stroke="#2C4457" strokeWidth="1" strokeLinecap="round" />
          <circle cx="20" cy="30" r="2" fill="#C9A96E" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{
            fontFamily: "var(--font-display)",
            fontSize: "16px",
            fontStyle: "italic",
            color: "#2C4457",
            lineHeight: 1.2,
          }}>
            Défiler
          </span>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "rgba(102, 102, 102, 0.7)",
            marginTop: "2px",
          }}>
            08 sections
          </span>
        </div>
      </motion.div>
    </section>
  );
}

interface FloatingParticleProps {
  delay: number;
  top: string;
  left: string;
  size?: number;
}

function FloatingParticle({ delay, top, left, size = 3 }: FloatingParticleProps) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.8, 0.4, 0.8, 0],
        y: [-10, -30, -20, -35, -15],
        x: [0, 5, -3, 2, 0],
        scale: [0, 1, 0.8, 1, 0.5],
      }}
      transition={{ duration: 8 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
      style={{
        position: "absolute",
        top,
        left,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        background: "#C9A96E",
        boxShadow: "0 0 12px rgba(201, 169, 110, 0.5)",
        pointerEvents: "none",
        zIndex: 3,
      }}
    />
  );
}

function HeroCTAPrimary() {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      href="#packs"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "14px 28px",
        background: "#2C4457",
        color: "#FFFFFF",
        borderRadius: "10px",
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        fontWeight: 500,
        textDecoration: "none",
        boxShadow: hovered
          ? "0 8px 32px rgba(44, 68, 87, 0.3)"
          : "0 2px 8px rgba(44, 68, 87, 0.1)",
        transition: "box-shadow 0.3s ease",
        position: "relative",
        overflow: "hidden",
      }}
    >
      Voir les packs
      <ArrowRight
        size={16}
        style={{
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "transform 0.2s ease",
        }}
      />
    </Link>
  );
}

function HeroCTASecondary() {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      href="#contact"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "14px 28px",
        background: hovered ? "#2C4457" : "transparent",
        color: hovered ? "#FFFFFF" : "#2C4457",
        border: "1.5px solid #2C4457",
        borderRadius: "10px",
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        fontWeight: 500,
        textDecoration: "none",
        transition: "background 0.2s ease, color 0.2s ease",
      }}
    >
      Appel gratuit · 30 min
      <Calendar
        size={16}
        style={{
          transform: hovered ? "rotate(12deg)" : "rotate(0deg)",
          transition: "transform 0.2s ease",
        }}
      />
    </Link>
  );
}

function StatDivider() {
  return (
    <div
      style={{
        width: "1px",
        height: "32px",
        background: "rgba(44, 68, 87, 0.15)",
        flexShrink: 0,
      }}
    />
  );
}

interface ProjectStepProps {
  done?: boolean;
  inProgress?: boolean;
  label: string;
  date: string;
}

function ProjectStep({ done, inProgress, label, date }: ProjectStepProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {done ? (
        <Check size={12} color="#C9A96E" style={{ flexShrink: 0 }} />
      ) : inProgress ? (
        <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#D4A5A5", flexShrink: 0 }} />
      ) : (
        <div style={{ width: "12px", height: "12px", borderRadius: "50%", border: "1px dashed #666666", flexShrink: 0 }} />
      )}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: done || inProgress ? "#3D3D3D" : "rgba(102, 102, 102, 0.6)",
        }}
      >
        {label} · {date}
      </span>
    </div>
  );
}
