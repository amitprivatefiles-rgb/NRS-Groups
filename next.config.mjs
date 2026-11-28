/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages removed or merged in the client's review.
  async redirects() {
    return [
      { source: "/businesses/construction", destination: "/businesses/construction-and-real-estate", permanent: true },
      { source: "/businesses/real-estate", destination: "/businesses/construction-and-real-estate", permanent: true },
      { source: "/projects/sundarban", destination: "/projects", permanent: false },
    ];
  },
  experimental: {
    // Creator pitch decks are attached to the notification email.
    serverActions: { bodySizeLimit: "6mb" },
  },
};

export default nextConfig;
