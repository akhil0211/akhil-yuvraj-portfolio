const isProd = process.env.NODE_ENV === "production";
const repoName = "akhil-yuvraj-portfolio";
const basePath = isProd ? `/${repoName}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true
};

export default nextConfig;
