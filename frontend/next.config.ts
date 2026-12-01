import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Disabled: Ant Design's css-in-js isn't compatible with PPR's
  // strict prerender (Math.random), and we don't need PPR for this prototype.
  cacheComponents: false,
  partialPrefetching: false,
  // Don't let `next dev` write an AGENTS.md into the project.
  agentRules: false,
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
