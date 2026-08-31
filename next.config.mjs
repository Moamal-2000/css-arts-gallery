const nextConfig = {
  devIndicators: false,

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "https://css-arts-gallery.vercel.app" }],
        destination: "https://css-arts-gallery.moamalalaa.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
