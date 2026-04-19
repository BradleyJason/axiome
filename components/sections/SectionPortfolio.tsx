"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Metric {
  label: string;
  value: string;
}

interface CaseStudy {
  id: string;
  index: string;
  title: string;
  client: string;
  sector: string;
  pack: string;
  image: string;
  context: string;
  highlight: string;
  metrics: Metric[];
  href: string;
  liveUrl: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "s2sound",
    index: "01",
    title: "La technique évènementielle, mise à la hauteur de ses 150 références.",
    client: "S2Sound",
    sector: "Prestataire technique évènementiel",
    pack: "Pack IA Tech",
    image: "/images/portfolio-s2sound.png",
    context:
      "Prestataire technique évènementiel depuis 15 ans (SNCF, Samsung, BMW, Mairie de Paris, Grand Rex), S2Sound n'avait pas de site à la hauteur de son portefeuille client.",
    highlight: "Une vitrine digitale qui reflète enfin l'exigence technique de leurs prestations.",
    metrics: [
      { label: "Pages produites", value: "6" },
      { label: "Domaines expertise", value: "5" },
      { label: "Clients prestige", value: "150+" },
    ],
    href: "/realisations/s2sound",
    liveUrl: "https://s2sound.vercel.app",
  },
  {
    id: "artisans-digitaux",
    index: "02",
    title: "Transformer les artisans en figures digitales.",
    client: "Artisans Digitaux",
    sector: "Formation et accompagnement digital",
    pack: "Pack Vitrine",
    image: "/images/portfolio-artisans-digitaux.png",
    context:
      "Une structure dédiée à l'accompagnement digital des artisans, sans site qui reflète le positionnement haut de gamme de leur offre.",
    highlight: "Un positionnement premium assumé, un site qui inspire confiance au premier regard.",
    metrics: [
      { label: "Pages produites", value: "7" },
      { label: "Délai de livraison", value: "12 jours" },
      { label: "Conversion estimée", value: "+150%" },
    ],
    href: "/realisations/artisans-digitaux",
    liveUrl: "https://artisans-digitaux.vercel.app",
  },
  {
    id: "velia-sante",
    index: "03",
    title: "Un cabinet pluridisciplinaire qui se digitalise sans se déshumaniser.",
    client: "Vélia Santé",
    sector: "Cabinet médical pluridisciplinaire",
    pack: "Pack IA Tech",
    image: "/images/portfolio-velia-sante.png",
    context:
      "Cabinet médical pluridisciplinaire à Paris 11e, 5 spécialités, besoin d'une plateforme moderne pour la prise de RDV, la téléconsultation et un assistant IA.",
    highlight: "Une expérience patient fluide, un assistant IA 24/7, un site médical qui inspire confiance.",
    metrics: [
      { label: "Médecins référencés", value: "5" },
      { label: "Pages produites", value: "9" },
      { label: "Assistant IA", value: "Inclus" },
    ],
    href: "/realisations/velia-sante",
    liveUrl: "https://velia-sante.vercel.app",
  },
];

