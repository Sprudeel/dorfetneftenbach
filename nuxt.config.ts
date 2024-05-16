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
          src: "https://cloud.umami.is/script.js",
          "data-website-id": "23328b7d-cce9-4b49-a378-df32729c2d68",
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
