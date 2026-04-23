"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  Clock,
  MapPin,
  Send,
  Loader2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FormState = "idle" | "loading" | "success" | "error";

interface FormErrors {
  fullName?: string;
  email?: string;
  budget?: string;
  description?: string;
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  focused: boolean;
  onFocus: () => void;
  onBlur: () => void;
}

function inputBorder(focused: boolean, hasError: boolean): string {
  if (hasError) return "1px solid #B08080";
  if (focused) return "1px solid #C9A96E";
  return "1px solid #E8E6E1";
}

function inputShadow(focused: boolean, hasError: boolean): string {
  if (focused && !hasError) return "0 0 0 4px rgba(201, 169, 110, 0.12)";
  return "none";
}

function FieldLabel({
  htmlFor,
  focused,
  hasError,
  required,
  children,
}: {
  htmlFor: string;
  focused: boolean;
  hasError: boolean;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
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
      {children}{" "}
      {required && <span style={{ color: "#D4A5A5" }}>*</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <span
      style={{
        fontFamily: "var(--font-body)",
        fontSize: "12px",
        color: "#B08080",
        display: "block",
        marginTop: "6px",
      }}
    >
      {message}
    </span>
  );
}

function TextField({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  required,
  error,
  focused,
  onFocus,
  onBlur,
}: FieldProps & {
  type: "text" | "email";
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const hasError = !!error;
  return (
    <div style={{ marginBottom: "24px" }}>
      <FieldLabel htmlFor={id} focused={focused} hasError={hasError} required={required}>
        {label}
      </FieldLabel>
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
        style={{
          width: "100%",
          padding: "14px 16px",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#0A0A0A",
          background: "#FFFFFF",
          border: inputBorder(focused, hasError),
          borderRadius: "10px",
          outline: "none",
          transition: "border-color 300ms ease-out, box-shadow 300ms ease-out",
          boxShadow: inputShadow(focused, hasError),
          boxSizing: "border-box",
        }}
      />
      <FieldError message={error} />
    </div>
  );
}

function TextareaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  focused,
  onFocus,
  onBlur,
}: FieldProps & {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const hasError = !!error;
  return (
    <div style={{ marginBottom: "24px" }}>
      <FieldLabel htmlFor={id} focused={focused} hasError={hasError} required={required}>
        {label}
      </FieldLabel>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        suppressHydrationWarning
        style={{
          width: "100%",
          padding: "14px 16px",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#0A0A0A",
          background: "#FFFFFF",
          border: inputBorder(focused, hasError),
          borderRadius: "10px",
          outline: "none",
          transition: "border-color 300ms ease-out, box-shadow 300ms ease-out",
          boxShadow: inputShadow(focused, hasError),
          resize: "vertical",
          minHeight: "140px",
          boxSizing: "border-box",
        }}
      />
      <FieldError message={error} />
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required,
  error,
  focused,
  onFocus,
  onBlur,
}: FieldProps & {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  const hasError = !!error;
  return (
    <div style={{ marginBottom: "24px" }}>
      <FieldLabel htmlFor={id} focused={focused} hasError={hasError} required={required}>
        {label}
      </FieldLabel>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        suppressHydrationWarning
        style={{
          width: "100%",
          padding: "14px 40px 14px 16px",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: value ? "#0A0A0A" : "#999999",
          background: "#FFFFFF",
          border: inputBorder(focused, hasError),
          borderRadius: "10px",
          outline: "none",
          transition: "border-color 300ms ease-out, box-shadow 300ms ease-out",
          boxShadow: inputShadow(focused, hasError),
          cursor: "pointer",
          appearance: "none",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23666666' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          boxSizing: "border-box",
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <FieldError message={error} />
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
        opacity: isLoading ? 0.75 : 1,
        transition: "box-shadow 400ms ease-out, transform 300ms ease-out",
        boxShadow:
          hovered && !isLoading
            ? "0 8px 24px rgba(44, 68, 87, 0.32), 0 0 20px rgba(201, 169, 110, 0.18)"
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
          background:
            "linear-gradient(120deg, transparent 0%, rgba(201, 169, 110, 0.28) 50%, transparent 100%)",
          transition: "left 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
        }}
      />
      {isLoading ? (
        <>
          <Loader2
            size={16}
            style={{
              animation: "spin 1s linear infinite",
              position: "relative",
              zIndex: 1,
            }}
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
        boxShadow:
          "0 4px 16px rgba(44, 68, 87, 0.06), 0 20px 48px rgba(44, 68, 87, 0.08)",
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
          background:
            "linear-gradient(90deg, transparent, #C9A96E, transparent)",
        }}
      />

      <div
        style={{
          width: "72px",
          height: "72px",
          margin: "0 auto 28px",
          borderRadius: "50%",
          background: "rgba(201, 169, 110, 0.1)",
          border: "2px solid #C9A96E",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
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

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(26px, 3.5vw, 36px)",
          fontWeight: 400,
          color: "#0A0A0A",
          letterSpacing: "-0.02em",
          margin: "0 0 14px 0",
        }}
      >
        Message{" "}
        <span style={{ fontStyle: "italic", color: "#2C4457" }}>bien recu</span>.
      </h2>

      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          color: "#3D3D3D",
          lineHeight: 1.65,
          maxWidth: "400px",
          margin: "0 auto 36px",
        }}
      >
        {"Je reviens vers vous sous "}
        <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>
          24 heures
        </span>
        {" avec une première estimation et les prochaines étapes."}
      </p>

      <div
        style={{
          background: "rgba(250, 246, 238, 0.8)",
          borderRadius: "12px",
          padding: "20px 24px",
          textAlign: "left",
          border: "1px solid rgba(201, 169, 110, 0.2)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: "#C9A96E",
            fontWeight: 600,
            display: "block",
            marginBottom: "14px",
          }}
        >
          Prochaines étapes
        </span>
        {[
          "Vous recevez un email de confirmation immédiat",
          "Je lis votre brief et prépare une première proposition",
          "Réponse personnalisée sous 24h, du lundi au vendredi",
        ].map((step, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              padding: "7px 0",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "#C9A96E",
                fontWeight: 600,
                letterSpacing: "0.08em",
                flexShrink: 0,
                marginTop: "3px",
              }}
            >
              0{i + 1}
            </span>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#3D3D3D",
                lineHeight: 1.5,
              }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

const OFFRE_OPTIONS = [
  { value: "Pack Flash", label: "Pack Flash — 990 € HT" },
  { value: "Pack Vitrine", label: "Pack Vitrine — 1 690 € HT" },
  { value: "Pack IA Tech", label: "Pack IA Tech — 2 890 € HT" },
  { value: "Maintenance Essentiel", label: "Maintenance Essentiel — 49 € HT/mois" },
  { value: "Maintenance Premium", label: "Maintenance Premium — 129 € HT/mois" },
  { value: "Non sûr", label: "Je ne sais pas encore" },
];

const BUDGET_OPTIONS = [
  { value: "Moins de 1 000 €", label: "Moins de 1 000 €" },
  { value: "1 000 à 2 000 €", label: "1 000 à 2 000 €" },
  { value: "2 000 à 4 000 €", label: "2 000 à 4 000 €" },
  { value: "Plus de 4 000 €", label: "Plus de 4 000 €" },
  { value: "Je préfère ne pas préciser", label: "Je préfère ne pas préciser" },
];

const INFO_ROWS = [
  {
    icon: <Mail size={15} color="#C9A96E" strokeWidth={1.8} />,
    bg: "rgba(201, 169, 110, 0.1)",
    border: "rgba(201, 169, 110, 0.3)",
    label: "Email",
    content: (
      <a
        href="mailto:contact@axiome-studio.fr"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#2C4457",
          fontWeight: 500,
          textDecoration: "none",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#C9A96E";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "#2C4457";
        }}
      >
        contact@axiome-studio.fr
      </a>
    ),
  },
  {
    icon: <Clock size={15} color="#2C4457" strokeWidth={1.8} />,
    bg: "rgba(44, 68, 87, 0.08)",
    border: "rgba(44, 68, 87, 0.2)",
    label: "Réponse",
    content: (
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#3D3D3D",
          fontWeight: 500,
        }}
      >
        Sous 24h, du lundi au vendredi
      </span>
    ),
  },
  {
    icon: <MapPin size={15} color="#D4A5A5" strokeWidth={1.8} />,
    bg: "rgba(212, 165, 165, 0.1)",
    border: "rgba(212, 165, 165, 0.3)",
    label: "Localisation",
    content: (
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "#3D3D3D",
          fontWeight: 500,
        }}
      >
        Paris et Île-de-France, partout en France à distance
      </span>
    ),
  },
];

