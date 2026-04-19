"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Offres", href: "/offres" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Contact", href: "/contact" },
];

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function NavLinkItem({ label, href }: NavLinkItem) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      style={{
        position: "relative",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 500,
        color: hovered ? "#0A0A0A" : "#3D3D3D",
        letterSpacing: "-0.01em",
        textDecoration: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        backgroundColor: hovered ? "rgba(232, 230, 225, 0.4)" : "transparent",
        transition: "color 200ms ease-out, background-color 200ms ease-out",
        display: "inline-block",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: "6px",
          left: "14px",
          right: "14px",
          height: "1px",
          backgroundColor: "#0A0A0A",
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left center",
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </Link>
  );
}

function LogoLink({ reduced }: { reduced: boolean | null }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/"
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontFamily: "var(--font-display)",
        fontSize: "clamp(24px, 2.5vw, 28px)",
        fontWeight: 500,
        color: "#0A0A0A",
        letterSpacing: "-0.02em",
        textDecoration: "none",
        opacity: hovered ? 0.8 : 1,
        transition: "opacity 200ms ease-out",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span>Axiome</span>
      <span
        style={{
          color: "#D4A5A5",
          opacity: (!reduced && hovered) ? 1 : 0,
          transform: (!reduced && hovered) ? "translateX(0)" : "translateX(-4px)",
          transition: "opacity 300ms cubic-bezier(0.16, 1, 0.3, 1), transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
          marginLeft: "1px",
        }}
      >
        .
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();
  const rafRef = useRef<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY >= 40);
        rafRef.current = null;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const headerBg = scrolled ? "rgba(250, 250, 248, 0.72)" : "transparent";
  const headerBorder = scrolled ? "1px solid #E8E6E1" : "1px solid transparent";

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "72px",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(20px, 5vw, 32px)",
          backgroundColor: headerBg,
          borderBottom: headerBorder,
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "background-color 250ms ease-out, border-color 250ms ease-out, backdrop-filter 250ms ease-out",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <LogoLink reduced={reduced} />

          <nav
            aria-label="Navigation principale"
            style={{
              display: isDesktop ? "flex" : "none",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {NAV_LINKS.map((link) => (
              <NavLinkItem key={link.href} label={link.label} href={link.href} />
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link
              href="/contact"
              style={{
                display: isDesktop ? "inline-block" : "none",
                padding: "10px 20px",
                backgroundColor: "#0A0A0A",
                color: "#FFFFFF",
                borderRadius: "8px",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                transition: "opacity 200ms ease-out",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Réserver un appel
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              style={{
                display: isDesktop ? "none" : "flex",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                color: "#0A0A0A",
                alignItems: "center",
              }}
              suppressHydrationWarning
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE_EXPO }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              backgroundColor: "rgba(250, 250, 248, 0.98)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "32px",
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
              style={{
                position: "absolute",
                top: "20px",
                right: "clamp(20px, 5vw, 32px)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                color: "#0A0A0A",
                display: "flex",
                alignItems: "center",
              }}
              suppressHydrationWarning
            >
              <X size={24} />
            </button>

            <nav
              aria-label="Navigation principale mobile"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE_EXPO,
                    delay: reduced ? 0 : i * 0.06,
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "32px",
                      fontWeight: 400,
                      color: "#0A0A0A",
                      textDecoration: "none",
                      textAlign: "center",
                      padding: "4px 16px",
                      transition: "opacity 200ms ease-out",
                      letterSpacing: "-0.01em",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.6")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                ease: EASE_EXPO,
                delay: reduced ? 0 : NAV_LINKS.length * 0.06,
              }}
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "inline-block",
                  padding: "14px 32px",
                  backgroundColor: "#0A0A0A",
                  color: "#FFFFFF",
                  borderRadius: "8px",
                  fontFamily: "var(--font-body)",
                  fontSize: "16px",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "opacity 200ms ease-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Réserver un appel
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
