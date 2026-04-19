"use client";

import { useState, FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Clock, MapPin, ArrowRight, Check, AlertCircle } from "lucide-react";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FormState {
  fullName: string;
  email: string;
  besoin: string;
  offre: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  besoin?: string;
}

const OFFRES = [
  { value: "", label: "Sélectionner une offre" },
  { value: "flash", label: "Pack Flash (990€ HT)" },
  { value: "vitrine", label: "Pack Vitrine (1 690€ HT)" },
  { value: "ia-tech", label: "Pack IA Tech (2 890€ HT)" },
  { value: "maintenance", label: "Maintenance Sérénité" },
  { value: "autre", label: "Autre / à définir" },
];

export default function SectionContact() {
  const reduced = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    besoin: "",
    offre: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Votre nom est requis";
    if (!form.email.trim()) newErrors.email = "Votre email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email invalide";
    }
    if (!form.besoin.trim()) newErrors.besoin = "Décrivez votre besoin en quelques lignes";
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSending(true);
    setSendError(null);

    const [prenomPart, ...rest] = form.fullName.trim().split(" ");
    const prenom = prenomPart || "";
    const nom = rest.join(" ") || "";

    const payload = {
      prenom,
      nom,
      email: form.email.trim(),
      activite: "",
      besoin: form.besoin.trim(),
      offre: form.offre,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Erreur envoi");
      setSubmitted(true);
    } catch (err) {
      setSendError("Une erreur est survenue. Réessayez ou envoyez un email direct.");
    } finally {
      setSending(false);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        paddingTop: "clamp(96px, 12vw, 160px)",
        paddingBottom: "clamp(96px, 12vw, 160px)",
        overflow: "hidden",
        scrollMarginTop: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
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
              Contact
            </span>
            <div style={{ width: "32px", height: "1px", background: "#E8E6E1" }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#0A0A0A",
              maxWidth: "720px",
              margin: "0 auto",
            }}
          >
            Démarrons <span style={{ fontStyle: "italic" }}>votre projet</span>.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "17px",
              color: "#3D3D3D",
              lineHeight: 1.6,
              maxWidth: "560px",
              margin: "24px auto 0",
            }}
          >
            Décrivez votre besoin en quelques lignes. Je reviens vers vous sous 24h avec une première estimation.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "48px",
          }}
          className="contact-grid"
        >
          <style>{`
            @media (min-width: 900px) {
              .contact-grid {
                grid-template-columns: 1.3fr 1fr !important;
                gap: 64px !important;
              }
            }
          `}</style>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
          >
            {submitted ? (
              <div
                style={{
                  padding: "48px 32px",
                  background: "rgba(212, 165, 165, 0.06)",
                  border: "1px solid #D4A5A5",
                  borderRadius: "16px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "#D4A5A5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                  }}
                >
                  <Check size={28} color="#FFFFFF" strokeWidth={2.5} />
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "28px",
                    fontWeight: 400,
                    color: "#0A0A0A",
                    marginBottom: "12px",
                  }}
                >
                  Message bien reçu.
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "16px",
                    color: "#3D3D3D",
                    lineHeight: 1.6,
                    maxWidth: "440px",
                    margin: "0 auto",
                  }}
                >
                  Je reviens vers vous sous 24h avec une première estimation et les prochaines étapes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                  <FormField
                    label="Nom complet"
                    required
                    error={errors.fullName}
                  >
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      placeholder="Jean Dupont"
                      style={inputStyle(!!errors.fullName)}
                      suppressHydrationWarning={true}
                    />
                  </FormField>

                  <FormField
                    label="Email professionnel"
                    required
                    error={errors.email}
                  >
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="jean@entreprise.fr"
                      style={inputStyle(!!errors.email)}
                      suppressHydrationWarning={true}
                    />
                  </FormField>

                  <FormField
                    label="Votre besoin"
                    required
                    error={errors.besoin}
                  >
                    <textarea
                      value={form.besoin}
                      onChange={(e) => handleChange("besoin", e.target.value)}
                      placeholder="Décrivez votre projet : refonte, création, fonctionnalités souhaitées..."
                      rows={5}
                      style={{
                        ...inputStyle(!!errors.besoin),
                        resize: "vertical",
                        minHeight: "140px",
                        fontFamily: "var(--font-body)",
                      }}
                      suppressHydrationWarning={true}
                    />
                  </FormField>

                  <FormField label="Offre souhaitée">
                    <select
                      value={form.offre}
                      onChange={(e) => handleChange("offre", e.target.value)}
                      suppressHydrationWarning={true}
                      style={{
                        ...inputStyle(false),
                        cursor: "pointer",
                        appearance: "none",
                        backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 18px center",
                        paddingRight: "48px",
                      }}
                    >
                      {OFFRES.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  {sendError && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        padding: "16px 20px",
                        background: "rgba(212, 165, 165, 0.08)",
                        border: "1px solid rgba(212, 165, 165, 0.3)",
                        borderRadius: "8px",
                      }}
                    >
                      <AlertCircle size={18} color="#B08080" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "14px",
                          color: "#B08080",
                          lineHeight: 1.5,
                        }}
                      >
                        {sendError}
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      padding: "16px 32px",
                      background: "#0A0A0A",
                      color: "#FFFFFF",
                      borderRadius: "8px",
                      border: "none",
                      fontFamily: "var(--font-body)",
                      fontSize: "15px",
                      fontWeight: 500,
                      cursor: sending ? "wait" : "pointer",
                      opacity: sending ? 0.7 : 1,
                      transition: "opacity 300ms ease-out",
                      marginTop: "8px",
                    }}
                    onMouseEnter={(e) => {
                      if (!sending) e.currentTarget.style.opacity = "0.88";
                    }}
                    onMouseLeave={(e) => {
                      if (!sending) e.currentTarget.style.opacity = "1";
                    }}
                    suppressHydrationWarning={true}
                  >
                    <span>{sending ? "Envoi en cours..." : "Envoyer ma demande"}</span>
                    {!sending && <ArrowRight size={16} />}
                  </button>

                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "12px",
                      color: "#999999",
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    Réponse sous 24h, du lundi au vendredi.
                  </p>
                </div>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.15 }}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <InfoCard
              icon={<Mail size={18} color="#D4A5A5" strokeWidth={2} />}
              label="Email"
              content="contact@axiome-studio.fr"
              contentHref="mailto:contact@axiome-studio.fr"
            />
            <InfoCard
              icon={<Clock size={18} color="#D4A5A5" strokeWidth={2} />}
              label="Disponibilité"
              content="Réponse sous 24h, du lundi au vendredi"
            />
            <InfoCard
              icon={<MapPin size={18} color="#D4A5A5" strokeWidth={2} />}
              label="Localisation"
              content="Paris et Île-de-France, partout en France à distance"
            />

            <div
              style={{
                marginTop: "12px",
                padding: "24px",
                background: "rgba(212, 165, 165, 0.04)",
                borderLeft: "2px solid #D4A5A5",
                borderRadius: "0 8px 8px 0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "18px",
                  fontStyle: "italic",
                  lineHeight: 1.5,
                  color: "#3D3D3D",
                  margin: 0,
                }}
              >
                Chaque projet commence par une conversation. Prenez le temps qu{"\u2019"}il faut pour décrire le vôtre.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  required = false,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <label
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "#666666",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        {label}
        {required && <span style={{ color: "#D4A5A5" }}>*</span>}
      </label>
      {children}
      {error && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            color: "#B08080",
            marginTop: "2px",
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
}

