import type { MetadataRoute } from "next";

const siteUrl = "https://www.amf-groupe.be";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/entreprise",
    "/realisations",
    "/methode",
    "/contact",
    "/devis",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}