const TRUST_PILLS = [
  "Réponse sous 24h",
  "Sans engagement",
  "Paris et remote",
];

const WHAT_I_ANALYZE = [
  "Votre secteur et votre cible",
  "Vos objectifs à 12 mois",
  "L'offre la plus adaptée à votre besoin",
  "Une première estimation honnête",
];

export default function ContactContent() {
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [activite, setActivite] = useState("");
  const [offre, setOffre] = useState("");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const focus = (id: string) => () => setFocusedField(id);
  const blur = () => setFocusedField(null);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!fullName.trim()) errs.fullName = "Votre nom est requis";
    if (!email.trim()) errs.email = "Votre email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Adresse email invalide";
    if (!budget) errs.budget = "Indiquez votre budget approximatif";
    if (!description.trim())
      errs.description = "Décrivez votre projet en quelques lignes";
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
    const prenom = parts[0] ?? "";
    const nom = parts.slice(1).join(" ") ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom,
          nom,
          email: email.trim(),
          activite: activite.trim() || "",
          besoin: description.trim(),
          offre: offre || "Non précisé",
          budget: budget || "Non précisé",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Erreur inconnue" }));
        throw new Error(
          (data as { error?: string }).error ?? "Erreur lors de l'envoi"
        );
      }
      setFormState("success");
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue. Réessayez ou envoyez un email direct."
      );
      setFormState("error");
    }
  };

  return (
    <>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes checkDraw { from { stroke-dashoffset: 50; } to { stroke-dashoffset: 0; } }
        @keyframes contactGlow1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -12px) scale(1.04); }
        }
        @keyframes contactGlow2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-16px, 18px) scale(0.96); }
        }
      `}</style>

      {/* -------------------------------------------------------- HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#FAFAF8",
          paddingTop: "clamp(96px, 12vw, 144px)",
          paddingBottom: "clamp(56px, 7vw, 88px)",
          borderBottom: "1px solid #E8E6E1",
        }}
      >
        {/* Glow or haut gauche */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-8%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(201, 169, 110, 0.1) 0%, transparent 65%)",
            filter: "blur(80px)",
            zIndex: 0,
            pointerEvents: "none",
            animation: reduced ? "none" : "contactGlow1 26s ease-in-out infinite",
          }}
        />

        {/* Glow bleu pétrole bas droite */}
        <div
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(44, 68, 87, 0.08) 0%, transparent 65%)",
            filter: "blur(80px)",
            zIndex: 0,
            pointerEvents: "none",
            animation: reduced ? "none" : "contactGlow2 32s ease-in-out infinite",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1300px",
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 32px)",
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: isDesktop ? "64px" : "40px",
            alignItems: "center",
          }}
        >
          {/* Gauche: texte */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
          >
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "28px",
              }}
            >
              <span
                style={{
                  width: "24px",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, #C9A96E)",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.16em",
                  color: "#2C4457",
                  fontWeight: 500,
                }}
              >
                Contact
              </span>
            </div>

            {/* H1 */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(40px, 6vw, 68px)",
                fontWeight: 400,
                color: "#0A0A0A",
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                margin: "0 0 24px 0",
              }}
            >
              {"Démarrons votre "}
              <span
                style={{
                  fontStyle: "italic",
                  color: "#2C4457",
                  position: "relative",
                  display: "inline-block",
                }}
              >
                projet
                <svg
                  style={{
                    position: "absolute",
                    bottom: "-4px",
                    left: 0,
                    width: "100%",
                    height: "5px",
                  }}
                  viewBox="0 0 160 5"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 2 2.5 Q 20 1 40 2.5 T 80 2.5 T 120 2.5 T 158 2.5"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </span>
              {"."}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(15px, 1.6vw, 17px)",
                color: "#3D3D3D",
                lineHeight: 1.7,
                margin: "0 0 36px 0",
                maxWidth: "480px",
              }}
            >
              {"Décrivez votre besoin en quelques lignes. Je reviens sous "}
              <span style={{ fontStyle: "italic", color: "#2C4457", fontWeight: 500 }}>
                24 heures
              </span>
              {" avec une première estimation claire et les prochaines étapes."}
            </p>

            {/* Trust pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {TRUST_PILLS.map((pill) => (
                <span
                  key={pill}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#666666",
                    background: "#FFFFFF",
                    border: "1px solid #E8E6E1",
                    borderRadius: "100px",
                    padding: "7px 14px",
                  }}
                >
                  <CheckCircle2
                    size={12}
                    color="#C9A96E"
                    strokeWidth={2}
                  />
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Droite: card "Ce que j'analyse" */}
          {isDesktop && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.18 }}
            >
              <div
                style={{
                  position: "relative",
                  padding: "36px 40px",
                  background: "#FFFFFF",
                  border: "1px solid #E8E6E1",
                  borderRadius: "20px",
                  boxShadow:
                    "0 2px 8px rgba(44, 68, 87, 0.04), 0 12px 32px rgba(44, 68, 87, 0.06)",
                  overflow: "hidden",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "15%",
                    right: "15%",
                    height: "2px",
                    background:
                      "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                  }}
                />

                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: "#C9A96E",
                    fontWeight: 600,
                    display: "block",
                    marginBottom: "20px",
                  }}
                >
                  Ce que j'analyse dans votre brief
                </span>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  {WHAT_I_ANALYZE.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "14px",
                        padding: "12px 0",
                        borderBottom:
                          i < WHAT_I_ANALYZE.length - 1
                            ? "1px solid #F0EDE8"
                            : "none",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "#C9A96E",
                          fontWeight: 600,
                          flexShrink: 0,
                          marginTop: "2px",
                          letterSpacing: "0.04em",
                        }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                          color: "#3D3D3D",
                          lineHeight: 1.55,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: "28px",
                    paddingTop: "20px",
                    borderTop: "1px solid #E8E6E1",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <ArrowRight size={14} color="#2C4457" />
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "#666666",
                      fontStyle: "italic",
                    }}
                  >
                    Pas de rendez-vous imposé. Pas de relance commerciale.
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* -------------------------------------------------------- FORMULAIRE */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#FAFAF8",
          paddingTop: "clamp(56px, 7vw, 88px)",
          paddingBottom: "clamp(80px, 10vw, 120px)",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1300px",
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 32px)",
            display: "grid",
            gridTemplateColumns: isDesktop ? "0.85fr 1.15fr" : "1fr",
            gap: isDesktop ? "72px" : "48px",
            alignItems: "start",
          }}
        >
          {/* Colonne info */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
          >
            <div
              style={{
                position: "relative",
                paddingLeft: "20px",
                marginBottom: "32px",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: 0,
                  width: "3px",
                  background:
                    "linear-gradient(180deg, #C9A96E 0%, #D4A5A5 100%)",
                  borderRadius: "2px",
                }}
              />
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(24px, 3vw, 32px)",
                  fontWeight: 400,
                  color: "#0A0A0A",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {"Informations "}
                <span style={{ fontStyle: "italic", color: "#2C4457" }}>
                  de contact
                </span>
              </h2>
            </div>

            {/* Info rows */}
            <div
              style={{
                borderTop: "1px solid rgba(44, 68, 87, 0.1)",
                borderBottom: "1px solid rgba(44, 68, 87, 0.1)",
                marginBottom: "32px",
              }}
            >
              {INFO_ROWS.map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "36px 1fr",
                    gap: "16px",
                    alignItems: "center",
                    padding: "18px 4px",
                    borderBottom:
                      i < INFO_ROWS.length - 1
                        ? "1px solid rgba(44, 68, 87, 0.07)"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: row.bg,
                      border: `1px solid ${row.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {row.icon}
                  </div>
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: "#999999",
                        display: "block",
                        marginBottom: "3px",
                      }}
                    >
                      {row.label}
                    </span>
                    {row.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Citation Jason */}
            <div
              style={{
                paddingLeft: "16px",
                borderLeft: "2px solid #C9A96E",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "15px",
                  fontStyle: "italic",
                  color: "#666666",
                  lineHeight: 1.6,
                  margin: "0 0 10px 0",
                }}
              >
                Chaque projet commence par une conversation. Prenez le temps
                {"qu'il"} faut pour décrire le vôtre.
              </p>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#C9A96E",
                  fontWeight: 500,
                }}
              >
                Jason, fondateur Axiome
              </span>
            </div>
          </motion.div>

          {/* Colonne formulaire */}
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
                    boxShadow:
                      "0 4px 16px rgba(44, 68, 87, 0.04), 0 20px 48px rgba(44, 68, 87, 0.07)",
                    overflow: "hidden",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "10%",
                      right: "10%",
                      height: "2px",
                      background:
                        "linear-gradient(90deg, transparent, #C9A96E, transparent)",
                    }}
                  />

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Ligne 1: nom + email */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
                        gap: isDesktop ? "20px" : "0",
                      }}
                    >
                      <TextField
                        id="fullName"
                        label="Nom complet"
                        type="text"
                        value={fullName}
                        onChange={(v) => {
                          setFullName(v);
                          if (fieldErrors.fullName)
                            setFieldErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder="Jean Dupont"
                        required
                        error={fieldErrors.fullName}
                        focused={focusedField === "fullName"}
                        onFocus={focus("fullName")}
                        onBlur={blur}
                      />
                      <TextField
                        id="email"
                        label="Email professionnel"
                        type="email"
                        value={email}
                        onChange={(v) => {
                          setEmail(v);
                          if (fieldErrors.email)
                            setFieldErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="jean@entreprise.fr"
                        required
                        error={fieldErrors.email}
                        focused={focusedField === "email"}
                        onFocus={focus("email")}
                        onBlur={blur}
                      />
                    </div>

                    {/* Activité (optionnel) */}
                    <TextField
                      id="activite"
                      label="Activité / Secteur"
                      type="text"
                      value={activite}
                      onChange={setActivite}
                      placeholder="Avocat, consultant, artisan, startup..."
                      focused={focusedField === "activite"}
                      onFocus={focus("activite")}
                      onBlur={blur}
                    />

                    {/* Ligne 2: offre + budget */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
                        gap: isDesktop ? "20px" : "0",
                      }}
                    >
                      <SelectField
                        id="offre"
                        label="Offre souhaitée"
                        value={offre}
                        onChange={setOffre}
                        options={OFFRE_OPTIONS}
                        placeholder="Sélectionner..."
                        focused={focusedField === "offre"}
                        onFocus={focus("offre")}
                        onBlur={blur}
                      />
                      <SelectField
                        id="budget"
                        label="Budget envisagé"
                        value={budget}
                        onChange={(v) => {
                          setBudget(v);
                          if (fieldErrors.budget)
                            setFieldErrors((p) => ({ ...p, budget: undefined }));
                        }}
                        options={BUDGET_OPTIONS}
                        placeholder="Sélectionner..."
                        required
                        error={fieldErrors.budget}
                        focused={focusedField === "budget"}
                        onFocus={focus("budget")}
                        onBlur={blur}
                      />
                    </div>

                    {/* Description */}
                    <TextareaField
                      id="description"
                      label="Description du projet"
                      value={description}
                      onChange={(v) => {
                        setDescription(v);
                        if (fieldErrors.description)
                          setFieldErrors((p) => ({ ...p, description: undefined }));
                      }}
                      placeholder="Décrivez votre projet : refonte de site existant, création from scratch, fonctionnalités souhaitées, deadline, contexte..."
                      required
                      error={fieldErrors.description}
                      focused={focusedField === "description"}
                      onFocus={focus("description")}
                      onBlur={blur}
                    />

                    {/* Erreur API */}
                    {formState === "error" && errorMessage && (
                      <div
                        style={{
                          marginBottom: "20px",
                          padding: "12px 14px",
                          background: "rgba(212, 165, 165, 0.12)",
                          border: "1px solid rgba(176, 128, 128, 0.3)",
                          borderRadius: "10px",
                          fontFamily: "var(--font-body)",
                          fontSize: "13px",
                          color: "#B08080",
                        }}
                      >
                        {errorMessage}
                      </div>
                    )}

                    <SubmitButton formState={formState} />

                    <p
                      style={{
                        marginTop: "20px",
                        textAlign: "center",
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: "#999999",
                      }}
                    >
                      Sans engagement · Réponse sous 24h · SSL sécurisé
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
