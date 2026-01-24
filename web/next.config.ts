/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",              // บังคับให้ build เป็น static
  basePath: "/CMM-230-Web",  // เหมือน base ใน Vite
  assetPrefix: "/CMM-230-Web/",
  images: {
    unoptimized: true,           // จำเป็นสำหรับ GitHub Pages
  },
};

module.exports = nextConfig;