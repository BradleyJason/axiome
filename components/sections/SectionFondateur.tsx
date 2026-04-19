"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VALUES = [
  "Exigence sans compromis",
  "Transparence totale",
  "Engagement personnel",
];

export default function SectionFondateur() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [-20, 20]
  );

  return (
    <section
      id="fondateur"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
        backgroundColor: "#F5F2EC",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          mixBlendMode: "multiply",
          opacity: 0.06,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="fondateur-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#fondateur-grain)" />
        </svg>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 64px)",
        }}
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            marginBottom: isDesktop ? "96px" : "64px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#666666",
            }}
          >
            Le fondateur
          </span>
          <div
            style={{
              width: "32px",
              height: "1px",
              backgroundColor: "#D4C8BE",
            }}
          />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "4fr 6fr" : "1fr",
            gap: isDesktop ? "64px" : "48px",
            alignItems: "start",
          }}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
          >
            <div
              ref={imageRef}
              style={{
                position: "relative",
                padding: "16px",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "48px",
                  height: "48px",
                  borderTop: "1px solid #D4A5A5",
                  borderLeft: "1px solid #D4A5A5",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: "48px",
                  height: "48px",
                  borderBottom: "1px solid #D4A5A5",
                  borderRight: "1px solid #D4A5A5",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              />
              <div
                style={{
                  position: "relative",
                  aspectRatio: "2/3",
                  borderRadius: "12px",
                  overflow: "hidden",
                  backgroundColor: "#E8E6E1",
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06)",
                }}
              >
                <motion.div
                  style={{ y: imageY, position: "absolute", inset: 0 }}
                >
                  <Image
                    src="/images/jasonb.jpg"
                    alt="Jason Bradley, fondateur d'Axiome Web Studio"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    quality={95}
                    style={{ objectFit: "cover", objectPosition: "center 20%" }}
                    priority
                  />
                </motion.div>
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "#D4A5A5",
                  marginBottom: "16px",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    color: "#666666",
                  }}
                >
                  Jason Bradley
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontStyle: "italic",
                    color: "#999999",
                  }}
                >
                  {"Fondateur d\u2019Axiome"}
                </span>
              </div>
            </div>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.1 }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#D4A5A5",
                marginBottom: "24px",
              }}
            >
              Sa vision
            </motion.div>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.18 }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4.5vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#0A0A0A",
                marginBottom: "40px",
                margin: 0,
                marginBottom: "40px",
              }}
            >
              {"J\u2019ai créé Axiome parce que le web "}
              <span style={{ fontStyle: "italic" }}>premium</span>
              {" ne devrait pas être réservé aux grandes structures."}
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.26 }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                lineHeight: 1.7,
                color: "#3D3D3D",
                marginBottom: "24px",
                maxWidth: "620px",
                margin: 0,
                marginBottom: "24px",
              }}
            >
              {
                "Ingénieur Data et IA en fin de cycle, j\u2019ai accompagné plusieurs projets à grande échelle avant de vouloir revenir à ce qui me passionne vraiment : la conception de sites web exigeants, pour des clients exigeants."
              }
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.34 }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                lineHeight: 1.7,
                color: "#3D3D3D",
                maxWidth: "620px",
                margin: 0,
                marginBottom: "40px",
              }}
            >
              Axiome, c&apos;est un studio solo qui refuse les raccourcis. Pas
              de templates, pas d&apos;interlocuteurs intermédiaires, pas de
              devis qui traînent pendant trois semaines. Juste du travail
              soigné, livré dans les délais, à un prix juste.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.42 }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "48px",
              }}
            >
              {VALUES.map((value) => (
                <div
                  key={value}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 18px",
                    background: "rgba(212, 165, 165, 0.08)",
                    border: "1px solid rgba(212, 165, 165, 0.3)",
                    borderRadius: "99px",
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#B08080",
                    letterSpacing: "-0.01em",
                  }}
                >
                  <span
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      backgroundColor: "#D4A5A5",
                      flexShrink: 0,
                    }}
                  />
                  {value}
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.5 }}
              style={{
                paddingTop: "24px",
                borderTop: "1px solid #E8E6E1",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                marginBottom: "40px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "32px",
                  fontStyle: "italic",
                  color: "#0A0A0A",
                  letterSpacing: "0.02em",
                  lineHeight: 1,
                }}
              >
                Jason Bradley
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "#666666",
                  letterSpacing: "0.01em",
                }}
              >
                Fondateur, développeur et directeur artistique
              </span>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.58 }}
            >
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 28px",
                  backgroundColor: "#0A0A0A",
                  color: "#FFFFFF",
                  borderRadius: "8px",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "opacity 300ms ease-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <span>Me parler directement</span>
                <ArrowRight size={16} style={{ flexShrink: 0 }} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
