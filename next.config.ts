import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // <=== Enables static export
  images: {
    unoptimized: true, // <=== Required for Next/Image on GitHub Pages
  },
};

export default nextConfig;
