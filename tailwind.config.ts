import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F4F1EA",
        dark: "#101010",
        accent: "#C84A2F",
        muted: "#666666",
        navy: "#201A66",
      },
    },
  },
  plugins: [],
};

export default config;
