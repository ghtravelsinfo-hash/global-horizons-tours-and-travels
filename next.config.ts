import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/tour-packages/shirdi-grishneshwar-temple-tour", destination: "/tour-packages/jyotirlinga-pilgrimage-taxi-service", permanent: true },
      { source: "/tour-packages/shirdi-ajanta-ellora-tour", destination: "/tour-packages", permanent: false },
    ];
  },
};

export default nextConfig;
