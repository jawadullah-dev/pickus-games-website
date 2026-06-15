import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(37, 99, 235, 0.28)",
      },
      backgroundImage: {
        "mesh-blue":
          "radial-gradient(circle at 18% 18%, rgba(59,130,246,0.32), transparent 28%), radial-gradient(circle at 82% 22%, rgba(37,99,235,0.28), transparent 30%), radial-gradient(circle at 52% 92%, rgba(147,197,253,0.18), transparent 26%)",
      },
    },
  },
  plugins: [],
};

export default config;
