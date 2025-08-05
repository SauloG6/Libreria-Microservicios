import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    appDir: true,
  },
  
  env: {
    NEXT_PUBLIC_AUTH_SERVICE_URL: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL,
    NEXT_PUBLIC_PRODUCT_SERVICE_URL: process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL,
    NEXT_PUBLIC_INVOICE_SERVICE_URL: process.env.NEXT_PUBLIC_INVOICE_SERVICE_URL,
    NEXT_PUBLIC_CHAT_SERVICE_URL: process.env.NEXT_PUBLIC_CHAT_SERVICE_URL,
    NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL,
  },

  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/',
        permanent: false,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: `${process.env.NEXT_PUBLIC_AUTH_SERVICE_URL}/:path*`,
      },
      {
        source: '/api/products/:path*',
        destination: `${process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL}/:path*`,
      },
      {
        source: '/api/invoices/:path*',
        destination: `${process.env.NEXT_PUBLIC_INVOICE_SERVICE_URL}/:path*`,
      },
      {
        source: '/api/chat/:path*',
        destination: `${process.env.NEXT_PUBLIC_CHAT_SERVICE_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
