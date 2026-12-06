// @ts-check

import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

export default defineConfig({
    site: "https://origamisystems.org",
    output: "static",
    redirects: {
        "/house": "https://the-house-app.com",
        "/faq": "https://help.origamisystems.org",
    },
    integrations: [vue(), sitemap(), mdx()],
    experimental: {
        contentIntellisense: true,
    },
    prefetch: true,
});
