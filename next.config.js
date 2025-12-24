/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export estático para Firebase Hosting
  output: 'export',
  images: {
    // Export estático requiere desactivar la optimización de next/image
    unoptimized: true,
    formats: ['image/webp'],
  },
}

module.exports = nextConfig
