import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#151716",
        paper: "#f7f3ea",
        fern: "#3f6f58",
        rust: "#b95f45",
        gold: "#e3b83f",
        blue: "#5d8fc9"
      },
      boxShadow: {
        soft: "0 22px 60px rgba(21, 23, 22, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
