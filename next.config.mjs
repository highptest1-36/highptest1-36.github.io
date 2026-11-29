/** @type {import('next').NextConfig} */
// Static export for GitHub Pages.
// - User site (https://<user>.github.io): leave NEXT_PUBLIC_BASE_PATH empty.
// - Project site (https://<user>.github.io/<repo>): set NEXT_PUBLIC_BASE_PATH=/<repo>.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
