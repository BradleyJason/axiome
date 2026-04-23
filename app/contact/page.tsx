import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact - Axiome Studio | Réponse sous 24h",
  description:
    "Décrivez votre projet en quelques lignes. Réponse personnalisée sous 24 heures avec une première estimation claire. Paris et partout en France à distance.",
  openGraph: {
    title: "Contact - Axiome Studio",
    description:
      "Un formulaire, une réponse sous 24 heures. Pas de rendez-vous imposé, pas de relance commerciale.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
