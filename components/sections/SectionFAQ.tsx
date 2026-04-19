"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "delais",
    question: "Les délais affichés sont-ils vraiment tenus ?",
    answer: "Oui, les délais annoncés (1 à 3 semaines selon le pack) correspondent à la phase de production et démarrent à la validation de votre direction artistique. En cas de retard de mon fait, un remboursement partiel proportionnel est prévu. Je communique de façon transparente si un imprévu survient, ce qui reste rare grâce à un cadrage rigoureux en amont.",
  },
  {
    id: "propriete",
    question: "À qui appartient le site une fois livré ?",
    answer: "Le site vous appartient à 100% après la livraison et le paiement final. Vous recevez l'intégralité du code source, les accès aux services tiers (domaine, hébergement, emails), et la documentation nécessaire pour reprendre la main à tout moment. Aucune dépendance à Axiome n'est imposée.",
  },
  {
    id: "refus",
    question: "Que se passe-t-il si le rendu ne me plaît pas ?",
    answer: "La validation de la direction artistique en amont limite fortement ce risque : rien n'est développé avant que vous ne validiez la vision visuelle proposée. En cas d'insatisfaction sur cette phase, des ajustements sont inclus. Si la direction validée ne vous convient plus une fois le site produit, une révision globale est facturée en supplément pour couvrir le temps de refonte.",
  },
  {
    id: "public",
    question: "Pour qui ces packs sont-ils adaptés ?",
    answer: "Les packs Axiome sont pensés pour les indépendants, professions libérales, artisans, commerçants, TPE et petites structures qui veulent un site distinctif sans engager une agence à 10 000 euros. Si votre projet nécessite une plateforme complexe avec gestion utilisateur avancée, e-commerce multi-vendeurs ou développement sur-mesure long, discutons-en par email pour définir un cadre adapté.",
  },
  {
    id: "paiement",
    question: "Comment fonctionne la facturation ?",
    answer: "Un acompte de 30% est demandé à la validation du devis pour démarrer le projet. Le solde est facturé à la livraison, avant la mise en ligne. Paiement par virement bancaire ou carte via Stripe. Tous les tarifs affichés sont en hors taxes.",
  },
  {
    id: "hebergement",
    question: "L'hébergement est-il inclus ?",
    answer: "L'hébergement sur Vercel est inclus gratuitement la première année. Au-delà, deux options : soit vous reprenez la main sur votre hébergement (compte Vercel gratuit à votre nom), soit vous souscrivez à la Maintenance Sérénité qui inclut l'hébergement et sa gestion. Le domaine est à votre charge (10 à 15 euros par an chez OVH ou similaire).",
  },
  {
    id: "seo",
    question: "Le SEO est-il inclus dans les packs ?",
    answer: "Oui, un SEO technique solide est inclus dans tous les packs : structure optimisée, balises méta, sitemap, performances Lighthouse supérieures à 95, temps de chargement rapide. Le SEO de contenu (rédaction d'articles, netlinking) n'est pas inclus mais peut être ajouté via la Maintenance Premium ou un accompagnement dédié.",
  },
  {
    id: "modifications",
    question: "Je pourrai modifier le site moi-même après livraison ?",
    answer: "Oui, une formation de 30 minutes à 1 heure est prévue pour vous apprendre à gérer le contenu simple (textes, images, ajout d'articles). Pour des modifications plus techniques, la Maintenance Sérénité inclut un temps de modification mensuel. Sinon, chaque intervention ponctuelle est facturée au temps passé.",
  },
];

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FAQItemComponent({
  item,
  index,
  reduced,
}: {
  item: FAQItem;
  index: number;
  reduced: boolean | null;
}) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO, delay: reduced ? 0 : index * 0.05 }}
      style={{
        borderBottom: "1px solid #E8E6E1",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-expanded={open}
        aria-controls={`faq-answer-${item.id}`}
        suppressHydrationWarning
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "32px",
          padding: "32px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(18px, 2.2vw, 24px)",
            fontWeight: 400,
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
            color: hovered ? "#B08080" : "#0A0A0A",
            transition: "color 200ms ease-out",
            flex: 1,
          }}
        >
          {item.question}
        </span>

        <span
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: open ? "#D4A5A5" : "#F5F2EC",
            border: `1px solid ${open ? "#D4A5A5" : "#E8E6E1"}`,
            transition: "background 300ms ease-out, border-color 300ms ease-out",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: "relative",
              width: "14px",
              height: "14px",
              display: "block",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                right: 0,
                height: "1.5px",
                background: open ? "#FFFFFF" : "#0A0A0A",
                transform: "translateY(-50%)",
                transition: "background 300ms ease-out",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                bottom: 0,
                width: "1.5px",
                background: open ? "#FFFFFF" : "#0A0A0A",
                transform: `translateX(-50%) ${open ? "rotate(90deg)" : "rotate(0)"}`,
                transformOrigin: "center",
                transition:
                  "background 300ms ease-out, transform 400ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-answer-${item.id}`}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.4, ease: EASE_EXPO },
              opacity: { duration: 0.3 },
            }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                paddingBottom: "32px",
                paddingRight: "72px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "16px",
                  lineHeight: 1.75,
                  color: "#3D3D3D",
                  margin: 0,
                }}
              >
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SectionFAQ() {
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      style={{
        position: "relative",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 32px)",
        }}
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{
            textAlign: "center",
            marginBottom: "clamp(56px, 8vw, 80px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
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
              Questions fréquentes
            </span>
            <div
              style={{ width: "32px", height: "1px", background: "#E8E6E1" }}
            />
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#0A0A0A",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            {"Les questions que vous vous posez, les "}
            <span style={{ fontStyle: "italic" }}>{"réponses honnêtes"}</span>
            {"."}
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "16px",
              color: "#666666",
              lineHeight: 1.6,
              marginTop: "16px",
            }}
          >
            {"Si votre question n\u2019est pas listée, une réponse par email en moins de 24h."}
          </p>
        </motion.div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderTop: "1px solid #E8E6E1",
          }}
        >
          {FAQ_ITEMS.map((item, index) => (
            <FAQItemComponent
              key={item.id}
              item={item}
              index={index}
              reduced={reduced}
            />
          ))}
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          style={{
            marginTop: "80px",
            textAlign: "center",
            padding: "40px",
            background: "rgba(212, 165, 165, 0.04)",
            border: "1px dashed rgba(212, 165, 165, 0.3)",
            borderRadius: "12px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#D4A5A5",
              display: "block",
              marginBottom: "16px",
            }}
          >
            Une autre question
          </span>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(22px, 2.5vw, 28px)",
              color: "#0A0A0A",
              lineHeight: 1.3,
              margin: "0 0 24px 0",
            }}
          >
            {"Votre question n\u2019est pas ici ?"}
          </p>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 28px",
              background: "#0A0A0A",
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
            <span>Poser votre question</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
