"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FormState = "idle" | "loading" | "success" | "error";

interface FormErrors {
  fullName?: string;
  email?: string;
  besoin?: string;
}

function FormField({
  id,
  label,
  type,
  value,
  onChange,
  focused,
  onFocus,
  onBlur,
  placeholder,
  required,
  error,
}: {
  id: string;
  label: string;
  type: "text" | "email" | "textarea";
  value: string;
  onChange: (v: string) => void;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  placeholder: string;
  required?: boolean;
  error?: string;
}) {
  const isTextarea = type === "textarea";
  const hasError = !!error;

  const inputStyles: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    fontFamily: "var(--font-body)",
    fontSize: "14px",
    color: "#0A0A0A",
    background: "#FFFFFF",
    border: `1px solid ${hasError ? "#B08080" : focused ? "#C9A96E" : "#E8E6E1"}`,
    borderRadius: "10px",
    outline: "none",
    transition: "border-color 300ms ease-out, box-shadow 300ms ease-out",
    boxShadow: focused && !hasError
      ? "0 0 0 4px rgba(201, 169, 110, 0.12)"
      : "none",
    resize: isTextarea ? "vertical" : undefined,
    minHeight: isTextarea ? "120px" : undefined,
  };

  return (
    <div style={{ marginBottom: "24px" }}>
      <label
        htmlFor={id}
        style={{
          display: "block",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: hasError ? "#B08080" : focused ? "#C9A96E" : "#666666",
          fontWeight: 500,
          marginBottom: "10px",
          transition: "color 300ms ease-out",
        }}
      >
        {label} {required && <span style={{ color: "#D4A5A5" }}>*</span>}
      </label>

      {isTextarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          suppressHydrationWarning
          style={inputStyles}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          suppressHydrationWarning
          style={inputStyles}
        />
      )}

      {error && (
        <span style={{
          fontFamily: "var(--font-body)",
          fontSize: "12px",
          color: "#B08080",
          display: "block",
          marginTop: "6px",
        }}>
          {error}
        </span>
      )}
    </div>
  );
}

