import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/khushi-travels-2027",
        trailingSlash: true,
      }
    : {}),
  images: {
    ...(isGithubPages
      ? {
          loader: "custom",
          loaderFile: "./src/lib/imageLoader.ts",
        }
      : {}),
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
