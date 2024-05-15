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
    inject: true,
  },
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      script: [
        {
          children:
            'defer src="https://cloud.umami.is/script.js" data-website-id="23328b7d-cce9-4b49-a378-df32729c2d68"',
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
