import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const nextConfig: NextConfig = {
  // Expo WebViews connect over the Mac’s LAN address, which changes with Wi-Fi.
  // Only trust addresses assigned to this machine; this option is development-only.
  allowedDevOrigins: ["localhost", "127.0.0.1", ...Object.values(networkInterfaces()).flatMap(entries =>
    (entries ?? []).filter(entry => entry.family === "IPv4" && !entry.internal).map(entry => entry.address))],
  async redirects() {
    return [
      {
        source: "/research",
        destination: "/science",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
