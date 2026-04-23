"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

interface NavLinkData {
  label: string;
  href: string;
  accentColor: string;
}

const NAV_LINKS: NavLinkData[] = [
  { label: "Accueil",     href: "/",            accentColor: "#2C4457" },
  { label: "Offres",      href: "/offres",      accentColor: "#2C4457" },
  { label: "Maintenance", href: "/maintenance", accentColor: "#2C4457" },
  { label: "Contact",     href: "/contact",     accentColor: "#2C4457" },
];

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function NavLink({ label, href, accentColor }: NavLinkData) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "8px 14px",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 500,
        color: hovered ? accentColor : "#3D3D3D",
        textDecoration: "none",
        letterSpacing: "-0.01em",
        transition: "color 300ms ease-out",
        position: "relative",
      }}
    >
      <span style={{ position: "relative" }}>
        {label}
        <span style={{
          position: "absolute",
          bottom: "-4px",
          left: 0,
          width: hovered ? "100%" : "0%",
          height: "1.5px",
          background: accentColor,
          transition: "width 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }} />
      </span>
    </Link>
  );
}

function LogoAxiome({ reduced }: { reduced: boolean | null }) {
  const [logoHovered, setLogoHovered] = useState(false);

  return (
    <Link
      href="/"
      onMouseEnter={() => setLogoHovered(true)}
      onMouseLeave={() => setLogoHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        textDecoration: "none",
      }}
    >
      <span style={{
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#C9A96E",
        boxShadow: logoHovered
          ? "0 0 16px rgba(201, 169, 110, 1)"
          : "0 0 10px rgba(201, 169, 110, 0.7)",
        transform: logoHovered ? "scale(1.3)" : "scale(1)",
        transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease-out",
        animation: reduced ? "none" : "logoGoldPulse 2.5s ease-in-out infinite",
        flexShrink: 0,
      }} />
      <span style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(22px, 2.4vw, 26px)",
        fontStyle: "italic",
        fontWeight: 400,
        color: logoHovered ? "#2C4457" : "#0A0A0A",
        letterSpacing: "-0.01em",
        transform: logoHovered ? "translateX(2px)" : "translateX(0)",
        transition: "color 300ms ease-out, transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        Axiome
      </span>
    </Link>
  );
}

function CTAButton({ isDesktop }: { isDesktop: boolean | null }) {
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <Link
      href="/contact"
      onMouseEnter={() => setCtaHovered(true)}
      onMouseLeave={() => setCtaHovered(false)}
      style={{
        display: isDesktop ? "inline-flex" : "none",
        alignItems: "center",
        gap: "10px",
        padding: "11px 22px",
        background: "#2C4457",
        color: "#FFFFFF",
        borderRadius: "99px",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 500,
        textDecoration: "none",
        letterSpacing: "-0.01em",
        position: "relative",
        overflow: "hidden",
        boxShadow: ctaHovered
          ? "0 8px 24px rgba(44, 68, 87, 0.3), 0 0 20px rgba(201, 169, 110, 0.2)"
          : "0 2px 8px rgba(44, 68, 87, 0.15)",
        transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
        transform: ctaHovered ? "translateY(-1px)" : "translateY(0)",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: ctaHovered ? "100%" : "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.3) 50%, transparent 100%)",
          transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      <Calendar
        size={14}
        style={{
          transform: ctaHovered ? "rotate(10deg) scale(1.1)" : "rotate(0deg) scale(1)",
          transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>
        Appel gratuit · 30 min
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();
  const rafRef = useRef<number | null>(null);
  const isDesktop = useMediaQuery("(min-width: 900px)");

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY >= 50);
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

  return (
    <>
      <style>{`
        @keyframes logoGoldPulse {
          0%, 100% { transform: scale(1); opacity: 0.9; box-shadow: 0 0 10px rgba(201, 169, 110, 0.7); }
          50% { transform: scale(1.2); opacity: 1; box-shadow: 0 0 14px rgba(201, 169, 110, 0.9); }
        }
      `}</style>

      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: isDesktop ? "76px" : "68px",
          display: "flex",
          alignItems: "center",
          padding: "0 clamp(20px, 5vw, 40px)",
          background: scrolled ? "rgba(250, 246, 238, 0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px) saturate(1.4)" : "none",
          transition: "background 350ms ease-out, backdrop-filter 350ms ease-out",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <LogoAxiome reduced={reduced} />

          <nav
            aria-label="Navigation principale"
            style={{
              display: isDesktop ? "flex" : "none",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                label={link.label}
                href={link.href}
                accentColor={link.accentColor}
              />
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <CTAButton isDesktop={isDesktop} />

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
                padding: "8px",
                color: "#2C4457",
                alignItems: "center",
              }}
              suppressHydrationWarning
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {scrolled && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "1px",
              background: "linear-gradient(90deg, transparent 0%, rgba(201, 169, 110, 0.4) 20%, rgba(201, 169, 110, 0.6) 50%, rgba(201, 169, 110, 0.4) 80%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
        )}
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE_EXPO }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              background: "linear-gradient(135deg, #FAF6EE 0%, #EDE4D3 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "32px",
              padding: "32px",
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer le menu"
              style={{
                position: "absolute",
                top: "20px",
                right: "clamp(20px, 5vw, 32px)",
                background: "rgba(44, 68, 87, 0.08)",
                border: "1px solid rgba(44, 68, 87, 0.15)",
                borderRadius: "50%",
                width: "44px",
                height: "44px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2C4457",
              }}
              suppressHydrationWarning
            >
              <X size={20} />
            </button>

            <nav
              aria-label="Navigation principale mobile"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_EXPO, delay: reduced ? 0 : i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "inline-flex",
                      alignItems: "baseline",
                      padding: "8px 16px",
                      fontFamily: "var(--font-display)",
                      fontSize: "32px",
                      fontStyle: "italic",
                      color: "#0A0A0A",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EXPO, delay: reduced ? 0 : NAV_LINKS.length * 0.06 }}
            >
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "14px 28px",
                  background: "#2C4457",
                  color: "#FFFFFF",
                  borderRadius: "99px",
                  fontFamily: "var(--font-body)",
                  fontSize: "16px",
                  fontWeight: 500,
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(44, 68, 87, 0.3)",
                }}
              >
                <Calendar size={16} />
                Appel gratuit · 30 min
              </Link>
            </motion.div>

            <div style={{
              position: "absolute",
              bottom: "32px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}>
              <span style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#C9A96E",
                animation: reduced ? "none" : "availPulse 2.2s ease-in-out infinite",
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.15em",
                color: "#666666",
                whiteSpace: "nowrap",
              }}>
                Studio web premium · Paris 2026
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
