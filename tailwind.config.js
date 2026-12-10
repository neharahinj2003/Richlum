/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#101820",
          50: "#f4f5f6",
          100: "#e3e6e8",
          400: "#5b6774",
          600: "#2b3540",
          800: "#171f27",
          900: "#101820",
        },
        ivory: "#F7F3EA",
        brass: {
          DEFAULT: "#B8863B",
          light: "#D9B577",
          dark: "#8C6528",
        },
        mastiyarri: {
          DEFAULT: "#B4532F",
          light: "#E0AD8F",
          tint: "#F3E3DA",
        },
        servora: {
          DEFAULT: "#0F5E58",
          light: "#7FADA8",
          tint: "#DCE9E7",
        },
        freshilla: {
          DEFAULT: "#5C7A2E",
          light: "#A8BE85",
          tint: "#E6ECDA",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(16,24,32,0.25)",
        card: "0 10px 30px -12px rgba(16,24,32,0.18)",
      },
      borderRadius: {
        seal: "999px",
        card: "22px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(28px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both",
        fadeIn: "fadeIn 0.8s ease both",
      },
    },
  },
  plugins: [],
};
