import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keluaran mandiri untuk image Docker (.next/standalone/server.js).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  // Env server-side yang dibaca saat runtime (tidak di-bake saat build).
  // Harus didaftarkan di sini agar tersedia di Route Handlers pada standalone build.
  env: {
    API_BASE_URL: process.env.API_BASE_URL ?? "http://localhost:8000/api/v1",
    COOKIE_SECURE: process.env.COOKIE_SECURE ?? "",
  },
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
