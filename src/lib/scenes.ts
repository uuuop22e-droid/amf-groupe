export type Hotspot = {
  label: string;
  x: number; // percentage position within the panorama image (0-100)
  y: number;
};

export type Scene360 = {
  slug: string;
  label: string;
  description: string;
  avant: string;
  apres: string;
  hotspots: Hotspot[];
};

export const scenes360: Scene360[] = [
  {
    slug: "bureaux",
    label: "Bureaux",
    description: "Un open-space entretenu quotidiennement, du sol aux postes de travail.",
    avant: "/360/bureaux/avant.jpg",
    apres: "/360/bureaux/apres.jpg",
    hotspots: [
      { label: "Postes de travail", x: 38, y: 58 },
      { label: "Baies vitrées", x: 78, y: 42 },
      { label: "Circulation", x: 15, y: 70 },
    ],
  },
  {
    slug: "reunion",
    label: "Salle de réunion",
    description: "Un espace de réunion impeccable, prêt à accueillir vos équipes et vos clients.",
    avant: "/360/reunion/avant.jpg",
    apres: "/360/reunion/apres.jpg",
    hotspots: [
      { label: "Table de réunion", x: 45, y: 62 },
      { label: "Écran de présentation", x: 60, y: 45 },
      { label: "Baies vitrées", x: 12, y: 40 },
    ],
  },
  {
    slug: "espaces-communs",
    label: "Espaces communs",
    description: "Halls, couloirs et zones de passage, toujours nets et accueillants.",
    avant: "/360/espaces-communs/avant.jpg",
    apres: "/360/espaces-communs/apres.jpg",
    hotspots: [
      { label: "Couloir principal", x: 55, y: 55 },
      { label: "Espace détente", x: 10, y: 60 },
      { label: "Bureaux vitrés", x: 80, y: 40 },
    ],
  },
];
