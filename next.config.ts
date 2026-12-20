import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/summer-camp",
        destination: "/sustainability-camp",
        permanent: true,
      },
      {
        source: "/summer-camp/:path*",
        destination: "/sustainability-camp/:path*",
        permanent: true,
      },
      {
        source: "/community",
        destination: "/events",
        permanent: true,
      },
    ];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    qualities: [75, 92, 95],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 640, 720, 828, 900],
  },
};

export default nextConfig;
