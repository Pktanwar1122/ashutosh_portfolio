// static export so the site can be hosted anywhere (github pages, vercel, netlify)
// BASE_PATH is set in ci when the site lives under a sub-path, e.g. /ashutosh_portfolio
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