function InfoCard({
  icon,
  label,
  content,
  contentHref,
}: {
  icon: React.ReactNode;
  label: string;
  content: string;
  contentHref?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        padding: "20px 24px",
        background: "#FFFFFF",
        border: "1px solid #E8E6E1",
        borderRadius: "12px",
        transition: "border-color 300ms ease-out, transform 300ms ease-out",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#D4A5A5";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#E8E6E1";
      }}
    >
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: "rgba(212, 165, 165, 0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: 0 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: "#999999",
          }}
        >
          {label}
        </span>
        {contentHref ? (
          <a
            href={contentHref}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 500,
              color: "#0A0A0A",
              textDecoration: "none",
              wordBreak: "break-word",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#B08080")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#0A0A0A")}
          >
            {content}
          </a>
        ) : (
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 500,
              color: "#0A0A0A",
              lineHeight: 1.5,
            }}
          >
            {content}
          </span>
        )}
      </div>
    </div>
  );
}

function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    width: "100%",
    padding: "14px 18px",
    background: "#FFFFFF",
    border: `1px solid ${hasError ? "#B08080" : "#E8E6E1"}`,
    borderRadius: "8px",
    fontFamily: "var(--font-body)",
    fontSize: "15px",
    color: "#0A0A0A",
    outline: "none",
    transition: "border-color 200ms ease-out, box-shadow 200ms ease-out",
  };
}
