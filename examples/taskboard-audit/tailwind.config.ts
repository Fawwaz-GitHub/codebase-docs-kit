import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { primary: "#7C3AED", "primary-fg": "#FFFFFF" },
    borderRadius: { DEFAULT: "6px" },
    fontFamily: { sans: ["Inter", "sans-serif"] },
  } },
} satisfies Config;
