"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, Linkedin, ExternalLink } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FinalCTA() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/#contact"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        alignSelf: "flex-start",
        padding: "14px 26px",
        background: "#FAF6EE",
        color: "#2C4457",
        borderRadius: "99px",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 500,
        textDecoration: "none",
        letterSpacing: "-0.01em",
        boxShadow: hovered
          ? "0 8px 24px rgba(0, 0, 0, 0.25), 0 0 20px rgba(201, 169, 110, 0.3)"
          : "0 2px 8px rgba(0, 0, 0, 0.15)",
        transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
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
          background: "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.4) 50%, transparent 100%)",
          transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>Démarrer un projet</span>
      <ArrowRight
        size={14}
        style={{
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative",
          zIndex: 1,
        }}
      />
    </Link>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "inline-block",
        fontFamily: "var(--font-body)",
        fontSize: "13.5px",
        color: hovered ? "#FAF6EE" : "rgba(250, 246, 238, 0.7)",
        textDecoration: "none",
        transition: "color 250ms ease-out",
        letterSpacing: "-0.005em",
      }}
    >
      {label}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-2px",
          left: 0,
          width: hovered ? "100%" : "0%",
          height: "1px",
          background: "#C9A96E",
          transition: "width 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </Link>
  );
}

function FooterColumn({
  title,
  links,
  delay,
  reduced,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
  delay: number;
  reduced: boolean | null;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE_EXPO, delay }}
    >
      <h4 style={{
        fontFamily: "var(--font-mono)",
        fontSize: "10px",
        textTransform: "uppercase",
        letterSpacing: "0.16em",
        color: "#C9A96E",
        fontWeight: 600,
        margin: "0 0 20px 0",
      }}>
        {title}
      </h4>
      <ul style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}>
        {links.map((link, i) => (
          <li key={i}>
            <FooterLink href={link.href} label={link.label} />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function SocialLink({
  href,
  label,
  icon,
  external,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        background: hovered ? "rgba(201, 169, 110, 0.15)" : "rgba(250, 246, 238, 0.04)",
        border: `1px solid ${hovered ? "#C9A96E" : "rgba(250, 246, 238, 0.15)"}`,
        color: hovered ? "#C9A96E" : "rgba(250, 246, 238, 0.7)",
        textDecoration: "none",
        transition: "background 300ms ease-out, border-color 300ms ease-out, color 300ms ease-out",
      }}
    >
      {icon}
    </a>
  );
}

function LegalLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        fontFamily: "var(--font-mono)",
        fontSize: "11px",
        color: hovered ? "#C9A96E" : "rgba(250, 246, 238, 0.5)",
        textDecoration: "none",
        letterSpacing: "0.04em",
        transition: "color 250ms ease-out",
      }}
    >
      {label}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-2px",
          left: 0,
          width: hovered ? "100%" : "0%",
          height: "1px",
          background: "#C9A96E",
          transition: "width 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </Link>
  );
}

