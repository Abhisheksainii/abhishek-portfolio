import type { NextConfig } from "next";

// GitHub Pages serves a static export. The deploy workflow sets NEXT_PUBLIC_BASE_PATH
// ("" for <user>.github.io, "/<repo>" for a project site).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
