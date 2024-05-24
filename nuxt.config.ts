// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ["@nuxtjs/tailwindcss", "nuxt-icon", "@nuxt/image"],
  buildModules: ["@aceforth/nuxt-optimized-images"],
  ssr: true,
  target: "static",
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
          src: "https://umami-containerapp.wittyglacier-82143fa5.switzerlandnorth.azurecontainerapps.io/umami.js",
          "data-website-id": "117ff00b-01a4-459b-9040-5253e51ec92f",
          defer: true,
          crossorigin: "anonymous",
        },
      ],
    },
  },
  build: {
    html: {
      minify: {
        decodeEntities: false,
      },
    },
  },
});
