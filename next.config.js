/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración optimizada para Vercel
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
