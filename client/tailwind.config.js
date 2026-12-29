/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FCFBF8",
        ink: "#1C1A17",
        crimson: {
          DEFAULT: "#B4172D",
          deep: "#7A0F1F",
          tint: "#F7E4E4",
        },
        vital: {
          DEFAULT: "#0E6B5C",
          tint: "#DEEFE9",
        },
        amber: {
          DEFAULT: "#B4741A",
          tint: "#F6E9D3",
        },
        line: "#E7E1D6",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["IBM Plex Sans", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
