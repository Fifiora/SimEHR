/** @type {import('next').NextConfig} */
// Static export so the app can be hosted on GitHub Pages. NEXT_PUBLIC_BASE_PATH is set by the
// deploy workflow (e.g. "/simehr"); it is empty for local `npm run dev`.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
