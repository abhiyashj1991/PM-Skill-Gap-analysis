import type { NextConfig } from "next";

// PAGES_BASE_PATH is set by the GitHub Pages workflow (e.g. "/pm-skill-gap-analysis").
// Leave it unset for Vercel, Netlify or local runs.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
};

export default nextConfig;
