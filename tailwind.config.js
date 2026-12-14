/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#101820", 400: "#52606D", 800: "#1B2630", 900: "#0B1117" },
        ivory: "#F7F3EA",
        brass: { DEFAULT: "#B8863B", light: "#D9AE62", dark: "#8A6120" },
        mastiyarri: { DEFAULT: "#B4532A", tint: "#F6E3D6" },
        servora: { DEFAULT: "#1F6F68", tint: "#DCEBE8" },
        freshilla: { DEFAULT: "#5E8A2A", tint: "#E4EDCC" },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: { card: "1.25rem", seal: "0.6rem" },
      letterSpacing: { widest2: "0.2em" },
      boxShadow: {
        soft: "0 20px 50px -20px rgba(16,24,32,0.25)",
        card: "0 8px 24px -10px rgba(16,24,32,0.2)",
      },
    },
  },
  plugins: [],
};
