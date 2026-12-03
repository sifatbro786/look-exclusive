/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Temporary accessory photos come from Unsplash; remove once uploads are used.
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
