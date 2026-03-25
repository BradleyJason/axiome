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
      style={{ background: "linear-gradient(135deg, #0A0A0A 0%, #0f1729 40%, #0A0A0A 100%)" }}
    >
      <div
        className="pointer-events-none absolute -left-48 -top-48 h-96 w-96 rounded-full"
        style={{ backgroundColor: "rgba(79,127,255,0.06)", filter: "blur(80px)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full"
        style={{ backgroundColor: "rgba(123,97,255,0.05)", filter: "blur(80px)" }}
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-5"
        aria-hidden="true"
      >
        <defs>
          <pattern id="dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="rgba(255,255,255,0.4)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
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
              <div className="rounded-lg bg-accent/10 p-3">
                <Icon size={20} className="text-accent" />
              </div>
              <span className="font-display text-3xl font-bold text-primary">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-sans text-sm text-muted">{stat.label}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
