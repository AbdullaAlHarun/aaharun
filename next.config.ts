import type { NextConfig } from "next";

// The site has no server code, so Next.js exports plain files to the "out" folder.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
