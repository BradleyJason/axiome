import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PACKS } from "@/lib/data/packs";
import PackPageContent from "./PackPageContent";

export async function generateStaticParams() {
  return PACKS.map((pack) => ({ slug: pack.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pack = PACKS.find((p) => p.slug === slug);
  if (!pack) return {};

  const descriptions: Record<string, string> = {
    flash: `${pack.name} à ${pack.price}€ HT. Site one-page professionnel livré en ${pack.durationDays}. Inclus : formulaire contact, SEO, hébergement. Pour indépendants et artisans.`,
    vitrine: `${pack.name} à ${pack.price}€ HT. Site 4 à 6 pages avec direction artistique personnalisée, livré en ${pack.durationDays}. Animations Framer Motion, SEO complet.`,
    "ia-tech": `${pack.name} à ${pack.price}€ HT. Site premium avec fonctionnalité IA ou tech majeure, livré en ${pack.durationDays}. Chatbot, prise de RDV, espace client.`,
  };

  return {
    title: `${pack.name} - Axiome Studio`,
    description: descriptions[pack.slug] ?? pack.description,
    openGraph: {
      title: `${pack.name} - Axiome Studio`,
      description: pack.description,
    },
  };
}

export default async function PackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pack = PACKS.find((p) => p.slug === slug);
  if (!pack) notFound();

  return <PackPageContent pack={pack} />;
}
