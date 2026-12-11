import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { qualities: [75, 88], formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000 },
};
export default nextConfig;
