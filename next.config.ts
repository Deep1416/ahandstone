import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920, 2200],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // Set HIDE_FROM_SEARCH=true while the shop still has sample products. Remove it at launch.
  async headers() {
    return process.env.HIDE_FROM_SEARCH === "true"
      ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }]
      : [];
  },
  async redirects() {
    return [
      { source: "/shop/chains", destination: "/shop/specs-chains", permanent: false },
      { source: "/shop/rakhis", destination: "/shop", permanent: false },
      { source: "/product/:slug(.*-rakhi)", destination: "/shop", permanent: false },
      { source: "/shop/all", destination: "/shop", permanent: true },
      { source: "/category/:slug", destination: "/shop/:slug", permanent: true },
      { source: "/products", destination: "/shop", permanent: true },
      { source: "/products/:slug", destination: "/product/:slug", permanent: true },
      { source: "/product", destination: "/shop", permanent: true },
      { source: "/blog", destination: "/journal", permanent: true },
      { source: "/blog/:slug", destination: "/journal/:slug", permanent: true },
      { source: "/shipping", destination: "/shipping-policy", permanent: true },
      { source: "/returns", destination: "/return-policy", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
    ];
  },
};

export default nextConfig;
