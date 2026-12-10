// Public site configuration for Agila Web.
// Set these optional env vars in Vercel project settings when live store links, site URL, or support email change.
export const APP_NAME = "Agila";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://get-manke.vercel.app";
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@agilaapp.com";
export const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";
export const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "";
