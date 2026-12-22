import type { NextConfig } from "next";

// STATIC_EXPORT=1 npm run build  → statyczny eksport do katalogu out/
// (cacheComponents nie działa z output: "export", więc wyłączamy je w tym trybie)
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic
    ? { output: "export", images: { unoptimized: true } }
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
