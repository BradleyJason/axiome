"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTAFlottant() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const contactEl = document.getElementById("contact");

    const observer = contactEl
      ? new IntersectionObserver(
          ([entry]) => setContactVisible(entry.isIntersecting),
          { threshold: 0.1 }
        )
      : null;

    if (contactEl && observer) observer.observe(contactEl);

    const handleScroll = () => {
      if (window.scrollY > 300) {
        if (!timerRef.current) {
          timerRef.current = setTimeout(() => setVisible(true), 3000);
        }
      } else {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (observer) observer.disconnect();
    };
  }, []);

  const show = visible && !dismissed && !contactVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={
            reduced
              ? {
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.4 } },
                  exit: { opacity: 0, transition: { duration: 0.3 } },
                }
              : {
                  hidden: { opacity: 0, x: 100 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
                  exit: { opacity: 0, x: 100, transition: { duration: 0.3, ease: "easeIn" } },
                }
          }
          className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-50"
        >
          <MagneticButton>
            <a
              href="#contact"
              className="flex flex-col rounded-lg md:rounded-xl bg-accent px-3 py-2 md:px-5 md:py-3 transition-colors duration-200 hover:bg-accent-hover"
              style={{ boxShadow: "0 8px 30px rgba(79,127,255,0.35)" }}
              suppressHydrationWarning
            >
              <span className="flex items-center gap-2 font-sans text-sm font-medium text-white">
                Démarrer mon projet
                <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className="mt-0.5 hidden sm:block font-mono text-xs text-white/60">
                Réponse sous 24h
              </span>
            </a>
          </MagneticButton>

          <button
            type="button"
            aria-label="Fermer"
            onClick={() => setDismissed(true)}
            className="absolute right-2 top-2 cursor-pointer text-white/60 transition-colors duration-150 hover:text-white"
            suppressHydrationWarning
          >
            <X size={12} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
