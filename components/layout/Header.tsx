"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import MagneticButton from "@/components/ui/MagneticButton";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Offres", href: "#offres" },
  { label: "Réalisations", href: "#portfolio" },
  { label: "Processus", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-base/80 backdrop-blur-md"
      style={{
        borderBottom: scrolled ? "1px solid #1F1F1F" : "1px solid transparent",
        transition: "border-color 0.2s ease",
      }}
    >
      <ScrollProgressBar />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="font-display text-xl font-bold text-primary">
          Axiome<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-muted transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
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
            className="text-muted transition-colors duration-200 hover:text-primary md:hidden"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-surface px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-sans text-sm text-muted transition-colors duration-200 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-accent px-4 py-2 text-center font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
            >
              Prendre contact
            </a>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
