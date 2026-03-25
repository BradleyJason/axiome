import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales - Axiome Studio",
  description: "Mentions légales du site Axiome Web Studio.",
};

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-base px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-block font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
        >
          Retour à l&apos;accueil
        </Link>

        <h1 className="mb-12 font-display text-3xl font-bold text-primary">
          Mentions légales
        </h1>

        <div className="flex flex-col gap-10">
          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Éditeur du site</h2>
            <div className="flex flex-col gap-1 font-sans text-sm text-muted">
              <p>Nom : Axiome Web Studio</p>
              <p>Responsable de publication : Jason</p>
              <p>Statut : Auto-entrepreneur</p>
              <p>SIRET : En cours d&apos;immatriculation</p>
              <p>Adresse : Paris, Île-de-France</p>
              <p>Email : contact@axiome.studio</p>
              <p>Site web : axiome-website.vercel.app</p>
            </div>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Hébergement</h2>
            <div className="flex flex-col gap-1 font-sans text-sm text-muted">
              <p>Hébergeur : Vercel Inc.</p>
              <p>Adresse : 340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</p>
              <p>Site : vercel.com</p>
            </div>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Propriété intellectuelle</h2>
            <p className="font-sans text-sm text-muted">
              L&apos;ensemble du contenu de ce site (textes, images, code) est la propriété exclusive d&apos;Axiome Web Studio, sauf mention contraire. Toute reproduction est interdite sans autorisation préalable.
            </p>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Responsabilité</h2>
            <p className="font-sans text-sm text-muted">
              Axiome Web Studio s&apos;efforce d&apos;assurer l&apos;exactitude des informations publiées mais ne peut garantir leur exhaustivité. L&apos;utilisateur est seul responsable de l&apos;usage qu&apos;il fait de ces informations.
            </p>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Cookies</h2>
            <p className="font-sans text-sm text-muted">
              Ce site utilise des cookies analytiques (Microsoft Clarity, PostHog) pour améliorer l&apos;expérience utilisateur. Vous pouvez les refuser via la bannière de consentement.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
