import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        discovery: {
          purple: "#4361EE",
          "purple-dark": "#3A56D4",
          "purple-light": "#EEF1FF",
          "soft-blue": "#EBF5FF",
          "soft-green": "#E3FCF7",
          "soft-yellow": "#FEF9C3",
          "soft-orange": "#FFEDD5",
          "soft-gray": "#F3F4F6",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "1rem",
        md: "0.875rem",
        sm: "0.5rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease",
      },
    },
  },
  plugins: [
    function ({ addBase }) {
      addBase({
        ":root": {
          "--background": "0 0% 100%",
          "--foreground": "222 14% 20%",
          "--card": "0 0% 100%",
          "--card-foreground": "222 14% 15%",
          "--popover": "0 0% 100%",
          "--popover-foreground": "222 14% 15%",
          "--primary": "219 74% 48%",
          "--primary-foreground": "0 0% 100%",
          "--secondary": "210 20% 96%",
          "--secondary-foreground": "219 74% 48%",
          "--muted": "210 20% 96%",
          "--muted-foreground": "215 16% 45%",
          "--accent": "219 68% 56%",
          "--accent-foreground": "0 0% 100%",
          "--destructive": "0 72% 51%",
          "--destructive-foreground": "0 0% 100%",
          "--border": "214 32% 91%",
          "--input": "214 32% 91%",
          "--ring": "219 74% 48%",
          "--radius": "1rem",
          "--sidebar-background": "0 0% 100%",
          "--sidebar-foreground": "222 14% 20%",
          "--sidebar-primary": "219 74% 48%",
          "--sidebar-primary-foreground": "0 0% 100%",
          "--sidebar-accent": "219 68% 56%",
          "--sidebar-accent-foreground": "0 0% 100%",
          "--sidebar-border": "214 32% 91%",
          "--sidebar-ring": "219 74% 48%",
        },
        "html, body": {
          background: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
          minHeight: "100vh",
          fontFamily: "Inter, system-ui, sans-serif",
        },
        "*": {
          borderColor: "hsl(var(--border))",
        },
        body: {
          background: "hsl(var(--background))",
          color: "hsl(var(--foreground))",
        },

        "::-webkit-scrollbar": {
          width: "12px",
          background: "hsl(var(--background))",
        },
        "::-webkit-scrollbar-thumb": {
          background: "hsl(var(--muted))",
          borderRadius: "8px",
        },
        ".scrollbar-hide::-webkit-scrollbar": {
          display: "none",
        },
        ".scrollbar-hide": {
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        },
      });
    },
  ],
} satisfies Config;
