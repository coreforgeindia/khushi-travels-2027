import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/khushi-travels-2027" : "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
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
