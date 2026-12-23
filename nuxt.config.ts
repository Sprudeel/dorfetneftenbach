// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2026-03-25",
    devtools: { enabled: false },
    modules: ["@nuxtjs/tailwindcss", "nuxt-icon", "@nuxt/image"],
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
            script: [
                {
                    src: "https://umami.schafer.cloud/script.js",
                    "data-website-id": "5b8a68e1-f62e-42e0-97a2-ff3e1dfba3dd",
                    defer: true,
                    crossorigin: "anonymous",
                },
            ],
        },
    },
    nitro: {
        minify: true,
    },
});
