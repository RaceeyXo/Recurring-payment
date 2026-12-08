import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
