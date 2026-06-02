import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        mint: {
          50:  "#f0fdf9",
          100: "#ccfbef",
          200: "#99f6e0",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        navy: {
          50:  "#f0f4ff",
          100: "#dde6ff",
          200: "#c3d0ff",
          300: "#9db0ff",
          400: "#7289ff",
          500: "#4f64ff",
          600: "#2e42f5",
          700: "#2030e0",
          800: "#1e29b4",
          900: "#1e278e",
          950: "#0f1628",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        "mint-radial":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(20,184,166,0.25) 0%, transparent 60%)",
        "navy-radial":
          "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(15,22,40,0.9) 0%, transparent 70%)",
        "gradient-cta":
          "linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)",
      },
      opacity: {
        "8": "0.08",
        "12": "0.12",
        "15": "0.15",
        "18": "0.18",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-12px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.6" },
          "50%":       { opacity: "1" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":       { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
