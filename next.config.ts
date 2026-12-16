import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
 * which any static host can serve (GitHub Pages, Vercel, Netlify, S3...).
 *
 * NEXT_PUBLIC_BASE_PATH is only needed when the site lives under a sub-path,
 * e.g. "/portfolio" for https://<user>.github.io/portfolio/.
 *
 * Cache Components and Partial Prefetching are not supported with
 * `output: "export"`, so they stay off.
 */
// "/" and trailing slashes are normalised away, so "/" means "served from the domain root".
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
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
