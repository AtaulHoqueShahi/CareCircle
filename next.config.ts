
import type { NextConfig } from "next";

const authServerUrl = (
  process.env.AUTH_SERVER_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${authServerUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