function CaseStudyRow({
  study,
  index,
  reduced,
  isDesktop,
}: {
  study: CaseStudy;
  index: number;
  reduced: boolean | null;
  isDesktop: boolean;
}) {
  const [ctaHovered, setCtaHovered] = useState(false);
  const [imageHovered, setImageHovered] = useState(false);
  const isEven = index % 2 === 0;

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

  const imageBlock = (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: EASE_EXPO }}
      style={{
        gridColumn: isDesktop ? (isEven ? 1 : 2) : undefined,
        gridRow: isDesktop ? 1 : undefined,
      }}
      onMouseEnter={() => setImageHovered(true)}
      onMouseLeave={() => setImageHovered(false)}
    >
      <motion.div
        ref={imageRef}
        style={{
          y: imageY,
          position: "relative",
          width: "100%",
          borderRadius: "12px",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E8E6E1",
          boxShadow: imageHovered
            ? "0 4px 12px rgba(0,0,0,0.06), 0 20px 60px rgba(0,0,0,0.12)"
            : "0 2px 8px rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.08)",
          transform: imageHovered && !reduced ? "translateY(-4px)" : "translateY(0)",
          transition: "transform 600ms ease-out, box-shadow 600ms ease-out",
        }}
      >
        <div
          style={{
            height: "40px",
            backgroundColor: "#F5F4F0",
            borderBottom: "1px solid #E8E6E1",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: "16px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#FF5F57", flexShrink: 0, display: "inline-block" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#FEBC2E", flexShrink: 0, display: "inline-block" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#28C840", flexShrink: 0, display: "inline-block" }} />
          </div>

          <div
            style={{
              flex: 1,
              height: "26px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E8E6E1",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "0 12px",
            }}
          >
            <Lock size={11} color="#D4A5A5" strokeWidth={2.5} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "#666666",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {study.liveUrl.replace("https://", "").replace("http://", "")}
            </span>
          </div>

          <div style={{ width: "60px", flexShrink: 0 }} aria-hidden="true" />
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16/10",
            background: "#FAFAF8",
          }}
        >
          <Image
            src={study.image}
            alt={`Apercu du site ${study.client}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
            quality={95}
            style={{ objectFit: "cover", objectPosition: "top center" }}
            priority={index === 0}
          />
        </div>
      </motion.div>
    </motion.div>
  );

  const contentBlock = (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: EASE_EXPO, delay: reduced ? 0 : 0.2 }}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        maxWidth: "560px",
        width: "100%",
        margin: isDesktop ? undefined : "0 auto",
        paddingLeft: isDesktop && isEven ? "24px" : undefined,
        paddingRight: isDesktop && !isEven ? "24px" : undefined,
        gridColumn: isDesktop ? (isEven ? 2 : 1) : undefined,
        gridRow: isDesktop ? 1 : undefined,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(60px, 8vw, 120px)",
          fontWeight: 400,
          color: "#0A0A0A",
          lineHeight: 1,
          letterSpacing: "-0.04em",
          opacity: 0.15,
          marginBottom: "-40px",
          userSelect: "none",
        }}
      >
        {study.index}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "20px",
          flexWrap: "wrap",
          position: "relative",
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
          {study.sector}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "#E8E6E1",
          }}
        >
          /
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "#D4A5A5",
          }}
        >
          {study.pack}
        </span>
      </div>

      <div style={{ marginBottom: "8px" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "#D4A5A5",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginRight: "8px",
          }}
        >
          Pour
        </span>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "14px",
            fontWeight: 500,
            color: "#999999",
            letterSpacing: "0.02em",
          }}
        >
          {study.client}
        </span>
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(28px, 3.5vw, 44px)",
          fontWeight: 400,
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          color: "#0A0A0A",
          margin: 0,
          marginBottom: "24px",
        }}
      >
        {study.title}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "16px",
          fontStyle: "italic",
          color: "#3D3D3D",
          lineHeight: 1.6,
          margin: 0,
          marginBottom: "8px",
        }}
      >
        {study.context}
      </p>

      <p
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "20px",
          color: "#B08080",
          lineHeight: 1.5,
          margin: 0,
          marginBottom: "32px",
          borderLeft: "2px solid #D4A5A5",
          paddingLeft: "16px",
        }}
      >
        {study.highlight}
      </p>

      <div
        style={{
          borderTop: "1px solid #E8E6E1",
          paddingTop: "24px",
          marginBottom: "32px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#999999",
                }}
              >
                {metric.label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "28px",
                  fontWeight: 400,
                  color: "#0A0A0A",
                }}
              >
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <a
        href={study.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#999999",
          textDecoration: "none",
          marginBottom: "16px",
          transition: "color 200ms ease-out",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = "#0A0A0A"; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = "#999999"; }}
      >
        <span>Voir le site en ligne</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17L17 7M17 7H8M17 7V16" />
        </svg>
      </a>

      <Link
        href={study.href}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: ctaHovered ? "12px" : "8px",
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          fontWeight: 500,
          color: "#0A0A0A",
          textDecoration: "none",
          paddingBottom: "2px",
          borderBottom: "1px solid #0A0A0A",
          opacity: ctaHovered ? 0.8 : 1,
          transition: "gap 300ms ease-out, opacity 300ms ease-out",
          width: "fit-content",
        }}
        onMouseEnter={() => setCtaHovered(true)}
        onMouseLeave={() => setCtaHovered(false)}
      >
        Voir le cas complet
        <ArrowRight
          size={14}
          style={{
            transform: ctaHovered && !reduced ? "translateX(4px)" : "translateX(0)",
            transition: "transform 300ms ease-out",
            flexShrink: 0,
          }}
        />
      </Link>
    </motion.div>
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
        gap: isDesktop ? "64px" : "32px",
        alignItems: "center",
        marginBottom: isDesktop ? "120px" : "80px",
      }}
    >
      {imageBlock}
      {contentBlock}
    </div>
  );
}

export default function SectionPortfolio() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [allLinkHovered, setAllLinkHovered] = useState(false);

  return (
    <section
      id="realisations"
      style={{
        position: "relative",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 64px)",
          marginBottom: isDesktop ? "120px" : "80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "2fr 1fr" : "1fr",
            gap: "48px",
            alignItems: "flex-end",
          }}
        >
          <div>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE_EXPO }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "8px",
                marginBottom: "24px",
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
                Etudes de cas
              </span>
              <div
                style={{
                  width: "32px",
                  height: "1px",
                  backgroundColor: "#E8E6E1",
                }}
              />
            </motion.div>

            <motion.h2
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : 0.1 }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#0A0A0A",
                margin: 0,
              }}
            >
              {"Des sites pensés, "}
              <span style={{ fontStyle: "italic" }}>conçus</span>
              {", livrés."}
            </motion.h2>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: reduced ? 0 : 0.2 }}
            style={{ alignSelf: "flex-end" }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "16px",
                color: "#3D3D3D",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Trois projets récents, pour trois secteurs différents. Chacun
              avec sa propre direction artistique, pensée spécifiquement pour
              son audience.
            </p>
            <Link
              href="/realisations"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "16px",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                color: "#0A0A0A",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                opacity: allLinkHovered ? 0.7 : 1,
                transition: "opacity 200ms ease-out",
              }}
              onMouseEnter={() => setAllLinkHovered(true)}
              onMouseLeave={() => setAllLinkHovered(false)}
            >
              Toutes nos réalisations
              <ArrowUpRight
                size={16}
                style={{
                  transform: allLinkHovered && !reduced ? "translateX(4px)" : "translateX(0)",
                  transition: "transform 300ms ease-out",
                  flexShrink: 0,
                }}
              />
            </Link>
          </motion.div>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 64px)",
        }}
      >
        {CASE_STUDIES.map((study, i) => (
          <CaseStudyRow
            key={study.id}
            study={study}
            index={i}
            reduced={reduced}
            isDesktop={isDesktop}
          />
        ))}
      </div>
    </section>
  );
}
