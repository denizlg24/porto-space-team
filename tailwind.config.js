module.exports = {
  content: ["./src/**/*.tsx", "./src/**/*.css"],
  plugins: [require("@tailwindcss/forms")],
  theme: {
    fontFamily: {
      sofia: ["Sofia Sans", "sans-serif"],
      unicore: ["Unicore", "sans-serif"],
    },
    extend: {
      colors: {
        feup: "#8C2D19",
      },
    },
  },
};
