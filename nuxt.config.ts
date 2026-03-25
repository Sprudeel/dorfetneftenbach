// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2026-03-25",
    devtools: { enabled: false },
    modules: [
        "@nuxtjs/tailwindcss",
        "nuxt-icon",
        "@nuxt/image",
        "@aceforth/nuxt-optimized-images",
    ],
    ssr: true,
    tailwindcss: {
        cssPath: "~/assets/css/tailwind.css",
        configPath: "~/tailwind.config.js",
    },
    image: {
        inject: true,
    },
    app: {
        head: {
            charset: "utf-8",
            viewport: "width=device-width, initial-scale=1",
        },
    },
    nitro: {
        minify: true,
    },
});
