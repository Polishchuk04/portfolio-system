import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { NextConfig } from "next";

// Slugs of the published cases (folders in src/content/work without `draft: true`), read when the app is built.
// `src/proxy.ts` uses them to answer a draft or an unknown /work/<slug> with a real 404 status,
// and both it and the image optimizer use them to hide the images of drafts.
function publishedWorkSlugs(): string[] {
  const root = join(process.cwd(), "src", "content", "work");
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter(({ name }) => {
      const file = join(root, name, "index.mdoc");
      if (!existsSync(file)) return false;
      const frontmatter = readFileSync(file, "utf8").split(/^---\s*$/m)[1] ?? "";
      return !/^draft:\s*true\s*$/m.test(frontmatter);
    })
    .map(({ name }) => name);
}

const published = publishedWorkSlugs();

const nextConfig: NextConfig = {
  env: { PUBLISHED_WORK_SLUGS: JSON.stringify(published) },
  // The case texts must ship with the server functions: a page is rebuilt on the server when its cache
  // expires, and without these files it would find no case and answer 404.
  outputFileTracingIncludes: { "/*": ["./src/content/work/**/*"] },
  // In production the optimizer serves case images of published cases only (static imports are always
  // allowed). Not in development, where a new case appears without a restart.
  images:
    process.env.NODE_ENV === "production"
      ? { localPatterns: published.map((slug) => ({ pathname: `/images/work/${slug}/**`, search: "" })) }
      : undefined,
  // The Keystatic GitHub sign-in returns to 127.0.0.1, not localhost.
  allowedDevOrigins: ["127.0.0.1"],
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
