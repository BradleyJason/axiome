"use client";

import { useState, useRef, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Clock, MapPin, Send, ChevronDown, Quote, CircleCheck, Loader2 } from "lucide-react";
import RevealText from "@/components/ui/RevealText";
import { useAnimationConfig } from "@/lib/useAnimationConfig";

interface ContactInfo {
  icon: typeof Mail;
  label: string;
  value: string;
}

const CONTACT_INFOS: ContactInfo[] = [
  { icon: Mail, label: "Email", value: "contact@axiome-studio.fr" },
  { icon: Clock, label: "Disponibilité", value: "Réponse sous 24h, du lundi au vendredi" },
  { icon: MapPin, label: "Localisation", value: "Paris & Île-de-France / Partout en France à distance" },
];

const inputBase =
  "w-full rounded-md border px-4 py-3 font-sans text-sm outline-none placeholder:text-muted";

const labelClass = "mb-2 block font-mono text-xs tracking-widest text-muted";

interface FormState {
  prenom: string;
  nom: string;
  email: string;
  activite: string;
  besoin: string;
  offre: string;
}

const INITIAL_FORM: FormState = {
  prenom: "",
  nom: "",
  email: "",
  activite: "",
  besoin: "",
  offre: "",
};

interface FocusableInputProps {
  error?: boolean;
}

function useFieldStyle({ error }: FocusableInputProps) {
  const [focused, setFocused] = useState(false);
  const style = {
    borderColor: error ? "#FF5F57" : focused ? "var(--accent)" : "var(--bg-border)",
    boxShadow: focused ? "0 0 0 3px rgba(79,127,255,0.1)" : "none",
    backgroundColor: "var(--bg-surface)",
    color: "var(--text-primary)",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  };
  return { style, onFocus: () => setFocused(true), onBlur: () => setFocused(false) };
}

function Asterisk() {
  return <span className="ml-1 text-[#FF5F57]">*</span>;
}

function ContactInfoCard({ info }: { info: ContactInfo }) {
  const [hovered, setHovered] = useState(false);
  const Icon = info.icon;
  return (
    <div
      className="flex items-start gap-4 rounded-lg p-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "var(--bg-card)",
        border: `1px solid ${hovered ? "rgba(79,127,255,0.3)" : "var(--bg-border)"}`,
        transition: "border-color 0.2s ease",
      }}
    >
      <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
      <div>
        <p className="font-mono text-xs tracking-widest" style={{ color: "var(--text-secondary)" }}>{info.label}</p>
        <p className="mt-1 font-sans text-sm" style={{ color: "var(--text-primary)" }}>{info.value}</p>
      </div>
    </div>
  );
}

