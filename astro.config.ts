import sitemap from "@astrojs/sitemap";
import { defineConfig, envField } from "astro/config";
import { siteUrl } from "./src/site.ts";

const publicSetting = { context: "client", access: "public" } as const;
const privateSetting = { context: "server", access: "secret" } as const;

export default defineConfig({
  site: siteUrl,
  // Set only for the review copy on GitHub Pages.
  base: process.env["BASE_FOLDER"] ?? "/",
  trailingSlash: "always",
  // Keeps the spaces between words and links.
  compressHTML: true,
  build: { format: "preserve" },
  integrations: [sitemap({ filter: (address) => !address.includes("/404") })],
  env: {
    // The Worker uses the private settings. They are listed here so that a
    // build with a missing setting stops instead of publishing broken forms.
    validateSecrets: true,
    schema: {
      CONTACT_EMAIL: envField.string(publicSetting),
      TURNSTILE_SITE_KEY: envField.string(publicSetting),
      BOOKING_URL: envField.string({ ...publicSetting, optional: true }),
      FACEBOOK_URL: envField.string({ ...publicSetting, optional: true }),
      UMAMI_WEBSITE_ID: envField.string({ ...publicSetting, optional: true }),
      ENQUIRY_INBOX: envField.string(privateSetting),
      TURNSTILE_SECRET_KEY: envField.string(privateSetting),
    },
  },
});
