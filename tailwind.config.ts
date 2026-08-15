import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        yekanbakh: ["var(--font-yekanbakh)"],
      },
      borderRadius: {
        DEFAULT: "var(--radius)",
        pill: "var(--radius-pill)",
        card: "var(--radius-card)",
      },
      boxShadow: {
        DEFAULT: "var(--shadow-e2)",
        e2: "var(--shadow-e2)",
        e5: "var(--shadow-e5)",
        e7: "var(--shadow-e7)",
      },
      fontSize: {
        headline3: ["3rem", { lineHeight: "4.5rem", fontWeight: "600" }],
        title2: ["1.5rem", { lineHeight: "2.5rem", fontWeight: "600" }],
        title3: ["1.125rem", { lineHeight: "2rem", fontWeight: "600" }],
        body1: ["1rem", { lineHeight: "1.75rem", fontWeight: "400" }],
        body2: ["0.875rem", { lineHeight: "1.5rem", fontWeight: "400" }],
      },
      colors: {
        backgroundDashboard: "rgba(var(--background-dashboard))",
        background: "rgba(var(--background))",
        foreground: "rgba(var(--foreground))",
        primary: {
          DEFAULT: "rgba(var(--primary))",
          foreground: "rgba(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "rgba(var(--secondary))",
          foreground: "rgba(var(--secondary-foreground))",
        },
        sky: {
          "01": "rgba(var(--sky-01))",
          "02": "rgba(var(--sky-02))",
          "03": "rgba(var(--sky-03))",
          "04": "rgba(var(--sky-04))",
          "05": "rgba(var(--sky-05))",
          "06": "rgba(var(--sky-06))",
          "08": "rgba(var(--sky-08))",
          "09": "rgba(var(--sky-09))",
          "10": "rgba(var(--sky-10))",
          "11": "rgba(var(--sky-11))",
},
        ocean: {
          "08": "rgba(var(--ocean-08))",
          "09": "rgba(var(--ocean-09))",
          "10": "rgba(var(--ocean-10))",
        },
        leaf: {
          "02": "rgba(var(--leaf-02))",
          "03": "rgba(var(--leaf-03))",
          "06": "rgba(var(--leaf-06))",
          "07": "rgba(var(--leaf-07))",
          "09": "rgba(var(--leaf-09))",
          "11": "rgba(var(--leaf-11))",
        },
        storm: {
          "10": "rgba(var(--storm-10))",
        },
        fire: {
          "05": "rgba(var(--fire-05))",
        },
        oil: {
          "05": "rgba(var(--oil-05))",
        },
        neutral: {
          DEFAULT: "rgba(var(--neutral))",
          foreground: "rgba(var(--neutral-foreground))",
        },
        accent: {
          DEFAULT: "rgba(var(--accent))",
          foreground: "rgba(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "rgba(var(--destructive))",
          foreground: "rgba(var(--destructive-foreground))",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
