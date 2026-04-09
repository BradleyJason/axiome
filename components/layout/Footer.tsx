const NAV_LINKS = [
  { label: "Offres", href: "#offres" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Processus", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

interface Offre {
  label: string;
  href: string;
}

const OFFRES: Offre[] = [
  { label: "Pack Flash - dès 400€", href: "/offres#flash" },
  { label: "Pack Vitrine - dès 650€", href: "/offres#vitrine" },
  { label: "Pack IA Tech - dès 1200€", href: "/offres#iatech" },
  { label: "Maintenance Sérénité - dès 39€/mois", href: "/offres" },
];

const colTitleClass = "mb-4 font-mono text-xs tracking-widest text-muted";
const linkClass =
  "font-sans text-sm text-muted transition-colors duration-200 hover:text-primary";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-6 pt-16 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="32" height="32" rx="6" fill="#4F7FFF"/>
                <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fontWeight="700" fill="white">A.</text>
              </svg>
              <p className="font-display text-xl font-bold text-primary">
                Axiome<span className="text-accent">.</span>
              </p>
            </div>
            <p className="mt-2 font-sans text-sm text-muted">
              Studio web nouvelle génération pour TPE et indépendants.
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              Paris & Île-de-France / France entière à distance
            </p>
          </div>

          <div>
            <p className={colTitleClass}>Navigation</p>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={colTitleClass}>Offres</p>
            <ul className="flex flex-col gap-3">
              {OFFRES.map((offre) => (
                <li key={offre.href}>
                  <a href={offre.href} className={linkClass}>
                    {offre.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={colTitleClass}>Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:contact@axiome-studio.fr"
                className={linkClass}
              >
                contact@axiome-studio.fr
              </a>
              <p className="font-sans text-sm text-muted">Réponse sous 24h</p>
            </div>
          </div>
        </div>

        <div className="mt-12 mb-8 border-t border-border" />

        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-sans text-xs text-muted">
            © 2026 Axiome Web Studio. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <a href="/mentions-legales" className="font-sans text-xs text-muted transition-colors duration-200 hover:text-primary">
              Mentions légales
            </a>
            <a href="/politique-confidentialite" className="font-sans text-xs text-muted transition-colors duration-200 hover:text-primary">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
