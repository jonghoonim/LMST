import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // PROFILE was renamed to OFFICE (2026-12 renewal). Keep old links working.
    return [{ source: "/profile", destination: "/office", permanent: true }];
  },
};

export default nextConfig;
