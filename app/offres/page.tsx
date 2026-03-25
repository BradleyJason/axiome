import type { Metadata } from "next";
import OffresContent from "./OffresContent";

export const metadata: Metadata = {
  title: "Nos offres - Axiome Studio",
  description: "Prix clairs, délais tenus, code propriétaire. Pack Flash dès 400€, Pack Vitrine dès 650€, Pack IA Tech dès 1200€.",
};

export default function OffresPage() {
  return <OffresContent />;
}
