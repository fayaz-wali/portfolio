// @ts-check
import { defineConfig, envField } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://fayazwali.com",
  // Everything is prerendered to static HTML; only /api/contact runs as a function.
  output: "static",
  adapter: vercel(),
  trailingSlash: "never",
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes("/contact/") })],
  build: {
    // The stylesheet is small; inlining it removes a render-blocking request.
    inlineStylesheets: "always",
  },
  prefetch: false,
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      CONTACT_TO_EMAIL: envField.string({
        context: "server",
        access: "secret",
        default: "waalishams01@gmail.com",
      }),
      CONTACT_FROM_EMAIL: envField.string({
        context: "server",
        access: "secret",
        default: "Portfolio <onboarding@resend.dev>",
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
