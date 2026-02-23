import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // atalhos diretos (usados nos sections)
        accent:         '#c8f230',
        'accent-hover': '#d4ff3d',
        // namespace brand (usados no dashboard, navbar, etc.)
        brand: {
          black:  '#0a0a0a',
          accent: '#c8f230',
          gray:   '#1a1a1a',
          gray2:  '#2a2a2a',
          muted:  '#888888',
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
