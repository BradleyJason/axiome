import type { Metadata } from "next";
import RealisationsContent from "./RealisationsContent";

export const metadata: Metadata = {
  title: "Réalisations - Axiome Web Studio",
  description:
    "Découvrez les sites web créés par Axiome pour des artisans, commerces et professions libérales. Pack Flash, Vitrine et IA Tech.",
};

export default function PageRealisations() {
  return <RealisationsContent />;
}
