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
  { icon: Clock, value: 7, suffix: " jours", label: "Délai de livraison garanti" },
  { icon: TrendingUp, value: 3, suffix: "x", label: "Plus rapide qu'une agence" },
  { icon: ShieldCheck, value: 100, suffix: "%", label: "Code propriétaire" },
  { icon: Headphones, value: 24, suffix: "h", label: "Délai de réponse garanti" },
];

export default function SectionReassurance() {
  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="border-y border-border bg-surface py-12">
      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 md:grid-cols-4">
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
