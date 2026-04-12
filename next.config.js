/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict mode helps catch bugs early
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },

  // Ensure environment variables are available server-side only
  // (Never prefix with NEXT_PUBLIC_ for secret keys)
  env: {
    // Add any non-secret public config here
  },
};

module.exports = nextConfig;
