import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0F172A",
          blue: "#2563EB",
          cyan: "#06B6D4",
          violet: "#7C3AED",
          bg: "#F8FAFC",
          card: "#FFFFFF",
          text: "#111827",
          muted: "#59687e",
          border: "#E2E8F0",
          success: "#10B981",
        },
        ink: "#0F172A",
        muted: "#59687e",
        line: "#E2E8F0",
        cloud: "#F8FAFC",
        cobalt: "#2563EB",
        ember: "#10B981",
        "ember-soft": "#e1f4f0",
      },
      fontFamily: {
        sans: ["Montserrat", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(22, 24, 29, 0.08)",
      },
    },
  },
};
