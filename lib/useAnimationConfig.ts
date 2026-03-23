"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function useAnimationConfig() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  const shouldAnimate = !prefersReducedMotion && !isMobile;
  return { shouldAnimate, isMobile };
}
