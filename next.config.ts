import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build  → statyczny eksport do katalogu out/
// (cacheComponents nie działa z output: "export", więc wyłączamy je w tym trybie)
// NEXT_BASE_PATH=/oltim-www → strona serwowana z podkatalogu (np. GitHub Pages projektu)
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_BASE_PATH || "";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isStatic
    ? { output: "export", images: { unoptimized: true }, basePath, trailingSlash: true }
    : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
