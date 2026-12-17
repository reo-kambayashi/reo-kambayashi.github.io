/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Astro 時代のデプロイと同じ <route>/index.html 構造で出力する(GitHub Pages の解決を安定させる)
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
