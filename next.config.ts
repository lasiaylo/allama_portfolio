import type { NextConfig } from "next";
import { FetchTabandPageNames } from "@/lib/contentful";
import { slug } from "@/app/util/slugUtil";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
        port: "",
        search: "",
      },
    ],
  },
  // TODO: REMOVE
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    const tabNames = await FetchTabandPageNames();
    return [
      {
        source: "/",
        destination: `/${slug(tabNames[0].name ?? "")}`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
