"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, TrendingUp, ShieldCheck, Headphones, LucideIcon } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface Stat {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { icon: Clock, value: 15, suffix: " jours max", label: "Délai de livraison garanti" },
  { icon: TrendingUp, value: 3, suffix: "x", label: "Plus rapide qu'une agence" },
  { icon: ShieldCheck, value: 100, suffix: "%", label: "Code propriétaire" },
  { icon: Headphones, value: 24, suffix: "h", label: "Délai de réponse garanti" },
];

export default function SectionReassurance() {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="relative overflow-hidden border-y border-border py-12"
      style={{ backgroundColor: "#0a0f1e" }}
    >
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(79,127,255,0.12) 0%, transparent 70%)", filter: "blur(40px)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(123,97,255,0.10) 0%, transparent 70%)", filter: "blur(40px)" }}
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(255,255,255,0.8)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-dots)" />
      </svg>

      <div ref={ref} className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={shouldAnimate ? { opacity: 0, y: 15 } : { opacity: 1, y: 0 }}
              animate={shouldAnimate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }) : { opacity: 1, y: 0 }}
              transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? i * 0.1 : 0 }}
              className={`flex flex-col items-center gap-3 text-center${i < STATS.length - 1 ? " md:border-r md:border-border" : ""}`}
            >
              <div className="rounded-lg p-3" style={{ backgroundColor: "rgba(79,127,255,0.08)" }}>
                <Icon size={20} className="text-accent" />
              </div>
              <span className="font-display text-3xl font-bold" style={{ color: "rgba(255,255,255,0.95)" }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-sans text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{stat.label}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
