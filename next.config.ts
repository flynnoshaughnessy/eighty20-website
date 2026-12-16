import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Dev only: lets other devices on the home Wi-Fi (e.g. http://192.168.0.230:3000)
  // load the dev server's scripts. Has no effect on production builds.
  allowedDevOrigins: ["192.168.*.*"],
  // The site is a single static page; no framework badge or powered-by header needed.
  poweredByHeader: false,
};

export default nextConfig;
