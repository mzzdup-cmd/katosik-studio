import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  serverExternalPackages: ["firebase-admin", "node-telegram-bot-api"],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
