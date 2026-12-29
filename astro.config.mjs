// @ts-check

import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

export default defineConfig({
    site: "https://origamisystems.org",
    output: "static",
    // Astro 7 drops the space at a line break before a link or bold text by default, which joins words.
    compressHTML: true,
    redirects: {
        "/house": "https://the-house-app.com",
        "/house/who-its-for": "https://the-house-app.com/who-its-for",
        "/house/features/points": "https://the-house-app.com/features/points",
        "/house/features/games": "https://the-house-app.com/features/games",
        "/house/features/announcements": "https://the-house-app.com/features/announcements",
        "/house/features/calendars": "https://the-house-app.com/features/calendars",
        "/house/features/members": "https://the-house-app.com/features/members",
        "/faq": "https://help.origamisystems.org",
    },
    integrations: [vue(), sitemap(), mdx()],
    experimental: {
        contentIntellisense: true,
    },
    prefetch: true,
});
