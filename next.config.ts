import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Third-party marketing/analytics hosts. Add a tool's domains here (script +
// connect + img as needed) when wiring it in — CSP blocks unlisted hosts
// silently, no console error, so a pixel added without an entry here just
// never fires.
const marketingScriptSrc = [
  "https://connect.facebook.net", // Meta Pixel loader
  "https://www.googletagmanager.com", // GTM / gtag.js (covers GA4 + Google Ads)
];
const marketingConnectSrc = [
  "https://www.facebook.com", // Meta Pixel event beacon
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://analytics.google.com",
];
const marketingImgSrc = [
  "https://www.facebook.com", // Meta Pixel <noscript> fallback beacon
  "https://www.google-analytics.com",
];

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${marketingScriptSrc.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://images.unsplash.com ${marketingImgSrc.join(" ")}`,
  "font-src 'self' data:",
  `connect-src 'self' ${marketingConnectSrc.join(" ")}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
