import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Agence Urbaine de Dakhla - Oued Eddahab",
    short_name: "AU Dakhla",
    description:
      "Portail Officiel de l'Agence Urbaine de Dakhla - Oued Eddahab. Gestion urbaine, planification, services en ligne et actualités.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0e4a8a",
    icons: [
      {
        src: "/images/au_dakhla_logo.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/au_dakhla_logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
