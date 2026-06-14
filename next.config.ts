import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/ricardo/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
