"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        setVisible(window.scrollY > 400);
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={handleClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Revenir en haut de la page"
          style={{
            position: "fixed",
            bottom: "clamp(20px, 3vw, 32px)",
            right: "clamp(20px, 3vw, 32px)",
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            background: hovered
              ? "#2C4457"
              : "linear-gradient(135deg, #FAF6EE 0%, #FFFFFF 100%)",
            border: "1px solid #2C4457",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 40,
            boxShadow: hovered
              ? "0 8px 32px rgba(44, 68, 87, 0.3), 0 0 24px rgba(201, 169, 110, 0.4)"
              : "0 4px 16px rgba(44, 68, 87, 0.15)",
            transition: "background 350ms ease-out, box-shadow 400ms ease-out, border-color 300ms ease-out",
            animation: reduced ? "none" : "scrollTopBreathe 3s ease-in-out infinite",
            padding: 0,
          }}
        >
          <style>{`
            @keyframes scrollTopBreathe {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.05); }
            }
            @keyframes scrollTopArrowBounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-4px); }
            }
            @keyframes scrollTopRotate {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>

          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-3px",
              borderRadius: "50%",
              border: hovered ? "1px dashed rgba(201, 169, 110, 0.6)" : "1px dashed transparent",
              animation: hovered && !reduced ? "scrollTopRotate 8s linear infinite" : "none",
              transition: "border-color 400ms ease-out",
              pointerEvents: "none",
            }}
          />

          <ArrowUp
            size={20}
            strokeWidth={1.8}
            style={{
              color: hovered ? "#FFFFFF" : "#2C4457",
              transition: "color 300ms ease-out",
              animation: hovered && !reduced ? "scrollTopArrowBounce 0.8s ease-in-out infinite" : "none",
            }}
          />

        </motion.button>
      )}
    </AnimatePresence>
  );
}
