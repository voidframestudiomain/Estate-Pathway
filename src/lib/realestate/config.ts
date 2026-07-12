/**
 * Site configuration — the single source of truth, resolved from env vars.
 * To rebrand or repoint this project, change `.env.local` only.
 */

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Prime Estates",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  currency: process.env.NEXT_PUBLIC_CURRENCY || "INR",
} as const;
