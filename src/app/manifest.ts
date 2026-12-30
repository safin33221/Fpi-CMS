import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FPI Campus — Feni Polytechnic Institute",
    short_name: "FPI Campus",
    description:
      "Dedicated mobile campus companion for Teachers and Students of Feni Polytechnic Institute.",
    start_url: "/login",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F8FAFC",
    theme_color: "#3730A3",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/logo.jpeg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
    ],
  };
}
