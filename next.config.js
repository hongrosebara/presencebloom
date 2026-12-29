/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/masterclass.html", destination: "/masterclass", permanent: true }];
  },
};

module.exports = nextConfig;
