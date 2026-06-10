/** @type {import('next').NextConfig} */
// GitHub Pages 같은 서브경로 배포 시 PAGES_BASE_PATH=/레포명 으로 주입.
// 비어 있으면 루트 배포(로컬·Cloudflare Pages).
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
