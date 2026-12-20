import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Several root layouts (site and admin): unmatched URLs use app/global-not-found.tsx.
    globalNotFound: true,
  },
  // Next.js does not serve index.html for a folder in public/, so send
  // /storybook (and /storybook/) to the Storybook build.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
