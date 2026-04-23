import type { Metadata } from "next";
import MaintenanceContent from "./MaintenanceContent";

export const metadata: Metadata = {
  title: "Maintenance Sérénité - Axiome Studio | À partir de 49 € HT/mois",
  description:
    "Votre site fonctionne, évolue et reste rapide. Vous ne vous en occupez plus. Formule Essentiel 49 € HT/mois ou Premium 129 € HT/mois. Sans engagement.",
  openGraph: {
    title: "Maintenance Sérénité - Axiome Studio",
    description:
      "Mises à jour, surveillance, modifications incluses et rapport mensuel chiffré. La tranquillité d'esprit pour votre site web.",
  },
};

export default function MaintenancePage() {
  return <MaintenanceContent />;
}
