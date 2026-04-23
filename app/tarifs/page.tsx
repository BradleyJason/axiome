import type { Metadata } from "next";
import TarifsContent from "./TarifsContent";

export const metadata: Metadata = {
  title: "Tarifs - Axiome Studio | Sites web à partir de 990 € HT",
  description:
    "Tarifs transparents Axiome Studio : Pack Flash 990 €, Pack Vitrine 1 690 €, Pack IA Tech 2 890 €. Maintenance dès 49 €/mois. Prix fixes, sans frais caché.",
  openGraph: {
    title: "Tarifs - Axiome Studio | Sites web à partir de 990 € HT",
    description:
      "Trois formules pour trois ambitions. Même exigence, des scopes adaptés à chaque étape de votre développement.",
  },
};

export default function TarifsPage() {
  return <TarifsContent />;
}
