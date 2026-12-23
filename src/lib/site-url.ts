const PLACEHOLDER_URL = "https://example.com";

// Vercel sets this one itself, without the protocol.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address of the site, without a slash at the end. */
export const SITE_URL = (
  process.env.SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : PLACEHOLDER_URL)
).replace(/\/+$/, "");
