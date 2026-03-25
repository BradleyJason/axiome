"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function RevealText({
  children,
  delay = 0,
  className,
}: RevealTextProps) {
  const reduced = useReducedMotion();
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
      animate={
        inView
          ? reduced
            ? { opacity: 1 }
            : { clipPath: "inset(0 0 0% 0)" }
          : {}
      }
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
