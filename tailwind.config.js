/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#004ac6",
          dark: "#003441",
          hover: "#003ea8",
          container: "#2563eb",
          "fixed-dim": "#b4c5ff",
          fixed: "#dbe1ff"
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#eeefff",
          fixed: "#00174b",
          "fixed-variant": "#003ea8"
        },
        secondary: {
          DEFAULT: "#505f76",
          container: "#d0e1fb",
          fixed: "#d3e4fe",
          "fixed-dim": "#b7c8e1",
          accent: "#9f402d"
        },
        "on-secondary": {
          DEFAULT: "#ffffff",
          container: "#54647a",
          fixed: "#0b1c30",
          "fixed-variant": "#38485d"
        },
        tertiary: {
          DEFAULT: "#006242",
          container: "#007d55",
          fixed: "#6ffbbe",
          "fixed-dim": "#4edea3"
        },
        "on-tertiary": {
          DEFAULT: "#ffffff",
          container: "#bdffdb",
          fixed: "#002113",
          "fixed-variant": "#005236"
        },
        surface: {
          DEFAULT: "#f8f9fb",
          dim: "#d9dadc",
          bright: "#f8f9fb",
          variant: "#e1e2e4",
          container: "#edeef0",
          "container-lowest": "#ffffff",
          "container-low": "#f3f4f6",
          "container-high": "#e7e8ea",
          "container-highest": "#e1e2e4"
        },
        "on-surface": {
          DEFAULT: "#191c1e",
          variant: "#434655"
        },
        outline: {
          DEFAULT: "#737686",
          variant: "#c3c6d7"
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6"
        },
        "on-error": {
          DEFAULT: "#ffffff",
          container: "#93000a"
        },
        background: "#f8f9fb",
        "on-background": "#191c1e",
        "inverse-surface": "#2e3132",
        "inverse-on-surface": "#f0f1f3",
        "inverse-primary": "#b4c5ff",
        "surface-tint": "#0053db"
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'Hanken Grotesk', 'Work Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        grotesk: ['Hanken Grotesk', 'sans-serif']
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem'
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'elevated': '0 10px 25px -5px rgba(0, 74, 198, 0.1), 0 8px 10px -6px rgba(0, 74, 198, 0.05)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)'
      }
    },
  },
  plugins: [],
}
