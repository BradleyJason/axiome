"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import MagneticButton from "@/components/ui/MagneticButton";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Offres", href: "/offres" },
  { label: "Réalisations", href: "#portfolio" },
  { label: "Processus", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsLight(document.documentElement.classList.contains("light"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: isLight ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.85)",
        borderBottom: scrolled
          ? isLight ? "1px solid #E4E4E7" : "1px solid #1F1F1F"
          : "1px solid transparent",
        transition: "border-color 0.2s ease, background-color 0.2s ease",
      }}
    >
      <ScrollProgressBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect width="32" height="32" rx="6" fill="#4F7FFF"/>
            <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fontWeight="700" fill="white">A.</text>
          </svg>
          <span
            className="font-display text-xl font-bold"
            style={{ color: isLight ? "#09090B" : "#F0F0F0" }}
          >
            Axiome<span className="text-accent">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm transition-colors duration-200 hover:text-primary"
              style={{ color: isLight ? "#71717A" : "rgba(255,255,255,0.70)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <MagneticButton className="hidden md:block">
            <a
              href="#contact"
              className="rounded-md bg-accent px-4 py-2 font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover block"
            >
              Prendre contact
            </a>
          </MagneticButton>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="transition-colors duration-200 hover:text-primary md:hidden"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            style={{ color: isLight ? "#71717A" : "rgba(255,255,255,0.60)" }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            variants={{
              open: { height: "auto", opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
              closed: { height: 0, opacity: 0, transition: { duration: 0.2, ease: "easeIn" } },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <nav className="flex flex-col gap-4 px-6 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut", delay: i * 0.05 }}
                  className="font-sans text-sm text-muted transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: "easeOut", delay: NAV_LINKS.length * 0.05 }}
                className="mt-2 rounded-md bg-accent px-4 py-2 text-center font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                Prendre contact
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
