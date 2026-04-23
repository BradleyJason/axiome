import type { Metadata } from "next";
import OffresContent from "./OffresContent";

export const metadata: Metadata = {
  title: "Nos offres - Axiome Studio",
  description:
    "Pack Flash 990€, Pack Vitrine 1 690€, Pack IA Tech 2 890€. Prix fixes, délais contractuels, code propriétaire. Choisissez le format adapté à votre projet.",
  openGraph: {
    title: "Nos offres - Axiome Studio",
    description:
      "Trois façons de créer votre site web premium. Même exigence, des scopes adaptés à chaque étape de votre développement.",
  },
};

export default function OffresPage() {
  return <OffresContent />;
}
