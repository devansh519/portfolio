import type { NextConfig } from "next";

// Update this if you deploy to a different repository name or set NEXT_PUBLIC_BASE_PATH="" for a custom/root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
