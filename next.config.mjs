/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "opengraph.githubassets.com" },
    ],
  },
  reactStrictMode: true,
  async redirects() {
    return [
      // Old standalone page -> homepage section
      { source: "/certificates", destination: "/#certifications", permanent: false },
    ];
  },
};
export default nextConfig;
