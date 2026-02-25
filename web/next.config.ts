/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",              // บังคับให้ build เป็น static
  // ใช้ basePath เฉพาะตอน build สำหรับ production
  basePath: process.env.NODE_ENV === 'production' ? "/CMM-230-Web" : "",
  assetPrefix: process.env.NODE_ENV === 'production' ? "/CMM-230-Web/" : "",
  images: {
    unoptimized: true,           // จำเป็นสำหรับ GitHub Pages
  },
};

module.exports = nextConfig;