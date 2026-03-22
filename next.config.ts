import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/tenant/:path*',
        destination: 'http://localhost:8081/tenant/:path*',
      },
      {
        source: '/api/workflow/:path*',
        destination: 'http://localhost:8082/workflow/:path*',
      },
      {
        source: '/api/authentication/:path*',
        destination: 'http://localhost:8080/authentication/:path*',
      },
      {
        source: '/api/forms/:path*',
        destination: 'http://localhost:8083/forms/:path*',
      },
    ];
  },
};

export default nextConfig;
