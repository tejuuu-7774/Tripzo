import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tripzo/ui", "@tripzo/shared-types"],
};

export default nextConfig;
