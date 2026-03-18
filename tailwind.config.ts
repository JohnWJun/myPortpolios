import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#2563EB",
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        surface: {
          DEFAULT: "#ffffff",
          secondary: "#f9fafb",
          tertiary: "#f3f4f6",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "Menlo", "monospace"],
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#374151",
            maxWidth: "none",
            a: { color: "#2563EB", "&:hover": { color: "#1d4ed8" } },
            h1: { color: "#111111", fontWeight: "700" },
            h2: { color: "#111111", fontWeight: "600" },
            h3: { color: "#1f2937", fontWeight: "600" },
            h4: { color: "#374151", fontWeight: "600" },
            code: {
              color: "#1d4ed8",
              backgroundColor: "#eff6ff",
              borderRadius: "0.25rem",
              padding: "0.125rem 0.375rem",
              fontWeight: "400",
            },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            blockquote: { borderLeftColor: "#2563EB", color: "#6b7280" },
            strong: { color: "#111111", fontWeight: "600" },
            hr: { borderColor: "#e5e7eb" },
            pre: {
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              color: "#334155",
            },
            "pre code": {
              color: "#334155",
              backgroundColor: "transparent",
              padding: "0",
            },
            thead: { borderBottomColor: "#e5e7eb" },
            "tbody tr": { borderBottomColor: "#f3f4f6" },
            th: { color: "#374151" },
            td: { color: "#6b7280" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
