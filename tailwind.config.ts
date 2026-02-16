import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-orbitron)', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        neon: {
          pink: "#FF2D78",
          cyan: "#00F0FF",
          green: "#39FF14",
        },
        dark: {
          bg: "#0A0A0F",
          card: "#12121A",
        }
      },
      boxShadow: {
        'glow-pink': '0 0 20px rgba(255, 45, 120, 0.5)',
        'glow-cyan': '0 0 20px rgba(0, 240, 255, 0.5)',
        'glow-green': '0 0 20px rgba(57, 255, 20, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8', filter: 'brightness(1.2)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;