export default {
  content: [
    `~/components/**/*.{vue,js,ts}`,
    `~/layouts/**/*.vue`,
    `~/pages/**/*.vue`,
    `~/composables/**/*.{js,ts}`,
    `~/plugins/**/*.{js,ts}`,
    `~/utils/**/*.{js,ts}`,
    `~/App.{js,ts,vue}`,
    `~/app.{js,ts,vue}`,
    `~/Error.{js,ts,vue}`,
    `~/error.{js,ts,vue}`,
    `~/app.config.{js,ts}`,
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1C4654",
        secondary: "#C2B49A",
        accent: "#E53A5A",
        white: "#FFFFFF",
      },
    },
    screens: {
      sm: "320px",
      ms: "450px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
      osm: [{ min: "320px", max: "449px" }],
      ofp: [{ min: "320px", max: "767px" }],
    },

    fontFamily: {
      avenir: ["Avenir Next Condensed"],
    },
  },
  plugins: [],
};
