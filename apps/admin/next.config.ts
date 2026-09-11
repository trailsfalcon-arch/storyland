import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@childrens-stories/database', '@childrens-stories/types'],
};

export default nextConfig;
