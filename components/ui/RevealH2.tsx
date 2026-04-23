"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Tag = "h1" | "h2" | "h3";

interface RevealH2Props {
  children: React.ReactNode;
  style?: React.CSSProperties;
  as?: Tag;
  delay?: number;
  margin?: string;
}

function extractChunks(children: React.ReactNode): React.ReactNode[] {
  const chunks: React.ReactNode[] = [];
  React.Children.forEach(children, (child) => {
    if (typeof child === "string") {
      child.split(/\s+/).filter(Boolean).forEach((w) => chunks.push(w));
    } else if (React.isValidElement(child)) {
      chunks.push(child);
    }
  });
  return chunks;
}

export default function RevealH2({
  children,
  style,
  as = "h2",
  delay = 0,
  margin = "-80px",
}: RevealH2Props) {
  const reduced = useReducedMotion();

  if (reduced) {
    const Tag = as;
    return <Tag style={style}>{children}</Tag>;
  }

  const chunks = extractChunks(children);
  const MotionTag = motion[as];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      style={style}
    >
      {chunks.map((chunk, i) => {
        const isPunct = typeof chunk === "string" && /^[,\.!?:;]/.test(chunk);
        return (
          <React.Fragment key={i}>
            {i > 0 && !isPunct && " "}
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EASE_EXPO, delay: delay + i * 0.04 },
                },
              }}
              style={{ display: "inline-block" }}
            >
              {chunk}
            </motion.span>
          </React.Fragment>
        );
      })}
    </MotionTag>
  );
}
