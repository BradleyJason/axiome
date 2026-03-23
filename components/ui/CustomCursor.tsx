"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isTouch, setIsTouch] = useState(true);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });

  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const hasTouch = window.matchMedia("(pointer: coarse)").matches;
    if (hasTouch) return;
    setIsTouch(false);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    const onHoverIn = (e: Event) => {
      if (
        e.target instanceof HTMLAnchorElement ||
        e.target instanceof HTMLButtonElement
      ) {
        setHovered(true);
      }
    };

    const onHoverOut = (e: Event) => {
      if (
        e.target instanceof HTMLAnchorElement ||
        e.target instanceof HTMLButtonElement
      ) {
        setHovered(false);
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseenter", onHoverIn, true);
    document.addEventListener("mouseleave", onHoverOut, true);

    cleanupRef.current = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseenter", onHoverIn, true);
      document.removeEventListener("mouseleave", onHoverOut, true);
    };

    return () => cleanupRef.current?.();
  }, [mouseX, mouseY]);

  if (!mounted || isTouch) return null;

  return (
    <>
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          transform: "translate(-50%, -50%)",
          zIndex: 9999,
          pointerEvents: "none",
          opacity: hidden || hovered ? 0 : 1,
          transition: "opacity 0.15s ease",
        }}
      />

      <motion.div
        style={{
          x: springX,
          y: springY,
          position: "fixed",
          top: 0,
          left: 0,
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          borderRadius: "50%",
          backgroundColor: "transparent",
          border: hovered
            ? "1px solid #4F7FFF"
            : "1px solid rgba(255,255,255,0.4)",
          transform: "translate(-50%, -50%)",
          zIndex: 9998,
          pointerEvents: "none",
          opacity: hidden ? 0 : 1,
          transition:
            "width 0.2s ease, height 0.2s ease, border-color 0.2s ease, opacity 0.15s ease",
        }}
      />
    </>
  );
}
