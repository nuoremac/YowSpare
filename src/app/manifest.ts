import type { MetadataRoute } from "next";
import { withAppBasePath } from "@/lib/basePath";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "YowSpare",
    short_name: "YowSpare",
    description: "Offline-first spare parts management for MRO",
    start_url: withAppBasePath("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: withAppBasePath("/icons/yowspare-pwa-v5-192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: withAppBasePath("/icons/yowspare-pwa-v5-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: withAppBasePath("/icons/yowspare-pwa-maskable-v5-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
