/** Ekspor statis: hasil build ada di folder `out/`, bisa di-host di mana saja. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
