/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Self-contained: visuals are rendered via the in-app placeholder system,
    // but allow remote luxury photography to layer on top when reachable.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