export default function Footer() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#2C4457",
        color: "#FAF6EE",
        paddingTop: "clamp(64px, 8vw, 96px)",
        paddingBottom: "32px",
      }}
    >
      {/* Glow or haut droite */}
      <div style={{
        position: "absolute",
        top: "-10%",
        right: "-5%",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, transparent 65%)",
        filter: "blur(100px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Glow rose poudré bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "-10%",
        left: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212, 165, 165, 0.08) 0%, transparent 65%)",
        filter: "blur(100px)",
        zIndex: 0,
        pointerEvents: "none",
      }} />

      {/* Arc dashed concentrique haut gauche */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "5%",
          left: "2%",
          width: "220px",
          height: "220px",
          opacity: 0.15,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#C9A96E" strokeWidth="0.6" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#FAF6EE" strokeWidth="0.5" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Watermark géant */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-30px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-display)",
          fontSize: "clamp(180px, 24vw, 380px)",
          fontStyle: "italic",
          fontWeight: 400,
          color: "#FAF6EE",
          opacity: 0.04,
          letterSpacing: "-0.04em",
          lineHeight: 0.9,
          whiteSpace: "nowrap",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        Axiome
      </div>

      {/* Zone haute : manifesto + CTA */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "0 auto 72px",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "1.3fr 1fr" : "1fr",
        gap: isDesktop ? "64px" : "40px",
        alignItems: "center",
      }}>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}>
            <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#C9A96E",
              fontWeight: 500,
            }}>
              Axiome Web Studio
            </span>
          </div>

          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4.6vw, 52px)",
            fontWeight: 400,
            color: "#FAF6EE",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
          }}>
            {"Le web premium, "}
            <span style={{
              fontStyle: "italic",
              color: "#C9A96E",
              position: "relative",
              display: "inline-block",
            }}>
              rendu accessible
              <svg
                style={{ position: "absolute", bottom: "-5px", left: 0, width: "100%", height: "6px" }}
                viewBox="0 0 200 6"
                preserveAspectRatio="none"
              >
                <path d="M 2 3 Q 25 1 50 3 T 100 3 T 150 3 T 198 3" stroke="#E8D7B0" strokeWidth="1.5" fill="none" />
              </svg>
            </span>
            {"."}
          </h2>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            color: "rgba(250, 246, 238, 0.75)",
            lineHeight: 1.65,
            margin: 0,
          }}>
            Un projet en tête ? Prenons 30 minutes pour en discuter. Sans engagement, sans mise en scène commerciale.
          </p>
          <FinalCTA />
        </motion.div>
      </div>

      {/* Ligne or séparatrice */}
      <div
        aria-hidden="true"
        style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 32px)" }}
      >
        <div style={{
          width: "100%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201, 169, 110, 0.4), transparent)",
        }} />
      </div>

      {/* Zone milieu : navigation 4 colonnes */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "64px auto 56px",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "1.2fr 1fr 1fr 1fr" : "1fr 1fr",
        gap: isDesktop ? "48px" : "40px",
      }}>
        {/* Colonne 1 : logo + tagline + réseaux */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C9A96E" }} />
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "24px",
              fontStyle: "italic",
              fontWeight: 400,
              color: "#FAF6EE",
              letterSpacing: "-0.01em",
            }}>
              Axiome
            </span>
          </div>

          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: "rgba(250, 246, 238, 0.55)",
            lineHeight: 1.6,
            margin: "0 0 24px 0",
            maxWidth: "280px",
          }}>
            Studio web solo spécialisé dans les sites premium sur-mesure. Paris et partout en France à distance.
          </p>

          <div style={{ display: "flex", gap: "10px" }}>
            <SocialLink
              href="mailto:contact@axiome-studio.fr"
              label="Email"
              icon={<Mail size={14} strokeWidth={1.8} />}
            />
            <SocialLink
              href="https://www.linkedin.com/in/jason-bradley"
              label="LinkedIn"
              icon={<Linkedin size={14} strokeWidth={1.8} />}
              external
            />
            <SocialLink
              href="https://www.malt.fr/profile/jasonbradley"
              label="Malt"
              icon={<ExternalLink size={14} strokeWidth={1.8} />}
              external
            />
          </div>
        </motion.div>

        <FooterColumn
          title="Navigation"
          delay={0.1}
          reduced={reduced}
          links={[
            { label: "Accueil", href: "/" },
            { label: "Offres", href: "/#offres" },
            { label: "Tarifs", href: "/#tarifs" },
            { label: "Contact", href: "/#contact" },
          ]}
        />

        <FooterColumn
          title="Les packs"
          delay={0.15}
          reduced={reduced}
          links={[
            { label: "Pack Flash", href: "/offres/flash" },
            { label: "Pack Vitrine", href: "/offres/vitrine" },
            { label: "Pack IA Tech", href: "/offres/ia-tech" },
            { label: "Maintenance", href: "/#maintenance" },
          ]}
        />

        <FooterColumn
          title="Ressources"
          delay={0.2}
          reduced={reduced}
          links={[
            { label: "Processus", href: "/#processus" },
            { label: "Manifesto", href: "/#philosophie" },
            { label: "Fondateur", href: "/#fondateur" },
            { label: "FAQ", href: "/#faq" },
          ]}
        />
      </div>

      {/* Ligne séparatrice avant légal */}
      <div
        aria-hidden="true"
        style={{ position: "relative", zIndex: 2, maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px, 5vw, 32px)" }}
      >
        <div style={{ width: "100%", height: "1px", background: "rgba(250, 246, 238, 0.12)" }} />
      </div>

      {/* Zone basse : légal */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1200px",
        margin: "32px auto 0",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "flex",
        flexDirection: isDesktop ? "row" : "column",
        alignItems: isDesktop ? "center" : "flex-start",
        justifyContent: "space-between",
        gap: "16px",
      }}>
        <div style={{
          display: "flex",
          flexDirection: isDesktop ? "row" : "column",
          alignItems: isDesktop ? "center" : "flex-start",
          gap: isDesktop ? "20px" : "6px",
        }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "rgba(250, 246, 238, 0.45)",
            letterSpacing: "0.08em",
          }}>
            © {currentYear} Axiome Web Studio
          </span>
          {isDesktop && (
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "rgba(250, 246, 238, 0.45)",
              letterSpacing: "0.08em",
            }}>
              ·
            </span>
          )}
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "rgba(250, 246, 238, 0.45)",
            letterSpacing: "0.08em",
          }}>
            Jason Bradley, fondateur
          </span>
        </div>

        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <LegalLink href="/mentions-legales" label="Mentions légales" />
          <LegalLink href="/politique-confidentialite" label="Politique de confidentialité" />
          <LegalLink href="/cgv" label="CGV" />
        </div>
      </div>
    </footer>
  );
}
