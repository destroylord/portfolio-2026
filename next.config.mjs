/**
 * Ekspor statis murni: hasil build ada di folder `out/` dan di-deploy
 * ke Cloudflare Workers Static Assets (lihat wrangler.jsonc) tanpa adapter.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
