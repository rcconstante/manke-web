// Public site configuration for Penny Web.
// Set these optional env vars in Vercel project settings when live store links, site URL, or support email change.
export const APP_NAME = "Penny";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://penny-get-mobile.vercel.app";
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@pennyapp.com";
export const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";
export const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "";
