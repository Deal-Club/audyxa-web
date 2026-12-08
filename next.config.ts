import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serveur Node autonome (.next/standalone) pour l'hébergement o2switch (Passenger).
  output: "standalone",
  experimental: {
    // Tailwind : inliner le CSS dans le <head> retire la requête bloquant le rendu (LCP/FCP).
    inlineCss: true,
  },
};

export default nextConfig;
