import Link from "next/link";
import { siteConfig } from "@/lib/site";

const footerNav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/entreprise", label: "Notre entreprise" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/methode", label: "Notre méthode" },
  { href: "/contact", label: "Contact" },
  { href: "/devis", label: "Demander un devis" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[#06345F] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-lg font-bold tracking-[0.14em]">
              AMF GROUPE
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Entreprise de nettoyage pour professionnels à Bruxelles et en
              Wallonie. Plus de 25 ans d&apos;expérience au service des
              entreprises, collectivités et syndics d&apos;immeubles.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
              Navigation
            </p>
            <ul className="mt-4 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
              Coordonnées
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="leading-relaxed">
                {siteConfig.addressLine1}
                <br />
                {siteConfig.addressLine2}
              </li>
              <li className="text-white/50">TVA : {siteConfig.vat}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; 2026 AMF GROUPE. Tous droits réservés.</p>
          <p>Bruxelles &amp; Wallonie</p>
        </div>
      </div>
    </footer>
  );
}
