"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function EmailLink() {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#666666",
        }}
      >
        Ecrire
      </span>
      <a
        href="mailto:contact@axiome-studio.fr"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "12px",
          fontFamily: "var(--font-body)",
          fontSize: "clamp(24px, 3vw, 32px)",
          fontWeight: 500,
          color: "#0A0A0A",
          textDecoration: "none",
          borderBottom: hovered ? "1px solid #0A0A0A" : "1px solid transparent",
          paddingBottom: "4px",
          transition: "border-color 300ms ease-out",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        contact@axiome-studio.fr
        <ArrowUpRight
          size={24}
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateX(0)" : "translateX(-4px)",
            transition: "opacity 300ms cubic-bezier(0.16, 1, 0.3, 1), transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            flexShrink: 0,
          }}
        />
      </a>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      style={{
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        color: hovered ? "#0A0A0A" : "#666666",
        textDecoration: "none",
        borderBottom: hovered ? "1px solid #0A0A0A" : "1px solid transparent",
        paddingBottom: "1px",
        transition: "color 200ms ease-out, border-color 200ms ease-out",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  const reduced = useReducedMotion();

  return (
    <motion.footer
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: EASE_EXPO }}
      style={{
        position: "relative",
        borderTop: "1px solid #E8E6E1",
        paddingTop: "clamp(64px, 10vw, 96px)",
        paddingBottom: "clamp(32px, 6vw, 64px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "48px",
          }}
        >
          <div style={{ maxWidth: "500px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(48px, 6vw, 80px)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#0A0A0A",
                margin: 0,
              }}
            >
              Un projet en tête ?
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "#3D3D3D",
                marginTop: "16px",
                lineHeight: 1.6,
              }}
            >
              Discutons de votre vision, sans engagement.
            </p>
          </div>

          <EmailLink />
        </div>

        <div
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#E8E6E1",
            marginTop: "64px",
            marginBottom: "32px",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: "#666666",
            }}
          >
            <span style={{ fontWeight: 500, color: "#0A0A0A" }}>© 2026 Axiome</span>
            <span style={{ margin: "0 4px" }}>·</span>
            <FooterLink href="/mentions-legales">Mentions légales</FooterLink>
            <span style={{ margin: "0 4px" }}>·</span>
            <FooterLink href="/politique-confidentialite">Politique de confidentialité</FooterLink>
          </div>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontStyle: "italic",
              color: "#999999",
              margin: 0,
            }}
          >
            Fait à Paris, avec exigence.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
