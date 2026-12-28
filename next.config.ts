import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "planes-informes-web.vercel.app" }],
        destination: "https://www.internetpowerlink.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "internetpowerlink.com" }],
        destination: "https://www.internetpowerlink.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
