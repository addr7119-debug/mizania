import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mizania: {
          deepNavy: "#101C3A",
          midnight: "#172554",
          electricBlue: "#367BFF",
          cyan: "#22C7D8",
          turquoise: "#22C7B8",
          emerald: "#16A36A",
          warmYellow: "#F5C451",
          orange: "#F28C45",
          coralRed: "#F16C6C",
          purple: "#8B5CF6",
          softBg: "#F5F7FC",
          darkBg: "#0B1120",
          darkCard: "#111C32",
          darkSurface: "#172554",
          border: "#E2E8F0",
          darkBorder: "#1E293B",
          secondary: "#64748B",
          darkSecondary: "#A7B4C8",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "thermal-energy": "linear-gradient(135deg, #101C3A 0%, #367BFF 50%, #22C7D8 100%)",
        "thermal-savings": "linear-gradient(135deg, #064E3B 0%, #16A36A 50%, #22C7B8 100%)",
        "thermal-heat": "linear-gradient(135deg, #F5C451 0%, #F28C45 50%, #F16C6C 100%)",
        "thermal-investment": "linear-gradient(135deg, #367BFF 0%, #6366F1 50%, #8B5CF6 100%)",
        "thermal-premium": "linear-gradient(135deg, #172554 0%, #7C3AED 40%, #D946EF 75%, #F43F5E 100%)",
        "thermal-subtle": "linear-gradient(135deg, rgba(54, 123, 255, 0.08) 0%, rgba(34, 199, 216, 0.08) 100%)",
      },
      boxShadow: {
        "thermal-glow": "0 0 25px -5px rgba(54, 123, 255, 0.35)",
        "thermal-cyan": "0 0 25px -5px rgba(34, 199, 216, 0.35)",
        "thermal-emerald": "0 0 25px -5px rgba(22, 163, 106, 0.35)",
        "thermal-heat": "0 0 25px -5px rgba(242, 140, 69, 0.35)",
        "thermal-card": "0 10px 30px -10px rgba(16, 28, 58, 0.08)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
