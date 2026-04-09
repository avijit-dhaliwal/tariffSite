/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'raw.githubusercontent.com', // For the GeoJSON map
      'tariffdata.wto.org',        // For potential WTO imagery 
      'wits.worldbank.org',        // For potential World Bank imagery
      'comtrade.un.org'            // For potential UN Comtrade imagery
    ],
  },
  // Enable environment variables
  env: {
    WTO_API_KEY: process.env.WTO_API_KEY,
    WORLD_BANK_API_KEY: process.env.WORLD_BANK_API_KEY,
    UN_COMTRADE_API_KEY: process.env.UN_COMTRADE_API_KEY
  },
  // Configure headers for better security
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  }
};

module.exports = nextConfig; 