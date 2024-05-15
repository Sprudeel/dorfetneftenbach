// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ["@nuxtjs/tailwindcss", "nuxt-icon", "@nuxt/image"],
  ssr: true,
  target: "static",
  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
    configPath: "~/tailwind.config.js",
  },
  image: {
    inject: true
  },
  // app: {
  //   pageTransition: { name: "page", mode: "out-in" },
  //   head: {
  //     charset: "utf-8",
  //     viewport: "width=device-width, initial-scale=1",
  //   },
  // },
  build: {
    html: {
      minify: {
        decodeEntities: false,
      },
    },
  },
});