function SubmitButton({ formState }: { formState: FormState }) {
  const [hovered, setHovered] = useState(false);
  const isLoading = formState === "loading";

  return (
    <button
      type="submit"
      disabled={isLoading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      suppressHydrationWarning
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        width: "100%",
        padding: "16px 24px",
        background: "#2C4457",
        color: "#FFFFFF",
        borderRadius: "10px",
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        fontWeight: 500,
        border: "none",
        cursor: isLoading ? "not-allowed" : "pointer",
        opacity: isLoading ? 0.8 : 1,
        transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
        boxShadow: hovered && !isLoading
          ? "0 8px 24px rgba(44, 68, 87, 0.3), 0 0 20px rgba(201, 169, 110, 0.2)"
          : "0 2px 8px rgba(44, 68, 87, 0.15)",
        transform: hovered && !isLoading ? "translateY(-1px)" : "translateY(0)",
        letterSpacing: "-0.01em",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: hovered && !isLoading ? "100%" : "-100%",
          width: "100%",
          height: "100%",
          background: "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.3) 50%, transparent 100%)",
          transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      {isLoading ? (
        <>
          <Loader2
            size={16}
            style={{ animation: "spin 1s linear infinite", position: "relative", zIndex: 1 }}
          />
          <span style={{ position: "relative", zIndex: 1 }}>Envoi en cours...</span>
        </>
      ) : (
        <>
          <span style={{ position: "relative", zIndex: 1 }}>Envoyer ma demande</span>
          <Send
            size={15}
            style={{
              transform: hovered ? "translateX(4px)" : "translateX(0)",
              transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
              position: "relative",
              zIndex: 1,
            }}
          />
        </>
      )}
    </button>
  );
}

function SuccessCard({ reduced }: { reduced: boolean | null }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE_EXPO }}
      style={{
        position: "relative",
        padding: "clamp(40px, 5vw, 56px)",
        background: "linear-gradient(180deg, #FFFFFF 0%, #FAF6EE 100%)",
        border: "1px solid rgba(201, 169, 110, 0.3)",
        borderRadius: "20px",
        boxShadow: "0 4px 16px rgba(44, 68, 87, 0.06), 0 20px 48px rgba(44, 68, 87, 0.08)",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
        }}
      />

      <div style={{
        width: "72px",
        height: "72px",
        margin: "0 auto 24px",
        borderRadius: "50%",
        background: "rgba(201, 169, 110, 0.12)",
        border: "2px solid #C9A96E",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M 8 16 L 14 22 L 24 10"
            stroke="#C9A96E"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="50"
            style={{
              animation: reduced ? "none" : "checkDraw 0.8s ease-out 0.2s forwards",
              strokeDashoffset: reduced ? 0 : 50,
            }}
          />
        </svg>
      </div>

      <h3 style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(24px, 3vw, 32px)",
        fontWeight: 400,
        color: "#0A0A0A",
        letterSpacing: "-0.02em",
        margin: "0 0 12px 0",
      }}>
        Message <span style={{ fontStyle: "italic", color: "#2C4457" }}>bien reçu</span>.
      </h3>

      <p style={{
        fontFamily: "var(--font-body)",
        fontSize: "15px",
        color: "#3D3D3D",
        lineHeight: 1.65,
        maxWidth: "400px",
        margin: "0 auto 32px",
      }}>
        {"Je reviens vers vous sous "}
        <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>24 heures</span>
        {" avec une première estimation et les prochaines étapes."}
      </p>

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        background: "rgba(250, 246, 238, 0.8)",
        borderRadius: "12px",
        padding: "20px",
        textAlign: "left",
        border: "1px solid rgba(201, 169, 110, 0.2)",
      }}>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: "#C9A96E",
          fontWeight: 600,
          marginBottom: "10px",
          display: "block",
        }}>
          Prochaines étapes
        </span>
        {[
          "Vous recevez un email de confirmation immédiat",
          "Je lis votre brief et prépare une première proposition",
          "Réponse personnalisée sous 24h, du lundi au vendredi",
        ].map((step, i) => (
          <div key={i} style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            padding: "6px 0",
          }}>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "#C9A96E",
              fontWeight: 600,
              letterSpacing: "0.08em",
              flexShrink: 0,
              marginTop: "2px",
            }}>
              0{i + 1}
            </span>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              color: "#3D3D3D",
              lineHeight: 1.5,
            }}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function SectionContact() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [besoin, setBesoin] = useState("");
  const [offre, setOffre] = useState("");

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!fullName.trim()) errs.fullName = "Votre nom est requis";
    if (!email.trim()) errs.email = "Votre email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Email invalide";
    if (!besoin.trim()) errs.besoin = "Décrivez votre besoin en quelques lignes";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});
    setFormState("loading");
    setErrorMessage("");

    const parts = fullName.trim().split(/\s+/);
    const prenom = parts[0] || "";
    const nom = parts.slice(1).join(" ") || "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom,
          nom,
          email: email.trim(),
          activite: "",
          besoin: besoin.trim(),
          offre: offre || "Non précisé",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Erreur inconnue" }));
        throw new Error(data.error || "Erreur lors de l'envoi");
      }
      setFormState("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Une erreur est survenue. Réessayez ou envoyez un email direct.");
      setFormState("error");
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(72px, 9vw, 112px)",
        paddingBottom: "clamp(88px, 11vw, 140px)",
        background: "#FAFAF8",
        scrollMarginTop: "80px",
      }}
    >
      <style>{`
        @keyframes contactBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -15px) scale(1.05); }
        }
        @keyframes contactBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes checkDraw {
          from { stroke-dashoffset: 50; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Glow or haut gauche */}
      <div style={{
        position: "absolute",
        top: "8%",
        left: "-5%",
        width: "420px",
        height: "420px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "contactBlob1 28s ease-in-out infinite",
      }} />

      {/* Glow bleu pétrole bas droite */}
      <div style={{
        position: "absolute",
        bottom: "15%",
        right: "-5%",
        width: "450px",
        height: "450px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(44, 68, 87, 0.1) 0%, transparent 65%)",
        filter: "blur(90px)",
        zIndex: 0,
        pointerEvents: "none",
        animation: reduced ? "none" : "contactBlob2 32s ease-in-out infinite",
      }} />

      {/* Arc dashed concentrique haut droite */}
      <svg
        viewBox="0 0 300 300"
        style={{
          position: "absolute",
          top: "6%",
          right: "4%",
          width: "240px",
          height: "240px",
          opacity: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <circle cx="150" cy="150" r="130" stroke="#2C4457" strokeWidth="0.5" fill="none" strokeDasharray="2 8" />
        <circle cx="150" cy="150" r="100" stroke="#C9A96E" strokeWidth="0.6" fill="none" />
        <circle cx="150" cy="150" r="70" stroke="#D4A5A5" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
      </svg>

      {/* Pattern de points bleu pétrole bas gauche */}
      <div style={{
        position: "absolute",
        bottom: "10%",
        left: "3%",
        width: "160px",
        height: "160px",
        backgroundImage: "radial-gradient(circle, rgba(44, 68, 87, 0.25) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.4,
        zIndex: 0,
        pointerEvents: "none",
        maskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 80%)",
      }} />

      {/* Layout principal */}
      <div style={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1300px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 32px)",
        display: "grid",
        gridTemplateColumns: isDesktop ? "0.9fr 1.1fr" : "1fr",
        gap: isDesktop ? "72px" : "48px",
        alignItems: "start",
      }}>

        {/* Colonne gauche */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
        >
          {/* Label section */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}>
            <span style={{ width: "24px", height: "1px", background: "linear-gradient(90deg, transparent, #C9A96E)" }} />
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              color: "#2C4457",
              fontWeight: 500,
            }}>
              Contact
            </span>
          </div>

          {/* Titre avec barre verticale */}
          <div style={{ position: "relative", paddingLeft: "24px", marginBottom: "28px" }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: "3px",
                background: "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
                borderRadius: "2px",
              }}
            />
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4.6vw, 52px)",
              fontWeight: 400,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              margin: 0,
            }}>
              {"Démarrons "}
              <span style={{
                fontStyle: "italic",
                color: "#2C4457",
                position: "relative",
                display: "inline-block",
              }}>
                votre projet
                <svg
                  style={{ position: "absolute", bottom: "-5px", left: 0, width: "100%", height: "6px" }}
                  viewBox="0 0 200 6"
                  preserveAspectRatio="none"
                >
                  <path d="M 2 3 Q 25 1 50 3 T 100 3 T 150 3 T 198 3" stroke="#C9A96E" strokeWidth="1.5" fill="none" />
                </svg>
              </span>
              {"."}
            </h2>
          </div>

          {/* Description */}
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "16px",
            color: "#3D3D3D",
            lineHeight: 1.7,
            margin: "0 0 40px 0",
            maxWidth: "460px",
          }}>
            {"Décrivez votre besoin en quelques lignes. Je reviens vers vous sous "}
            <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>24 heures</span>
            {" avec une première estimation."}
          </p>

          {/* Infos contact */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            borderTop: "1px solid rgba(44, 68, 87, 0.12)",
            borderBottom: "1px solid rgba(44, 68, 87, 0.12)",
          }}>
            {/* Email */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "36px 1fr",
              gap: "16px",
              alignItems: "center",
              padding: "18px 4px",
              borderBottom: "1px solid rgba(44, 68, 87, 0.08)",
            }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(201, 169, 110, 0.1)",
                border: "1px solid rgba(201, 169, 110, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <Mail size={15} color="#C9A96E" strokeWidth={1.8} />
              </div>
              <div>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "#999999",
                  display: "block",
                  marginBottom: "2px",
                }}>
                  Email
                </span>
                <a
                  href="mailto:contact@axiome-studio.fr"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    color: "#2C4457",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#C9A96E"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "#2C4457"; }}
                >
                  contact@axiome-studio.fr
                </a>
              </div>
            </div>

            {/* Disponibilité */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "36px 1fr",
              gap: "16px",
              alignItems: "center",
              padding: "18px 4px",
              borderBottom: "1px solid rgba(44, 68, 87, 0.08)",
            }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(44, 68, 87, 0.08)",
                border: "1px solid rgba(44, 68, 87, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <Clock size={15} color="#2C4457" strokeWidth={1.8} />
              </div>
              <div>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "#999999",
                  display: "block",
                  marginBottom: "2px",
                }}>
                  Réponse
                </span>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#3D3D3D",
                  fontWeight: 500,
                }}>
                  Sous 24h, du lundi au vendredi
                </span>
              </div>
            </div>

            {/* Localisation */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "36px 1fr",
              gap: "16px",
              alignItems: "center",
              padding: "18px 4px",
            }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(212, 165, 165, 0.1)",
                border: "1px solid rgba(212, 165, 165, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <MapPin size={15} color="#D4A5A5" strokeWidth={1.8} />
              </div>
              <div>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "#999999",
                  display: "block",
                  marginBottom: "2px",
                }}>
                  Localisation
                </span>
                <span style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#3D3D3D",
                  fontWeight: 500,
                }}>
                  Paris et Île-de-France, partout en France à distance
                </span>
              </div>
            </div>
          </div>

          {/* Citation */}
          <div style={{
            marginTop: "32px",
            paddingLeft: "16px",
            borderLeft: "2px solid #C9A96E",
          }}>
            <p style={{
              fontFamily: "var(--font-display)",
              fontSize: "15px",
              fontStyle: "italic",
              color: "#666666",
              lineHeight: 1.5,
              margin: 0,
            }}>
              Chaque projet commence par une conversation. Prenez le temps {"qu'il"} faut pour décrire le vôtre.
            </p>
          </div>
        </motion.div>

        {/* Colonne droite : formulaire */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
        >
          <AnimatePresence mode="wait">
            {formState === "success" ? (
              <SuccessCard key="success" reduced={reduced} />
            ) : (
              <motion.div
                key="form"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "relative",
                  padding: "clamp(32px, 4vw, 48px)",
                  background: "linear-gradient(180deg, #FFFFFF 0%, #FAF6EE 100%)",
                  border: "1px solid #E8E6E1",
                  borderRadius: "20px",
                  boxShadow: "0 4px 16px rgba(44, 68, 87, 0.04), 0 20px 48px rgba(44, 68, 87, 0.06)",
                  overflow: "hidden",
                }}
              >
                {/* Liseré or en haut */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "10%",
                    right: "10%",
                    height: "2px",
                    background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                  }}
                />

                <form onSubmit={handleSubmit} noValidate>
                  <FormField
                    id="fullName"
                    label="Nom complet"
                    type="text"
                    value={fullName}
                    onChange={(v) => {
                      setFullName(v);
                      if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    focused={focusedField === "fullName"}
                    onFocus={() => setFocusedField("fullName")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Jean Dupont"
                    required
                    error={fieldErrors.fullName}
                  />

                  <FormField
                    id="email"
                    label="Email professionnel"
                    type="email"
                    value={email}
                    onChange={(v) => {
                      setEmail(v);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                    }}
                    focused={focusedField === "email"}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="jean@entreprise.fr"
                    required
                    error={fieldErrors.email}
                  />

                  <FormField
                    id="besoin"
                    label="Votre besoin"
                    type="textarea"
                    value={besoin}
                    onChange={(v) => {
                      setBesoin(v);
                      if (fieldErrors.besoin) setFieldErrors((p) => ({ ...p, besoin: undefined }));
                    }}
                    focused={focusedField === "besoin"}
                    onFocus={() => setFocusedField("besoin")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Décrivez votre projet : refonte, création, fonctionnalités souhaitées..."
                    required
                    error={fieldErrors.besoin}
                  />

                  {/* Select offre */}
                  <div style={{ marginBottom: "28px" }}>
                    <label
                      htmlFor="offre"
                      style={{
                        display: "block",
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: focusedField === "offre" ? "#C9A96E" : "#666666",
                        fontWeight: 500,
                        marginBottom: "10px",
                        transition: "color 300ms ease-out",
                      }}
                    >
                      Offre souhaitée
                    </label>
                    <select
                      id="offre"
                      value={offre}
                      onChange={(e) => setOffre(e.target.value)}
                      onFocus={() => setFocusedField("offre")}
                      onBlur={() => setFocusedField(null)}
                      suppressHydrationWarning
                      style={{
                        width: "100%",
                        padding: "14px 40px 14px 16px",
                        fontFamily: "var(--font-body)",
                        fontSize: "14px",
                        color: offre ? "#0A0A0A" : "#999999",
                        background: "#FFFFFF",
                        border: `1px solid ${focusedField === "offre" ? "#C9A96E" : "#E8E6E1"}`,
                        borderRadius: "10px",
                        outline: "none",
                        transition: "border-color 300ms ease-out, box-shadow 300ms ease-out",
                        boxShadow: focusedField === "offre" ? "0 0 0 4px rgba(201, 169, 110, 0.12)" : "none",
                        cursor: "pointer",
                        appearance: "none",
                        backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>\")",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                      }}
                    >
                      <option value="">Sélectionner une offre</option>
                      <option value="Pack Flash">Pack Flash — 990 € HT</option>
                      <option value="Pack Vitrine">Pack Vitrine — 1 690 € HT</option>
                      <option value="Pack IA Tech">Pack IA Tech — 2 890 € HT</option>
                      <option value="Maintenance">Maintenance seule</option>
                      <option value="Non sûr">Je ne sais pas encore</option>
                    </select>
                  </div>

                  {/* Erreur API */}
                  {formState === "error" && errorMessage && (
                    <div style={{
                      marginBottom: "20px",
                      padding: "12px 14px",
                      background: "rgba(212, 165, 165, 0.15)",
                      border: "1px solid rgba(176, 128, 128, 0.3)",
                      borderRadius: "10px",
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "#B08080",
                    }}>
                      {errorMessage}
                    </div>
                  )}

                  <SubmitButton formState={formState} />

                  <p style={{
                    marginTop: "20px",
                    textAlign: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    color: "#999999",
                    margin: "20px 0 0 0",
                  }}>
                    Réponse sous 24h · Paris &amp; remote · SSL sécurisé
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
