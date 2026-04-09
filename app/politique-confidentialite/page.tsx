import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité - Axiome Studio",
  description: "Politique de confidentialité et traitement des données personnelles d'Axiome Web Studio.",
};

const SOUS_TRAITANTS = [
  { nom: "Vercel (hébergement)", url: "https://vercel.com/legal/privacy-policy" },
  { nom: "Resend (emails)", url: "https://resend.com/legal/privacy-policy" },
  { nom: "Stripe (paiements)", url: "https://stripe.com/fr/privacy" },
  { nom: "Microsoft Clarity (analytics)", url: "https://privacy.microsoft.com" },
  { nom: "PostHog (analytics)", url: "https://posthog.com/privacy" },
  { nom: "Supabase (base de données)", url: "https://supabase.com/privacy" },
];

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="min-h-screen bg-base px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-block font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
        >
          Retour à l&apos;accueil
        </Link>

        <h1 className="mb-2 font-display text-3xl font-bold text-primary">
          Politique de confidentialité
        </h1>
        <p className="mb-12 font-mono text-xs text-muted">Mise à jour : Mars 2026</p>

        <div className="flex flex-col gap-10">
          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Responsable du traitement</h2>
            <div className="flex flex-col gap-1 font-sans text-sm text-muted">
              <p>Axiome Web Studio - Jason</p>
              <p>contact@axiome-studio.fr</p>
            </div>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Données collectées</h2>
            <div className="flex flex-col gap-3 font-sans text-sm text-muted">
              <p><span className="font-semibold text-primary">Via le formulaire de contact :</span> prénom, nom, email, activité, description du besoin.</p>
              <p><span className="font-semibold text-primary">Via les outils analytiques :</span> données de navigation anonymisées (Microsoft Clarity, PostHog).</p>
              <p><span className="font-semibold text-primary">Données de paiement :</span> gérées exclusivement par Stripe. Axiome ne stocke aucune donnée bancaire.</p>
            </div>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Finalité du traitement</h2>
            <ul className="flex flex-col gap-2 font-sans text-sm text-muted">
              <li>Répondre aux demandes de contact et devis.</li>
              <li>Améliorer l&apos;expérience du site (analytics).</li>
              <li>Facturation et gestion commerciale.</li>
            </ul>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Durée de conservation</h2>
            <div className="flex flex-col gap-2 font-sans text-sm text-muted">
              <p>Données de contact : 12 mois maximum.</p>
              <p>Données clients : 5 ans (obligation comptable).</p>
              <p>Données analytiques : selon les politiques de Microsoft Clarity et PostHog.</p>
            </div>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Vos droits</h2>
            <p className="font-sans text-sm text-muted">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression et de portabilité de vos données. Pour exercer ces droits : contact@axiome-studio.fr
            </p>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Sous-traitants</h2>
            <ul className="flex flex-col gap-2">
              {SOUS_TRAITANTS.map((s) => (
                <li key={s.nom}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {s.nom}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="h-px bg-border" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold text-primary">Cookies</h2>
            <div className="flex flex-col gap-2 font-sans text-sm text-muted">
              <p>Cookies analytiques : Microsoft Clarity, PostHog (désactivables via la bannière de consentement).</p>
              <p>Pas de cookies publicitaires.</p>
              <p>Pas de partage de données à des tiers commerciaux.</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
