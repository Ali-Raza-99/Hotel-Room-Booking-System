const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  // Production-specific optimizations
  compress: true,
  poweredByHeader: false,
  
  // Configure public runtime config for production
  publicRuntimeConfig: {
    API_BASE_URL: process.env.API_BASE_URL || 'https://your-backend-api-url.com',
    APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'Suvora',
  },
  
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
    unoptimized: process.env.NODE_ENV === 'production' ? false : true,
  },
  
  // Enable SWR for better caching
  experimental: {
    isrMemoryCacheSize: 52 * 1024 * 1024, // 52MB
  },

  // Rewrites for API calls
  async rewrites() {
    if (process.env.NODE_ENV === 'production') {
      return {
        beforeFiles: [
          // Add any API rewrites here if needed
        ],
      };
    }
    return {};
  },

  // Custom headers
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Credentials',
            value: 'true',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.API_BASE_URL || '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
