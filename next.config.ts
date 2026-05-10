import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["passably-quartet-distaste.ngrok-free.dev"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/forgot-password",
        destination: "/", // or just '/'
        permanent: false, // Use false (307) so search engines don't cache it forever
      },
      {
        source: "/reset-password",
        destination: "/", // or just '/'
        permanent: false, // Use false (307) so search engines don't cache it forever
      },
      {
        source: "/api/auth/forgot-password/:path*",
        destination: "/404",
        permanent: false,
      },
      {
        source: "/api/auth/reset-password/:path*",
        destination: "/404",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
