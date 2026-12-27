import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  // Browsers must not guess the type of a file.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only the domain a visitor came from.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Other sites cannot show this one inside a frame.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  headers: () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
