import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const siteUrl = "https://www.amf-groupe.be";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AMF Groupe — Entreprise de nettoyage professionnel à Bruxelles",
    template: "%s — AMF Groupe",
  },
  description:
    "AMF Groupe, entreprise de nettoyage professionnel à Bruxelles et en Wallonie. Plus de 25 ans d'expérience au service des entreprises, collectivités et syndics d'immeubles.",
  keywords: [
    "entreprise de nettoyage Bruxelles",
    "société de nettoyage Bruxelles",
    "nettoyage professionnel Bruxelles",
    "entreprise de nettoyage Wallonie",
    "nettoyage bureaux Bruxelles",
    "nettoyage immeubles Bruxelles",
    "nettoyage professionnel Wallonie",
  ],
  authors: [{ name: "AMF Groupe" }],
  openGraph: {
    type: "website",
    locale: "fr_BE",
    url: siteUrl,
    siteName: "AMF Groupe",
    title: "AMF Groupe — Entreprise de nettoyage professionnel à Bruxelles",
    description:
      "Une entreprise de nettoyage fiable et expérimentée pour les professionnels à Bruxelles et en Wallonie. Plus de 25 ans d'expérience.",
    images: [
      {
        url: "/images/hero-corridor.jpg",
        width: 1920,
        height: 1080,
        alt: "Espace professionnel entretenu par AMF Groupe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMF Groupe — Entreprise de nettoyage professionnel à Bruxelles",
    description:
      "Une entreprise de nettoyage fiable et expérimentée pour les professionnels à Bruxelles et en Wallonie.",
    images: ["/images/hero-corridor.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CleaningService",
  name: "AMF Groupe",
  image: `${siteUrl}/images/hero-corridor.jpg`,
  url: siteUrl,
  telephone: "+32496273135",
  email: "amf.info922@gmail.com",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Boulevard Louis Mettewie, 71/15",
    addressLocality: "Molenbeek-Saint-Jean",
    postalCode: "1080",
    addressCountry: "BE",
  },
  areaServed: [
    { "@type": "City", name: "Bruxelles" },
    { "@type": "AdministrativeArea", name: "Wallonie" },
  ],
  vatID: "BE1012977037",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${fraunces.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
