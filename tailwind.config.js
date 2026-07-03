/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ledger: {
          ink: "#14151A",     // near-black background, like an old register cover
          panel: "#1C1E24",   // card / panel surface
          line: "#2A2D35",    // hairline dividers
          paper: "#EDEAE1",   // primary text, warm off-white
          faint: "#8B8F99",   // secondary text
          stamp: "#3E6B5C",   // ledger-ink green — primary accent
          seal: "#C1543C",    // wax-seal red — "spelling variant" / alert accent
          brass: "#B08D57",   // brass accent for headers / focus rings
        },
      },
      fontFamily: {
        display: ["'Zilla Slab'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(237,234,225,0.04) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "18px 18px",
      },
    },
  },
  plugins: [],
};
