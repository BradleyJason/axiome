"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import RevealH2 from "@/components/ui/RevealH2";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TRUST_PILLS = ["Réponse sous 24h", "Sans engagement", "Devis offert"];

const CONTACT_ROWS = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@axiome-studio.fr",
    href: "mailto:contact@axiome-studio.fr",
    accentColor: "#C9A96E",
    accentSoft: "rgba(201, 169, 110, 0.1)",
    borderColor: "rgba(201, 169, 110, 0.3)",
    isLast: false,
  },
  {
    icon: Clock,
    label: "Réponse",
    value: "Sous 24h, du lundi au vendredi",
    href: undefined,
    accentColor: "#2C4457",
    accentSoft: "rgba(44, 68, 87, 0.08)",
    borderColor: "rgba(44, 68, 87, 0.2)",
    isLast: false,
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "Paris et Île-de-France, partout en France à distance",
    href: undefined,
    accentColor: "#D4A5A5",
    accentSoft: "rgba(212, 165, 165, 0.1)",
    borderColor: "rgba(212, 165, 165, 0.3)",
    isLast: true,
  },
];

function CTACard({ reduced }: { reduced: boolean | null }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
    >
      <div style={{
        position: "relative",
        padding: "clamp(40px, 5vw, 56px)",
        background: "linear-gradient(180deg, #FFFFFF 0%, #FAF6EE 100%)",
        border: "1px solid #E8E6E1",
        borderRadius: "20px",
        boxShadow: "0 4px 16px rgba(44, 68, 87, 0.04), 0 20px 48px rgba(44, 68, 87, 0.06)",
        overflow: "hidden",
      }}>
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: "10%",
            right: "10%",
            height: "2px",
            background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
          }}
        />

        <h3 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(24px, 3vw, 34px)",
          fontWeight: 400,
          color: "#0A0A0A",
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
          margin: "0 0 16px 0",
        }}>
          Un formulaire,{" "}
          <span style={{ fontStyle: "italic", color: "#2C4457" }}>une réponse sous 24h</span>.
        </h3>

        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          color: "#3D3D3D",
          lineHeight: 1.65,
          margin: "0 0 32px 0",
        }}>
          Prenez 3 minutes pour décrire votre projet. Je reviens avec une estimation claire, par email, sans appel imposé ni mise en scène commerciale.
        </p>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "36px",
        }}>
          {TRUST_PILLS.map((pill) => (
            <span key={pill} style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 14px",
              background: "rgba(44, 68, 87, 0.05)",
              border: "1px solid rgba(44, 68, 87, 0.12)",
              borderRadius: "99px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
              color: "#2C4457",
            }}>
              <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#C9A96E", flexShrink: 0 }} />
              {pill}
            </span>
          ))}
        </div>

        <Link
          href="/contact"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            position: "relative",
            overflow: "hidden",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            width: "100%",
            padding: "16px 24px",
            background: "#2C4457",
            color: "#FFFFFF",
            borderRadius: "10px",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            fontWeight: 500,
            textDecoration: "none",
            transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
            boxShadow: hovered
              ? "0 8px 24px rgba(44, 68, 87, 0.3), 0 0 20px rgba(201, 169, 110, 0.2)"
              : "0 2px 8px rgba(44, 68, 87, 0.15)",
            transform: hovered ? "translateY(-1px)" : "translateY(0)",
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
              background: "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.3) 50%, transparent 100%)",
              transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
            }}
          />
          <span style={{ position: "relative", zIndex: 1 }}>Remplir le formulaire</span>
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

        <p style={{
          marginTop: "20px",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#999999",
        }}>
          Paris &amp; remote · Du lundi au vendredi · SSL sécurisé
        </p>
      </div>
    </motion.div>
  );
}

export default function SectionContact() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(88px, 11vw, 140px)",
        background: "#FAFAF8",
        scrollMarginTop: "80px",
      }}
    >
      <style>{`
        @keyframes contactBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -15px) scale(1.05); }
        }
        @keyframes contactBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
        }
      `}</style>

      <div style={{
        position: "absolute",
        top: "8%",
        left: "-5%",
        width: "420px",
        height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "contactBlob1 28s ease-in-out infinite",
      }} />

      <div style={{
        position: "absolute",
        bottom: "15%",
        right: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.1) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "contactBlob2 32s ease-in-out infinite",
      }} />

      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "6%",
          right: "4%",
          width: "240px",
          height: "240px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#2C4457" strokeWidth="0.5" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#C9A96E" strokeWidth="0.6" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
      </svg>

      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "3%",
        width: "160px",
        height: "160px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.4,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
      }} />

      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "0.9fr 1.1fr" : "1fr",
        gap: isDesktop ? "72px" : "48px",
        alignItems: "start",
      }}>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}>
            <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#2C4457",
              fontWeight: 500,
            }}>
              Contact
            </span>
          </div>

          <div style={{ position: "relative", paddingLeft: "24px", marginBottom: "28px" }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: "3px",
                background: "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
                borderRadius: "2px",
              }}
            />
            <RevealH2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4.6vw, 52px)",
              fontWeight: 400,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              margin: 0,
            }}>
              {"Démarrons "}
              <span style={{
                fontStyle: "italic",
                color: "#2C4457",
                position: "relative",
                display: "inline-block",
              }}>
                votre projet
                <svg
                  style={{ position: "absolute", bottom: "-5px", left: 0, width: "100%", height: "6px" }}
                  viewBox="0 0 200 6"
                  preserveAspectRatio="none"
                >
                  <path d="M 2 3 Q 25 1 50 3 T 100 3 T 150 3 T 198 3" stroke="#C9A96E" strokeWidth="1.5" fill="none" />
                </svg>
              </span>
              {"."}
            </RevealH2>
          </div>

          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "16px",
            color: "#3D3D3D",
            lineHeight: 1.7,
            margin: "0 0 40px 0",
            maxWidth: "460px",
          }}>
            {"Décrivez votre besoin en quelques lignes. Je reviens vers vous sous "}
            <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>24 heures</span>
            {" avec une première estimation."}
          </p>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            borderTop: "1px solid rgba(44, 68, 87, 0.12)",
            borderBottom: "1px solid rgba(44, 68, 87, 0.12)",
          }}>
            {CONTACT_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "36px 1fr",
                    gap: "16px",
                    alignItems: "center",
                    padding: "18px 4px",
                    borderBottom: row.isLast ? "none" : "1px solid rgba(44, 68, 87, 0.08)",
                  }}
                >
                  <div style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: row.accentSoft,
                    border: `1px solid ${row.borderColor}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={15} color={row.accentColor} strokeWidth={1.8} />
                  </div>
                  <div>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.14em",
                      color: "#999999",
                      display: "block",
                      marginBottom: "2px",
                    }}>
                      {row.label}
                    </span>
                    {row.href ? (
                      <a
                        href={row.href}
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                          color: row.accentColor,
                          fontWeight: 500,
                          textDecoration: "none",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.75"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: "#3D3D3D",
                        fontWeight: 500,
                      }}>
                        {row.value}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            marginTop: "32px",
            paddingLeft: "16px",
            borderLeft: "2px solid #C9A96E",
          }}>
            <p style={{
              fontFamily: "var(--font-display)",
              fontSize: "15px",
              fontStyle: "italic",
              color: "#666666",
              lineHeight: 1.5,
              margin: 0,
            }}>
              Chaque projet commence par une conversation. Prenez le temps {"qu'il"} faut pour décrire le vôtre.
            </p>
          </div>
        </motion.div>

        <CTACard reduced={reduced} />
      </div>
    </section>
  );
}
