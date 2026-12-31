import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    'ais-dev-aygkuhy6i7lfgm35sgugyy-59652003733.europe-west2.run.app',
    'ais-pre-aygkuhy6i7lfgm35sgugyy-59652003733.europe-west2.run.app',
    '*.run.app',
    'localhost:3000',
    '127.0.0.1:3000',
  ],
};

export default nextConfig;