export default function SectionContact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitHovered, setSubmitHovered] = useState(false);

  const { shouldAnimate } = useAnimationConfig();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  const prenomField = useFieldStyle({ error: !!errors.prenom });
  const emailField = useFieldStyle({ error: !!errors.email });
  const besoinField = useFieldStyle({ error: !!errors.besoin });
  const nomField = useFieldStyle({});
  const activiteField = useFieldStyle({});
  const offreField = useFieldStyle({});

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.prenom.trim()) next.prenom = "Requis";
    if (!form.email.trim() || !form.email.includes("@")) next.email = "Email invalide";
    if (!form.besoin.trim()) next.besoin = "Requis";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    setSendError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSendError(true);
      }
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  }

  function handleChange(
    e: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-14 md:py-24" style={{ backgroundColor: "var(--bg)" }}>
      <div
        className="hidden md:block pointer-events-none absolute z-0"
        style={{
          width: "500px",
          height: "500px",
          left: "-100px",
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "rgba(79, 127, 255, 0.06)",
          filter: "blur(130px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          ref={headerRef}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          animate={shouldAnimate ? (headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }) : { opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          className="mb-8 md:mb-16 flex flex-col items-center gap-2 md:gap-4 text-center"
        >
          <span
            className="inline-block rounded-full px-3 py-1 font-mono text-xs tracking-widest"
            style={{ backgroundColor: "var(--accent-subtle)", color: "var(--accent)" }}
          >
            Contact
          </span>
          <RevealText>
            <h2 className="font-display text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
              Démarrons votre projet
            </h2>
          </RevealText>
          <p className="max-w-xl font-sans" style={{ color: "var(--text-muted)" }}>
            Décrivez votre besoin en quelques lignes. Je reviens vers vous sous
            24h avec une première estimation.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 gap-12 md:grid-cols-[3fr_2fr]">
          <motion.div
            initial={shouldAnimate ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
            animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }) : { opacity: 1, x: 0 }}
            transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut" }}
          >
            {submitted ? (
              <motion.div
                initial={shouldAnimate ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: shouldAnimate ? 0.4 : 0, ease: "easeOut" }}
                className="flex h-full flex-col items-center justify-center rounded-xl border border-border bg-base p-12 text-center gap-4"
              >
                <CircleCheck size={48} className="text-accent" />
                <p className="font-display text-xl font-bold text-primary">
                  Demande envoyée
                </p>
                <p className="font-sans text-muted">
                  Votre demande a bien été envoyée. Je reviens vers vous sous 24h.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="prenom" className={labelClass}>
                      Prénom<Asterisk />
                    </label>
                    <input
                      id="prenom"
                      name="prenom"
                      type="text"
                      value={form.prenom}
                      onChange={handleChange}
                      placeholder="Marie"
                      className={inputBase}
                      style={prenomField.style}
                      onFocus={prenomField.onFocus}
                      onBlur={prenomField.onBlur}
                      suppressHydrationWarning={true}
                    />
                  </div>
                  <div>
                    <label htmlFor="nom" className={labelClass}>
                      Nom
                    </label>
                    <input
                      id="nom"
                      name="nom"
                      type="text"
                      value={form.nom}
                      onChange={handleChange}
                      placeholder="Martin"
                      className={inputBase}
                      style={nomField.style}
                      onFocus={nomField.onFocus}
                      onBlur={nomField.onBlur}
                      suppressHydrationWarning={true}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email professionnel<Asterisk />
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jason@monentreprise.fr"
                    className={inputBase}
                    style={emailField.style}
                    onFocus={emailField.onFocus}
                    onBlur={emailField.onBlur}
                    suppressHydrationWarning={true}
                  />
                </div>

                <div>
                  <label htmlFor="activite" className={labelClass}>
                    Votre activité
                  </label>
                  <input
                    id="activite"
                    name="activite"
                    type="text"
                    value={form.activite}
                    onChange={handleChange}
                    placeholder="Électricien, Restaurant, Coach..."
                    className={inputBase}
                    style={activiteField.style}
                    onFocus={activiteField.onFocus}
                    onBlur={activiteField.onBlur}
                    suppressHydrationWarning={true}
                  />
                </div>

                <div>
                  <label htmlFor="besoin" className={labelClass}>
                    Votre besoin<Asterisk />
                  </label>
                  <textarea
                    id="besoin"
                    name="besoin"
                    rows={4}
                    value={form.besoin}
                    onChange={handleChange}
                    placeholder="Décrivez votre projet : refonte, création, fonctionnalités souhaitées..."
                    className={`${inputBase} resize-none`}
                    style={besoinField.style}
                    onFocus={besoinField.onFocus}
                    onBlur={besoinField.onBlur}
                    suppressHydrationWarning={true}
                  />
                </div>

                <div>
                  <label htmlFor="offre" className={labelClass}>
                    Offre souhaitée
                  </label>
                  <div className="relative">
                    <select
                      id="offre"
                      name="offre"
                      value={form.offre}
                      onChange={handleChange}
                      className={`${inputBase} appearance-none pr-10`}
                      style={offreField.style}
                      onFocus={offreField.onFocus}
                      onBlur={offreField.onBlur}
                      suppressHydrationWarning={true}
                    >
                      <option value="">Sélectionner une offre</option>
                      <option value="flash">Pack Flash (400€ - 550€ HT)</option>
                      <option value="vitrine">Pack Vitrine (650€ - 900€ HT)</option>
                      <option value="ia">Pack IA Tech (dès 1200€ HT)</option>
                      <option value="unknown">Je ne sais pas encore</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                  </div>
                </div>

                {sendError && (
                  <p className="font-sans text-sm text-[#FF5F57]">
                    Une erreur est survenue. Contactez-nous directement à contact@axiome-studio.fr
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  onMouseEnter={() => setSubmitHovered(true)}
                  onMouseLeave={() => setSubmitHovered(false)}
                  className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-md bg-accent py-3 font-sans text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    boxShadow: submitHovered && !sending ? "0 0 20px rgba(79,127,255,0.3)" : "none",
                    transition: "box-shadow 0.2s ease, background-color 0.2s ease",
                  }}
                  suppressHydrationWarning={true}
                >
                  {!sending && submitHovered && shouldAnimate && (
                    <motion.span
                      initial={{ x: "-100%", opacity: 0.4 }}
                      animate={{ x: "200%", opacity: 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                  )}
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={shouldAnimate ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
            animate={shouldAnimate ? (inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }) : { opacity: 1, x: 0 }}
            transition={{ duration: shouldAnimate ? 0.5 : 0, ease: "easeOut", delay: shouldAnimate ? 0.15 : 0 }}
            className="flex flex-col gap-4"
          >
            {CONTACT_INFOS.map((info) => (
              <ContactInfoCard key={info.label} info={info} />
            ))}

            <blockquote className="border-l-2 border-accent pl-4">
              <Quote size={16} className="mb-2" style={{ color: "rgba(79,127,255,0.4)" }} />
              <p className="font-sans text-base italic leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Un bon site web, ce n&apos;est pas une dépense. C&apos;est le
                commercial qui travaille pour vous 24h/24.
              </p>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
