export const siteConfig = {
  name: "AMF GROUPE",
  phone: "0496 27 31 35",
  phoneHref: "tel:+32496273135",
  email: "amf.info922@gmail.com",
  addressLine1: "Boulevard Louis Mettewie, 71/15",
  addressLine2: "1080 Molenbeek-Saint-Jean",
  vat: "BE1012977037",
  zone: "Bruxelles & Wallonie",
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/entreprise", label: "Entreprise" },
  { href: "/methode", label: "Méthode" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  details: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "immeubles",
    number: "01",
    title: "Nettoyage d'immeubles",
    short: "Communs d'immeubles, halls, ascenseurs et parkings.",
    description:
      "AMF Groupe entretient les parties communes des immeubles résidentiels et professionnels pour le compte de syndics et de gestionnaires. Un environnement toujours impeccable, du hall d'entrée jusqu'au parking.",
    details: [
      "Halls d'entrée et cages d'escaliers",
      "Ascenseurs et paliers",
      "Garages et caves",
      "Vitres et portes d'accès",
    ],
    image: "/images/service-immeubles.jpg",
  },
  {
    slug: "ecoles",
    number: "02",
    title: "Nettoyage d'écoles",
    short: "Écoles, crèches, salles de classe et cours de récréation.",
    description:
      "Un nettoyage rigoureux et adapté aux établissements scolaires et à la petite enfance, avec des produits et des méthodes respectueux des enfants comme du personnel.",
    details: [
      "Salles de classe et crèches",
      "Cours de récréation",
      "Salles de réunion",
      "Cuisines et réfectoires",
    ],
    image: "/images/service-ecoles.jpg",
  },
  {
    slug: "medical-commercial",
    number: "03",
    title: "Nettoyage médical et commercial",
    short: "Cabinets médicaux, commerces et espaces de stockage.",
    description:
      "Une hygiène irréprochable pour les cabinets médicaux, centres commerciaux, commerces et boutiques, avec des protocoles adaptés aux exigences de chaque secteur.",
    details: [
      "Cabinets médicaux et centres de soins",
      "Centres commerciaux et commerces",
      "Boutiques",
      "Espaces de stockage",
    ],
    image: "/images/service-medical.jpg",
  },
  {
    slug: "apres-travaux",
    number: "04",
    title: "Nettoyage après travaux",
    short: "Remise en état après travaux et après chantier.",
    description:
      "Après des travaux ou un chantier, AMF Groupe intervient pour retrouver des espaces propres, sains et immédiatement utilisables, en profondeur et sans négliger le moindre détail.",
    details: [
      "Nettoyage après rénovation",
      "Nettoyage après chantier",
      "Évacuation des poussières fines",
      "Remise en état des sols et surfaces",
    ],
    image: "/images/service-travaux.jpg",
  },
  {
    slug: "vitres",
    number: "05",
    title: "Nettoyage des vitres",
    short: "Vitres, fenêtres et portes vitrées.",
    description:
      "Un nettoyage professionnel des surfaces vitrées, à l'intérieur comme à l'extérieur, pour une transparence parfaite et une image toujours soignée.",
    details: [
      "Vitres et fenêtres",
      "Portes vitrées et cloisons",
      "Vitrines commerciales",
      "Interventions régulières ou ponctuelles",
    ],
    image: "/images/service-vitres.jpg",
  },
  {
    slug: "bureaux",
    number: "06",
    title: "Nettoyage de bureaux",
    short: "Bureaux, open-spaces et tapis.",
    description:
      "Un entretien complet des espaces de travail pour offrir aux équipes et aux visiteurs un environnement professionnel, sain et accueillant au quotidien.",
    details: [
      "Bureaux et open-spaces",
      "Tapis et moquettes",
      "Sanitaires et espaces communs",
      "Mobilier et postes de travail",
    ],
    image: "/images/service-bureaux.jpg",
  },
];
