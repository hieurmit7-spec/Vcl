/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages works best with static export or specialized adapters
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
