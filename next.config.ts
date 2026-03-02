import type { NextConfig } from "next";

// GITHUB_ACTIONS=true is injected automatically by the GitHub Actions runner.
// Locally this is undefined, so the dev server runs without basePath.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repoName = "Family-tree";

const nextConfig: NextConfig = {
  // Static HTML export — required for GitHub Pages
  ...(isGitHubPages && { output: "export" }),

  // Sub-path routing: abdualhumud.github.io/Family-tree
  basePath: isGitHubPages ? `/${repoName}` : "",
  assetPrefix: isGitHubPages ? `/${repoName}/` : "",

  // Required for static export (no Next.js image optimisation server)
  images: { unoptimized: true },

  // Ensures index.html files are generated for every route
  trailingSlash: isGitHubPages,
};

export default nextConfig;
