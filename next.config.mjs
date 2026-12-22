/** @type {import('next').NextConfig} */
const nextConfig = {
  // build plain HTML files into out/ for GitHub Pages
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
